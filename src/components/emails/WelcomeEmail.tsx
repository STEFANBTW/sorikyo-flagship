import {
  Body,
  Container,
  Head,
  Heading,
  Html,
  Link,
  Preview,
  Section,
  Text,
} from "@react-email/components"
import * as React from "react"

interface WelcomeEmailProps {
  clientName: string
  projectType: string
}

export const WelcomeEmail = ({
  clientName = "Client",
  projectType = "Digital Experience",
}: WelcomeEmailProps) => {
  const previewText = `Welcome to SoriKyo Systems, ${clientName}.`

  return (
    <Html>
      <Head />
      <Preview>{previewText}</Preview>
      <Body style={main}>
        <Container style={container}>
          <Heading style={h1}>Welcome to SoriKyo Systems.</Heading>
          
          <Text style={text}>
            Hello {clientName},
          </Text>
          
          <Text style={text}>
            We have received your briefing for a new <strong>{projectType}</strong>. 
            Our engineering team is currently reviewing your requirements.
          </Text>

          <Text style={text}>
            In the meantime, you can access your client portal to track progress, 
            upload assets, and manage invoices.
          </Text>

          <Section style={btnContainer}>
            <Link href={process.env.NEXT_PUBLIC_PORTAL_URL || "https://portal.sorikyo.com/login"} style={button}>
              Access Client Portal
            </Link>
          </Section>

          <Text style={text}>
            We will be in touch shortly to schedule our kickoff call.
          </Text>

          <Text style={footer}>
            Securely delivered by SoriKyo Systems<br />
            Engineering the Top 1% of the Web.
          </Text>
        </Container>
      </Body>
    </Html>
  )
}

export default WelcomeEmail

const main = {
  backgroundColor: "#000000",
  fontFamily:
    '-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Oxygen-Sans,Ubuntu,Cantarell,"Helvetica Neue",sans-serif',
}

const container = {
  margin: "0 auto",
  padding: "40px 20px",
  maxWidth: "600px",
}

const h1 = {
  color: "#ffffff",
  fontSize: "24px",
  fontWeight: "bold",
  margin: "30px 0",
  padding: "0",
  textAlign: "center" as const,
}

const text = {
  color: "#a1a1aa", // zinc-400
  fontSize: "16px",
  lineHeight: "24px",
  margin: "16px 0",
}

const btnContainer = {
  textAlign: "center" as const,
  margin: "32px 0",
}

const button = {
  backgroundColor: "#f97316", // orange-500
  borderRadius: "4px",
  color: "#ffffff",
  fontSize: "16px",
  textDecoration: "none",
  textAlign: "center" as const,
  display: "inline-block",
  padding: "12px 24px",
  fontWeight: "bold",
}

const footer = {
  color: "#52525b", // zinc-600
  fontSize: "12px",
  lineHeight: "16px",
  margin: "48px 0 0",
  textAlign: "center" as const,
  textTransform: "uppercase" as const,
  letterSpacing: "1px",
}
