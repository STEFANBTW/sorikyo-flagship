import { NextResponse } from "next/server"
import { Resend } from "resend"
import { WelcomeEmail } from "@/components/emails/WelcomeEmail"
import { checkRateLimit } from "@/lib/ratelimit"

const resend = new Resend(process.env.RESEND_API_KEY || "re_placeholder")

export async function POST(req: Request) {
  try {
    const { email, name, projectType, template } = await req.json()

    // Basic security check: Validate origin
    const origin = req.headers.get("origin")
    const allowedOrigin = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
    if (origin && !origin.includes(allowedOrigin.replace(/^https?:\/\//, ''))) {
      return NextResponse.json({ error: "Unauthorized origin" }, { status: 403 })
    }

    const ip = req.headers.get("x-forwarded-for") || req.headers.get("x-real-ip") || "unknown";
    const rateLimit = checkRateLimit(ip, 5, 10 * 60 * 1000);
    if (!rateLimit.success) {
      return NextResponse.json({ error: "Rate limit exceeded" }, { status: 429 });
    }

    if (!email) {
      return NextResponse.json({ error: "Email is required" }, { status: 400 })
    }

    let EmailComponent
    let subject

    switch (template) {
      case "welcome":
        EmailComponent = WelcomeEmail({ clientName: name, projectType })
        subject = "Welcome to SoriKyo Systems"
        break
      default:
        return NextResponse.json({ error: "Invalid template specified" }, { status: 400 })
    }

    const data = await resend.emails.send({
      from: "SoriKyo Systems <onboarding@sorikyo.com>",
      to: [email],
      subject,
      react: EmailComponent,
    })

    return NextResponse.json(data)
  } catch (error) {
    return NextResponse.json({ error: "Failed to send email" }, { status: 500 })
  }
}
