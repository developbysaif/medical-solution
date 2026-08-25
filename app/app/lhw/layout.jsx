'use client';

import React from 'react';
import { AppHeader } from '@/components/layout/AppHeader';
import { LHWSidebar } from '@/components/layout/LHWSidebar';
import { LHWBottomNav } from '@/components/layout/LHWBottomNav';
import { SyncBanner } from '@/components/ui/SyncBanner';

export default function LHWLayout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-slate-100">
      <AppHeader />
      <SyncBanner />

      <div className="flex-1 flex">
        <LHWSidebar />
        <main className="flex-1 p-4 sm:p-6 lg:p-8 pb-24 md:pb-8 overflow-y-auto max-w-7xl mx-auto w-full">
          {children}
        </main>
      </div>

      <LHWBottomNav />
    </div>
  );
}
