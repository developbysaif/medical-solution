'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function NewbornsPage() {
  const router = useRouter();
  useEffect(() => {
    router.replace('/app/lhw/postnatal');
  }, [router]);

  return <div className="p-8 text-center text-xs text-slate-500">Redirecting to Postnatal & Newborn Module...</div>;
}
