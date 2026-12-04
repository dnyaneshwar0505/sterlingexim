import { NextResponse } from 'next/server';
import { isSupabaseConfigured, signInWithSupabase } from '@/lib/supabase';
import {
  getServerAdminCredentials,
  createSignedAdminToken,
} from '@/lib/serverAuthStore';
import type { AdminUser } from '@/lib/auth';

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);
    const cleanEmail = typeof body?.email === 'string' ? body.email.trim().toLowerCase() : '';
    const cleanPassword = typeof body?.password === 'string' ? body.password.trim() : '';

    if (!cleanEmail || !cleanPassword) {
      return NextResponse.json(
        { success: false, error: 'Please enter both email and password.' },
        { status: 400 }
      );
    }

    let authenticatedUser: AdminUser | null = null;

    // 1. Try Supabase Auth if configured
    if (isSupabaseConfigured()) {
      const supabaseRes = await signInWithSupabase(cleanEmail, cleanPassword);
      if (!supabaseRes.error && supabaseRes.user) {
        authenticatedUser = {
          email: supabaseRes.user.email,
          name: 'Sterling Exim Admin',
          role: 'super_admin',
          loggedInAt: new Date().toISOString(),
          token: createSignedAdminToken(supabaseRes.user.email),
        };
      }
    }

    // 2. Check server-persisted / default admin credentials
    if (!authenticatedUser) {
      const creds = getServerAdminCredentials();
      if (cleanEmail === creds.email && cleanPassword === creds.password) {
        authenticatedUser = {
          email: cleanEmail,
          name: 'STERLING EXIM Executive Desk',
          role: 'super_admin',
          loggedInAt: new Date().toISOString(),
          token: createSignedAdminToken(cleanEmail),
        };
      }
    }

    if (!authenticatedUser) {
      return NextResponse.json(
        {
          success: false,
          error: 'Invalid email or password. Please verify your administrative credentials.',
        },
        { status: 401 }
      );
    }

    const response = NextResponse.json({
      success: true,
      user: authenticatedUser,
    });

    if (authenticatedUser.token) {
      response.cookies.set('sterling_admin_token', authenticatedUser.token, {
        httpOnly: false,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: 60 * 60 * 24 * 7,
        path: '/',
      });
    }

    return response;
  } catch {
    return NextResponse.json(
      { success: false, error: 'Authentication processing failed' },
      { status: 500 }
    );
  }
}
