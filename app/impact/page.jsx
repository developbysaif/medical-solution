'use client';

import React from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { useLanguage } from '@/context/LanguageContext';
import {




  CheckCircle2,

  ArrowRight,
  ShieldCheck,
} from 'lucide-react';

export default function ImpactPage() {
  const { isUrdu } = useLanguage();

  const kpis = [
    {
      metric: 'ANC 4+ Completion',
      desc: 'Percentage of registered pregnant mothers attending at least 4 structured Antenatal Care checks.',
      target: 'Target: >85% in pilot UCs',
      impact: 'Early detection of preeclampsia, anemia, and intrauterine growth restrictions.',
    },
    {
      metric: 'Danger-Sign Screening Coverage',
      desc: 'Mothers undergoing standardized 7-question clinical screening during routine rounds.',
      target: 'Target: >95% household reach',
      impact: 'Eliminates missed high-risk pregnancies before acute emergency onset.',
    },
    {
      metric: 'Referral Transit Delay',
      desc: 'Time elapsed between community risk identification and arrival at an EmONC facility.',
      target: 'Target: <90 mins with Rescue 1122',
      impact: 'Prevents third delay (delays in reaching adequate health facilities).',
    },
    {
      metric: 'Postnatal Follow-up (48h & 1w)',
      desc: 'Timely postnatal visits within 48 hours and 7 days of birth for mother and newborn.',
      target: 'Target: >90% follow-up rate',
      impact: 'Drastically reduces neonatal mortality from cord sepsis and hypothermia.',
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs uppercase tracking-wider text-teal-700 font-bold">
            Evidence-Based Outcomes
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900">
            {isUrdu ? 'اثرات اور پیمائش کا فریم ورک' : 'Measuring Frontline Maternal Health Impact'}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Our impact framework strictly follows public health evaluation standards. We measure operational adoption, referral fidelity, and clinical screening coverage rather than making unverified statistical claims.
          </p>
        </div>

        {/* 4 Impact Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {kpis.map((kpi, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-3 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-slate-900">{kpi.metric}</h3>
                <span className="bg-teal-50 text-teal-800 text-[11px] font-bold px-2.5 py-1 rounded-full border border-teal-200">
                  {kpi.target}
                </span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">{kpi.desc}</p>
              <div className="pt-2 border-t border-slate-100 text-xs text-slate-700 font-medium flex items-start gap-1.5">
                <CheckCircle2 size={14} className="text-teal-600 flex-shrink-0 mt-0.5" />
                <span><strong className="text-slate-900">Clinical Impact:</strong> {kpi.impact}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Note on Pilot Verification */}
        <div className="bg-teal-50 border border-teal-200 rounded-2xl p-6 text-xs sm:text-sm text-teal-900 flex items-start gap-3">
          <ShieldCheck size={22} className="text-teal-700 flex-shrink-0 mt-0.5" />
          <div className="space-y-1">
            <span className="font-bold">Pilot-Based Verification Principle:</span>
            <p className="text-xs leading-relaxed text-teal-800">
              In accordance with health technology ethics, absolute mortality reduction claims are only reported when verified through peer-reviewed district pilot data and standardized verbal autopsy audits conducted with health authorities.
            </p>
          </div>
        </div>

        <div className="text-center pt-4">
          <Link
            href="/pilot"
            className="inline-flex items-center gap-2 px-6 py-3 bg-teal-700 hover:bg-teal-800 text-white font-bold text-xs sm:text-sm rounded-xl transition-colors"
          >
            <span>Learn About the 6-Month District Pilot</span>
            <ArrowRight size={15} className="rtl:rotate-180" />
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
