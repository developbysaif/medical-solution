'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function LHWRootPage() {
  const router = useRouter();
  useEffect(() => {
    router.replace('/app/lhw/dashboard');
  }, [router]);

  return (
    <div className="flex items-center justify-center py-20 text-slate-500 text-xs">
      Loading LHW Dashboard...
    </div>
  );
}
