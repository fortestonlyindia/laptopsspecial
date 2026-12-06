import { Resend } from "resend";

const ALLOWED_ORIGINS = new Set([
    "https://laptopsspecial.com",
    "https://www.laptopsspecial.com",
]);

const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) =>
        ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]
    );

const cleanHeader = (s, maxLen) =>
    String(s || "").replace(/[\r\n]+/g, " ").trim().slice(0, maxLen);

export default async function handler(req, res) {
    if (req.method !== "POST") {
        return res.status(405).json({ success: false, message: "Method not allowed" });
    }

    const origin = req.headers?.origin || "";
    if (origin && !ALLOWED_ORIGINS.has(origin) && !origin.startsWith("http://localhost:") && !origin.startsWith("http://127.0.0.1:")) {
        return res.status(403).json({ success: false, message: "Forbidden origin" });
    }

    try {
        const { name, email, subject, message, botcheck } = req.body || {};

        if (botcheck) return res.status(200).json({ success: true });

        const cleanName = cleanHeader(name, 100);
        const cleanEmail = cleanHeader(email, 160);
        const cleanSubject = cleanHeader(subject || "New message", 120);
        const cleanMessage = String(message || "").trim().slice(0, 5000);

        if (!cleanName || !cleanEmail || !cleanMessage || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
            return res.status(400).json({ success: false, message: "Invalid input" });
        }

        const resend = new Resend(process.env.RESEND_API_KEY);

        const { error } = await resend.emails.send({
            from: "Laptops Special <noreply@laptopsspecial.com>",
            to: ["contact@laptopsspecial.com"],
            replyTo: cleanEmail,
            subject: `[Contact] ${cleanSubject} - ${cleanName}`.slice(0, 150),
            html: `
                <p><b>Name:</b> ${esc(cleanName)}</p>
                <p><b>Email:</b> ${esc(cleanEmail)}</p>
                <p><b>Topic:</b> ${esc(cleanSubject)}</p>
                <p><b>Message:</b></p>
                <p>${esc(cleanMessage).replace(/\n/g, "<br>")}</p>
            `,
        });

        if (error) {
            return res.status(500).json({ success: false, message: "Failed to send message" });
        }
        return res.status(200).json({ success: true });
    } catch (e) {
        return res.status(500).json({ success: false, message: "Server error" });
    }
}