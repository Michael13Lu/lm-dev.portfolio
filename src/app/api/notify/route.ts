import { NextResponse } from "next/server";
import { siteConfig } from "@/config/site";

/**
 * Sends a WhatsApp copy of a contact-form enquiry to the site owner via CallMeBot.
 * The email copy goes through Web3Forms from the browser; this route only adds the
 * WhatsApp ping, so a failure here never loses the enquiry.
 *
 * Env (Vercel → Project → Settings → Environment Variables):
 *   CALLMEBOT_PHONE   owner's WhatsApp number with country code, e.g. +972547323490
 *   CALLMEBOT_APIKEY  key the CallMeBot bot sent on activation
 */
export const runtime = "nodejs";

const LIMITS = { name: 100, email: 200, budget: 60, message: 1500 };

// Light in-memory throttle per IP (per server instance): enough to stop casual abuse.
const recent = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 3;

function throttled(ip: string) {
  const now = Date.now();
  const hits = (recent.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  hits.push(now);
  recent.set(ip, hits);
  return hits.length > MAX_PER_WINDOW;
}

function clean(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function POST(req: Request) {
  const phone = process.env.CALLMEBOT_PHONE;
  const apikey = process.env.CALLMEBOT_APIKEY;
  if (!phone || !apikey) {
    // Names only, never values: tells the owner which variable Vercel is missing.
    const missing = [!phone && "CALLMEBOT_PHONE", !apikey && "CALLMEBOT_APIKEY"].filter(Boolean);
    return NextResponse.json({ ok: false, reason: "not-configured", missing }, { status: 503 });
  }

  // Only accept calls from this site's own pages.
  const origin = req.headers.get("origin") ?? "";
  const allowed = [siteConfig.url, "http://localhost:3000", "http://localhost:3100"];
  const host = req.headers.get("host");
  let originHost = "";
  try {
    originHost = origin ? new URL(origin).host : "";
  } catch {}
  if (origin && !allowed.includes(origin) && (!host || originHost !== host)) {
    return NextResponse.json({ ok: false }, { status: 403 });
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (throttled(ip)) {
    return NextResponse.json({ ok: false, reason: "rate-limited" }, { status: 429 });
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  if (body.botcheck) return NextResponse.json({ ok: true });

  const name = clean(body.name, LIMITS.name);
  const email = clean(body.email, LIMITS.email);
  const budget = clean(body.budget, LIMITS.budget) || "Not specified";
  const message = clean(body.message, LIMITS.message);
  if (!name || !email || !message) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const text = [
    "*New enquiry from your website*",
    "",
    `*Name:* ${name}`,
    `*Email:* ${email}`,
    `*Budget:* ${budget}`,
    "",
    message,
  ].join("\n");

  const url =
    "https://api.callmebot.com/whatsapp.php?" +
    new URLSearchParams({ phone, text, apikey }).toString();

  try {
    const res = await fetch(url, { cache: "no-store", signal: AbortSignal.timeout(15000) });
    const reply = await res.text();
    const ok = res.ok && !/error|invalid|not allowed/i.test(reply);
    return NextResponse.json({ ok }, { status: ok ? 200 : 502 });
  } catch {
    return NextResponse.json({ ok: false }, { status: 502 });
  }
}
