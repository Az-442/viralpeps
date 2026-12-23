/**
 * Price-data freshness stamp.
 *
 * The weekly scraper overwrites src/data/compounds.json; this constant records
 * the date the current price data was collected so pages can show a real
 * "prices checked on <date>" line instead of indefinite "refreshed weekly"
 * wording. Update this whenever compounds.json is re-scraped.
 */
export const PRICE_DATA_DATE = "2026-12-23";

/** Human-readable label, e.g. "Prices checked 21 Dec 2026". */
export function priceDataLabel(): string {
  const d = new Date(PRICE_DATA_DATE + "T00:00:00Z");
  const months = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
  ];
  return `Prices checked ${d.getUTCDate()} ${months[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}
