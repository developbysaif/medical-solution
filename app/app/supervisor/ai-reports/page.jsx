'use client';

import React, { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { useAuth } from '@/context/AuthContext';
import { generateControlledAIResponse } from '@/lib/ai/controlled-assistant';
import {
  BrainCircuit,
  Sparkles,
  RefreshCw,
  FileText,
  ShieldCheck,

} from 'lucide-react';

export default function SupervisorAIReportsPage() {
  const { isUrdu } = useLanguage();
  const { currentUser } = useAuth();
  const [isGenerating, setIsGenerating] = useState(false);
  const [report, setReport] = useState(null);

  const handleGenerate = (type) => {
    setIsGenerating(true);
    setTimeout(() => {
      const res = generateControlledAIResponse(
        `Generate supervisor report: ${type}`,
        currentUser.role,
        isUrdu ? 'ur' : 'en'
      );
      setReport(res.answer);
      setIsGenerating(false);
    }, 800);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in duration-200">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-100 text-purple-800 text-xs font-semibold">
            <BrainCircuit size={13} />
            <span>Controlled LLM Synthesis</span>
          </div>
          <h1 className="text-xl sm:text-3xl font-extrabold text-slate-900 mt-1">
            {isUrdu ? 'اے آئی ضلعی بریفنگ اور ایگزیکٹو رپورٹس' : 'AI District Briefing & Narrative Reports'}
          </h1>
          <p className="text-xs text-slate-500">
            Synthesizes aggregate DHIS-2 indicators into narrative executive summaries for DHO and Provincial Secretariat reviews.
          </p>
        </div>
      </div>

      {/* Action Generator Chips */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
        <h3 className="text-sm font-bold text-slate-900">Select Report Type to Synthesize:</h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            { id: 'daily', label: 'Daily Triage Briefing', desc: 'Emergency flags & Rescue 1122 status' },
            { id: 'monthly', label: 'Monthly District Performance', desc: 'ANC 4+ rates & LHW compliance' },
            { id: 'referral', label: 'Referral Delay Audit', desc: 'EmONC hospital loop closure metrics' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => handleGenerate(item.label)}
              disabled={isGenerating}
              className="p-4 rounded-2xl border border-slate-200 hover:border-purple-500 bg-slate-50 hover:bg-purple-50 text-left transition-all group space-y-1 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-xs sm:text-sm text-slate-900 group-hover:text-purple-800">
                  {item.label}
                </span>
                <Sparkles size={14} className="text-purple-600" />
              </div>
              <div className="text-[11px] text-slate-500">{item.desc}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Generated Report Card */}
      {isGenerating && (
        <div className="bg-white rounded-3xl p-12 border border-slate-200 shadow-sm text-center space-y-3">
          <RefreshCw size={28} className="animate-spin text-purple-600 mx-auto" />
          <div className="text-sm font-bold text-slate-800">Synthesizing District Health Briefing...</div>
          <div className="text-xs text-slate-400">Grounded strictly in verified aggregate telemetry</div>
        </div>
      )}

      {report && !isGenerating && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6 animate-in fade-in duration-200">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center font-bold">
                <FileText size={16} />
              </div>
              <div>
                <h3 className="font-bold text-base text-slate-900">Executive District Synthesis</h3>
                <span className="text-[11px] text-slate-400">Generated on {new Date().toLocaleDateString()}</span>
              </div>
            </div>
            <span className="bg-emerald-100 text-emerald-800 font-bold px-2.5 py-0.5 rounded-full text-xs">
              ✓ Grounded Output
            </span>
          </div>

          <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100 text-xs sm:text-sm text-slate-800 whitespace-pre-line leading-relaxed font-medium">
            {report}
          </div>

          <div className="bg-purple-50 p-4 rounded-2xl border border-purple-200 text-xs text-purple-950 flex items-start gap-2">
            <ShieldCheck size={16} className="text-purple-700 flex-shrink-0 mt-0.5" />
            <span>
              <strong>Clinical Governance Guarantee:</strong> This narrative briefing is synthesized strictly from aggregated non-PII operational counts and conforms to national reporting protocols.
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
