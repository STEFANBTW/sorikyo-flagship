import { NextResponse } from "next/server"
import { Resend } from "resend"
import { WelcomeEmail } from "@/components/emails/WelcomeEmail"

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(req: Request) {
  try {
    const { email, name, projectType, template } = await req.json()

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
