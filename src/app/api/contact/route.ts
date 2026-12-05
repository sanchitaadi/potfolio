import { NextResponse } from "next/server";
import { profile } from "@/data/portfolio";
import { validateContact, type ContactPayload } from "@/lib/contact";

export async function POST(request: Request) {
  let body: Partial<ContactPayload>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request payload." }, { status: 400 });
  }

  // Honeypot check — silently ignore automated bot submissions.
  if (typeof body.company === "string" && body.company.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const fields = {
    name: typeof body.name === "string" ? body.name.trim() : "",
    email: typeof body.email === "string" ? body.email.trim() : "",
    subject: typeof body.subject === "string" ? body.subject.trim() : "",
    message: typeof body.message === "string" ? body.message.trim() : "",
  };

  const errors = validateContact(fields);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json(
      { ok: false, error: "Please check the highlighted fields.", errors },
      { status: 400 },
    );
  }

  const toEmail = process.env.CONTACT_TO_EMAIL || profile.email;

  // 1) Resend API delivery
  const resendKey = process.env.RESEND_API_KEY;
  if (resendKey) {
    const fromEmail = process.env.CONTACT_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>";
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: fields.email,
          subject: `[Portfolio] ${fields.subject}`,
          text: `From: ${fields.name} <${fields.email}>\n\n${fields.message}`,
        }),
      });

      if (!res.ok) {
        return NextResponse.json(
          { ok: false, error: "Unable to send your message right now. Please try again or email directly." },
          { status: 502 },
        );
      }

      return NextResponse.json({ ok: true });
    } catch {
      return NextResponse.json(
        { ok: false, error: "Network error while delivering message. Please email directly." },
        { status: 502 },
      );
    }
  }

  // 2) Formspree / generic JSON webhook delivery
  const webhookUrl = process.env.FORMSPREE_ENDPOINT || process.env.CONTACT_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      const res = await fetch(webhookUrl, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: fields.name,
          email: fields.email,
          subject: fields.subject,
          message: fields.message,
        }),
      });

      if (!res.ok) {
        return NextResponse.json(
          { ok: false, error: "Unable to send your message right now. Please email directly." },
          { status: 502 },
        );
      }

      return NextResponse.json({ ok: true });
    } catch {
      return NextResponse.json(
        { ok: false, error: "Network error while delivering message. Please email directly." },
        { status: 502 },
      );
    }
  }

  // No delivery service configured — never fake a success response.
  return NextResponse.json(
    {
      ok: false,
      configured: false,
      error: `Message delivery is not configured on this server yet. Please email ${toEmail} directly.`,
    },
    { status: 503 },
  );
}
