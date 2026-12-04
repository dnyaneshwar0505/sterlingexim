import { NextResponse } from 'next/server';
import {
  DEFAULT_HERO_SETTINGS,
  HeroSliderSettings,
} from '@/lib/heroSliderStore';

// In-memory runtime storage for server-side persistence
let currentHeroSettings: HeroSliderSettings = { ...DEFAULT_HERO_SETTINGS };

export async function GET() {
  return NextResponse.json({
    success: true,
    settings: currentHeroSettings,
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    currentHeroSettings = {
      autoScrollEnabled:
        typeof body.autoScrollEnabled === 'boolean'
          ? body.autoScrollEnabled
          : currentHeroSettings.autoScrollEnabled,
      intervalSeconds:
        typeof body.intervalSeconds === 'number' && body.intervalSeconds > 0
          ? body.intervalSeconds
          : currentHeroSettings.intervalSeconds,
      pauseOnHover:
        typeof body.pauseOnHover === 'boolean'
          ? body.pauseOnHover
          : currentHeroSettings.pauseOnHover,
      slides:
        Array.isArray(body.slides) && body.slides.length > 0
          ? body.slides
          : currentHeroSettings.slides,
    };

    return NextResponse.json({
      success: true,
      message: 'Hero showcase settings updated successfully',
      settings: currentHeroSettings,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to update hero settings' },
      { status: 500 }
    );
  }
}
