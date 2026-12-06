export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate");
  res.setHeader("Access-Control-Allow-Origin", "*");

  if (req.method === "POST") {
    let received = 0;
    for await (const chunk of req) {
      received += chunk.length;
    }
    return res.status(200).json({ ok: true, received });
  }

  const rawBytes = Number(req.query?.bytes ?? 0);
  const bytes = Math.max(0, Math.min(4 * 1024 * 1024, Number.isFinite(rawBytes) ? rawBytes : 0));

  if (bytes === 0) {
    return res.status(200).json({ ok: true, ts: Date.now() });
  }

  res.setHeader("Content-Type", "application/octet-stream");
  res.setHeader("Content-Length", String(bytes));
  const buf = Buffer.allocUnsafe(bytes);
  return res.status(200).send(buf);
}
