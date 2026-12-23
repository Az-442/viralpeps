import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// POST /api/vendors/register — captures a "List Your Business" supplier registration.
//
// No database (VP Postgres is over quota / outages are a real risk). Instead the
// submission is appended to `vendor-registrations/index.json` in this site's own
// GitHub repo — the same durable, owner-readable pattern used for subscribers,
// affiliate requests and signed agreements. A Hermes cron reads that file and
// alerts Azar on Telegram, so nothing lives only in an email inbox.
//
// A best-effort email notification is still attempted when RESEND_API_KEY is
// present, but a missing/failed email must NOT lose the submission: the repo
// write is the record of truth.

const REPO = "Az-442/viralpeps";
const LIST_PATH = "vendor-registrations/index.json";

type Registration = {
  submittedAt: string;
  businessName: string;
  website: string;
  email: string;
  country: string;
  categories: string;
  moq?: string;
  coas?: string;
  description?: string;
  ip?: string;
};

function esc(s: string): string {
  return String(s || "").replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!)
  );
}

async function getCurrentList(token: string): Promise<{ list: Registration[]; sha?: string } | { ok: false; error: string }> {
  const res = await fetch(`https://api.github.com/repos/${REPO}/contents/${LIST_PATH}`, {
    headers: { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json" },
    cache: "no-store",
  });
  if (res.status === 404) return { list: [] };
  if (!res.ok) return { ok: false, error: `list read failed (${res.status})` };
  const data = await res.json();
  const content = Buffer.from(data.content || "", "base64").toString("utf8");
  try {
    const arr = JSON.parse(content);
    return { list: Array.isArray(arr) ? (arr as Registration[]) : [], sha: data.sha };
  } catch {
    return { list: [], sha: data.sha };
  }
}

async function putList(token: string, list: Registration[], sha: string | undefined): Promise<boolean> {
  const body: Record<string, unknown> = {
    message: `vendor registration: ${list[list.length - 1]?.businessName || "new supplier"}`,
    content: Buffer.from(JSON.stringify(list, null, 2)).toString("base64"),
  };
  if (sha) body.sha = sha;
  const put = await fetch(`https://api.github.com/repos/${REPO}/contents/${LIST_PATH}`, {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/vnd.github+json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });
  return put.ok;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const businessName = String(body?.businessName || "").trim();
    const website = String(body?.website || "").trim();
    const email = String(body?.email || "").trim().toLowerCase();
    const country = String(body?.country || "").trim();
    const categories = Array.isArray(body?.categories) ? body.categories.join(", ") : String(body?.categories || "");

    if (!businessName || !website || !email || !country) {
      return NextResponse.json({ ok: false, error: "Missing required fields" }, { status: 400 });
    }

    const record: Registration = {
      submittedAt: new Date().toISOString(),
      businessName,
      website,
      email,
      country,
      categories,
      moq: String(body?.moq || ""),
      coas: String(body?.coas || ""),
      description: String(body?.description || ""),
      ip: request.headers.get("cf-connecting-ip") || request.headers.get("x-forwarded-for") || "",
    };

    // Durable record: append to the repo file. Never let a failed email lose it.
    const token = process.env.GITHUB_TOKEN || "";
    let stored = false;
    let storeError = "";
    if (!token) {
      storeError = "GITHUB_TOKEN not set";
    } else {
      const cur = await getCurrentList(token);
      if ("ok" in cur) {
        storeError = cur.error;
      } else {
        const list = [...cur.list, record];
        stored = await putList(token, list, cur.sha);
        if (!stored) storeError = "list write failed";
      }
    }

    // Best-effort email notification (optional; never blocks the response outcome).
    const apiKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.NOTIFY_EMAIL || "info@viralpeps.co.uk";
    if (apiKey) {
      const html = `
        <div style="font-family:Arial,sans-serif;max-width:640px;margin:0 auto;padding:24px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;">
          <div style="font-size:20px;font-weight:bold;color:#0b1a2e;margin-bottom:8px;">New Vendor Registration — List Your Business</div>
          <p style="color:#475569;font-size:14px;margin-bottom:20px;">A wholesale/vendor application was submitted on ViralPeps.</p>
          <table style="width:100%;border-collapse:collapse;font-size:14px;">
            <tr><td style="padding:8px 0;color:#64748b;width:180px;vertical-align:top;"><strong>Business name</strong></td><td style="padding:8px 0;color:#0f172a;">${esc(businessName)}</td></tr>
            <tr><td style="padding:8px 0;color:#64748b;vertical-align:top;"><strong>Website</strong></td><td style="padding:8px 0;color:#0f172a;"><a href="${esc(website)}" style="color:#2563eb;">${esc(website)}</a></td></tr>
            <tr><td style="padding:8px 0;color:#64748b;vertical-align:top;"><strong>Contact email</strong></td><td style="padding:8px 0;color:#0f172a;">${esc(email)}</td></tr>
            <tr><td style="padding:8px 0;color:#64748b;vertical-align:top;"><strong>Country</strong></td><td style="padding:8px 0;color:#0f172a;">${esc(country)}</td></tr>
            <tr><td style="padding:8px 0;color:#64748b;vertical-align:top;"><strong>Categories</strong></td><td style="padding:8px 0;color:#0f172a;">${esc(categories)}</td></tr>
            ${record.moq ? `<tr><td style="padding:8px 0;color:#64748b;vertical-align:top;"><strong>Min order</strong></td><td style="padding:8px 0;color:#0f172a;">${esc(record.moq)}</td></tr>` : ""}
            ${record.coas ? `<tr><td style="padding:8px 0;color:#64748b;vertical-align:top;"><strong>Lab COAs</strong></td><td style="padding:8px 0;color:#0f172a;">${esc(record.coas)}</td></tr>` : ""}
            ${record.description ? `<tr><td style="padding:8px 0;color:#64748b;vertical-align:top;"><strong>Overview</strong></td><td style="padding:8px 0;color:#0f172a;white-space:pre-wrap;">${esc(record.description)}</td></tr>` : ""}
          </table>
          <p style="color:#94a3b8;font-size:12px;margin-top:24px;">Sent automatically from ViralPeps (viralpeps.co.uk) — vendor registration form.</p>
        </div>
      `;
      try {
        await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
          body: JSON.stringify({
            from: process.env.NOTIFY_FROM || "ViralPeps <onboarding@viralpeps.co.uk>",
            to: [toEmail],
            subject: `New Vendor Registration — ${businessName}`,
            html,
          }),
        });
      } catch {
        /* email is best-effort only */
      }
    }

    if (!stored) {
      console.error("[vendors/register] store failed:", storeError);
      return NextResponse.json({ ok: false, error: "Could not save submission" }, { status: 500 });
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[vendors/register] error", err);
    return NextResponse.json({ ok: false, error: "server error" }, { status: 500 });
  }
}
