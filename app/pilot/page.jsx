'use client';

import React from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { useLanguage } from '@/context/LanguageContext';
import {






  ArrowRight,

} from 'lucide-react';

export default function PilotPage() {
  const { isUrdu } = useLanguage();

  const phases = [
    {
      phase: 'Phase 1',
      duration: 'Months 1-2',
      title: 'Clinical Advisory & Protocol Baseline',
      desc: 'Form district clinical advisory panel, map local BHUs and THQ/DHQ facilities, configure offline sync parameters, and conduct baseline digital literacy assessments.',
    },
    {
      phase: 'Phase 2',
      duration: 'Months 3-4',
      title: 'Field Deployment & LHW Training',
      desc: 'Equip 50 LHWs across 5 Union Councils with the mobile toolkit. Conduct hands-on Urdu training, simulate danger-sign screenings, and initiate door-to-door registrations.',
    },
    {
      phase: 'Phase 3',
      duration: 'Months 5',
      title: 'Triage & Referral Loop Closure',
      desc: 'Activate real-time supervisor escalation with District Health Office (DHO). Coordinate ambulance dispatch links with Rescue 1122 and track hospital arrival confirmation.',
    },
    {
      phase: 'Phase 4',
      duration: 'Month 6',
      title: 'Evaluation & National Scale Package',
      desc: 'Audit data completeness, measure ANC 4+ uptake, analyze referral turnaround improvements, and publish the verified district impact report for provincial scale-up.',
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs uppercase tracking-wider text-teal-700 font-bold">
            Implementation Framework
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900">
            {isUrdu ? '6 ماہ کا ڈسٹرکٹ پائلٹ پروگرام' : 'The 6-Month District Pilot Program'}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            The supplied blueprint recommends initiating with a controlled district pilot before nationwide procurement. Our phased framework ensures clinical safety, frontline adoption, and measurable outcome evidence.
          </p>
        </div>

        {/* 4 Phases Timeline */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {phases.map((p, idx) => (
            <div
              key={idx}
              className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-shadow space-y-4 relative group"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold font-mono text-teal-700 bg-teal-50 px-2.5 py-1 rounded-full border border-teal-200">
                  {p.phase}
                </span>
                <span className="text-[11px] text-slate-400 font-medium">{p.duration}</span>
              </div>
              <h3 className="text-base font-bold text-slate-900 leading-snug">{p.title}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>

        {/* Pilot KPIs */}
        <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 border border-slate-800 space-y-6">
          <div className="max-w-3xl space-y-2">
            <span className="text-xs uppercase tracking-wider text-teal-400 font-bold">
              Verification Standard
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold">
              Key Metrics Evaluated During the Pilot
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              { label: 'ANC Completion', val: 'ANC 4+ Rate' },
              { label: 'Screening Reach', val: 'Danger Signs' },
              { label: 'Referral Delay', val: 'Transit Time' },
              { label: 'Follow-up Rate', val: 'PNC 48h / 1w' },
              { label: 'Sync Health', val: 'Data Fidelity' },
              { label: 'LHW Adoption', val: 'Active Use %' },
            ].map((k, idx) => (
              <div key={idx} className="bg-slate-800/80 p-4 rounded-xl border border-slate-700 text-center space-y-1">
                <div className="text-xs font-bold text-teal-300">{k.val}</div>
                <div className="text-[11px] text-slate-400">{k.label}</div>
              </div>
            ))}
          </div>

          <div className="pt-4 text-center">
            <Link
              href="/request-demo"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs sm:text-sm rounded-xl shadow-lg transition-all hover:scale-105"
            >
              <span>Submit District Pilot Application</span>
              <ArrowRight size={15} className="rtl:rotate-180" />
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
