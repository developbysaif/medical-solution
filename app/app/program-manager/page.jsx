'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function ProgramManagerRootPage() {
  const router = useRouter();
  useEffect(() => {
    router.replace('/app/program-manager/dashboard');
  }, [router]);

  return <div className="p-8 text-center text-xs text-slate-500">Loading Program Manager Portal...</div>;
}
