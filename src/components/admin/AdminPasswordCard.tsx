'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import {
  KeyRound,
  Eye,
  EyeOff,
  Copy,
  Check,
  RotateCcw,
  ShieldCheck,
  AlertCircle,
  Loader2,
  Lock,
  LogOut,
} from 'lucide-react';
import { getAdminSession, logoutAdmin } from '@/lib/auth';

interface AdminPasswordCardProps {
  onNotify?: (message: string) => void;
}

export default function AdminPasswordCard({ onNotify }: AdminPasswordCardProps) {
  const router = useRouter();

  const [loadingInfo, setLoadingInfo] = useState(true);
  const [sessionExpired, setSessionExpired] = useState(false);
  const [adminEmail, setAdminEmail] = useState('sterlingexim01@gmail.com');
  const [currentStoredPassword, setCurrentStoredPassword] = useState('');
  const [isCustomPassword, setIsCustomPassword] = useState(false);
  const [updatedAt, setUpdatedAt] = useState<string | null>(null);

  // View & Copy toggles for stored password
  const [revealStoredPassword, setRevealStoredPassword] = useState(false);
  const [copiedPassword, setCopiedPassword] = useState(false);

  // Change / Reset form state
  const [currentPasswordInput, setCurrentPasswordInput] = useState('');
  const [newPasswordInput, setNewPasswordInput] = useState('');
  const [confirmPasswordInput, setConfirmPasswordInput] = useState('');

  const [showCurrentInput, setShowCurrentInput] = useState(false);
  const [showNewInput, setShowNewInput] = useState(false);
  const [showConfirmInput, setShowConfirmInput] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [isResetModalOpen, setIsResetModalOpen] = useState(false);

  const getAuthHeaders = useCallback(() => {
    const session = getAdminSession();
    const headers: Record<string, string> = { 'Content-Type': 'application/json' };
    if (session?.token) {
      headers.Authorization = `Bearer ${session.token}`;
    }
    return headers;
  }, []);

  const fetchPasswordInfo = useCallback(async () => {
    setLoadingInfo(true);
    try {
      const res = await fetch('/api/admin/password', {
        method: 'GET',
        headers: getAuthHeaders(),
        cache: 'no-store',
      });

      if (res.status === 401) {
        setSessionExpired(true);
        return;
      }

      const data = await res.json().catch(() => null);
      if (res.ok && data?.success) {
        setSessionExpired(false);
        setAdminEmail(data.email || 'sterlingexim01@gmail.com');
        setCurrentStoredPassword(data.currentPassword || '');
        setIsCustomPassword(Boolean(data.isCustomPassword));
        setUpdatedAt(data.updatedAt || null);
      }
    } catch {
      // Keep quiet on transient error
    } finally {
      setLoadingInfo(false);
    }
  }, [getAuthHeaders]);

  useEffect(() => {
    fetchPasswordInfo();
  }, [fetchPasswordInfo]);

  const handleCopyPassword = async () => {
    if (!currentStoredPassword) return;
    try {
      await navigator.clipboard.writeText(currentStoredPassword);
      setCopiedPassword(true);
      if (onNotify) onNotify('Admin password copied to clipboard');
      setTimeout(() => setCopiedPassword(false), 2000);
    } catch {
      // Clipboard blocked fallback
    }
  };

  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');

    if (!currentPasswordInput.trim()) {
      setErrorMessage('Please enter your current password.');
      return;
    }
    if (newPasswordInput.trim().length < 8) {
      setErrorMessage('New password must be at least 8 characters long.');
      return;
    }
    if (newPasswordInput.trim() !== confirmPasswordInput.trim()) {
      setErrorMessage('New password and confirmation password do not match.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/admin/password', {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify({
          action: 'change',
          currentPassword: currentPasswordInput.trim(),
          newPassword: newPasswordInput.trim(),
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (res.status === 401) {
        setSessionExpired(true);
        setErrorMessage(data?.error || 'Session expired. Please sign in again.');
        return;
      }

      if (!res.ok || !data?.success) {
        setErrorMessage(data?.error || 'Failed to update admin password.');
        return;
      }

      setCurrentStoredPassword(data.currentPassword || newPasswordInput.trim());
      setIsCustomPassword(true);
      setUpdatedAt(data.updatedAt || new Date().toISOString());
      setCurrentPasswordInput('');
      setNewPasswordInput('');
      setConfirmPasswordInput('');
      setSuccessMessage('Admin password updated successfully! Use this new password on your next sign-in.');
      if (onNotify) onNotify('Admin password updated successfully');
    } catch {
      setErrorMessage('Network error while updating password.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleResetToDefault = async () => {
    setErrorMessage('');
    setSuccessMessage('');
    setSubmitting(true);

    try {
      const res = await fetch('/api/admin/password', {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify({ action: 'reset_default' }),
      });

      const data = await res.json().catch(() => ({}));
      if (res.status === 401) {
        setSessionExpired(true);
        setIsResetModalOpen(false);
        return;
      }

      if (!res.ok || !data?.success) {
        setErrorMessage(data?.error || 'Failed to reset password to default.');
        setIsResetModalOpen(false);
        return;
      }

      setCurrentStoredPassword(data.currentPassword || '');
      setIsCustomPassword(false);
      setUpdatedAt(data.updatedAt || new Date().toISOString());
      setIsResetModalOpen(false);
      setSuccessMessage('Admin password has been reset back to the default credential.');
      if (onNotify) onNotify('Admin password reset to default credential');
    } catch {
      setErrorMessage('Network error while resetting password.');
      setIsResetModalOpen(false);
    } finally {
      setSubmitting(false);
    }
  };

  const handleRefreshSession = () => {
    logoutAdmin();
    router.push('/admin/login');
  };

  const newPass = newPasswordInput.trim();
  const hasMinLen = newPass.length >= 8;
  const hasUpperAndLower = /[A-Z]/.test(newPass) && /[a-z]/.test(newPass);
  const hasNumberOrSymbol = /[\d\W]/.test(newPass);

  return (
    <div
      id="password-security"
      className="bg-[#161716] border border-[#2C2E2C] rounded-sm p-5 sm:p-6 shadow-sm space-y-6 scroll-mt-24"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between pb-4 border-b border-[#232423] gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-sm bg-[#C5A265]/15 border border-[#C5A265]/30 text-[#C5A265] flex items-center justify-center shrink-0">
            <KeyRound className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-serif text-lg font-bold text-white tracking-wide">
              Admin Account &amp; Password Security
            </h2>
            <p className="text-xs text-[#8E7F6C] mt-0.5">
              View your active administrator password, set a new password, or reset to default credentials.
            </p>
          </div>
        </div>

        <span
          className={`self-start sm:self-center text-[10px] uppercase tracking-wider font-semibold px-2.5 py-1 rounded-xs border ${
            isCustomPassword
              ? 'bg-emerald-950/40 text-emerald-300 border-emerald-800/40'
              : 'bg-[#121312] text-[#C5A265] border-[#C5A265]/30'
          }`}
        >
          {isCustomPassword ? 'Custom Password Active' : 'Default Credential Active'}
        </span>
      </div>

      {sessionExpired ? (
        <div className="p-5 bg-[#121312] border border-[#C5A265]/40 rounded-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h3 className="text-sm font-semibold text-white flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#C5A265]" />
              <span>Security Session Refresh Required</span>
            </h3>
            <p className="text-xs text-[#A0A0A0]">
              To view or change your administrator password securely, please sign in again to refresh your signed session token.
            </p>
          </div>
          <button
            type="button"
            onClick={handleRefreshSession}
            className="luxury-button-gold text-xs py-2.5 px-4 shrink-0"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Re-sign In</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column: View & Reset Current Password */}
          <div className="lg:col-span-5 space-y-4">
            <div className="p-4 bg-[#121312] border border-[#242624] rounded-sm space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-wider font-semibold text-[#C5A265]">
                  Current Credentials
                </span>
                {updatedAt && (
                  <span className="text-[10px] text-[#8E7F6C]">
                    Updated: {new Date(updatedAt).toLocaleDateString()}
                  </span>
                )}
              </div>

              <div className="space-y-1 text-xs">
                <span className="text-[#8E7F6C] block">Admin Login Email</span>
                <div className="px-3 py-2 bg-[#181A18] border border-[#2C2E2C] rounded-xs font-mono text-white truncate">
                  {adminEmail}
                </div>
              </div>

              <div className="space-y-1.5 text-xs">
                <span className="text-[#8E7F6C] block">Current Admin Password</span>
                {loadingInfo ? (
                  <div className="px-3 py-2.5 bg-[#181A18] border border-[#2C2E2C] rounded-xs text-[#8E7F6C] flex items-center gap-2">
                    <Loader2 className="w-3.5 h-3.5 animate-spin text-[#C5A265]" />
                    <span>Loading password...</span>
                  </div>
                ) : (
                  <div className="flex items-center gap-1.5">
                    <div className="flex-1 min-w-0 px-3 py-2 bg-[#181A18] border border-[#2C2E2C] rounded-xs font-mono text-white truncate select-all">
                      {revealStoredPassword
                        ? currentStoredPassword || 'Not available'
                        : '••••••••••••••••'}
                    </div>
                    <button
                      type="button"
                      onClick={() => setRevealStoredPassword((prev) => !prev)}
                      className="px-2.5 py-2 bg-[#1C1E1C] hover:bg-[#262826] border border-[#333633] hover:border-[#C5A265]/50 text-[#D8C8B2] hover:text-white rounded-xs transition-colors flex items-center gap-1"
                      title={revealStoredPassword ? 'Hide password' : 'View password'}
                      aria-label={revealStoredPassword ? 'Hide password' : 'View password'}
                    >
                      {revealStoredPassword ? (
                        <>
                          <EyeOff className="w-3.5 h-3.5 text-[#C5A265]" />
                          <span className="text-[11px]">Hide</span>
                        </>
                      ) : (
                        <>
                          <Eye className="w-3.5 h-3.5 text-[#C5A265]" />
                          <span className="text-[11px]">View</span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={handleCopyPassword}
                      className="p-2 bg-[#1C1E1C] hover:bg-[#262826] border border-[#333633] hover:border-[#C5A265]/50 text-[#D8C8B2] hover:text-white rounded-xs transition-colors"
                      title="Copy password"
                      aria-label="Copy password"
                    >
                      {copiedPassword ? (
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                )}
              </div>

              <div className="pt-3 border-t border-[#232423] flex items-center justify-between gap-2">
                <span className="text-[11px] text-[#8E7F6C]">
                  Restore default password?
                </span>
                <button
                  type="button"
                  disabled={!isCustomPassword || submitting}
                  onClick={() => setIsResetModalOpen(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xs text-[11px] font-medium text-[#C5A265] hover:text-white bg-[#181A18] hover:bg-[#252725] border border-[#C5A265]/30 disabled:opacity-40 disabled:pointer-events-none transition-colors"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Reset to Default</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Change / Reset Password Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleUpdatePassword}
              className="p-4 sm:p-5 bg-[#121312] border border-[#242624] rounded-sm space-y-4"
            >
              <div className="flex items-center justify-between border-b border-[#232423] pb-2.5">
                <h3 className="text-xs uppercase tracking-wider font-semibold text-white">
                  Set New Admin Password
                </h3>
                <Lock className="w-3.5 h-3.5 text-[#C5A265]" />
              </div>

              {errorMessage && (
                <div className="p-3 bg-rose-950/40 border border-rose-800/40 rounded-xs text-rose-300 text-xs flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-400" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {successMessage && (
                <div className="p-3 bg-emerald-950/40 border border-emerald-800/40 rounded-xs text-emerald-300 text-xs flex items-start gap-2">
                  <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5 text-emerald-400" />
                  <span>{successMessage}</span>
                </div>
              )}

              {/* Current Password */}
              <div className="space-y-1">
                <label
                  htmlFor="pwd-current"
                  className="text-xs font-medium text-[#D8C8B2] block"
                >
                  Current Password
                </label>
                <div className="relative">
                  <input
                    id="pwd-current"
                    type={showCurrentInput ? 'text' : 'password'}
                    required
                    value={currentPasswordInput}
                    onChange={(e) => setCurrentPasswordInput(e.target.value)}
                    placeholder="Enter current password"
                    className="w-full px-3 py-2 pr-10 bg-[#181A18] border border-[#333633] rounded-xs text-xs text-white placeholder-[#666] focus:outline-none focus:border-[#C5A265]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowCurrentInput((p) => !p)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-[#8E7F6C] hover:text-white"
                    aria-label={showCurrentInput ? 'Hide current password' : 'View current password'}
                  >
                    {showCurrentInput ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              {/* New Password + Confirm Password */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label
                    htmlFor="pwd-new"
                    className="text-xs font-medium text-[#D8C8B2] block"
                  >
                    New Password
                  </label>
                  <div className="relative">
                    <input
                      id="pwd-new"
                      type={showNewInput ? 'text' : 'password'}
                      required
                      minLength={8}
                      value={newPasswordInput}
                      onChange={(e) => setNewPasswordInput(e.target.value)}
                      placeholder="Minimum 8 characters"
                      className="w-full px-3 py-2 pr-10 bg-[#181A18] border border-[#333633] rounded-xs text-xs text-white placeholder-[#666] focus:outline-none focus:border-[#C5A265]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowNewInput((p) => !p)}
                      className="absolute inset-y-0 right-0 pr-3 flex items-center text-[#8E7F6C] hover:text-white"
                      aria-label={showNewInput ? 'Hide new password' : 'View new password'}
                    >
                      {showNewInput ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>

                <div className="space-y-1">
                  <label
                    htmlFor="pwd-confirm"
                    className="text-xs font-medium text-[#D8C8B2] block"
                  >
                    Confirm New Password
                  </label>
                  <div className="relative">
                    <input
                      id="pwd-confirm"
                      type={showConfirmInput ? 'text' : 'password'}
                      required
                      minLength={8}
                      value={confirmPasswordInput}
                      onChange={(e) => setConfirmPasswordInput(e.target.value)}
                      placeholder="Re-enter new password"
                      className="w-full px-3 py-2 pr-10 bg-[#181A18] border border-[#333633] rounded-xs text-xs text-white placeholder-[#666] focus:outline-none focus:border-[#C5A265]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmInput((p) => !p)}
                      className="absolute inset-y-0 right-0 pr-3 flex items-center text-[#8E7F6C] hover:text-white"
                      aria-label={showConfirmInput ? 'Hide confirm password' : 'View confirm password'}
                    >
                      {showConfirmInput ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>
              </div>

              {/* Password Strength Checklist */}
              <div className="flex flex-wrap gap-x-4 gap-y-1 text-[10px] text-[#8E7F6C]">
                <span className={hasMinLen ? 'text-emerald-400' : ''}>
                  {hasMinLen ? '✓' : '•'} At least 8 characters
                </span>
                <span className={hasUpperAndLower ? 'text-emerald-400' : ''}>
                  {hasUpperAndLower ? '✓' : '•'} Upper &amp; lowercase letters
                </span>
                <span className={hasNumberOrSymbol ? 'text-emerald-400' : ''}>
                  {hasNumberOrSymbol ? '✓' : '•'} Number or special character
                </span>
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  type="submit"
                  disabled={submitting}
                  className="luxury-button-gold text-xs py-2.5 px-5 disabled:opacity-50"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>Updating...</span>
                    </>
                  ) : (
                    <>
                      <KeyRound className="w-3.5 h-3.5" />
                      <span>Update Admin Password</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Reset to Default Confirmation Modal */}
      {isResetModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs">
          <div className="bg-[#161716] border border-[#C5A265]/40 rounded-sm w-full max-w-md p-6 space-y-4 shadow-2xl">
            <h3 className="font-serif text-lg font-bold text-white">
              Reset Password to Default?
            </h3>
            <p className="text-xs text-[#A0A0A0] leading-relaxed">
              This will revert your custom administrator password back to the default executive password. Continue?
            </p>
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setIsResetModalOpen(false)}
                className="luxury-button-secondary text-xs py-2 px-4 text-white border-[#333]"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={submitting}
                onClick={handleResetToDefault}
                className="luxury-button-gold text-xs py-2 px-4"
              >
                {submitting ? 'Resetting...' : 'Yes, Reset Password'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
