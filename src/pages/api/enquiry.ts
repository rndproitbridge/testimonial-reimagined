import type { APIRoute } from "astro";
import { BACKGROUNDS } from "../../data/enquiry";

export const prerender = false;

const WINDOW = 10 * 60_000;
const LIMIT = 5;
const hits = new Map<string, number[]>();

const reply = (status: number, body: object) => new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json", "cache-control": "no-store" } });

function limited(ip: string) {
  const now = Date.now();
  for (const [key, times] of hits) if (now - times[times.length - 1] > WINDOW) hits.delete(key);
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW);
  if (recent.length >= LIMIT) return true;
  hits.set(ip, [...recent, now]);
  return false;
}

export const POST: APIRoute = async ({ request, clientAddress }) => {
  if (!request.headers.get("content-type")?.includes("application/json")) return reply(415, { error: "Send JSON." });
  const raw = await request.text();
  if (raw.length > 4000) return reply(413, { error: "That is too long." });

  let data: Record<string, unknown>;
  try {
    data = Object(JSON.parse(raw));
  } catch {
    return reply(400, { error: "Send valid JSON." });
  }
  if (data.website) return reply(200, { ok: true }); // Hidden field, only bots fill it in.

  const text = (key: string, max: number) => String(data[key] ?? "").trim().slice(0, max);
  const name = text("name", 100);
  const email = text("email", 160);
  const phone = text("phone", 20);
  const background = BACKGROUNDS.find((b) => b === data.background) ?? "";
  if (name.length < 2) return reply(422, { field: "name", error: "Please enter your name." });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return reply(422, { field: "email", error: "Please enter a valid email." });
  if (phone.replace(/\D/g, "").length < 10) return reply(422, { field: "phone", error: "Please enter a valid 10-digit phone number." });

  const ip = (process.env.TRUST_PROXY === "1" && request.headers.get("x-real-ip")) || clientAddress;
  if (limited(ip)) return reply(429, { error: "Too many requests. Please try again in a few minutes." });

  const url = process.env.ENQUIRY_WEBHOOK_URL;
  if (!url) {
    console.error("Enquiry not delivered: ENQUIRY_WEBHOOK_URL is not set.");
    return reply(503, { error: "undelivered" });
  }
  try {
    const sent = await fetch(url, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ name, email, phone, background, page: "success-stories", submittedAt: new Date().toISOString() }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!sent.ok) throw new Error(`webhook answered ${sent.status}`);
  } catch (error) {
    console.error("Enquiry not delivered:", error instanceof Error ? error.message : error);
    return reply(502, { error: "undelivered" });
  }
  return reply(200, { ok: true });
};
