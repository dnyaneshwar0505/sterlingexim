'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Lock,
  Mail,
  Eye,
  EyeOff,
  ShieldCheck,
  ArrowRight,
  Loader2,
  AlertCircle,
  KeyRound,
  X,
  CheckCircle2,
} from 'lucide-react';
import { companyConfig } from '@/data/company';
import { isAuthenticated, loginAdmin } from '@/lib/auth';
import { isSupabaseConfigured } from '@/lib/supabase';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [supabaseActive, setSupabaseActive] = useState(false);

  // Reset Password Modal state
  const [isResetModalOpen, setIsResetModalOpen] = useState(false);
  const [resetMode, setResetMode] = useState<'current' | 'otp'>('current');
  const [resetEmail, setResetEmail] = useState('sterlingexim01@gmail.com');
  const [resetCurrentPwd, setResetCurrentPwd] = useState('');
  const [resetNewPwd, setResetNewPwd] = useState('');
  const [resetConfirmPwd, setResetConfirmPwd] = useState('');
  const [resetOtp, setResetOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [showResetCurrent, setShowResetCurrent] = useState(false);
  const [showResetNew, setShowResetNew] = useState(false);
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [resetLoading, setResetLoading] = useState(false);
  const [resetError, setResetError] = useState('');
  const [resetSuccess, setResetSuccess] = useState('');

  useEffect(() => {
    if (isAuthenticated()) {
      router.push('/admin/dashboard');
    }
    setSupabaseActive(isSupabaseConfigured());
  }, [router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    setLoading(true);

    try {
      const res = await loginAdmin(email, password);
      if (res.success) {
        router.push('/admin/dashboard');
      } else {
        setErrorMessage(res.error || 'Authentication failed. Please verify credentials.');
      }
    } catch {
      setErrorMessage('An unexpected error occurred during sign-in.');
    } finally {
      setLoading(false);
    }
  };

  const handleUseDefaultCredentials = () => {
    setEmail('sterlingexim01@gmail.com');
    setPassword('Sterling@Exim2026!');
    setErrorMessage('');
  };

  const openResetModal = () => {
    setResetEmail(email.trim() || 'sterlingexim01@gmail.com');
    setResetCurrentPwd('');
    setResetNewPwd('');
    setResetConfirmPwd('');
    setResetOtp('');
    setOtpSent(false);
    setResetError('');
    setResetSuccess('');
    setIsResetModalOpen(true);
  };

  const handleRequestOtp = async () => {
    setResetError('');
    setResetSuccess('');
    if (!resetEmail.trim()) {
      setResetError('Please enter the admin email address.');
      return;
    }

    setResetLoading(true);
    try {
      const res = await fetch('/api/admin/password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'request_otp',
          email: resetEmail.trim(),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data?.success) {
        setResetError(data?.error || 'Could not send verification code.');
        return;
      }
      setOtpSent(true);
      setResetSuccess(data.message || 'Verification code sent to your email.');
    } catch {
      setResetError('Network error while requesting verification code.');
    } finally {
      setResetLoading(false);
    }
  };

  const handleResetSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setResetError('');
    setResetSuccess('');

    if (!resetEmail.trim()) {
      setResetError('Please enter your admin email address.');
      return;
    }
    if (resetNewPwd.trim().length < 8) {
      setResetError('New password must be at least 8 characters long.');
      return;
    }
    if (resetNewPwd.trim() !== resetConfirmPwd.trim()) {
      setResetError('New password and confirmation do not match.');
      return;
    }

    setResetLoading(true);
    try {
      const payload =
        resetMode === 'current'
          ? {
              action: 'verify_and_change',
              email: resetEmail.trim(),
              currentPassword: resetCurrentPwd.trim(),
              newPassword: resetNewPwd.trim(),
            }
          : {
              action: 'confirm_otp',
              email: resetEmail.trim(),
              otp: resetOtp.trim(),
              newPassword: resetNewPwd.trim(),
            };

      const res = await fetch('/api/admin/password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data?.success) {
        setResetError(data?.error || 'Failed to reset password.');
        return;
      }

      setResetSuccess(data.message || 'Password updated! You can now sign in.');
      setEmail(resetEmail.trim());
      setPassword(resetNewPwd.trim());
      setResetCurrentPwd('');
      setResetNewPwd('');
      setResetConfirmPwd('');
      setResetOtp('');
    } catch {
      setResetError('Network error while updating password.');
    } finally {
      setResetLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0E0F0E] text-[#F8F6F1] flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-[#A88B68]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10 text-center">
        {/* Brand Emblem */}
        <Link href="/" className="inline-flex flex-col items-center gap-3 group focus:outline-none mb-4">
          <div className="relative h-16 w-16 rounded-sm overflow-hidden bg-[#121312] border border-[#A88B68]/50 shadow-lg p-1">
            <Image
              src={companyConfig.logoSymbol}
              alt="STERLING EXIM"
              width={64}
              height={64}
              className="object-contain h-full w-full"
              priority
            />
          </div>
          <div>
            <h1 className="font-serif text-2xl tracking-[0.15em] font-bold text-white">
              STERLING EXIM
            </h1>
            <p className="text-[10px] tracking-[0.25em] uppercase text-[#A88B68] font-semibold mt-0.5">
              Product Management Portal
            </p>
          </div>
        </Link>
      </div>

      <div className="mt-4 sm:mx-auto sm:w-full sm:max-w-md relative z-10 px-4">
        <div className="bg-[#161716] py-8 px-6 sm:px-10 shadow-2xl rounded-sm border border-[#2C2E2C]">
          <div className="mb-6 text-center">
            <h2 className="font-serif text-xl font-bold text-white">
              Administrator Sign In
            </h2>
            <p className="text-xs text-[#B7AA98] mt-1">
              Enter your credentials to manage products, pricing, and catalogue visibility.
            </p>
          </div>

          {errorMessage && (
            <div className="mb-6 p-3 rounded-sm bg-rose-950/40 border border-rose-800/40 flex items-start gap-2.5 text-rose-300 text-xs">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-400" />
              <span>{errorMessage}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="admin-email" className="block text-xs uppercase tracking-wider text-[#D8C8B2] font-semibold mb-1.5">
                Admin Email Address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#8E7F6C]">
                  <Mail className="w-4 h-4" />
                </div>
                <input
                  id="admin-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@sterlingexim.com"
                  className="block w-full pl-10 pr-3 py-2.5 bg-[#0F100F] border border-[#333633] rounded-sm text-sm text-white placeholder-[#575A57] focus:outline-none focus:border-[#A88B68] focus:ring-1 focus:ring-[#A88B68] transition-colors"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="admin-password" className="block text-xs uppercase tracking-wider text-[#D8C8B2] font-semibold">
                  Password
                </label>
                <button
                  type="button"
                  onClick={openResetModal}
                  className="text-[11px] text-[#C5A265] hover:text-white underline font-medium transition-colors"
                >
                  Reset Password?
                </button>
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#8E7F6C]">
                  <Lock className="w-4 h-4" />
                </div>
                <input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="block w-full pl-10 pr-20 py-2.5 bg-[#0F100F] border border-[#333633] rounded-sm text-sm text-white placeholder-[#575A57] focus:outline-none focus:border-[#A88B68] focus:ring-1 focus:ring-[#A88B68] transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center gap-1 text-[#8E7F6C] hover:text-[#D8C8B2] text-[11px]"
                  aria-label={showPassword ? 'Hide password' : 'View password'}
                >
                  {showPassword ? (
                    <>
                      <EyeOff className="w-4 h-4 text-[#C5A265]" />
                      <span>Hide</span>
                    </>
                  ) : (
                    <>
                      <Eye className="w-4 h-4 text-[#C5A265]" />
                      <span>View</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={loading}
                className="w-full luxury-button-gold text-xs py-3 justify-center shadow-lg disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Signing in...</span>
                  </>
                ) : (
                  <>
                    <span>Authenticate &amp; Access Dashboard</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Quick-Fill Demonstration Helper */}
          <div className="mt-6 pt-5 border-t border-[#2C2E2C] text-center">
            <p className="text-[11px] text-[#8E7F6C] mb-2">
              Default Executive Credentials:
            </p>
            <button
              type="button"
              onClick={handleUseDefaultCredentials}
              className="text-xs text-[#A88B68] hover:text-[#D8C8B2] underline font-medium transition-colors"
            >
              Autofill Owner Credentials (sterlingexim01@gmail.com)
            </button>
          </div>

          {/* Database Mode Status */}
          <div className="mt-4 pt-3 border-t border-[#232423] flex items-center justify-between text-[10px] text-[#8E7F6C]">
            <span>Database Backend:</span>
            <span className="inline-flex items-center gap-1 font-semibold text-[#D8C8B2]">
              <span className={`w-1.5 h-1.5 rounded-full ${supabaseActive ? 'bg-emerald-500' : 'bg-[#A88B68]'}`} />
              {supabaseActive ? 'Supabase PostgreSQL' : 'Local Persistent Store'}
            </span>
          </div>
        </div>

        {/* Back to public link */}
        <div className="mt-6 text-center">
          <Link
            href="/"
            className="text-xs text-[#8E7F6C] hover:text-[#D8C8B2] transition-colors"
          >
            &larr; Return to Public Website
          </Link>
        </div>
      </div>

      {/* Reset Password Modal */}
      {isResetModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs">
          <div className="bg-[#161716] border border-[#C5A265]/40 rounded-sm w-full max-w-md p-6 space-y-5 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-[#2C2E2C]">
              <h3 className="font-serif text-lg font-bold text-white flex items-center gap-2">
                <KeyRound className="w-4 h-4 text-[#C5A265]" />
                <span>Reset Admin Password</span>
              </h3>
              <button
                type="button"
                onClick={() => setIsResetModalOpen(false)}
                className="text-[#8E7F6C] hover:text-white p-1"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Method Switcher */}
            <div className="grid grid-cols-2 gap-2 p-1 bg-[#121312] border border-[#2C2E2C] rounded-xs text-[11px]">
              <button
                type="button"
                onClick={() => {
                  setResetMode('current');
                  setResetError('');
                  setResetSuccess('');
                }}
                className={`py-1.5 px-2 rounded-xs font-medium transition-colors ${
                  resetMode === 'current'
                    ? 'bg-[#C5A265] text-[#121312] font-bold'
                    : 'text-[#A0A0A0] hover:text-white'
                }`}
              >
                Using Current Password
              </button>
              <button
                type="button"
                onClick={() => {
                  setResetMode('otp');
                  setResetError('');
                  setResetSuccess('');
                }}
                className={`py-1.5 px-2 rounded-xs font-medium transition-colors ${
                  resetMode === 'otp'
                    ? 'bg-[#C5A265] text-[#121312] font-bold'
                    : 'text-[#A0A0A0] hover:text-white'
                }`}
              >
                Via Email Code
              </button>
            </div>

            {resetError && (
              <div className="p-3 bg-rose-950/40 border border-rose-800/40 rounded-xs text-rose-300 text-xs flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-400" />
                <span>{resetError}</span>
              </div>
            )}

            {resetSuccess && (
              <div className="p-3 bg-emerald-950/40 border border-emerald-800/40 rounded-xs text-emerald-300 text-xs flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-400" />
                <span>{resetSuccess}</span>
              </div>
            )}

            <form onSubmit={handleResetSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block text-[#D8C8B2] font-medium mb-1">
                  Admin Email Address
                </label>
                <div className="flex gap-2">
                  <input
                    type="email"
                    required
                    value={resetEmail}
                    onChange={(e) => setResetEmail(e.target.value)}
                    className="flex-1 min-w-0 px-3 py-2 bg-[#121312] border border-[#333633] rounded-xs text-white focus:outline-none focus:border-[#C5A265]"
                  />
                  {resetMode === 'otp' && (
                    <button
                      type="button"
                      disabled={resetLoading}
                      onClick={handleRequestOtp}
                      className="px-3 py-2 bg-[#222422] hover:bg-[#C5A265] hover:text-[#121312] text-[#C5A265] border border-[#C5A265]/40 rounded-xs font-semibold transition-colors shrink-0"
                    >
                      {otpSent ? 'Resend Code' : 'Send Code'}
                    </button>
                  )}
                </div>
              </div>

              {resetMode === 'current' ? (
                <div>
                  <label className="block text-[#D8C8B2] font-medium mb-1">
                    Current Password
                  </label>
                  <div className="relative">
                    <input
                      type={showResetCurrent ? 'text' : 'password'}
                      required
                      value={resetCurrentPwd}
                      onChange={(e) => setResetCurrentPwd(e.target.value)}
                      placeholder="Enter existing password"
                      className="w-full px-3 py-2 pr-10 bg-[#121312] border border-[#333633] rounded-xs text-white focus:outline-none focus:border-[#C5A265]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowResetCurrent((p) => !p)}
                      className="absolute inset-y-0 right-0 pr-3 flex items-center text-[#8E7F6C] hover:text-white"
                    >
                      {showResetCurrent ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>
              ) : (
                <div>
                  <label className="block text-[#D8C8B2] font-medium mb-1">
                    6-Digit Email Verification Code
                  </label>
                  <input
                    type="text"
                    required
                    value={resetOtp}
                    onChange={(e) => setResetOtp(e.target.value)}
                    placeholder="Enter 6-digit code sent to email"
                    className="w-full px-3 py-2 bg-[#121312] border border-[#333633] rounded-xs text-white font-mono tracking-widest focus:outline-none focus:border-[#C5A265]"
                  />
                </div>
              )}

              <div>
                <label className="block text-[#D8C8B2] font-medium mb-1">
                  New Password (min. 8 characters)
                </label>
                <div className="relative">
                  <input
                    type={showResetNew ? 'text' : 'password'}
                    required
                    minLength={8}
                    value={resetNewPwd}
                    onChange={(e) => setResetNewPwd(e.target.value)}
                    placeholder="Enter new password"
                    className="w-full px-3 py-2 pr-10 bg-[#121312] border border-[#333633] rounded-xs text-white focus:outline-none focus:border-[#C5A265]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowResetNew((p) => !p)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-[#8E7F6C] hover:text-white"
                  >
                    {showResetNew ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-[#D8C8B2] font-medium mb-1">
                  Confirm New Password
                </label>
                <div className="relative">
                  <input
                    type={showResetConfirm ? 'text' : 'password'}
                    required
                    minLength={8}
                    value={resetConfirmPwd}
                    onChange={(e) => setResetConfirmPwd(e.target.value)}
                    placeholder="Re-enter new password"
                    className="w-full px-3 py-2 pr-10 bg-[#121312] border border-[#333633] rounded-xs text-white focus:outline-none focus:border-[#C5A265]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowResetConfirm((p) => !p)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-[#8E7F6C] hover:text-white"
                  >
                    {showResetConfirm ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              <div className="pt-2 flex items-center justify-end gap-3 border-t border-[#232423]">
                <button
                  type="button"
                  onClick={() => setIsResetModalOpen(false)}
                  className="luxury-button-secondary text-xs py-2 px-4 text-white border-[#333]"
                >
                  Close
                </button>
                <button
                  type="submit"
                  disabled={resetLoading}
                  className="luxury-button-gold text-xs py-2 px-5 disabled:opacity-50"
                >
                  {resetLoading ? 'Updating...' : 'Update Password'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
