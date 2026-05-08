import { Resend } from 'resend';

// Initialize Resend - requires RESEND_API_KEY in .env.local
const resend = new Resend(process.env.RESEND_API_KEY || 're_placeholder');

const AGENCY_SENDER = 'SoriKyo Systems <hello@sorikyo.com>';

export async function sendProjectStatusEmail(toEmail: string, clientName: string, projectName: string, newStatus: string) {
  if (!process.env.RESEND_API_KEY) {
    console.log(`[Email Stub] Would send status update to ${toEmail} for project ${projectName}: ${newStatus}`);
    return { success: true, stub: true };
  }

  try {
    const data = await resend.emails.send({
      from: AGENCY_SENDER,
      to: [toEmail],
      subject: `Project Update: ${projectName} is now ${newStatus}`,
      html: `
        <div style="font-family: sans-serif; max-w: 600px; margin: 0 auto;">
          <h2>Project Status Updated</h2>
          <p>Hi ${clientName},</p>
          <p>Your project <strong>${projectName}</strong> has been moved to: <strong>${newStatus}</strong>.</p>
          <p>Log in to your client portal to see the latest updates and milestones.</p>
          <br/>
          <a href="${process.env.NEXT_PUBLIC_SITE_URL}/dashboard" style="display: inline-block; padding: 12px 24px; background-color: #1B6CA8; color: white; text-decoration: none; border-radius: 6px;">View Dashboard</a>
        </div>
      `,
    });
    return { success: true, data };
  } catch (error) {
    console.error('Failed to send status email:', error);
    return { success: false, error };
  }
}

export async function sendInvoiceNotificationEmail(toEmail: string, clientName: string, amount: string, invoiceUrl: string) {
  if (!process.env.RESEND_API_KEY) {
    console.log(`[Email Stub] Would send invoice ${amount} to ${toEmail}`);
    return { success: true, stub: true };
  }

  try {
    const data = await resend.emails.send({
      from: AGENCY_SENDER,
      to: [toEmail],
      subject: `New Invoice Available from SoriKyo Systems`,
      html: `
        <div style="font-family: sans-serif; max-w: 600px; margin: 0 auto;">
          <h2>New Invoice Available</h2>
          <p>Hi ${clientName},</p>
          <p>A new invoice for the amount of <strong>${amount}</strong> has been generated for your account.</p>
          <br/>
          <a href="${invoiceUrl}" style="display: inline-block; padding: 12px 24px; background-color: #1B6CA8; color: white; text-decoration: none; border-radius: 6px;">Pay Invoice</a>
        </div>
      `,
    });
    return { success: true, data };
  } catch (error) {
    console.error('Failed to send invoice email:', error);
    return { success: false, error };
  }
}

export async function sendNewMessageEmail(toEmail: string, clientName: string) {
  if (!process.env.RESEND_API_KEY) {
    console.log(`[Email Stub] Would send new message notification to ${toEmail}`);
    return { success: true, stub: true };
  }

  try {
    const data = await resend.emails.send({
      from: AGENCY_SENDER,
      to: [toEmail],
      subject: `New Message from your Project Manager`,
      html: `
        <div style="font-family: sans-serif; max-w: 600px; margin: 0 auto;">
          <h2>New Message Received</h2>
          <p>Hi ${clientName},</p>
          <p>You have a new message regarding your project in the SoriKyo portal.</p>
          <br/>
          <a href="${process.env.NEXT_PUBLIC_SITE_URL}/dashboard/messages" style="display: inline-block; padding: 12px 24px; background-color: #1B6CA8; color: white; text-decoration: none; border-radius: 6px;">View Message</a>
        </div>
      `,
    });
    return { success: true, data };
  } catch (error) {
    console.error('Failed to send message notification:', error);
    return { success: false, error };
  }
}

export async function sendDesignSubmissionEmail(toEmail: string, clientName: string, designTitle: string) {
  if (!process.env.RESEND_API_KEY) {
    console.log(`[Email Stub] Would send design submission email to ${toEmail} for ${designTitle}`);
    return { success: true, stub: true };
  }

  try {
    const data = await resend.emails.send({
      from: AGENCY_SENDER,
      to: [toEmail],
      subject: `New Design Ready for Review: ${designTitle}`,
      html: `
        <div style="font-family: sans-serif; max-w: 600px; margin: 0 auto;">
          <h2>Design Review Ready</h2>
          <p>Hi ${clientName},</p>
          <p>A new design concept <strong>${designTitle}</strong> has been uploaded to your portal for review.</p>
          <br/>
          <a href="${process.env.NEXT_PUBLIC_SITE_URL}/dashboard/designs" style="display: inline-block; padding: 12px 24px; background-color: #1B6CA8; color: white; text-decoration: none; border-radius: 6px;">Review Design</a>
        </div>
      `,
    });
    return { success: true, data };
  } catch (error) {
    console.error('Failed to send design email:', error);
    return { success: false, error };
  }
}

export async function sendAdminNotificationEmail(leadName: string, leadEmail: string, service: string) {
  if (!process.env.RESEND_API_KEY) {
    console.log(`[Email Stub] Would send admin notification for new lead: ${leadName}`);
    return { success: true, stub: true };
  }

  try {
    const data = await resend.emails.send({
      from: AGENCY_SENDER,
      to: ['saade@sorikyo.com'], // Founder's email
      subject: `New Lead Captured: ${leadName} - ${service}`,
      html: `
        <div style="font-family: sans-serif; max-w: 600px; margin: 0 auto;">
          <h2>New Onboarding Enquiry</h2>
          <p>A new lead has just completed the onboarding form.</p>
          <p><strong>Name:</strong> ${leadName}</p>
          <p><strong>Email:</strong> ${leadEmail}</p>
          <p><strong>Service:</strong> ${service}</p>
          <br/>
          <a href="${process.env.NEXT_PUBLIC_SITE_URL}/admin/client-manager" style="display: inline-block; padding: 12px 24px; background-color: #1B6CA8; color: white; text-decoration: none; border-radius: 6px;">View in CRM</a>
        </div>
      `,
    });
    return { success: true, data };
  } catch (error) {
    console.error('Failed to send admin notification email:', error);
    return { success: false, error };
  }
}

