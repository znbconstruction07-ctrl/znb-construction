import type { VercelRequest, VercelResponse } from '@vercel/node';

interface CareerRequestBody {
  fullName?: string;
  phone?: string;
  email?: string;
  trade?: string;
  cscsStatus?: string;
  experience?: string;
  location?: string;
  fileName?: string;
  fileSize?: number;
  fileData?: string;
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, error: 'Method Not Allowed' });
  }

  try {
    const {
      fullName,
      phone,
      email,
      trade,
      cscsStatus,
      experience,
      location,
      fileName,
      fileSize,
      fileData,
    }: CareerRequestBody = req.body || {};

    if (!fullName || typeof fullName !== 'string' || fullName.trim().length < 2) {
      return res.status(400).json({ success: false, error: 'Full name is required (minimum 2 characters).' });
    }

    if (!phone || typeof phone !== 'string' || phone.trim().length < 7) {
      return res.status(400).json({ success: false, error: 'A valid UK contact telephone number is required.' });
    }

    if (!email || typeof email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return res.status(400).json({ success: false, error: 'A valid email address is required.' });
    }

    if (fileSize && fileSize > 15 * 1024 * 1024) {
      return res.status(400).json({ success: false, error: 'Uploaded document exceeds the 15MB limit.' });
    }

    const safeData = {
      fullName: fullName.trim().slice(0, 150),
      phone: phone.trim().slice(0, 50),
      email: email.trim().toLowerCase().slice(0, 150),
      trade: (trade || 'Site Operative').trim().slice(0, 100),
      cscsStatus: (cscsStatus || 'Not Disclosed').trim().slice(0, 100),
      experience: (experience || 'Not Stated').trim().slice(0, 100),
      location: (location || 'Not Stated').trim().slice(0, 2000),
      fileName: fileName ? fileName.slice(0, 200) : undefined,
      receivedAt: new Date().toISOString(),
    };

    const resendApiKey = process.env.RESEND_API_KEY;
    const destinationEmail = process.env.CAREERS_NOTIFICATION_EMAIL || 'enquiries@znbconstruction.co.uk';

    if (resendApiKey) {
      const emailHtml = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; color: #1e293b; line-height: 1.6;">
          <h2 style="color: #29295d; border-bottom: 2px solid #29295d; padding-bottom: 8px;">New Operative Registration</h2>
          <table style="width: 100%; border-collapse: collapse; margin-top: 16px;">
            <tr><td style="padding: 8px; border: 1px solid #e2e8f0; font-weight: bold; width: 35%;">Applicant Name:</td><td style="padding: 8px; border: 1px solid #e2e8f0;">${safeData.fullName}</td></tr>
            <tr><td style="padding: 8px; border: 1px solid #e2e8f0; font-weight: bold;">Phone:</td><td style="padding: 8px; border: 1px solid #e2e8f0;"><a href="tel:${safeData.phone}">${safeData.phone}</a></td></tr>
            <tr><td style="padding: 8px; border: 1px solid #e2e8f0; font-weight: bold;">Email:</td><td style="padding: 8px; border: 1px solid #e2e8f0;"><a href="mailto:${safeData.email}">${safeData.email}</a></td></tr>
            <tr><td style="padding: 8px; border: 1px solid #e2e8f0; font-weight: bold;">Trade / Role:</td><td style="padding: 8px; border: 1px solid #e2e8f0;">${safeData.trade}</td></tr>
            <tr><td style="padding: 8px; border: 1px solid #e2e8f0; font-weight: bold;">CSCS Card:</td><td style="padding: 8px; border: 1px solid #e2e8f0;">${safeData.cscsStatus}</td></tr>
            <tr><td style="padding: 8px; border: 1px solid #e2e8f0; font-weight: bold;">Experience:</td><td style="padding: 8px; border: 1px solid #e2e8f0;">${safeData.experience}</td></tr>
            <tr><td style="padding: 8px; border: 1px solid #e2e8f0; font-weight: bold;">Document / CV:</td><td style="padding: 8px; border: 1px solid #e2e8f0;">${safeData.fileName || 'None attached'}</td></tr>
          </table>
          <h4 style="margin-top: 20px; color: #29295d;">Availability / Message:</h4>
          <div style="background-color: #f8fafc; padding: 14px; border-left: 4px solid #29295d; white-space: pre-wrap; font-size: 14px;">${safeData.location}</div>
          <p style="font-size: 11px; color: #94a3b8; margin-top: 24px;">Submitted at: ${safeData.receivedAt} UTC via znbconstruction.co.uk</p>
        </div>
      `;

      const attachments = fileData && fileName ? [{ filename: fileName, content: fileData }] : [];

      await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${resendApiKey}`,
        },
        body: JSON.stringify({
          from: process.env.EMAIL_FROM || 'ZNB Careers <enquiries@znbconstruction.co.uk>',
          to: [destinationEmail],
          reply_to: safeData.email,
          subject: `[Operative Registration] ${safeData.trade} - ${safeData.fullName}`,
          html: emailHtml,
          attachments: attachments.length > 0 ? attachments : undefined,
        }),
      });
    }

    return res.status(200).json({
      success: true,
      reference: `ZNB-OP-${Date.now().toString(36).toUpperCase()}`,
      message: 'Your operative registration has been successfully logged with our site recruitment manager.',
    });
  } catch (error: any) {
    console.error('Career handler error:', error);
    return res.status(500).json({
      success: false,
      error: 'An unexpected internal error occurred while submitting your application.',
    });
  }
}

