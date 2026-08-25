'use client';

import React from 'react';
import { AppHeader } from '@/components/layout/AppHeader';
import { SyncBanner } from '@/components/ui/SyncBanner';

export default function ProgramManagerLayout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-slate-100">
      <AppHeader />
      <SyncBanner />
      <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full">
        {children}
      </main>
    </div>
  );
}
