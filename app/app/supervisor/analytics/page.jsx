'use client';

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { TrendingUp, } from 'lucide-react';

export default function SupervisorAnalyticsPage() {
  const { isUrdu } = useLanguage();

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      <div>
        <h1 className="text-xl sm:text-3xl font-extrabold text-slate-900">
          {isUrdu ? 'پروگرام اینالیٹکس و میٹرکس' : 'DHIS-2 Programmatic Analytics & Indicators'}
        </h1>
        <p className="text-xs text-slate-500">
          Aggregate performance indicators aligned with National IRMNCH and WHO Antenatal Standards.
        </p>
      </div>

      {/* 4 Analytics Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm space-y-2">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-400">ANC 4+ Rate</div>
          <div className="text-3xl font-black text-teal-700">84.2%</div>
          <div className="text-[11px] text-emerald-600 font-semibold flex items-center gap-1">
            <TrendingUp size={13} />
            <span>+12.4% vs last quarter baseline</span>
          </div>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm space-y-2">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-400">Screening Coverage</div>
          <div className="text-3xl font-black text-blue-700">96.8%</div>
          <div className="text-[11px] text-emerald-600 font-semibold flex items-center gap-1">
            <TrendingUp size={13} />
            <span>500 of 516 mothers screened</span>
          </div>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm space-y-2">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-400">Referral Turnaround</div>
          <div className="text-3xl font-black text-purple-700">74 mins</div>
          <div className="text-[11px] text-emerald-600 font-semibold flex items-center gap-1">
            <TrendingUp size={13} />
            <span>-28 mins faster with 1122</span>
          </div>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm space-y-2">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-400">Postnatal 48h Check</div>
          <div className="text-3xl font-black text-emerald-700">91.5%</div>
          <div className="text-[11px] text-emerald-600 font-semibold flex items-center gap-1">
            <TrendingUp size={13} />
            <span>Target exceeded</span>
          </div>
        </div>
      </div>

      {/* Cohort Progress Analysis */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
        <h3 className="text-base font-bold text-slate-900">
          Monthly Cohort Progression & Danger-Sign Identification
        </h3>

        <div className="space-y-4">
          {[
            { month: 'March 2026', registered: 94, highRisk: 11, anc4: 82 },
            { month: 'April 2026', registered: 108, highRisk: 14, anc4: 85 },
            { month: 'May 2026', registered: 122, highRisk: 16, anc4: 88 },
            { month: 'June 2026', registered: 135, highRisk: 18, anc4: 91 },
            { month: 'July 2026', registered: 141, highRisk: 19, anc4: 93 },
          ].map((m, idx) => (
            <div key={idx} className="p-4 rounded-2xl bg-slate-50 border border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
              <div className="font-bold text-slate-800 text-sm">{m.month}</div>
              <div className="flex flex-wrap items-center gap-6">
                <div>
                  <span className="text-slate-400">Registered: </span>
                  <strong className="text-slate-900">{m.registered}</strong>
                </div>
                <div>
                  <span className="text-slate-400">Danger Signs Flagged: </span>
                  <strong className="text-red-600">{m.highRisk}</strong>
                </div>
                <div>
                  <span className="text-slate-400">ANC 4+ Uptake: </span>
                  <strong className="text-emerald-700 font-bold">{m.anc4}%</strong>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
