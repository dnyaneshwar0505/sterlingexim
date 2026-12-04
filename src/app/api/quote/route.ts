import { NextResponse } from 'next/server';
import { sendQuotationEmail, getRecipientEmail } from '@/lib/email';

function detectConfiguredProvider(): 'resend' | 'brevo' | 'smtp' | 'none' {
  if (process.env.RESEND_API_KEY?.trim()) return 'resend';
  if (process.env.BREVO_API_KEY?.trim()) return 'brevo';
  if (
    process.env.SMTP_HOST?.trim() ||
    (process.env.GMAIL_USER?.trim() && process.env.GMAIL_APP_PASSWORD?.trim())
  ) {
    return 'smtp';
  }
  return 'none';
}

export async function GET() {
  const provider = detectConfiguredProvider();
  return NextResponse.json({
    success: true,
    emailConfigured: provider !== 'none',
    provider,
    recipientConfigured: Boolean(getRecipientEmail()),
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);
    if (!body || typeof body !== 'object') {
      return NextResponse.json(
        { success: false, error: 'Invalid quotation request payload.' },
        { status: 400 }
      );
    }

    const fullName = typeof body.fullName === 'string' ? body.fullName.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const companyName = typeof body.companyName === 'string' ? body.companyName.trim() : '';
    const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
    const country = typeof body.country === 'string' ? body.country.trim() : '';
    const buyerType = typeof body.buyerType === 'string' ? body.buyerType.trim() : '';
    const productOfInterest =
      typeof body.productOfInterest === 'string' ? body.productOfInterest.trim() : '';
    const estimatedQuantity =
      typeof body.estimatedQuantity === 'string' ? body.estimatedQuantity.trim() : '';
    const preferredSpecifications =
      typeof body.preferredSpecifications === 'string'
        ? body.preferredSpecifications.trim()
        : '';
    const incoterm = typeof body.incoterm === 'string' ? body.incoterm.trim() : '';
    const destinationPort =
      typeof body.destinationPort === 'string' ? body.destinationPort.trim() : '';
    const message = typeof body.message === 'string' ? body.message.trim() : '';
    const sourcePage = typeof body.sourcePage === 'string' ? body.sourcePage.trim() : 'Website';
    const items = Array.isArray(body.items) ? body.items : undefined;

    if (!fullName) {
      return NextResponse.json(
        { success: false, error: 'Please provide your Full Name.' },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      return NextResponse.json(
        { success: false, error: 'Please provide a valid email address.' },
        { status: 400 }
      );
    }

    const referenceId =
      typeof body.referenceId === 'string' && body.referenceId.trim()
        ? body.referenceId.trim()
        : `STE-QTN-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;

    const submittedAt = new Date().toISOString();

    console.info('[Quote API] Received quotation submission:', {
      referenceId,
      fullName,
      companyName,
      email,
      phone,
      productOfInterest,
      estimatedQuantity,
      itemCount: items?.length || 0,
      sourcePage,
      submittedAt,
    });

    const emailResult = await sendQuotationEmail({
      referenceId,
      fullName,
      companyName,
      email,
      phone,
      country,
      buyerType,
      productOfInterest,
      estimatedQuantity,
      preferredSpecifications,
      incoterm,
      destinationPort,
      message,
      sourcePage,
      items,
      submittedAt,
    });

    if (!emailResult.ok) {
      console.error('[Quote API] Email delivery failed:', {
        referenceId,
        configured: emailResult.configured,
        provider: emailResult.provider,
        error: emailResult.error,
      });

      return NextResponse.json(
        {
          success: false,
          configured: emailResult.configured,
          error:
            'We could not deliver your quotation request right now due to an email server configuration or connection issue. Please contact us directly via WhatsApp or email sterlingexim01@gmail.com.',
        },
        { status: emailResult.configured ? 502 : 503 }
      );
    }

    return NextResponse.json({
      success: true,
      referenceId,
      submittedAt,
      provider: emailResult.provider,
      messageId: emailResult.messageId,
      message:
        'Thank you for your enquiry! Your quotation request has been received. Our team will contact you shortly.',
    });
  } catch (err) {
    console.error('[Quote API] Unexpected error handling quote submission:', err);
    return NextResponse.json(
      {
        success: false,
        error:
          'An unexpected error occurred while processing your quotation request. Please try again.',
      },
      { status: 500 }
    );
  }
}
