'use client';

import React, { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { ScreeningWizard } from '@/components/screening/ScreeningWizard';

function ScreeningContent() {
  const searchParams = useSearchParams();
  const pregnancyId = searchParams ? searchParams.get('pregnancyId') : undefined;

  return (
    <div className="space-y-6">
      <ScreeningWizard initialPregnancyId={pregnancyId || undefined} />
    </div>
  );
}

export default function DangerScreeningPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-xs text-slate-500">Loading screening wizard...</div>}>
      <ScreeningContent />
    </Suspense>
  );
}
