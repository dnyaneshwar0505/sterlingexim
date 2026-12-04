'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { isAuthenticated } from '@/lib/auth';

export default function AdminRootRedirect() {
  const router = useRouter();

  useEffect(() => {
    if (isAuthenticated()) {
      router.replace('/admin/dashboard');
    } else {
      router.replace('/admin/login');
    }
  }, [router]);

  return (
    <div className="min-h-screen bg-[#0F100F] flex items-center justify-center text-xs text-[#8E7F6C]">
      Redirecting to STERLING EXIM Admin Portal...
    </div>
  );
}
