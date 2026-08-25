'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function SupervisorRootPage() {
  const router = useRouter();
  useEffect(() => {
    router.replace('/app/supervisor/dashboard');
  }, [router]);

  return <div className="p-8 text-center text-xs text-slate-500">Loading Supervisor Portal...</div>;
}
