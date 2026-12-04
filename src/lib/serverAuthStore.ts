import fs from 'fs';
import path from 'path';
import crypto from 'crypto';

const DATA_DIR = path.join(process.cwd(), '.data');
const AUTH_FILE = path.join(DATA_DIR, 'admin-auth.json');

interface PersistedAuthData {
  customPassword: string | null;
  updatedAt: string | null;
}

interface ResetOtpEntry {
  code: string;
  expiresAt: number;
  attempts: number;
}

const globalForAuth = globalThis as unknown as {
  __sterlingAdminAuthCache?: PersistedAuthData;
  __sterlingResetOtps?: Map<string, ResetOtpEntry>;
};

if (!globalForAuth.__sterlingResetOtps) {
  globalForAuth.__sterlingResetOtps = new Map<string, ResetOtpEntry>();
}

function getAuthSecret(): string {
  return (
    process.env.ADMIN_AUTH_SECRET ||
    process.env.ADMIN_PASSWORD ||
    'sterling-exim-admin-signing-key-2026'
  );
}

function readPersistedAuth(): PersistedAuthData {
  if (globalForAuth.__sterlingAdminAuthCache) {
    return globalForAuth.__sterlingAdminAuthCache;
  }

  try {
    if (fs.existsSync(AUTH_FILE)) {
      const raw = fs.readFileSync(AUTH_FILE, 'utf8');
      const parsed = JSON.parse(raw);
      const data: PersistedAuthData = {
        customPassword:
          typeof parsed.customPassword === 'string' && parsed.customPassword.length > 0
            ? parsed.customPassword
            : null,
        updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : null,
      };
      globalForAuth.__sterlingAdminAuthCache = data;
      return data;
    }
  } catch (err) {
    console.warn('[Admin Auth Store] Unable to read persisted auth file:', err);
  }

  const fallback: PersistedAuthData = { customPassword: null, updatedAt: null };
  globalForAuth.__sterlingAdminAuthCache = fallback;
  return fallback;
}

function writePersistedAuth(data: PersistedAuthData): void {
  globalForAuth.__sterlingAdminAuthCache = data;
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(AUTH_FILE, JSON.stringify(data, null, 2), 'utf8');
  } catch (err) {
    console.warn('[Admin Auth Store] Unable to write persisted auth file (using memory store):', err);
  }
}

export function getServerAdminCredentials(): {
  email: string;
  password: string;
  defaultPassword: string;
  isCustomPassword: boolean;
  updatedAt: string | null;
} {
  const email = (process.env.ADMIN_EMAIL || 'sterlingexim01@gmail.com').trim().toLowerCase();
  const defaultPassword = process.env.ADMIN_PASSWORD || 'Sterling@Exim2026!';
  const persisted = readPersistedAuth();

  if (persisted.customPassword) {
    return {
      email,
      password: persisted.customPassword,
      defaultPassword,
      isCustomPassword: true,
      updatedAt: persisted.updatedAt,
    };
  }

  return {
    email,
    password: defaultPassword,
    defaultPassword,
    isCustomPassword: false,
    updatedAt: persisted.updatedAt,
  };
}

export function updateServerAdminPassword(newPassword: string): { updatedAt: string } {
  const updatedAt = new Date().toISOString();
  writePersistedAuth({
    customPassword: newPassword,
    updatedAt,
  });
  return { updatedAt };
}

export function resetServerAdminPassword(): { updatedAt: string; password: string } {
  const updatedAt = new Date().toISOString();
  writePersistedAuth({
    customPassword: null,
    updatedAt,
  });
  const creds = getServerAdminCredentials();
  return { updatedAt, password: creds.password };
}

export function createSignedAdminToken(email: string): string {
  const now = Date.now();
  const payload = Buffer.from(
    JSON.stringify({
      email: email.toLowerCase(),
      iat: now,
      exp: now + 7 * 24 * 60 * 60 * 1000,
    }),
    'utf8'
  ).toString('base64url');

  const signature = crypto
    .createHmac('sha256', getAuthSecret())
    .update(payload)
    .digest('base64url');

  return `${payload}.${signature}`;
}

export function verifySignedAdminToken(token: string | undefined | null): { valid: boolean; email?: string } {
  if (!token || typeof token !== 'string') return { valid: false };
  const parts = token.split('.');
  if (parts.length !== 2) return { valid: false };

  const [payload, providedSig] = parts;
  const expectedSig = crypto
    .createHmac('sha256', getAuthSecret())
    .update(payload)
    .digest('base64url');

  try {
    const a = Buffer.from(providedSig, 'utf8');
    const b = Buffer.from(expectedSig, 'utf8');
    if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
      return { valid: false };
    }

    const decoded = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    if (!decoded?.email || typeof decoded.exp !== 'number' || Date.now() > decoded.exp) {
      return { valid: false };
    }
    return { valid: true, email: String(decoded.email) };
  } catch {
    return { valid: false };
  }
}

export function createResetOtp(email: string): string {
  const clean = email.trim().toLowerCase();
  const code = String(Math.floor(100000 + Math.random() * 900000));
  globalForAuth.__sterlingResetOtps!.set(clean, {
    code,
    expiresAt: Date.now() + 15 * 60 * 1000,
    attempts: 0,
  });
  return code;
}

export function verifyAndConsumeResetOtp(
  email: string,
  code: string
): { valid: boolean; error?: string } {
  const clean = email.trim().toLowerCase();
  const store = globalForAuth.__sterlingResetOtps!;
  const entry = store.get(clean);

  if (!entry) {
    return { valid: false, error: 'No active reset code found. Please request a new code.' };
  }

  if (Date.now() > entry.expiresAt) {
    store.delete(clean);
    return { valid: false, error: 'Verification code has expired. Please request a new code.' };
  }

  if (entry.attempts >= 5) {
    store.delete(clean);
    return { valid: false, error: 'Too many invalid attempts. Please request a new code.' };
  }

  if (entry.code !== code.trim()) {
    entry.attempts += 1;
    return { valid: false, error: 'Incorrect verification code. Please check and try again.' };
  }

  store.delete(clean);
  return { valid: true };
}
