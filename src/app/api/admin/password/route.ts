import { NextResponse } from 'next/server';
import {
  getServerAdminCredentials,
  updateServerAdminPassword,
  resetServerAdminPassword,
  verifySignedAdminToken,
  createResetOtp,
  verifyAndConsumeResetOtp,
} from '@/lib/serverAuthStore';
import { sendAdminResetOtpEmail } from '@/lib/email';

function extractCookieToken(request: Request): string | null {
  const authHeader = request.headers.get('authorization');
  if (authHeader?.startsWith('Bearer ')) {
    return authHeader.slice(7).trim();
  }

  const cookieHeader = request.headers.get('cookie') || '';
  const match = cookieHeader
    .split(';')
    .map((c) => c.trim())
    .find((c) => c.startsWith('sterling_admin_token='));

  if (!match) return null;
  return decodeURIComponent(match.slice('sterling_admin_token='.length));
}

function isStrongEnough(password: string): { valid: boolean; error?: string } {
  if (!password || password.length < 8) {
    return { valid: false, error: 'New password must be at least 8 characters long.' };
  }
  return { valid: true };
}

export async function GET(request: Request) {
  const token = extractCookieToken(request);
  const verified = verifySignedAdminToken(token);

  if (!verified.valid) {
    return NextResponse.json(
      {
        success: false,
        error: 'Session expired or invalid. Please sign out and sign in again to view credentials.',
      },
      { status: 401 }
    );
  }

  const creds = getServerAdminCredentials();
  return NextResponse.json({
    success: true,
    email: creds.email,
    currentPassword: creds.password,
    isCustomPassword: creds.isCustomPassword,
    updatedAt: creds.updatedAt,
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);
    if (!body || typeof body !== 'object') {
      return NextResponse.json({ success: false, error: 'Invalid request payload.' }, { status: 400 });
    }

    const action = String(body.action || 'change');
    const creds = getServerAdminCredentials();

    // -------------------------------------------------------------------------
    // Authenticated Dashboard Actions
    // -------------------------------------------------------------------------
    if (action === 'change' || action === 'reset_default') {
      const token = extractCookieToken(request);
      const verified = verifySignedAdminToken(token);

      if (!verified.valid) {
        return NextResponse.json(
          {
            success: false,
            error: 'Session expired or invalid. Please sign in again to update your password.',
          },
          { status: 401 }
        );
      }

      if (action === 'reset_default') {
        const res = resetServerAdminPassword();
        return NextResponse.json({
          success: true,
          message: 'Admin password has been reset to the default credential.',
          currentPassword: res.password,
          isCustomPassword: false,
          updatedAt: res.updatedAt,
        });
      }

      const currentPassword = typeof body.currentPassword === 'string' ? body.currentPassword : '';
      const newPassword = typeof body.newPassword === 'string' ? body.newPassword.trim() : '';

      if (currentPassword !== creds.password) {
        return NextResponse.json(
          { success: false, error: 'Current password is incorrect.' },
          { status: 400 }
        );
      }

      const check = isStrongEnough(newPassword);
      if (!check.valid) {
        return NextResponse.json({ success: false, error: check.error }, { status: 400 });
      }

      const updated = updateServerAdminPassword(newPassword);
      return NextResponse.json({
        success: true,
        message: 'Admin password updated successfully.',
        currentPassword: newPassword,
        isCustomPassword: true,
        updatedAt: updated.updatedAt,
      });
    }

    // -------------------------------------------------------------------------
    // Login Screen Action 1: Change using known current password
    // -------------------------------------------------------------------------
    if (action === 'verify_and_change') {
      const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
      const currentPassword = typeof body.currentPassword === 'string' ? body.currentPassword : '';
      const newPassword = typeof body.newPassword === 'string' ? body.newPassword.trim() : '';

      if (email !== creds.email || currentPassword !== creds.password) {
        return NextResponse.json(
          { success: false, error: 'Admin email or current password does not match.' },
          { status: 401 }
        );
      }

      const check = isStrongEnough(newPassword);
      if (!check.valid) {
        return NextResponse.json({ success: false, error: check.error }, { status: 400 });
      }

      const updated = updateServerAdminPassword(newPassword);
      return NextResponse.json({
        success: true,
        message: 'Password updated! You can now sign in with your new password.',
        updatedAt: updated.updatedAt,
      });
    }

    // -------------------------------------------------------------------------
    // Login Screen Action 2: Request Email OTP Code
    // -------------------------------------------------------------------------
    if (action === 'request_otp') {
      const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';

      if (email !== creds.email) {
        return NextResponse.json(
          { success: false, error: 'No admin account matches that email address.' },
          { status: 404 }
        );
      }

      const otpCode = createResetOtp(creds.email);
      const mailResult = await sendAdminResetOtpEmail(creds.email, otpCode);

      if (!mailResult.ok) {
        return NextResponse.json(
          {
            success: false,
            configured: mailResult.configured,
            error: mailResult.configured
              ? 'Failed to send verification code email. Please check your email provider logs.'
              : 'Email delivery is not configured in .env.local yet. Please use "Change Using Current Password" or update .env.local.',
          },
          { status: mailResult.configured ? 502 : 503 }
        );
      }

      return NextResponse.json({
        success: true,
        message: `A 6-digit verification code has been sent to ${creds.email}.`,
      });
    }

    // -------------------------------------------------------------------------
    // Login Screen Action 3: Confirm Email OTP & Set New Password
    // -------------------------------------------------------------------------
    if (action === 'confirm_otp') {
      const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
      const otp = typeof body.otp === 'string' ? body.otp.trim() : '';
      const newPassword = typeof body.newPassword === 'string' ? body.newPassword.trim() : '';

      if (email !== creds.email) {
        return NextResponse.json(
          { success: false, error: 'Invalid admin email address.' },
          { status: 400 }
        );
      }

      const check = isStrongEnough(newPassword);
      if (!check.valid) {
        return NextResponse.json({ success: false, error: check.error }, { status: 400 });
      }

      const otpCheck = verifyAndConsumeResetOtp(creds.email, otp);
      if (!otpCheck.valid) {
        return NextResponse.json(
          { success: false, error: otpCheck.error },
          { status: 400 }
        );
      }

      const updated = updateServerAdminPassword(newPassword);
      return NextResponse.json({
        success: true,
        message: 'Password reset successfully! You can now sign in with your new password.',
        updatedAt: updated.updatedAt,
      });
    }

    return NextResponse.json({ success: false, error: 'Unsupported action.' }, { status: 400 });
  } catch (err) {
    console.error('[Admin Password API] Error:', err);
    return NextResponse.json(
      { success: false, error: 'Unable to process password request.' },
      { status: 500 }
    );
  }
}
