'use client';

import React from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { useLanguage } from '@/context/LanguageContext';
import {

  ShieldCheck,

  Database,

  Lock,
  ArrowRight,
} from 'lucide-react';

export default function ForGovernmentPage() {
  const { isUrdu } = useLanguage();

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs uppercase tracking-wider text-teal-700 font-bold">
            Public Health & Governance
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900">
            {isUrdu ? 'صوبائی و وفاقی محکمہ صحت کے لیے' : 'Designed for Provincial & National Health Systems'}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Scalable, secure, and sovereign digital infrastructure built to support the Ministry of National Health Services, Regulations & Coordination (MoNHSRC) and Provincial Health Departments (Punjab, Sindh, KP, Balochistan, AJK, GB).
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <div className="w-10 h-10 rounded-xl bg-teal-50 border border-teal-200 text-teal-700 flex items-center justify-center">
              <Database size={20} />
            </div>
            <h3 className="text-base font-bold text-slate-900">DHIS-2 Interoperability</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Native REST data export and mapping for Pakistan&apos;s District Health Information System (DHIS-2) aggregated monthly indicators.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200 text-blue-700 flex items-center justify-center">
              <ShieldCheck size={20} />
            </div>
            <h3 className="text-base font-bold text-slate-900">Clinical Protocol Versioning</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Clinical rules are managed centrally by the National MCH Advisory Board. Every rule update produces an immutable audit record before deployment.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center">
              <Lock size={20} />
            </div>
            <h3 className="text-base font-bold text-slate-900">Sovereign Data Governance</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Role-based access controls, strict least-privilege policies, de-identified analytical reporting, and on-premise government cloud compatibility.
            </p>
          </div>
        </div>

        <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 border border-slate-800 text-center space-y-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold">
            Request an Institutional Briefing & Pilot Proposal
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto">
            We work with DHOs, Program Directors, and Health Secretariat teams to coordinate phased district pilots.
          </p>
          <div className="pt-2">
            <Link
              href="/request-demo"
              className="inline-flex items-center gap-2 px-6 py-3 bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs sm:text-sm rounded-xl shadow-lg transition-colors"
            >
              <span>Submit Formal Pilot Request</span>
              <ArrowRight size={15} className="rtl:rotate-180" />
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
