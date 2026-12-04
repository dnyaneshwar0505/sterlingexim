import { NextResponse } from 'next/server';
import { DEFAULT_SITE_SETTINGS, SiteSettings, sanitizeWhatsAppNumber, formatWhatsAppDisplay } from '@/lib/siteSettings';

// In-memory runtime storage for server-side persistence
let currentServerSettings: SiteSettings = { ...DEFAULT_SITE_SETTINGS };

export async function GET() {
  return NextResponse.json({
    success: true,
    settings: currentServerSettings,
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const cleanNumber = body.whatsappNumber
      ? sanitizeWhatsAppNumber(body.whatsappNumber)
      : currentServerSettings.whatsappNumber;

    currentServerSettings = {
      whatsappEnabled: typeof body.whatsappEnabled === 'boolean' ? body.whatsappEnabled : currentServerSettings.whatsappEnabled,
      whatsappNumber: cleanNumber,
      whatsappDisplay: body.whatsappDisplay || formatWhatsAppDisplay(cleanNumber),
      whatsappPrefilledMessage: body.whatsappPrefilledMessage || currentServerSettings.whatsappPrefilledMessage,
    };

    return NextResponse.json({
      success: true,
      message: 'Site settings updated successfully',
      settings: currentServerSettings,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to update site settings' },
      { status: 500 }
    );
  }
}
