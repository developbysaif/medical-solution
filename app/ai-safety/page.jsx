'use client';

import React from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { useLanguage } from '@/context/LanguageContext';
import {
  ShieldAlert,
  CheckCircle2,
  XCircle,




  ArrowRight,
} from 'lucide-react';

export default function AISafetyPage() {
  const { isUrdu } = useLanguage();

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs uppercase tracking-wider text-rose-700 font-bold">
            Controlled Decision Support
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900">
            {isUrdu ? 'اے آئی سیفٹی اور کلینیکل پروٹوکول' : 'AI Safety & Clinical Governance'}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            AI is not the core product—it is a strictly controlled assistant layered on top of a clinically validated workflow. We implement stringent guardrails to guarantee patient safety and prevent ungrounded medical claims.
          </p>
        </div>

        {/* Allowed vs Forbidden Matrix */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Permitted Capabilities */}
          <div className="bg-emerald-50/70 border border-emerald-200 rounded-3xl p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-bold">
                <CheckCircle2 size={22} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-emerald-950">Permitted AI Capabilities</h3>
                <span className="text-xs text-emerald-700">Strictly grounded in approved guidelines</span>
              </div>
            </div>

            <ul className="space-y-2.5 pt-2 text-xs sm:text-sm text-emerald-900">
              <li className="flex items-start gap-2">
                <CheckCircle2 size={16} className="text-emerald-600 flex-shrink-0 mt-0.5" />
                <span><strong>Protocol Explanations:</strong> Explain WHO & Pakistan MoNHSRC guidelines in simple English & Urdu.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={16} className="text-emerald-600 flex-shrink-0 mt-0.5" />
                <span><strong>Visit Summarization:</strong> Generate concise summaries of recorded ANC vitals for LHW registers.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={16} className="text-emerald-600 flex-shrink-0 mt-0.5" />
                <span><strong>Urdu Patient Counseling:</strong> Draft maternal health education reminders and nutrition tips.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={16} className="text-emerald-600 flex-shrink-0 mt-0.5" />
                <span><strong>Supervisor Briefings:</strong> Synthesize aggregate district metrics into narrative executive reports.</span>
              </li>
            </ul>
          </div>

          {/* Strictly Forbidden Actions */}
          <div className="bg-red-50/70 border border-red-200 rounded-3xl p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-red-600 text-white flex items-center justify-center font-bold">
                <XCircle size={22} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-red-950">Strictly Forbidden AI Actions</h3>
                <span className="text-xs text-red-700">Enforced by programmatic guardrails</span>
              </div>
            </div>

            <ul className="space-y-2.5 pt-2 text-xs sm:text-sm text-red-900">
              <li className="flex items-start gap-2">
                <XCircle size={16} className="text-red-600 flex-shrink-0 mt-0.5" />
                <span><strong>No Medical Diagnosis:</strong> AI never diagnoses medical conditions or replaces a clinician.</span>
              </li>
              <li className="flex items-start gap-2">
                <XCircle size={16} className="text-red-600 flex-shrink-0 mt-0.5" />
                <span><strong>No Drug Prescriptions:</strong> AI never prescribes medication or therapeutic drug dosages.</span>
              </li>
              <li className="flex items-start gap-2">
                <XCircle size={16} className="text-red-600 flex-shrink-0 mt-0.5" />
                <span><strong>No Rule Overrides:</strong> AI cannot alter clinical risk classifications or bypass referral workflows.</span>
              </li>
              <li className="flex items-start gap-2">
                <XCircle size={16} className="text-red-600 flex-shrink-0 mt-0.5" />
                <span><strong>No Arbitrary Web Training:</strong> Grounded only in official Pakistan Ministry protocols.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* AI Failure Fallback Guarantee */}
        <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 border border-slate-800 space-y-6">
          <div className="flex items-center gap-3">
            <ShieldAlert size={28} className="text-amber-400" />
            <h2 className="text-xl sm:text-2xl font-bold">
              Guaranteed Core Resilience: 100% Offline Rule Engine
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-3xl">
            If the AI service experiences latency, network downtime, or API rate limits, the core application continues to function normally. All danger-sign screenings, risk evaluations, and emergency referrals are powered by an independent, deterministic clinical rule engine that requires zero AI connectivity.
          </p>
          <div className="pt-2">
            <Link
              href="/app/lhw/ai-assistant"
              className="inline-flex items-center gap-2 px-6 py-3 bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs sm:text-sm rounded-xl transition-colors"
            >
              <span>Test the Controlled AI Assistant Demo</span>
              <ArrowRight size={15} className="rtl:rotate-180" />
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
