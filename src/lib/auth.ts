/**
 * ============================================================================
 * STERLING EXIM — ADMIN AUTHENTICATION & ACCESS CONTROL
 * ============================================================================
 * Provides secure session management:
 * - Delegates browser sign-in to /api/admin/auth (supporting dynamic resets
 *   and Supabase Auth)
 * - Cookie and localStorage token synchronization
 * - Route guards to prevent unauthorized access
 * ============================================================================
 */

import { isSupabaseConfigured, signInWithSupabase } from './supabase';

const ADMIN_SESSION_KEY = 'sterling_admin_session_v1';
const DEFAULT_ADMIN_EMAIL = 'sterlingexim01@gmail.com';
const DEFAULT_ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'Sterling@Exim2026!';

export interface AdminUser {
  email: string;
  name: string;
  role: 'super_admin' | 'catalogue_manager';
  loggedInAt: string;
  token?: string;
}

/**
 * Perform Admin Login
 */
export async function loginAdmin(
  email: string,
  password: string
): Promise<{ success: boolean; user?: AdminUser; error?: string }> {
  const cleanEmail = email.trim().toLowerCase();
  const cleanPassword = password.trim();

  if (!cleanEmail || !cleanPassword) {
    return { success: false, error: 'Please enter both email and password.' };
  }

  // Browser path: always validate against server auth endpoint so password resets apply immediately
  if (typeof window !== 'undefined') {
    try {
      const res = await fetch('/api/admin/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: cleanEmail, password: cleanPassword }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data?.success || !data?.user) {
        return {
          success: false,
          error:
            data?.error ||
            'Invalid email or password. Please verify your administrative credentials.',
        };
      }

      setAdminSession(data.user);
      return { success: true, user: data.user };
    } catch {
      return {
        success: false,
        error: 'Unable to verify credentials with the server. Please try again.',
      };
    }
  }

  // Server fallback path
  if (isSupabaseConfigured()) {
    const supabaseRes = await signInWithSupabase(cleanEmail, cleanPassword);
    if (!supabaseRes.error && supabaseRes.user) {
      const user: AdminUser = {
        email: supabaseRes.user.email,
        name: 'Sterling Exim Admin',
        role: 'super_admin',
        loggedInAt: new Date().toISOString(),
        token: supabaseRes.token,
      };
      return { success: true, user };
    }
  }

  const validEmail = (process.env.ADMIN_EMAIL || DEFAULT_ADMIN_EMAIL).toLowerCase();
  const validPassword = process.env.ADMIN_PASSWORD || DEFAULT_ADMIN_PASSWORD;

  if (cleanEmail === validEmail && cleanPassword === validPassword) {
    const user: AdminUser = {
      email: cleanEmail,
      name: 'STERLING EXIM Executive Desk',
      role: 'super_admin',
      loggedInAt: new Date().toISOString(),
      token: `ste_auth_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`,
    };
    return { success: true, user };
  }

  return {
    success: false,
    error: 'Invalid email or password. Please verify your administrative credentials.',
  };
}

/**
 * Set session in client storage & cookie
 */
export function setAdminSession(user: AdminUser): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(ADMIN_SESSION_KEY, JSON.stringify(user));
    // Set 7-day session cookie
    document.cookie = `sterling_admin_token=${user.token}; path=/; max-age=604800; SameSite=Strict`;
    window.dispatchEvent(new Event('sterling_admin_auth_changed'));
  } catch (e) {
    console.error('Failed to set admin session:', e);
  }
}

/**
 * Get current session
 */
export function getAdminSession(): AdminUser | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(ADMIN_SESSION_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as AdminUser;
  } catch {
    return null;
  }
}

/**
 * Check if current client has active authenticated session
 */
export function isAuthenticated(): boolean {
  return getAdminSession() !== null;
}

/**
 * Logout admin
 */
export function logoutAdmin(): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.removeItem(ADMIN_SESSION_KEY);
    document.cookie = 'sterling_admin_token=; path=/; max-age=0; SameSite=Strict';
    window.dispatchEvent(new Event('sterling_admin_auth_changed'));
  } catch (e) {
    console.error('Failed to clear admin session:', e);
  }
}
