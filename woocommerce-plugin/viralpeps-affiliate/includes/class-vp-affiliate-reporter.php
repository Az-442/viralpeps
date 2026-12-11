<?php
/**
 * Conversion reporting to the ViralPeps network.
 *
 * @package ViralPeps_Affiliate
 */

defined( 'ABSPATH' ) || exit;

/**
 * Builds the conversion payload from a WooCommerce order and posts it to the
 * network. All commission maths happens network-side — this class only sends
 * facts about the order (line items, tax, shipping, refunds), never an
 * invoice total the network has to take on trust.
 */
class VP_Affiliate_Reporter {

	/** @var VP_Affiliate_Plugin */
	private $plugin;

	/** Action Scheduler hook for a queued conversion report. */
	const AS_HOOK = 'vp_affiliate_report_conversion';

	/** Action Scheduler group, so the queue can be filtered by store owner. */
	const AS_GROUP = 'viralpeps-affiliate';

	/** How many times a failed report is retried. */
	const MAX_ATTEMPTS = 3;

	/**
	 * Constructor.
	 *
	 * @param VP_Affiliate_Plugin $plugin Plugin instance.
	 */
	public function __construct( $plugin ) {
		$this->plugin = $plugin;

		// Queued worker. Runs outside the checkout request, so a slow or dead
		// network can never block a supplier's customer.
		add_action( self::AS_HOOK, array( $this, 'run_queued' ), 10, 2 );
	}

	/**
	 * Queue a real order for reporting.
	 *
	 * Returning immediately is the whole point: checkout must never wait on
	 * the network. If Action Scheduler is unavailable (WooCommerce older than
	 * 3.5, or the standalone plugin removed) we fall through to a short
	 * synchronous post so the sale is still reported — late beats lost.
	 *
	 * @param WC_Order $order  Order.
	 * @param string   $status pending|completed|refunded|cancelled|failed.
	 * @return array {ok:bool, queued?:bool, error?:string, response?:array, http?:int}
	 */
	public function report_order( $order, $status = 'completed' ) {
		if ( ! $this->plugin->is_connected() ) {
			return array( 'ok' => false, 'error' => 'Store is not connected.' );
		}

		$order_id = $order->get_id();
		$tid      = $order->get_meta( '_vp_click_id' );

		if ( '' === (string) $tid ) {
			return array( 'ok' => false, 'error' => 'Order has no click id.' );
		}

		$payload = array(
			'vendor_slug' => $this->plugin->get_vendor_slug(),
			'order_id'    => (string) $order_id,
			'order_number'=> (string) $order->get_order_number(),
			'status'      => $status,
			'currency'    => $order->get_currency(),
			'occurred_at' => $this->order_timestamp( $order ),
			'click_ref'   => (string) $tid,
			'customer_ref'=> $this->customer_ref( $order ),
			'items'       => $this->items( $order ),
			'shipping'    => $this->money( $order->get_shipping_total() ),
			'discount'    => $this->money( $order->get_discount_total() ),
			'refunded_amount' => $this->money( $order->get_total_refunded() ),
			'test'        => false,
		);

		if ( function_exists( 'as_enqueue_async_action' ) ) {
			// NOT unique. Every status change is a distinct fact — pending,
			// completed and refunded for the same order must all reach the
			// network. A unique enqueue dedupes on hook+args and silently
			// drops the refund, leaving commission on a refunded order.
			// Idempotency is already guaranteed network-side by
			// ON CONFLICT (vendor_slug, order_id), so duplicates are safe.
			//
			// ARGS ARE STORED AS JSON by Action Scheduler. A nested array
			// survives, but passing the payload as args[0] alongside an int
			// as args[1] produced corrupted rows in testing ([null,2] and a
			// bare hash), leaving the worker with null. Pass ONE argument:
			// an associative array containing both.
			$queued = as_enqueue_async_action(
				self::AS_HOOK,
				array( 'payload' => $payload, 'attempt' => 1 ),
				self::AS_GROUP
			);
			if ( $queued ) {
				return array( 'ok' => true, 'queued' => true );
			}
			$this->plugin->log( 'queue refused for #' . $order_id . ' — posting synchronously' );
		}

		// Fallback: no Action Scheduler, or the queue refused the job.
		return $this->post( $payload );
	}

	/**
	 * Action Scheduler worker: perform the POST and retry on failure.
	 *
	 * Accepts ONE associative array ({payload, attempt}) because Action
	 * Scheduler JSON-encodes args and a positional [array, int] mix corrupted
	 * in testing. Also tolerates the old positional shape for jobs already in
	 * the queue from a previous version.
	 *
	 * @param array $args {payload: array, attempt: int} or legacy positional.
	 */
	public function run_queued( $args = array() ) {
		// Legacy shape: (payload, attempt) passed as two positional args.
		if ( func_num_args() > 1 ) {
			$args = array( 'payload' => func_get_arg( 0 ), 'attempt' => func_get_arg( 1 ) );
		}

		$payload = isset( $args['payload'] ) && is_array( $args['payload'] ) ? $args['payload'] : null;
		$attempt = isset( $args['attempt'] ) ? max( 1, (int) $args['attempt'] ) : 1;

		if ( ! $payload || empty( $payload['order_id'] ) ) {
			$this->plugin->log( 'queued report ABORTED — payload missing or corrupt (attempt ' . $attempt . ')' );
			return;
		}

		$result = $this->post( $payload );

		if ( ! empty( $result['ok'] ) ) {
			$this->plugin->log( 'queued report ok (attempt ' . $attempt . ') order ' . ( isset( $payload['order_id'] ) ? $payload['order_id'] : '?' ) );
			return;
		}

		if ( $attempt >= self::MAX_ATTEMPTS ) {
			$this->plugin->log(
				'queued report GAVE UP after ' . $attempt . ' attempts on order ' .
				( isset( $payload['order_id'] ) ? $payload['order_id'] : '?' ) . ': ' .
				( isset( $result['error'] ) ? $result['error'] : 'unknown' )
			);

			// Clear the reported status so a later re-save can re-attempt.
			// Without this the order stays marked 'completed' after a total
			// outage, the duplicate guard skips it forever, and the sale is
			// silently lost.
			$failed_id = isset( $payload['order_id'] ) ? (int) $payload['order_id'] : 0;
			if ( $failed_id ) {
				$failed_order = wc_get_order( $failed_id );
				if ( $failed_order instanceof WC_Order ) {
					$failed_order->delete_meta_data( '_vp_reported_status' );
					$failed_order->update_meta_data( '_vp_report_failed', 1 );
					$failed_order->save();
				}
			}
			return;
		}

		// Exponential-ish backoff: 5, 15 minutes.
		$delay = 5 * (int) pow( 3, $attempt - 1 ) * MINUTE_IN_SECONDS;
		as_schedule_single_action(
			time() + $delay,
			self::AS_HOOK,
			array( 'payload' => $payload, 'attempt' => $attempt + 1 ),
			self::AS_GROUP
		);
	}

	/**
	 * Report a real order synchronously. Kept as a helper for callers that must
	 * see the result inline. NOTE: not used by the admin test button — that
	 * calls report_test(), which posts directly.
	 *
	 * @param WC_Order $order  Order.
	 * @param string   $status Status.
	 * @return array
	 */
	public function report_order_sync( $order, $status = 'completed' ) {
		if ( ! $this->plugin->is_connected() ) {
			return array( 'ok' => false, 'error' => 'Store is not connected.' );
		}
		$order_id = $order->get_id();
		$tid      = $order->get_meta( '_vp_click_id' );
		if ( '' === (string) $tid ) {
			return array( 'ok' => false, 'error' => 'Order has no click id.' );
		}

		return $this->post(
			array(
				'vendor_slug' => $this->plugin->get_vendor_slug(),
				'order_id'    => (string) $order_id,
				'order_number'=> (string) $order->get_order_number(),
				'status'      => $status,
				'currency'    => $order->get_currency(),
				'occurred_at' => $this->order_timestamp( $order ),
				'click_ref'   => (string) $tid,
				'customer_ref'=> $this->customer_ref( $order ),
				'items'       => $this->items( $order ),
				'shipping'    => $this->money( $order->get_shipping_total() ),
				'discount'    => $this->money( $order->get_discount_total() ),
				'refunded_amount' => $this->money( $order->get_total_refunded() ),
				'test'        => false,
			)
		);
	}

	/**
	 * Send a throwaway conversion so the owner can verify the pipe works.
	 * Uses test mode, so nothing is written network-side.
	 *
	 * @return array
	 */
	public function report_test() {
		if ( ! $this->plugin->is_connected() ) {
			return array( 'ok' => false, 'error' => 'Store is not connected.' );
		}

		$payload = array(
			'vendor_slug'  => $this->plugin->get_vendor_slug(),
			'order_id'     => 'TEST-' . gmdate( 'YmdHis' ) . '-' . wp_rand( 1000, 9999 ),
			'status'       => 'completed',
			'currency'     => function_exists( 'get_woocommerce_currency' ) ? get_woocommerce_currency() : 'GBP',
			'occurred_at'  => gmdate( 'c' ),
			'click_ref'    => '',
			'items'        => array(
				array(
					'sku'      => 'VP-TEST',
					'name'     => 'ViralPeps connection test',
					'quantity' => 1,
					'price'    => 100.00,
				),
			),
			'shipping'     => 0,
			'discount'     => 0,
			'refunded_amount' => 0,
			'test'         => true,
		);

		return $this->post( $payload );
	}

	/**
	 * POST to the network.
	 *
	 * @param array $payload Body.
	 * @return array
	 */
	private function post( $payload ) {
		$response = wp_remote_post(
			VP_Affiliate_Plugin::CONVERSION_ENDPOINT,
			array(
				'timeout'     => 20,
				'redirection' => 0,
				'headers'     => array(
					'Content-Type'          => 'application/json',
					'Accept'                => 'application/json',
					'X-Affiliate-Token'     => $this->plugin->get_token(),
					'X-ViralPeps-Plugin'    => 'woocommerce/' . VP_AFF_VERSION,
				),
				'body'        => wp_json_encode( $payload ),
			)
		);

		if ( is_wp_error( $response ) ) {
			return array( 'ok' => false, 'error' => $response->get_error_message() );
		}

		$http = (int) wp_remote_retrieve_response_code( $response );
		$raw  = wp_remote_retrieve_body( $response );
		$body = json_decode( $raw, true );

		// 200 recorded/updated, 201 created, 202 ignored-with-reason.
		if ( 200 === $http || 201 === $http ) {
			return array( 'ok' => true, 'http' => $http, 'response' => is_array( $body ) ? $body : array( 'raw' => $raw ) );
		}

		if ( 202 === $http && is_array( $body ) ) {
			return array( 'ok' => true, 'http' => $http, 'ignored' => true, 'response' => $body );
		}

		$error = is_array( $body ) && ! empty( $body['error'] ) ? $body['error'] : sprintf( 'HTTP %d', $http );
		if ( 401 === $http ) {
			$error = __( 'The network rejected this store\'s token. It may have been revoked — reconnect the store.', 'viralpeps-affiliate' );
		}

		return array( 'ok' => false, 'http' => $http, 'error' => $error, 'response' => is_array( $body ) ? $body : array( 'raw' => $raw ) );
	}

	/**
	 * Line items, excluding shipping and fees by construction.
	 *
	 * PRICE BASIS — deliberately POST-discount. `get_total()` is the line total
	 * after cart discounts, so the network is told what the customer actually
	 * paid per item, not the list price. Do NOT switch this to get_subtotal():
	 * commission is charged on money the supplier received. A £100 order with a
	 * £20 discount would otherwise bill commission on £100 the supplier never got.
	 *
	 * @param WC_Order $order Order.
	 * @return array
	 */
	private function items( $order ) {
		$items = array();

		foreach ( $order->get_items() as $item ) {
			if ( ! $item instanceof WC_Order_Item_Product ) {
				continue;
			}

			$qty = max( 1, (int) $item->get_quantity() );

			// Subtotal is pre-discount; total is post-discount. Use the
			// post-discount line total divided by qty so discounts land
			// proportionally on each item.
			$line_total = (float) $item->get_total();
			$line_tax   = (float) $item->get_total_tax();
			$unit       = ( $line_total + $line_tax ) / $qty;

			// Resolve the actual variation product, not the parent — a 40mg and
			// a 20mg variation of one variable product carry different SKUs, and
			// get_product_id() would report the parent's SKU for both.
			$product = $item->get_product();
			$sku     = $product ? (string) $product->get_sku() : '';

			$items[] = array(
				'sku'      => $sku,
				'name'     => (string) $item->get_name(),
				'quantity' => $qty,
				'price'    => $this->money( $unit ),
			);
		}

		return $items;
	}

	/**
	 * A stable reference for the customer, so the network can tell new from
	 * returning without receiving identifiable data.
	 *
	 * @param WC_Order $order Order.
	 * @return string
	 */
	private function customer_ref( $order ) {
		$user_id = (int) $order->get_customer_id();
		if ( $user_id > 0 ) {
			return 'u_' . $user_id;
		}
		$email = (string) $order->get_billing_email();
		if ( '' === $email ) {
			return '';
		}
		// Salted hash: lets the network match repeat buyers without ever
		// holding the address itself.
		$salt = (string) get_option( 'vp_aff_customer_salt', '' );
		if ( '' === $salt ) {
			$salt = wp_generate_password( 32, false, false );
			update_option( 'vp_aff_customer_salt', $salt, false );
		}
		return 'e_' . hash_hmac( 'sha256', strtolower( trim( $email ) ), $salt );
	}

	/**
	 * When the order happened, in UTC ISO 8601.
	 *
	 * @param WC_Order $order Order.
	 * @return string
	 */
	private function order_timestamp( $order ) {
		$date = $order->get_date_created();
		if ( $date instanceof WC_DateTime ) {
			return $date->format( 'c' );
		}
		return gmdate( 'c' );
	}

	/**
	 * Round to 2dp float.
	 *
	 * @param mixed $value Value.
	 * @return float
	 */
	private function money( $value ) {
		return round( (float) $value, 2 );
	}
}
