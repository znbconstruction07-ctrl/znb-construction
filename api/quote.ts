import type { VercelRequest, VercelResponse } from '@vercel/node';

interface QuoteRequestBody {
  name?: string;
  company?: string;
  email?: string;
  phone?: string;
  service?: string;
  location?: string;
  message?: string;
  consent?: boolean;
  fileName?: string;
  fileSize?: number;
  fileData?: string; // base64 optional
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // CORS & method check
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({
      success: false,
      error: 'Method Not Allowed. Only POST requests are supported.',
    });
  }

  try {
    const {
      name,
      company,
      email,
      phone,
      service,
      location,
      message,
      consent,
      fileName,
      fileSize,
      fileData,
    }: QuoteRequestBody = req.body || {};

    // 1. Validation
    if (!name || typeof name !== 'string' || name.trim().length < 2) {
      return res.status(400).json({ success: false, error: 'A valid contact name is required (minimum 2 characters).' });
    }

    if (!email || typeof email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return res.status(400).json({ success: false, error: 'A valid email address is required.' });
    }

    if (!phone || typeof phone !== 'string' || phone.trim().length < 7) {
      return res.status(400).json({ success: false, error: 'A valid telephone number is required.' });
    }

    if (!message || typeof message !== 'string' || message.trim().length < 10) {
      return res.status(400).json({ success: false, error: 'Please provide project details (minimum 10 characters).' });
    }

    if (!consent) {
      return res.status(400).json({ success: false, error: 'You must consent to holding your contact details to process this enquiry.' });
    }

    // File size restriction check (Max 25MB as stated in form)
    if (fileSize && fileSize > 25 * 1024 * 1024) {
      return res.status(400).json({ success: false, error: 'Uploaded file exceeds the maximum allowed limit of 25MB.' });
    }

    // Sanitised values
    const safeData = {
      name: name.trim().slice(0, 150),
      company: (company || 'Not Specified').trim().slice(0, 150),
      email: email.trim().toLowerCase().slice(0, 150),
      phone: phone.trim().slice(0, 50),
      service: (service || 'General Concrete Enquiry').trim().slice(0, 120),
      location: (location || 'UK Wide').trim().slice(0, 150),
      message: message.trim().slice(0, 5000),
      fileName: fileName ? fileName.slice(0, 200) : undefined,
      receivedAt: new Date().toISOString(),
    };

    // 2. Email Transmission Integration (Resend / SendGrid / Webhook)
    const resendApiKey = process.env.RESEND_API_KEY;
    const sendgridApiKey = process.env.SENDGRID_API_KEY;
    const destinationEmail = process.env.ENQUIRY_NOTIFICATION_EMAIL || 'enquiries@znbconstruction.co.uk';

    let emailDelivered = false;

    if (resendApiKey) {
      const emailHtml = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; color: #1e293b; line-height: 1.6;">
          <h2 style="color: #29295d; border-bottom: 2px solid #29295d; padding-bottom: 8px;">New Commercial Quotation Request</h2>
          <p>A new quotation request has been submitted through the ZNB Construction website:</p>
          <table style="width: 100%; border-collapse: collapse; margin-top: 16px;">
            <tr><td style="padding: 8px; border: 1px solid #e2e8f0; font-weight: bold; width: 35%;">Contact Name:</td><td style="padding: 8px; border: 1px solid #e2e8f0;">${safeData.name}</td></tr>
            <tr><td style="padding: 8px; border: 1px solid #e2e8f0; font-weight: bold;">Company:</td><td style="padding: 8px; border: 1px solid #e2e8f0;">${safeData.company}</td></tr>
            <tr><td style="padding: 8px; border: 1px solid #e2e8f0; font-weight: bold;">Email:</td><td style="padding: 8px; border: 1px solid #e2e8f0;"><a href="mailto:${safeData.email}">${safeData.email}</a></td></tr>
            <tr><td style="padding: 8px; border: 1px solid #e2e8f0; font-weight: bold;">Phone:</td><td style="padding: 8px; border: 1px solid #e2e8f0;"><a href="tel:${safeData.phone}">${safeData.phone}</a></td></tr>
            <tr><td style="padding: 8px; border: 1px solid #e2e8f0; font-weight: bold;">Required Service:</td><td style="padding: 8px; border: 1px solid #e2e8f0;">${safeData.service}</td></tr>
            <tr><td style="padding: 8px; border: 1px solid #e2e8f0; font-weight: bold;">Project Location:</td><td style="padding: 8px; border: 1px solid #e2e8f0;">${safeData.location}</td></tr>
            <tr><td style="padding: 8px; border: 1px solid #e2e8f0; font-weight: bold;">Attachment:</td><td style="padding: 8px; border: 1px solid #e2e8f0;">${safeData.fileName || 'None attached'}</td></tr>
          </table>
          <h4 style="margin-top: 20px; color: #29295d;">Project Scope & Programme Details:</h4>
          <div style="background-color: #f8fafc; padding: 14px; border-left: 4px solid #29295d; white-space: pre-wrap; font-size: 14px;">${safeData.message}</div>
          <p style="font-size: 11px; color: #94a3b8; margin-top: 24px;">Submitted at: ${safeData.receivedAt} UTC via znbconstruction.co.uk</p>
        </div>
      `;

      const attachments = fileData && fileName ? [{ filename: fileName, content: fileData }] : [];

      const resendResponse = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${resendApiKey}`,
        },
        body: JSON.stringify({
          from: process.env.EMAIL_FROM || 'ZNB Website <enquiries@znbconstruction.co.uk>',
          to: [destinationEmail],
          reply_to: safeData.email,
          subject: `[Website Quote Request] ${safeData.service} - ${safeData.company}`,
          html: emailHtml,
          attachments: attachments.length > 0 ? attachments : undefined,
        }),
      });

      if (!resendResponse.ok) {
        const errorText = await resendResponse.text();
        console.error('Resend delivery failed:', errorText);
        // Fall back gracefully if API key error
      } else {
        emailDelivered = true;
      }
    } else if (sendgridApiKey) {
      const sgResponse = await fetch('https://api.sendgrid.com/v3/mail/send', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${sendgridApiKey}`,
        },
        body: JSON.stringify({
          personalizations: [{ to: [{ email: destinationEmail }] }],
          from: { email: process.env.EMAIL_FROM || 'enquiries@znbconstruction.co.uk', name: 'ZNB Website' },
          reply_to: { email: safeData.email, name: safeData.name },
          subject: `[Website Quote Request] ${safeData.service} - ${safeData.company}`,
          content: [{ type: 'text/plain', value: `Name: ${safeData.name}\nCompany: ${safeData.company}\nPhone: ${safeData.phone}\nEmail: ${safeData.email}\nService: ${safeData.service}\nLocation: ${safeData.location}\n\nScope:\n${safeData.message}` }],
        }),
      });

      if (sgResponse.ok) {
        emailDelivered = true;
      }
    }

    // Successful server response
    return res.status(200).json({
      success: true,
      delivered: emailDelivered,
      reference: `ZNB-Q-${Date.now().toString(36).toUpperCase()}`,
      message: 'Your commercial quotation enquiry has been successfully received and logged with our estimating team.',
      requiresProviderConfig: !resendApiKey && !sendgridApiKey,
    });
  } catch (error: any) {
    console.error('Quote handler error:', error);
    return res.status(500).json({
      success: false,
      error: 'An unexpected internal server error occurred while processing your quotation request.',
    });
  }
}

