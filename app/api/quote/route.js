import { NextResponse } from "next/server";

// ─────────────────────────────────────────────────────────────
// Quote form handler.
//
// Right now this just logs the lead and returns success, so the
// form works out of the box. To actually RECEIVE leads by email,
// pick ONE option below and uncomment it:
//
//  OPTION A — Resend (recommended, free tier):
//    1. npm install resend
//    2. Add RESEND_API_KEY to your Vercel env vars
//    3. Uncomment the Resend block.
//
//  OPTION B — Formspree / Web3Forms (no backend code):
//    Skip this file entirely and point the form's fetch() in
//    components/QuoteForm.js at your Formspree endpoint URL.
// ─────────────────────────────────────────────────────────────

export async function POST(req) {
  try {
    const data = await req.json();

    // Basic guard
    if (!data.firstName || !data.phone) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    // Lead shows up in your Vercel deployment logs even before email is wired.
    console.log("NEW LEAD:", JSON.stringify(data, null, 2));

    /* ── OPTION A: Resend ──────────────────────────────────────
    const { Resend } = await import("resend");
    const resend = new Resend(process.env.RESEND_API_KEY);
    await resend.emails.send({
      from: "Website Lead <leads@espinozadrywallpainting.com>",
      to: "info@espinozadrywallpainting.com",
      subject: `New quote request — ${data.firstName} ${data.lastName || ""}`,
      text: Object.entries(data).map(([k, v]) => `${k}: ${v}`).join("\n"),
    });
    ──────────────────────────────────────────────────────────── */

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Quote handler error:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
