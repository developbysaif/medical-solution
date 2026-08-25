'use client';

import React from 'react';
import { AppHeader } from '@/components/layout/AppHeader';
import { SupervisorSidebar } from '@/components/layout/SupervisorSidebar';
import { SyncBanner } from '@/components/ui/SyncBanner';

export default function SupervisorLayout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-slate-100">
      <AppHeader />
      <SyncBanner />

      <div className="flex-1 flex">
        <SupervisorSidebar />
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto max-w-7xl mx-auto w-full">
          {children}
        </main>
      </div>
    </div>
  );
}
