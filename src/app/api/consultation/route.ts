import { NextResponse, type NextRequest } from "next/server";
import { consultationSchema } from "@/lib/schemas/consultation";
import { isMailerConfigured, sendNotification } from "@/lib/mailer";

// Simple per-instance rate limit: 5 requests / 10 minutes per IP.
// For multi-instance production traffic, replace with a shared store.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;
const hits = new Map<string, number[]>();

function isRateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_REQUESTS;
}

const procedureLabels: Record<string, string> = {
  blepharoplasty: "Blepharoplasty",
  rhinoplasty: "Rhinoplasty",
  otoplasty: "Otoplasty",
  other: "Other / not sure",
};

export async function POST(request: NextRequest) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (isRateLimited(ip)) {
    return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  const locale =
    typeof body === "object" && body !== null && "locale" in body && typeof body.locale === "string"
      ? body.locale.slice(0, 5)
      : "hy";

  const parsed = consultationSchema.safeParse(body);
  if (!parsed.success) {
    // A filled honeypot fails validation too; respond the same way to bots.
    return NextResponse.json(
      { ok: false, error: "validation", issues: parsed.error.issues.map((i) => ({ path: i.path, message: i.message })) },
      { status: 400 },
    );
  }

  if (!isMailerConfigured()) {
    return NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 });
  }

  const data = parsed.data;
  const text = [
    "New consultation request",
    "",
    `Name: ${data.name}`,
    `Phone: ${data.phone}`,
    `Email: ${data.email || "—"}`,
    `Procedure: ${procedureLabels[data.procedure] ?? data.procedure}`,
    `Preferred contact: ${data.contactMethod}`,
    `Site language: ${locale}`,
    "",
    "Message:",
    data.message || "—",
  ].join("\n");

  try {
    await sendNotification({
      subject: `Consultation request — ${data.name}`,
      text,
      replyTo: data.email || undefined,
    });
  } catch (error) {
    console.error("[consultation] email delivery failed", error instanceof Error ? error.message : error);
    return NextResponse.json({ ok: false, error: "delivery_failed" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
