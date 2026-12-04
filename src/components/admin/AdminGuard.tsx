'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ShieldAlert, Loader2 } from 'lucide-react';
import { isAuthenticated } from '@/lib/auth';
import AdminNav from './AdminNav';

interface AdminGuardProps {
  children: React.ReactNode;
}

export default function AdminGuard({ children }: AdminGuardProps) {
  const router = useRouter();
  const [checked, setChecked] = useState(false);
  const [authed, setAuthed] = useState(false);

  useEffect(() => {
    const isAuthed = isAuthenticated();
    if (!isAuthed) {
      router.push('/admin/login');
    } else {
      setAuthed(true);
    }
    setChecked(true);
  }, [router]);

  if (!checked) {
    return (
      <div className="min-h-screen bg-[#1E201E] flex flex-col items-center justify-center text-[#F8F6F1] p-4">
        <Loader2 className="w-8 h-8 text-[#A88B68] animate-spin mb-4" />
        <p className="text-xs tracking-widest uppercase text-[#B7AA98]">
          Verifying Admin Credentials...
        </p>
      </div>
    );
  }

  if (!authed) {
    return (
      <div className="min-h-screen bg-[#1E201E] flex flex-col items-center justify-center text-[#F8F6F1] p-4">
        <div className="max-w-md w-full bg-[#161716] border border-rose-900/40 p-8 rounded-sm text-center space-y-4">
          <div className="w-12 h-12 rounded-full bg-rose-950/60 border border-rose-800/40 text-rose-400 flex items-center justify-center mx-auto">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <h2 className="font-serif text-xl font-bold text-white">
            Authentication Required
          </h2>
          <p className="text-xs text-[#B7AA98] leading-relaxed">
            This administrative area is restricted to authorized STERLING EXIM personnel only. Please sign in to continue.
          </p>
          <div className="pt-2">
            <button
              onClick={() => router.push('/admin/login')}
              className="w-full luxury-button-gold text-xs py-2.5 justify-center shadow"
            >
              Go to Admin Login
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0F100F] text-[#F8F6F1] flex flex-col">
      <AdminNav />
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        {children}
      </main>
    </div>
  );
}
