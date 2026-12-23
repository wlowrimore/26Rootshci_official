import { NextResponse } from "next/server";

// Build-list signup endpoint.
//
// Pick ONE provider and set its env vars in Vercel
// (Project -> Settings -> Environment Variables), then redeploy:
//
//   Buttondown:  BUTTONDOWN_API_KEY
//   Mailchimp:   MAILCHIMP_API_KEY, MAILCHIMP_LIST_ID, MAILCHIMP_SERVER_PREFIX (e.g. us21)
//   Resend:      RESEND_API_KEY, RESEND_AUDIENCE_ID
//
// If none are set, signups are logged server-side only (dev fallback).

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

async function subscribeButtondown(email) {
  const res = await fetch("https://api.buttondown.email/v1/subscribers", {
    method: "POST",
    headers: {
      Authorization: `Token ${process.env.BUTTONDOWN_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email_address: email }),
  });
  // 201 created, or already-subscribed responses are fine for our purposes
  if (res.ok || res.status === 400) return true;
  throw new Error(`Buttondown responded ${res.status}`);
}

async function subscribeMailchimp(email) {
  const dc = process.env.MAILCHIMP_SERVER_PREFIX;
  const listId = process.env.MAILCHIMP_LIST_ID;
  const res = await fetch(
    `https://${dc}.api.mailchimp.com/3.0/lists/${listId}/members`,
    {
      method: "POST",
      headers: {
        Authorization: `Basic ${Buffer.from(
          `anystring:${process.env.MAILCHIMP_API_KEY}`
        ).toString("base64")}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email_address: email, status: "subscribed" }),
    }
  );
  if (res.ok) return true;
  const data = await res.json().catch(() => ({}));
  if (data.title === "Member Exists") return true;
  throw new Error(`Mailchimp responded ${res.status}`);
}

async function subscribeResend(email) {
  const res = await fetch(
    `https://api.resend.com/audiences/${process.env.RESEND_AUDIENCE_ID}/contacts`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, unsubscribed: false }),
    }
  );
  if (res.ok) return true;
  throw new Error(`Resend responded ${res.status}`);
}

export async function POST(request) {
  let email;
  try {
    ({ email } = await request.json());
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  email = typeof email === "string" ? email.trim().toLowerCase() : "";
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json(
      { error: "That email doesn't look right — mind checking it?" },
      { status: 400 }
    );
  }

  try {
    if (process.env.BUTTONDOWN_API_KEY) {
      await subscribeButtondown(email);
    } else if (
      process.env.MAILCHIMP_API_KEY &&
      process.env.MAILCHIMP_LIST_ID &&
      process.env.MAILCHIMP_SERVER_PREFIX
    ) {
      await subscribeMailchimp(email);
    } else if (process.env.RESEND_API_KEY && process.env.RESEND_AUDIENCE_ID) {
      await subscribeResend(email);
    } else {
      // No provider configured yet — log so nothing is silently lost in dev.
      console.log(`[build-list] signup (no provider configured): ${email}`);
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[build-list] subscribe failed:", err);
    return NextResponse.json(
      { error: "Something hiccuped on our end. Try again in a minute." },
      { status: 502 }
    );
  }
}
