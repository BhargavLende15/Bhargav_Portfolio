import { createHash } from "node:crypto";
import { clearDuplicate, isDuplicate, rateLimit } from "@/lib/rate-limit";
import { escapeHtml } from "@/lib/utils";
import { contactSchema } from "@/lib/validations";
import { Resend } from "resend";
import { z } from "zod";

function clientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  const ip = forwarded?.split(",")[0]?.trim() || "unknown";
  return ip;
}

function notConfigured() {
  return Response.json(
    {
      ok: false,
      error:
        "Email delivery is not configured yet. Add RESEND_API_KEY and CONTACT_EMAIL on the server.",
    },
    { status: 503 },
  );
}

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Send a valid JSON body." }, { status: 400 });
  }

  if (!body || typeof body !== "object") {
    return Response.json({ ok: false, error: "Send a valid JSON body." }, { status: 400 });
  }

  const company = "company" in body && typeof body.company === "string" ? body.company : "";

  if (company.trim().length > 0) {
    return Response.json({ ok: true });
  }

  const parsed = contactSchema.safeParse(body);

  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};

    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");

      if (!fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }

    return Response.json(
      { ok: false, error: "Please check the form and try again.", fieldErrors },
      { status: 400 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  const contactEmail = process.env.CONTACT_EMAIL?.trim() ?? "";
  const from = process.env.RESEND_FROM_EMAIL?.trim() || "Portfolio Contact <onboarding@resend.dev>";

  if (!apiKey || !z.string().email().safeParse(contactEmail).success) {
    return notConfigured();
  }

  const limit = rateLimit(clientKey(request));

  if (!limit.ok) {
    return Response.json(
      { ok: false, error: "Too many messages from this network. Please wait and try again." },
      {
        status: 429,
        headers: { "Retry-After": String(limit.retryAfter) },
      },
    );
  }

  const { name, email, message } = parsed.data;
  const fingerprint = createHash("sha256")
    .update(`${name.toLowerCase()}|${email.toLowerCase()}|${message.toLowerCase()}`)
    .digest("hex");

  if (isDuplicate(fingerprint)) {
    return Response.json(
      { ok: false, error: "This message was already sent. Change it if you want to send another." },
      { status: 409 },
    );
  }

  const submittedAt = new Date().toISOString();
  const text = [
    "New portfolio message",
    "",
    `Name: ${name}`,
    `Email: ${email}`,
    `Submitted: ${submittedAt}`,
    "",
    "Message:",
    message,
  ].join("\n");

  const html = `
    <h1>New portfolio message</h1>
    <p><strong>Name:</strong> ${escapeHtml(name)}</p>
    <p><strong>Email:</strong> ${escapeHtml(email)}</p>
    <p><strong>Submitted:</strong> ${escapeHtml(submittedAt)}</p>
    <p><strong>Message:</strong></p>
    <p>${escapeHtml(message).replaceAll("\n", "<br />")}</p>
  `;

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from,
      to: [contactEmail],
      replyTo: email,
      subject: `Portfolio inquiry from ${name}`,
      text,
      html,
    });

    if (error) {
      clearDuplicate(fingerprint);
      console.error("Resend rejected the contact email.", error);
      return Response.json(
        { ok: false, error: "The message could not be delivered. Check the Resend configuration." },
        { status: 502 },
      );
    }
  } catch (error) {
    clearDuplicate(fingerprint);
    console.error("Contact email failed.", error);
    return Response.json(
      { ok: false, error: "The message could not be delivered. Try again in a moment." },
      { status: 500 },
    );
  }

  return Response.json({ ok: true });
}
