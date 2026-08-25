'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function ClinicianRootPage() {
  const router = useRouter();
  useEffect(() => {
    router.replace('/app/clinician/dashboard');
  }, [router]);

  return <div className="p-8 text-center text-xs text-slate-500">Loading Clinician Portal...</div>;
}
