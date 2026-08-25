'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminRootPage() {
  const router = useRouter();
  useEffect(() => {
    router.replace('/app/admin/clinical-rules');
  }, [router]);

  return <div className="p-8 text-center text-xs text-slate-500">Loading Admin Portal...</div>;
}
