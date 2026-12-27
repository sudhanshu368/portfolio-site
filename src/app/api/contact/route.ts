import { NextResponse } from "next/server";

const ALLOWED_ENQUIRY_TYPES = new Set([
  "Mobile App Development",
  "Website Development",
  "E-commerce Application",
  "ERP / CRM Software",
  "Custom Software Development",
  "Game Development",
  "AI Automation",
  "Software Consultation",
  "Existing App / Software Query",
  "Job / Recruitment Enquiry",
  "Other",
]);

const EMAIL_PATTERN = /^[^\s@<>()[\]\\,;:\s@"]+@(?:[a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}$/;

// Simple in-memory cooldown map keyed by normalized email to curb duplicate bursts
const recentSubmissions = new Map<string, number>();
const COOLDOWN_MS = 20_000;

interface ContactPayload {
  fullName?: unknown;
  email?: unknown;
  phone?: unknown;
  company?: unknown;
  enquiryType?: unknown;
  budget?: unknown;
  projectDescription?: unknown;
  companyWebsite?: unknown; // honeypot
  formStartedAt?: unknown;
}

function cleanSingleLine(val: unknown, maxLen: number): string {
  if (typeof val !== "string") return "";
  return val.replace(/[\r\n]+/g, " ").trim().slice(0, maxLen);
}

function cleanMultiline(val: unknown, maxLen: number): string {
  if (typeof val !== "string") return "";
  return val.trim().slice(0, maxLen);
}

function escapeHtml(text: string): string {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

async function sendResendEmail(
  apiKey: string,
  payload: {
    from: string;
    to: string[];
    subject: string;
    reply_to?: string;
    html: string;
    text: string;
  }
) {
  for (let attempt = 0; attempt < 2; attempt += 1) {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
      cache: "no-store",
    });

    if (response.ok) {
      return response.json();
    }

    if ((response.status === 429 || response.status >= 500) && attempt === 0) {
      await new Promise((r) => setTimeout(r, 700));
      continue;
    }

    let providerMessage = "";
    try {
      const errBody = (await response.json()) as { message?: string };
      providerMessage = errBody?.message ?? "";
    } catch {
      providerMessage = "";
    }
    throw new Error(
      `Resend HTTP ${response.status}${providerMessage ? `: ${providerMessage}` : ""}`
    );
  }
}

export async function POST(request: Request) {
  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload format." },
      { status: 400 }
    );
  }

  // Honeypot field — silently accept without dispatching email
  if (typeof body.companyWebsite === "string" && body.companyWebsite.trim().length > 0) {
    return NextResponse.json(
      { ok: true, message: "Your project enquiry has been received." },
      { status: 200 }
    );
  }

  // Reject instant automated submissions (< 1.2s after mount) if timestamp sent
  if (typeof body.formStartedAt === "number" && body.formStartedAt > 0) {
    const elapsed = Date.now() - body.formStartedAt;
    if (elapsed >= 0 && elapsed < 1200) {
      return NextResponse.json(
        { error: "Please take a moment before submitting the enquiry." },
        { status: 400 }
      );
    }
  }

  const fullName = cleanSingleLine(body.fullName, 100);
  const email = cleanSingleLine(body.email, 180).toLowerCase();
  const phone = cleanSingleLine(body.phone, 32);
  const company = cleanSingleLine(body.company, 120);
  const enquiryType = cleanSingleLine(body.enquiryType, 80);
  const budget = cleanSingleLine(body.budget, 64);
  const projectDescription = cleanMultiline(body.projectDescription, 3000);

  if (fullName.length < 2) {
    return NextResponse.json(
      { error: "Please enter your full name (at least 2 characters)." },
      { status: 400 }
    );
  }

  if (!EMAIL_PATTERN.test(email)) {
    return NextResponse.json(
      { error: "Please provide a valid email address." },
      { status: 400 }
    );
  }

  if (!ALLOWED_ENQUIRY_TYPES.has(enquiryType)) {
    return NextResponse.json(
      { error: "Please select a valid enquiry category." },
      { status: 400 }
    );
  }

  if (projectDescription.length < 15) {
    return NextResponse.json(
      {
        error:
          "Please include at least 15 characters describing your app or software requirements.",
      },
      { status: 400 }
    );
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  const toEmail = process.env.CONTACT_TO_EMAIL?.trim();
  const fromEmail = process.env.CONTACT_FROM_EMAIL?.trim();

  if (!apiKey || !toEmail || !fromEmail) {
    return NextResponse.json(
      {
        error:
          "Email delivery is not configured yet on this server. Please use the direct email link below while environment credentials are set up.",
      },
      { status: 503 }
    );
  }

  // Cooldown anti-duplicate check
  const now = Date.now();
  const lastAt = recentSubmissions.get(email);
  if (lastAt && now - lastAt < COOLDOWN_MS) {
    return NextResponse.json(
      {
        error:
          "An enquiry from this email was just submitted. Please wait a few seconds before sending another.",
      },
      { status: 429 }
    );
  }
  recentSubmissions.set(email, now);
  if (recentSubmissions.size > 200) {
    for (const [k, ts] of recentSubmissions.entries()) {
      if (now - ts > COOLDOWN_MS * 3) recentSubmissions.delete(k);
    }
  }

  const textLines = [
    `New Portfolio Project Enquiry — ${enquiryType}`,
    "",
    `Full Name: ${fullName}`,
    `Email Address: ${email}`,
    `Phone Number: ${phone || "Not provided"}`,
    `Company / Business: ${company || "Not provided"}`,
    `Enquiry Type: ${enquiryType}`,
    `Project Budget: ${budget || "Not specified"}`,
    "",
    "Project Description:",
    projectDescription,
  ].join("\n");

  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 640px; margin: 0 auto; padding: 24px; background: #090b10; color: #f5f7fa; border-radius: 16px; border: 1px solid #222630;">
      <p style="margin: 0 0 8px; font-size: 12px; letter-spacing: 0.16em; text-transform: uppercase; color: #c8ff00;">
        NEW SOFTWARE / APP ENQUIRY
      </p>
      <h1 style="margin: 0 0 20px; font-size: 22px; color: #ffffff;">
        ${escapeHtml(enquiryType)} — ${escapeHtml(fullName)}
      </h1>
      <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px; font-size: 14px;">
        <tr>
          <td style="padding: 8px 0; color: #9ca5b7; width: 165px;">Full Name</td>
          <td style="padding: 8px 0; color: #f5f7fa; font-weight: 600;">${escapeHtml(fullName)}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; color: #9ca5b7;">Email Address</td>
          <td style="padding: 8px 0; color: #c8ff00;">${escapeHtml(email)}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; color: #9ca5b7;">Phone</td>
          <td style="padding: 8px 0; color: #f5f7fa;">${escapeHtml(phone || "Not provided")}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; color: #9ca5b7;">Company / Business</td>
          <td style="padding: 8px 0; color: #f5f7fa;">${escapeHtml(company || "Not provided")}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; color: #9ca5b7;">Enquiry Category</td>
          <td style="padding: 8px 0; color: #f5f7fa;">${escapeHtml(enquiryType)}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; color: #9ca5b7;">Project Budget</td>
          <td style="padding: 8px 0; color: #f5f7fa;">${escapeHtml(budget || "Not specified")}</td>
        </tr>
      </table>
      <div style="padding: 16px; background: #11151d; border-radius: 12px; border: 1px solid #262c38;">
        <p style="margin: 0 0 8px; font-size: 12px; letter-spacing: 0.14em; text-transform: uppercase; color: #c8ff00;">
          Project Scope & Description
        </p>
        <p style="margin: 0; font-size: 14px; line-height: 1.65; color: #d4dbe8; white-space: pre-wrap;">${escapeHtml(projectDescription)}</p>
      </div>
    </div>
  `;

  try {
    await sendResendEmail(apiKey, {
      from: fromEmail,
      to: [toEmail],
      subject: `[Portfolio Enquiry] ${enquiryType} — ${fullName}`,
      reply_to: email,
      html,
      text: textLines,
    });
  } catch (err) {
    recentSubmissions.delete(email);
    const errText = err instanceof Error ? err.message : "";
    const isSenderRestriction =
      errText.includes("verify a domain") ||
      errText.includes("testing emails") ||
      errText.includes("403");

    return NextResponse.json(
      {
        error: isSenderRestriction
          ? "Sender domain verification is required in Resend before delivering live enquiries. Please email directly while the custom domain is being verified."
          : "Unable to send your enquiry right now. Please try again or reach out directly by email.",
      },
      { status: 502 }
    );
  }

  // Send visitor confirmation only when a custom verified sender domain is configured
  const isResendSandboxFrom = fromEmail.toLowerCase().includes("onboarding@resend.dev");
  let confirmationSent = false;
  if (!isResendSandboxFrom) {
    try {
      await sendResendEmail(apiKey, {
        from: fromEmail,
        to: [email],
        subject: `Enquiry Received — ${enquiryType} | Sudhanshu Shekhar`,
        text: `Hi ${fullName},\n\nThank you for reaching out regarding ${enquiryType}. Your enquiry has been delivered cleanly and I will review your scope details soon.\n\nBest regards,\nSudhanshu Shekhar\nSoftware Engineer`,
        html: `
          <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; background: #090b10; color: #f5f7fa; border-radius: 16px;">
            <p style="margin: 0 0 8px; font-size: 12px; letter-spacing: 0.16em; text-transform: uppercase; color: #c8ff00;">ENQUIRY CONFIRMATION</p>
            <h2 style="margin: 0 0 12px; font-size: 20px; color: #ffffff;">Thank you, ${escapeHtml(fullName)}.</h2>
            <p style="margin: 0 0 16px; font-size: 14px; line-height: 1.6; color: #d4dbe8;">
              Your enquiry regarding <strong>${escapeHtml(enquiryType)}</strong> has been received cleanly. I will review your project requirements and get back to you soon.
            </p>
            <p style="margin: 0; font-size: 13px; color: #9ca5b7;">Sudhanshu Shekhar — Software Engineer · Bengaluru, India</p>
          </div>
        `,
      });
      confirmationSent = true;
    } catch {
      confirmationSent = false;
    }
  }

  return NextResponse.json(
    {
      ok: true,
      confirmationSent,
      message:
        "Thank you! Your project enquiry has been sent cleanly.",
    },
    { status: 200 }
  );
}
