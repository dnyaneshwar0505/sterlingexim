import nodemailer from 'nodemailer';
import { companyConfig } from '@/data/company';
import { QuoteItem } from '@/types';

export interface QuoteEmailPayload {
  referenceId: string;
  fullName: string;
  companyName?: string;
  email: string;
  phone?: string;
  country?: string;
  buyerType?: string;
  productOfInterest?: string;
  estimatedQuantity?: string;
  preferredSpecifications?: string;
  incoterm?: string;
  destinationPort?: string;
  message?: string;
  sourcePage?: string;
  items?: QuoteItem[];
  submittedAt?: string;
}

export interface EmailSendResult {
  ok: boolean;
  configured: boolean;
  provider?: 'resend' | 'brevo' | 'smtp';
  messageId?: string;
  recipient?: string;
  error?: string;
}

const QUOTE_SUBJECT = 'New Quotation Request - STERLING EXIM';

function escapeHtml(value: string | number | undefined | null): string {
  if (value === undefined || value === null) return '';
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatSubmissionTimestamp(isoDate: string): { ist: string; utc: string } {
  const date = new Date(isoDate);
  const ist = date.toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    dateStyle: 'medium',
    timeStyle: 'short',
  });
  const utc = date.toLocaleString('en-US', {
    timeZone: 'UTC',
    dateStyle: 'medium',
    timeStyle: 'short',
  });
  return { ist: `${ist} IST`, utc: `${utc} UTC` };
}

function buildQuoteEmailContent(payload: QuoteEmailPayload): {
  subject: string;
  html: string;
  text: string;
  timestampDisplay: string;
} {
  const submittedIso = payload.submittedAt || new Date().toISOString();
  const { ist, utc } = formatSubmissionTimestamp(submittedIso);
  const timestampDisplay = `${ist} (${utc})`;

  const safeName = escapeHtml(payload.fullName);
  const safeCompany = escapeHtml(payload.companyName || 'Not provided');
  const safeEmail = escapeHtml(payload.email);
  const safePhone = escapeHtml(payload.phone || 'Not provided');
  const safeCountry = escapeHtml(payload.country || payload.destinationPort || 'Not provided');
  const safeBuyerType = escapeHtml(payload.buyerType || 'Commercial Buyer');
  const safeProduct = escapeHtml(payload.productOfInterest || 'General Towel Sourcing Inquiry');
  const safeQuantity = escapeHtml(payload.estimatedQuantity || 'Not specified');
  const safeSpecs = escapeHtml(payload.preferredSpecifications || '');
  const safeIncoterm = escapeHtml(payload.incoterm || '');
  const safeMessage = escapeHtml(payload.message || 'No additional notes provided.').replace(/\n/g, '<br />');
  const safeSource = escapeHtml(payload.sourcePage || 'Website Quotation Form');
  const safeRef = escapeHtml(payload.referenceId);

  const itemsHtml =
    payload.items && payload.items.length > 0
      ? `
        <div style="margin-top: 20px;">
          <div style="font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; color: #8A6E4C; margin-bottom: 10px;">
            Requested Towel Items (${payload.items.length})
          </div>
          ${payload.items
            .map(
              (item, index) => `
            <div style="background-color: #FAF8F5; border: 1px solid #E8E3DA; border-radius: 4px; padding: 12px 14px; margin-bottom: 8px;">
              <div style="font-size: 14px; font-weight: 700; color: #1E201E; margin-bottom: 4px;">
                ${index + 1}. ${escapeHtml(item.productName)} (${escapeHtml(item.gsm)} GSM)
              </div>
              <div style="font-size: 13px; color: #575A57; line-height: 1.5;">
                <strong>Color:</strong> ${escapeHtml(item.color)}<br />
                <strong>Size:</strong> ${escapeHtml(item.size)}<br />
                <strong>Quantity:</strong> ${
                  item.isSampleRequest
                    ? '<span style="color: #8A6E4C; font-weight: 700;">Sample Kit (1 Set)</span>'
                    : `<span style="color: #1E201E; font-weight: 700;">${Number(item.quantity).toLocaleString()} pcs</span>`
                }
              </div>
            </div>
          `
            )
            .join('')}
        </div>
      `
      : '';

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${QUOTE_SUBJECT}</title>
</head>
<body style="margin: 0; padding: 0; background-color: #F4F1EA; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif; color: #1E201E; -webkit-text-size-adjust: 100%;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color: #F4F1EA; padding: 20px 10px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width: 600px; width: 100%; background-color: #FFFFFF; border: 1px solid #E2DDD3; border-radius: 6px; overflow: hidden;">
          <!-- Brand Header -->
          <tr>
            <td style="background-color: #121312; padding: 22px 20px; border-bottom: 3px solid #C5A265;">
              <div style="font-size: 11px; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; color: #C5A265; margin-bottom: 6px;">
                STERLING EXIM &bull; COMMERCIAL EXPORT DESK
              </div>
              <div style="font-size: 21px; font-weight: 700; color: #FFFFFF; line-height: 1.3;">
                New Quotation Request Received
              </div>
              <div style="font-size: 12px; color: #B7AA98; margin-top: 6px;">
                Ref: <strong style="color: #FFFFFF;">${safeRef}</strong> &bull; ${escapeHtml(timestampDisplay)}
              </div>
            </td>
          </tr>

          <!-- Highlighted Customer Contact Card (Mobile-friendly tap targets) -->
          <tr>
            <td style="padding: 20px 20px 8px 20px;">
              <div style="background-color: #FAF8F5; border: 1px solid #C5A265; border-left: 4px solid #C5A265; border-radius: 4px; padding: 14px 16px;">
                <div style="font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; color: #8A6E4C; margin-bottom: 10px;">
                  Customer Contact Information
                </div>
                <div style="font-size: 15px; line-height: 1.65; color: #1E201E;">
                  <div><strong>Name:</strong> ${safeName}</div>
                  ${
                    payload.companyName
                      ? `<div><strong>Company:</strong> ${safeCompany}</div>`
                      : ''
                  }
                  <div style="margin-top: 4px;">
                    <strong>Email:</strong>
                    <a href="mailto:${safeEmail}" style="color: #8A6E4C; font-weight: 700; text-decoration: underline; word-break: break-all;">${safeEmail}</a>
                  </div>
                  <div style="margin-top: 4px;">
                    <strong>Phone / WhatsApp:</strong>
                    ${
                      payload.phone
                        ? `<a href="tel:${escapeHtml(payload.phone.replace(/\s+/g, ''))}" style="color: #1E201E; font-weight: 700; text-decoration: underline;">${safePhone}</a>`
                        : '<span style="color: #575A57;">Not provided</span>'
                    }
                  </div>
                  ${
                    payload.country || payload.destinationPort
                      ? `<div style="margin-top: 4px;"><strong>Destination / Country:</strong> ${safeCountry}</div>`
                      : ''
                  }
                  <div style="margin-top: 4px;"><strong>Buyer Type:</strong> ${safeBuyerType}</div>
                </div>
              </div>
            </td>
          </tr>

          <!-- Product & Volume Requirements -->
          <tr>
            <td style="padding: 12px 20px 8px 20px;">
              <div style="font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; color: #8A6E4C; margin-bottom: 8px;">
                Product &amp; Order Requirements
              </div>
              <div style="background-color: #FFFFFF; border: 1px solid #E8E3DA; border-radius: 4px; padding: 14px 16px; font-size: 14px; line-height: 1.65; color: #1E201E;">
                <div><strong>Product Requirement:</strong> ${safeProduct}</div>
                <div style="margin-top: 4px;"><strong>Quantity / Volume:</strong> <span style="color: #8A6E4C; font-weight: 700;">${safeQuantity}</span></div>
                ${
                  safeIncoterm
                    ? `<div style="margin-top: 4px;"><strong>Preferred Incoterm:</strong> ${safeIncoterm}</div>`
                    : ''
                }
                ${
                  safeSpecs
                    ? `<div style="margin-top: 6px;"><strong>Specifications:</strong><br /><span style="color: #575A57;">${safeSpecs}</span></div>`
                    : ''
                }
              </div>
              ${itemsHtml}
            </td>
          </tr>

          <!-- Customer Message -->
          <tr>
            <td style="padding: 12px 20px 20px 20px;">
              <div style="font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; color: #8A6E4C; margin-bottom: 8px;">
                Additional Message / Notes
              </div>
              <div style="background-color: #F8F6F1; border: 1px solid #E8E3DA; border-radius: 4px; padding: 14px 16px; font-size: 14px; line-height: 1.6; color: #1E201E;">
                ${safeMessage}
              </div>
            </td>
          </tr>

          <!-- Quick Action Buttons -->
          <tr>
            <td style="padding: 0 20px 22px 20px;" align="center">
              <a href="mailto:${safeEmail}?subject=${encodeURIComponent(
    `Re: ${QUOTE_SUBJECT} [${payload.referenceId}]`
  )}" style="display: inline-block; background-color: #121312; color: #C5A265; text-decoration: none; font-size: 13px; font-weight: 700; padding: 12px 22px; border-radius: 4px; border: 1px solid #C5A265;">
                Reply to Customer
              </a>
            </td>
          </tr>

          <!-- Footer Metadata -->
          <tr>
            <td style="background-color: #FAF8F5; border-top: 1px solid #E8E3DA; padding: 14px 20px; font-size: 12px; color: #575A57; line-height: 1.5;">
              <div><strong>Source:</strong> ${safeSource}</div>
              <div><strong>Submitted At:</strong> ${escapeHtml(timestampDisplay)}</div>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  const itemsText =
    payload.items && payload.items.length > 0
      ? `\nREQUESTED ITEMS (${payload.items.length}):\n` +
        payload.items
          .map(
            (item, idx) =>
              `  ${idx + 1}. ${item.productName} (${item.gsm} GSM) - Color: ${item.color}, Size: ${item.size}, Qty: ${
                item.isSampleRequest ? 'Sample Kit (1 Set)' : `${item.quantity} pcs`
              }`
          )
          .join('\n')
      : '';

  const text = `${QUOTE_SUBJECT}
Reference ID: ${payload.referenceId}
Submitted At: ${timestampDisplay}
Source: ${payload.sourcePage || 'Website Quotation Form'}

CUSTOMER DETAILS:
- Name: ${payload.fullName}
- Company: ${payload.companyName || 'Not provided'}
- Email: ${payload.email}
- Phone / WhatsApp: ${payload.phone || 'Not provided'}
- Destination / Country: ${payload.country || payload.destinationPort || 'Not provided'}
- Buyer Type: ${payload.buyerType || 'Commercial Buyer'}

PRODUCT REQUIREMENTS:
- Product Requirement: ${payload.productOfInterest || 'General Towel Sourcing Inquiry'}
- Quantity / Volume: ${payload.estimatedQuantity || 'Not specified'}${
    payload.incoterm ? `\n- Incoterm: ${payload.incoterm}` : ''
  }${payload.preferredSpecifications ? `\n- Specifications: ${payload.preferredSpecifications}` : ''}${itemsText}

ADDITIONAL MESSAGE:
${payload.message || 'No additional notes provided.'}
`;

  return { subject: QUOTE_SUBJECT, html, text, timestampDisplay };
}

function parseFromHeader(rawFrom: string): { name: string; email: string } {
  const match = rawFrom.match(/^\s*"?([^"<]+)"?\s*<([^>]+)>\s*$/);
  if (match) {
    return { name: match[1].trim(), email: match[2].trim() };
  }
  return { name: 'STERLING EXIM Website', email: rawFrom.trim() };
}

export function getRecipientEmail(): string {
  return (
    process.env.ENQUIRY_NOTIFICATION_EMAIL ||
    process.env.QUOTE_RECIPIENT_EMAIL ||
    companyConfig.contact.email
  ).trim();
}

interface DispatchEmailOptions {
  to: string;
  replyToEmail?: string;
  replyToName?: string;
  subject: string;
  html: string;
  text: string;
  logContext?: string;
}

async function dispatchEmailMessage(options: DispatchEmailOptions): Promise<EmailSendResult> {
  const { to: recipient, replyToEmail, replyToName, subject, html, text, logContext = 'Email' } = options;

  const resendKey = process.env.RESEND_API_KEY?.trim();
  const brevoKey = process.env.BREVO_API_KEY?.trim();
  const gmailUser = process.env.GMAIL_USER?.trim();
  const gmailPass = process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, '').trim();
  const smtpHost = process.env.SMTP_HOST?.trim() || (gmailUser && gmailPass ? 'smtp.gmail.com' : '');
  const smtpUser = process.env.SMTP_USER?.trim() || gmailUser || '';
  const smtpPass = process.env.SMTP_PASS?.trim() || gmailPass || '';

  // 1. Resend Transactional Email API
  if (resendKey) {
    const fromHeader =
      process.env.EMAIL_FROM?.trim() ||
      process.env.SMTP_FROM?.trim() ||
      'STERLING EXIM <onboarding@resend.dev>';

    try {
      console.info(`[${logContext}] Dispatching via Resend to ${recipient}`);
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromHeader,
          to: [recipient],
          ...(replyToEmail ? { reply_to: replyToEmail } : {}),
          subject,
          html,
          text,
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        const errMsg = data?.message || data?.error || `Resend returned HTTP ${res.status}`;
        console.error(`[${logContext}][Resend Error] ${res.status}:`, data);
        return { ok: false, configured: true, provider: 'resend', recipient, error: errMsg };
      }

      console.info(`[${logContext}][Resend Success] id=${data.id} recipient=${recipient}`);
      return {
        ok: true,
        configured: true,
        provider: 'resend',
        messageId: data.id,
        recipient,
      };
    } catch (err) {
      const errMsg = err instanceof Error ? err.message : 'Network error calling Resend';
      console.error(`[${logContext}][Resend Exception]:`, err);
      return { ok: false, configured: true, provider: 'resend', recipient, error: errMsg };
    }
  }

  // 2. Brevo Transactional Email API
  if (brevoKey) {
    const rawSender =
      process.env.EMAIL_FROM?.trim() ||
      process.env.SMTP_FROM?.trim() ||
      `STERLING EXIM <${recipient}>`;
    const sender = parseFromHeader(rawSender);

    try {
      console.info(`[${logContext}] Dispatching via Brevo to ${recipient}`);
      const res = await fetch('https://api.brevo.com/v3/smtp/email', {
        method: 'POST',
        headers: {
          'api-key': brevoKey,
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          sender,
          to: [{ email: recipient, name: 'STERLING EXIM' }],
          ...(replyToEmail ? { replyTo: { email: replyToEmail, name: replyToName || replyToEmail } } : {}),
          subject,
          htmlContent: html,
          textContent: text,
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        const errMsg = data?.message || `Brevo returned HTTP ${res.status}`;
        console.error(`[${logContext}][Brevo Error] ${res.status}:`, data);
        return { ok: false, configured: true, provider: 'brevo', recipient, error: errMsg };
      }

      console.info(`[${logContext}][Brevo Success] messageId=${data.messageId} recipient=${recipient}`);
      return {
        ok: true,
        configured: true,
        provider: 'brevo',
        messageId: data.messageId,
        recipient,
      };
    } catch (err) {
      const errMsg = err instanceof Error ? err.message : 'Network error calling Brevo';
      console.error(`[${logContext}][Brevo Exception]:`, err);
      return { ok: false, configured: true, provider: 'brevo', recipient, error: errMsg };
    }
  }

  // 3. Nodemailer SMTP (Gmail App Password, Mailgun, Zoho, AWS SES, or custom SMTP)
  if (smtpHost) {
    const smtpPort = Number(process.env.SMTP_PORT || (smtpHost === 'smtp.gmail.com' ? 465 : 587));
    const isSecure =
      process.env.SMTP_SECURE !== undefined
        ? process.env.SMTP_SECURE === 'true'
        : smtpPort === 465;

    const fromAddress =
      process.env.EMAIL_FROM?.trim() ||
      process.env.SMTP_FROM?.trim() ||
      (smtpUser ? `"STERLING EXIM Website" <${smtpUser}>` : `"STERLING EXIM Website" <${recipient}>`);

    try {
      console.info(`[${logContext}] Dispatching via SMTP (${smtpHost}:${smtpPort}) to ${recipient}`);

      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: isSecure,
        auth: smtpUser && smtpPass ? { user: smtpUser, pass: smtpPass } : undefined,
      });

      const info = await transporter.sendMail({
        from: fromAddress,
        to: recipient,
        ...(replyToEmail
          ? { replyTo: `"${(replyToName || replyToEmail).replace(/"/g, '')}" <${replyToEmail}>` }
          : {}),
        subject,
        text,
        html,
      });

      console.info(`[${logContext}][SMTP Success] messageId=${info.messageId} recipient=${recipient}`);
      return {
        ok: true,
        configured: true,
        provider: 'smtp',
        messageId: info.messageId,
        recipient,
      };
    } catch (err) {
      const errMsg = err instanceof Error ? err.message : 'SMTP delivery failed';
      console.error(`[${logContext}][SMTP Error]:`, err);
      return { ok: false, configured: true, provider: 'smtp', recipient, error: errMsg };
    }
  }

  // 4. Not configured — fail explicitly
  const missingMsg =
    'Email delivery is not configured on the server. Set RESEND_API_KEY, BREVO_API_KEY, or SMTP credentials (SMTP_HOST/SMTP_USER/SMTP_PASS or GMAIL_USER/GMAIL_APP_PASSWORD) in .env.local.';
  console.error(`[${logContext}][Unconfigured] ${missingMsg}`);
  return {
    ok: false,
    configured: false,
    recipient,
    error: missingMsg,
  };
}

export async function sendQuotationEmail(payload: QuoteEmailPayload): Promise<EmailSendResult> {
  const recipient = getRecipientEmail();
  const { subject, html, text } = buildQuoteEmailContent(payload);

  return dispatchEmailMessage({
    to: recipient,
    replyToEmail: payload.email,
    replyToName: payload.fullName,
    subject,
    html,
    text,
    logContext: `Quote Email Ref:${payload.referenceId}`,
  });
}

export async function sendAdminResetOtpEmail(toEmail: string, code: string): Promise<EmailSendResult> {
  const safeCode = escapeHtml(code);
  const subject = 'Admin Password Reset Code - STERLING EXIM';
  const html = `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1.0" /></head>
<body style="margin:0;padding:20px;background-color:#F4F1EA;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;color:#1E201E;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width:520px;margin:0 auto;background:#FFFFFF;border:1px solid #E2DDD3;border-radius:6px;overflow:hidden;">
    <tr>
      <td style="background:#121312;padding:20px;border-bottom:3px solid #C5A265;">
        <div style="font-size:11px;font-weight:700;letter-spacing:2px;color:#C5A265;text-transform:uppercase;">STERLING EXIM &bull; ADMIN PORTAL</div>
        <div style="font-size:20px;font-weight:700;color:#FFFFFF;margin-top:4px;">Password Reset Verification</div>
      </td>
    </tr>
    <tr>
      <td style="padding:24px;font-size:14px;line-height:1.6;">
        <p style="margin:0 0 14px 0;">A password reset was requested for the STERLING EXIM Admin Portal.</p>
        <div style="background:#FAF8F5;border:1px solid #C5A265;border-radius:4px;padding:16px;text-align:center;margin:16px 0;">
          <div style="font-size:11px;text-transform:uppercase;letter-spacing:1px;color:#8A6E4C;margin-bottom:6px;">Verification Code (Valid 15 Minutes)</div>
          <div style="font-size:28px;font-weight:700;letter-spacing:6px;font-family:monospace;color:#121312;">${safeCode}</div>
        </div>
        <p style="margin:0;font-size:12px;color:#575A57;">If you did not request this reset, you can safely ignore this message.</p>
      </td>
    </tr>
  </table>
</body>
</html>`;

  const text = `STERLING EXIM - Admin Password Reset Code\n\nYour 6-digit verification code is: ${code}\nThis code is valid for 15 minutes.\n`;

  return dispatchEmailMessage({
    to: toEmail,
    subject,
    html,
    text,
    logContext: 'Admin Password Reset OTP',
  });
}
