import { NextRequest, NextResponse } from "next/server";
import { sql } from "@vercel/postgres";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const REPO = "Az-442/viralpeps";
const LIST_PATH = "affiliate-requests/log.json";

// POST /api/sellers/reject-affiliate — owner rejects a supplier's affiliate
// join request. Deletes that supplier's entry from the repo log, so it drops
// out of the Join requests tab and the supplier is free to request again.
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const slug = String(body?.slug ?? "").trim().toLowerCase();
    if (!slug) {
      return NextResponse.json({ ok: false, error: "slug required" }, { status: 400 });
    }

    // Stamp the rejection so the supplier's dashboard can show a Rejected state
    // instead of silently falling back to "Join program".
    try {
      await sql`UPDATE sellers SET affiliate_rejected_at = now(), affiliate_joined_at = NULL WHERE slug = ${slug}`;
    } catch (err) {
      console.error("[sellers/reject-affiliate] stamp failed", err);
    }

    const ghToken = process.env.GITHUB_TOKEN;
    if (!ghToken) {
      return NextResponse.json({ ok: false, error: "GITHUB_TOKEN not set" }, { status: 500 });
    }

    const gh = (init?: RequestInit) =>
      fetch(`https://api.github.com/repos/${REPO}/contents/${LIST_PATH}`, {
        ...init,
        headers: {
          Authorization: `Bearer ${ghToken}`,
          Accept: "application/vnd.github+json",
          ...(init?.headers || {}),
        },
      });

    const read = await gh();
    if (read.status === 404) {
      return NextResponse.json({ ok: true });
    }
    if (!read.ok) {
      return NextResponse.json({ ok: false, error: "read failed " + read.status }, { status: 500 });
    }

    const data = await read.json();
    let list: Array<Record<string, unknown>> = [];
    try {
      const parsed = JSON.parse(Buffer.from(data.content || "", "base64").toString("utf8"));
      if (Array.isArray(parsed)) list = parsed;
    } catch {
      list = [];
    }

    const before = list.length;
    list = list.filter((r) => String(r?.slug ?? "").toLowerCase() !== slug);
    if (list.length === before) {
      // Nothing to remove — treat as success so the UI is idempotent.
      return NextResponse.json({ ok: true });
    }

    const put = await gh({
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        message: `reject affiliate request from ${slug}`,
        content: Buffer.from(JSON.stringify(list, null, 2)).toString("base64"),
        sha: data.sha,
      }),
    });

    if (!put.ok && put.status !== 409) {
      return NextResponse.json({ ok: false, error: "write failed " + put.status }, { status: 500 });
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[sellers/reject-affiliate] error", err);
    return NextResponse.json({ ok: false, error: "Internal error" }, { status: 500 });
  }
}
