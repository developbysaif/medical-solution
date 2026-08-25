'use client';

import React from 'react';

import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { useLanguage } from '@/context/LanguageContext';
import { APPROVED_CLINICAL_RULES } from '@/lib/rules-engine';
import {
  FileText,

  Download,




} from 'lucide-react';

export default function ResourcesPage() {
  const { isUrdu } = useLanguage();

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs uppercase tracking-wider text-teal-700 font-bold">
            Clinical Protocols & Guidelines
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900">
            {isUrdu ? 'طبی پروٹوکول اور معلوماتی وسائل' : 'Clinical Protocols & Knowledge Base'}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            All rule engines, screening questions, and AI grounding in this platform strictly originate from approved Pakistan Ministry of National Health Services and World Health Organization guidelines.
          </p>
        </div>

        {/* Clinical Rules Table */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                Active Clinical Rules (Version v1.0.4)
              </h2>
              <p className="text-xs text-slate-500">
                Approved by National Maternal & Child Health Advisory Committee, Islamabad
              </p>
            </div>
            <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full border border-emerald-300 self-start sm:self-auto">
              ✓ CLINICALLY APPROVED
            </span>
          </div>

          <div className="divide-y divide-slate-100">
            {APPROVED_CLINICAL_RULES.map((rule) => (
              <div key={rule.id} className="py-4 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-teal-800 bg-teal-50 px-2 py-0.5 rounded border border-teal-200">
                      {rule.code}
                    </span>
                    <h3 className="text-sm font-bold text-slate-900">{rule.title}</h3>
                  </div>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      rule.riskLevel === 'HIGH_RISK'
                        ? 'bg-red-100 text-red-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {rule.riskLevel}
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">{rule.description}</p>
                <div className="text-[11px] text-slate-500 flex flex-wrap items-center gap-4">
                  <span><strong>Conditions:</strong> {rule.conditionsDescription}</span>
                  <span><strong>Source:</strong> {rule.source}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Publications & SOPs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: 'Pakistan Maternal Health Guidelines 2024',
              desc: 'Official antenatal care and emergency obstetric protocol published by MoNHSRC.',
              type: 'PDF • 4.2 MB',
            },
            {
              title: 'LHW Field Training Manual (IRMNCH)',
              desc: 'Standardized operational manual for community-based maternal danger recognition.',
              type: 'PDF • 8.1 MB',
            },
            {
              title: 'WHO ANC Recommendations for Positive Pregnancy',
              desc: 'Global evidence-based standards for antenatal contact frequency and supplementation.',
              type: 'PDF • 3.5 MB',
            },
          ].map((pub, idx) => (
            <div
              key={idx}
              className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3 flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="w-8 h-8 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center">
                  <FileText size={16} />
                </div>
                <h3 className="text-sm font-bold text-slate-900">{pub.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{pub.desc}</p>
              </div>
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-teal-700 font-semibold">
                <span>{pub.type}</span>
                <span className="cursor-pointer hover:underline flex items-center gap-1">
                  <Download size={13} />
                  <span>Download</span>
                </span>
              </div>
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
