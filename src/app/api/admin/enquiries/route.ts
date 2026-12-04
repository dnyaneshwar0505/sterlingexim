import { NextResponse } from 'next/server';

/**
 * ============================================================================
 * STERLING EXIM — INQUIRIES API ENDPOINT
 * ============================================================================
 * This endpoint provides a mock / client-safe API interface for future CRM
 * and automated lead-tracking integrations.
 * ============================================================================
 */

export async function GET() {
  return NextResponse.json({
    status: 'success',
    mode: 'frontend_client_storage',
    message: 'Enquiries are managed persistently in client storage (localStorage) and accessible via /admin.',
    integration: {
      crmWebhookSupported: true,
      emailJsSupported: true,
      web3FormsSupported: true,
    },
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    return NextResponse.json({
      status: 'success',
      referenceId: body.referenceId || `STE-${Date.now()}`,
      receivedAt: new Date().toISOString(),
      message: 'Enquiry received successfully.',
    });
  } catch (error) {
    return NextResponse.json(
      { status: 'error', message: 'Invalid payload' },
      { status: 400 }
    );
  }
}
