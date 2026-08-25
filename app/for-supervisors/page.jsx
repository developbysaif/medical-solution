'use client';

import React from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { useLanguage } from '@/context/LanguageContext';
import {

  AlertOctagon,
  Users2,
  Ambulance,


  ArrowRight,

} from 'lucide-react';

export default function ForSupervisorsPage() {
  const { isUrdu } = useLanguage();

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs uppercase tracking-wider text-teal-700 font-bold">
            District Oversight & Clinical Triage
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900">
            {isUrdu ? 'لیڈی ہیلتھ سپروائزرز (LHS) اور ضلعی نگرانوں کے لیے' : 'Supervision, Triage, and Programmatic Visibility'}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Health supervisors manage between 20 to 35 Lady Health Workers. Our dashboard shifts supervision from tedious manual paper audits to automated risk alerts, proactive follow-up tracking, and live referral confirmation.
          </p>
        </div>

        {/* 3 Core Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-red-50 text-red-600 border border-red-200 flex items-center justify-center">
              <AlertOctagon size={24} />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Real-Time High-Risk Triage</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              When an LHW identifies severe preeclampsia or bleeding, the supervisor immediately receives a prioritized triage alert with the patient&apos;s phone, assigned facility, and transport status.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 border border-blue-200 flex items-center justify-center">
              <Users2 size={24} />
            </div>
            <h3 className="text-lg font-bold text-slate-900">LHW Household Visit Compliance</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Track household coverage, overdue ANC visits, IFA distribution rates, and sync health per worker across Union Councils without waiting for month-end paper registers.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center">
              <Ambulance size={24} />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Referral Loop Closure</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Analyze the transition from community danger flag to hospital arrival and discharge summary. Identify transit bottlenecks and improve EmONC facility coordination.
            </p>
          </div>
        </div>

        {/* CTA banner */}
        <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 border border-slate-800 text-center space-y-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold">
            Explore the District Supervisor Dashboard
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto">
            Interact with live synthetic data for 500 pregnancies, 50 LHWs, and 20 health facilities in Rawalpindi District.
          </p>
          <div className="pt-2">
            <Link
              href="/app/supervisor/dashboard"
              className="inline-flex items-center gap-2 px-6 py-3 bg-blue-500 hover:bg-blue-400 text-slate-950 font-bold text-xs sm:text-sm rounded-xl shadow-lg transition-colors"
            >
              <span>Open Supervisor Portal Demo</span>
              <ArrowRight size={15} className="rtl:rotate-180" />
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
