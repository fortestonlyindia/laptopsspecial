const ALLOWED_ORIGINS = new Set([
  "https://laptopsspecial.com",
  "https://www.laptopsspecial.com",
]);
const MAX_BYTES = 4 * 1024 * 1024;

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate");
  const origin = req.headers?.origin || "";
  if (ALLOWED_ORIGINS.has(origin) || origin.startsWith("http://localhost:") || origin.startsWith("http://127.0.0.1:")) {
    res.setHeader("Access-Control-Allow-Origin", origin);
  } else {
    res.setHeader("Access-Control-Allow-Origin", "https://laptopsspecial.com");
  }

  if (req.method === "POST") {
    let received = 0;
    for await (const chunk of req) {
      received += chunk.length;
      if (received > MAX_BYTES) {
        return res.status(413).json({ ok: false, message: "Payload too large" });
      }
    }
    return res.status(200).json({ ok: true, received });
  }

  if (req.method !== "GET") {
    return res.status(405).json({ ok: false, message: "Method not allowed" });
  }

  const rawBytes = Number(req.query?.bytes ?? 0);
  const bytes = Math.max(0, Math.min(MAX_BYTES, Number.isFinite(rawBytes) ? rawBytes : 0));

  if (bytes === 0) {
    return res.status(200).json({ ok: true, ts: Date.now() });
  }

  res.setHeader("Content-Type", "application/octet-stream");
  res.setHeader("Content-Length", String(bytes));
  const buf = Buffer.allocUnsafe(bytes);
  return res.status(200).send(buf);
}
