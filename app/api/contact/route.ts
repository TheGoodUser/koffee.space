import { NextResponse } from "next/server";

const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const WINDOW_MS = 60 * 1000;
const MAX_REQUESTS = 5;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }
  if (entry.count >= MAX_REQUESTS) {
    return true;
  }
  entry.count += 1;
  return false;
}

export async function POST(request: Request) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      "unknown";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: "Too many requests. Please wait a minute and try again." },
        { status: 429 }
      );
    }

    const body = await request.json();
    const {
      name,
      contact,
      needs,
      details,
      budget,
      timeline,
      source,
      referrer,
      companyWebsite,
    } = body;

    // Honeypot check
    if (companyWebsite) {
      return NextResponse.json({ ok: true });
    }

    if (!name || typeof name !== "string" || !name.trim()) {
      return NextResponse.json(
        { error: "Please enter your name." },
        { status: 400 }
      );
    }
    if (!contact || typeof contact !== "string" || !contact.trim()) {
      return NextResponse.json(
        { error: "Please enter your email or WhatsApp number." },
        { status: 400 }
      );
    }
    if (!details || typeof details !== "string" || !details.trim()) {
      return NextResponse.json(
        { error: "Please tell me a few sentences about your project." },
        { status: 400 }
      );
    }

    const needsText =
      Array.isArray(needs) && needs.length ? needs.join(", ") : "Not specified";

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;
    const privateKey = process.env.EMAILJS_PRIVATE_KEY;

    if (serviceId && templateId && publicKey) {
      const emailJsRes = await fetch(
        "https://api.emailjs.com/api/v1.0/email/send",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            service_id: serviceId,
            template_id: templateId,
            user_id: publicKey,
            ...(privateKey ? { accessToken: privateKey } : {}),
            template_params: {
              from_name: name.trim(),
              contact: contact.trim(),
              needs: needsText,
              budget: budget || "Not sure yet",
              timeline: timeline || "No fixed date",
              source: source || "Not specified",
              referrer: referrer || "None",
              message: details.trim(),
              to_email: "hello@koffee.space",
            },
          }),
        }
      );

      if (!emailJsRes.ok) {
        const errText = await emailJsRes.text();
        console.error("[EmailJS Error]", errText);
        return NextResponse.json(
          { error: "Could not send your brief right now. Please try WhatsApp." },
          { status: 502 }
        );
      }
    } else {
      console.log("[Koffee Space Brief Submission — EmailJS not configured]", {
        name: name.trim(),
        contact: contact.trim(),
        needs: needsText,
        budget,
        timeline,
        source,
        referrer,
        details: details.trim(),
      });
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Could not process your request. Please try again." },
      { status: 500 }
    );
  }
}
