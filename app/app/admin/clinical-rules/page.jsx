'use client';

import React, { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { APPROVED_CLINICAL_RULES } from '@/lib/rules-engine';

import {
  Cpu,

  Plus,

  AlertTriangle,




} from 'lucide-react';

export default function AdminClinicalRulesPage() {
  const { isUrdu } = useLanguage();
  const [rules, setRules] = useState(APPROVED_CLINICAL_RULES);
  const [selectedRule, setSelectedRule] = useState(rules[0]);
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-100 text-rose-800 text-xs font-semibold">
            <Cpu size={13} />
            <span>National Clinical Rule Engine Management</span>
          </div>
          <h1 className="text-xl sm:text-3xl font-extrabold text-slate-900 mt-1">
            {isUrdu ? 'کلینیکل رولز اور پروٹوکول کنفیگریشن' : 'Clinical Screening Rules & Version Governance'}
          </h1>
          <p className="text-xs text-slate-500">
            Centrally governed deterministic rules evaluated across all frontline LHW mobile clients.
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-rose-700 hover:bg-rose-800 text-white rounded-xl text-xs sm:text-sm font-bold shadow-md transition-colors self-start sm:self-auto"
        >
          <Plus size={16} />
          <span>Propose New Rule Version</span>
        </button>
      </div>

      {/* Mandatory Clinical Governance Notice */}
      <div className="bg-amber-50 border-2 border-amber-300 rounded-3xl p-5 text-xs text-amber-950 flex items-start gap-3 shadow-sm">
        <AlertTriangle size={22} className="text-amber-700 flex-shrink-0 mt-0.5" />
        <div className="space-y-1">
          <span className="font-extrabold text-sm text-amber-900">
            Mandatory Clinical Governance Requirement:
          </span>
          <p className="leading-relaxed text-amber-900 font-medium">
            Clinical rules must be reviewed and approved by qualified maternal-health professionals before production use. Only rules marked as <strong>APPROVED</strong> by the National Advisory Committee are deployed to frontline field clients.
          </p>
        </div>
      </div>

      {/* Rules Master-Detail Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Col: Rule List */}
        <div className="lg:col-span-5 bg-white rounded-3xl p-5 border border-slate-200 shadow-sm space-y-3">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-sm font-bold text-slate-900">Active Protocol Rules ({rules.length})</h3>
            <span className="font-mono text-[10px] text-teal-800 bg-teal-50 px-2 py-0.5 rounded font-bold">
              v1.0.4 Active
            </span>
          </div>

          <div className="space-y-2.5 max-h-[600px] overflow-y-auto pr-1">
            {rules.map((rule) => {
              const isSelected = selectedRule?.id === rule.id;
              return (
                <button
                  key={rule.id}
                  onClick={() => setSelectedRule(rule)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all space-y-1.5 ${
                    isSelected
                      ? 'bg-rose-50/80 border-rose-400 ring-2 ring-rose-500/20 shadow-sm'
                      : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] font-bold text-slate-800">{rule.code}</span>
                    <span
                      className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${
                        rule.riskLevel === 'HIGH_RISK'
                          ? 'bg-red-100 text-red-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {rule.riskLevel}
                    </span>
                  </div>

                  <h4 className="text-xs font-bold text-slate-900 leading-snug">{rule.title}</h4>
                  <div className="text-[10px] text-slate-500 flex items-center justify-between pt-1">
                    <span>Version: {rule.version}</span>
                    <span className="text-emerald-700 font-bold">✓ {rule.status}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Col: Selected Rule Details & Audit Trail */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
          {selectedRule ? (
            <>
              <div className="flex items-start justify-between border-b border-slate-100 pb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold bg-slate-100 px-2 py-0.5 rounded text-slate-700">
                      {selectedRule.id} • {selectedRule.code}
                    </span>
                    <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2.5 py-0.5 rounded-full">
                      {selectedRule.status}
                    </span>
                  </div>
                  <h2 className="text-lg font-bold text-slate-900 mt-2">{selectedRule.title}</h2>
                  <div className="text-xs text-slate-500">{selectedRule.titleUrdu}</div>
                </div>
              </div>

              <div className="space-y-4 text-xs">
                <div>
                  <div className="font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Clinical Rationale & Description
                  </div>
                  <p className="text-slate-600 leading-relaxed bg-slate-50 p-3 rounded-xl border border-slate-100">
                    {selectedRule.description}
                  </p>
                </div>

                <div>
                  <div className="font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Deterministic Trigger Condition (Logic)
                  </div>
                  <code className="block p-3 rounded-xl bg-slate-900 text-teal-300 font-mono text-[11px]">
                    {selectedRule.conditionsDescription}
                  </code>
                </div>

                <div>
                  <div className="font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Referral Guidance (English & Urdu)
                  </div>
                  <div className="space-y-2 bg-slate-50 p-3 rounded-xl border border-slate-100">
                    <div className="text-slate-800">{selectedRule.referralRecommendation}</div>
                    <div className="text-slate-800 font-urdu leading-loose pt-1 border-t border-slate-200/60" dir="rtl">
                      {selectedRule.referralRecommendationUrdu}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-100 text-[11px] text-slate-600">
                  <div>
                    <span className="text-slate-400">Clinical Source: </span>
                    <div className="font-medium text-slate-800">{selectedRule.source}</div>
                  </div>
                  <div>
                    <span className="text-slate-400">Approved By: </span>
                    <div className="font-medium text-slate-800">{selectedRule.approvedBy}</div>
                  </div>
                  <div>
                    <span className="text-slate-400">Approval Date: </span>
                    <div className="font-medium">{selectedRule.approvalDate}</div>
                  </div>
                  <div>
                    <span className="text-slate-400">Effective Date: </span>
                    <div className="font-medium">{selectedRule.effectiveDate}</div>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="text-center py-20 text-xs text-slate-400">
              Select a clinical rule from the list to view specifications.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
