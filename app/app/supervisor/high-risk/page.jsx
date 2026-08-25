'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { useAuth } from '@/context/AuthContext';
import { dataStore } from '@/lib/db/data-store';

import { RiskBadge } from '@/components/ui/RiskBadge';
import {
  AlertOctagon,
  Phone,




  Search,
} from 'lucide-react';

export default function SupervisorHighRiskPage() {
  const { isUrdu } = useLanguage();
  const { currentUser } = useAuth();
  const [pregnancies, setPregnancies] = useState([]);
  const [referrals, setReferrals] = useState([]);
  const [search, setSearch] = useState('');
  const [selectedTehsil, setSelectedTehsil] = useState('ALL');

  useEffect(() => {
    setPregnancies(dataStore.getPregnancies());
    setReferrals(dataStore.getReferrals());
  }, []);

  const highRiskCases = pregnancies.filter((p) => p.currentRiskLevel === 'HIGH_RISK');

  const filtered = highRiskCases.filter((p) => {
    const matchSearch =
      p.patientName.toLowerCase().includes(search.toLowerCase()) ||
      p.unionCouncil.toLowerCase().includes(search.toLowerCase()) ||
      p.assignedLHWName.toLowerCase().includes(search.toLowerCase());
    const matchTehsil = selectedTehsil === 'ALL' || p.tehsil === selectedTehsil;
    return matchSearch && matchTehsil;
  });

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-100 text-red-800 text-xs font-semibold">
            <AlertOctagon size={13} className="animate-pulse" />
            <span>High-Risk Clinical Triage Queue</span>
          </div>
          <h1 className="text-xl sm:text-3xl font-extrabold text-slate-900 mt-1">
            {isUrdu ? 'ہائی رسک زچہ و بچہ ٹرائی ایج ڈیسک' : 'District High-Risk Emergency Triage'}
          </h1>
          <p className="text-xs text-slate-500">
            Mothers flagged with severe preeclampsia, antepartum bleeding, or acute obstetric danger signs.
          </p>
        </div>

        <span className="px-4 py-2 bg-red-600 text-white rounded-xl text-xs sm:text-sm font-bold shadow-sm">
          {highRiskCases.length} Critical Cases Active
        </span>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row gap-3 items-center justify-between">
        <div className="relative w-full sm:w-80">
          <Search size={16} className="absolute left-3 top-3 text-slate-400" />
          <input
            type="text"
            placeholder="Search high-risk mother or LHW..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 border rounded-xl text-xs sm:text-sm focus:ring-2 focus:ring-red-600 focus:outline-none"
          />
        </div>

        <select
          value={selectedTehsil}
          onChange={(e) => setSelectedTehsil(e.target.value)}
          className="w-full sm:w-auto px-3 py-2 border rounded-xl text-xs font-semibold bg-white"
        >
          <option value="ALL">All Tehsils</option>
          <option value="Rawalpindi">Rawalpindi</option>
          <option value="Gujar Khan">Gujar Khan</option>
          <option value="Taxila">Taxila</option>
          <option value="Kahuta">Kahuta</option>
          <option value="Murree">Murree</option>
        </select>
      </div>

      {/* Triage Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((p) => (
          <div
            key={p.id}
            className="bg-white rounded-3xl p-6 border-2 border-red-200 shadow-sm space-y-4 hover:shadow-md transition-shadow relative overflow-hidden"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="font-mono text-[10px] text-slate-400 font-bold">{p.id}</span>
                <h3 className="text-base font-bold text-slate-900">{p.patientName}</h3>
                <div className="text-xs text-slate-500">
                  Age {p.patientAge} • {p.gestationalAgeWeeks}w GA • {p.unionCouncil}
                </div>
              </div>
              <RiskBadge level={p.currentRiskLevel} size="md" />
            </div>

            <div className="bg-red-50 p-3.5 rounded-2xl border border-red-200 text-xs text-red-950 space-y-1">
              <div className="font-bold">⚠️ Flagged Danger Complication:</div>
              <div className="font-medium text-red-800">
                {p.riskReasons[0] || 'Severe Hypertensive Emergency with Persistent Headache'}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs text-slate-600 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
              <div>
                <span className="text-slate-400">Assigned LHW: </span>
                <strong className="text-slate-800">{p.assignedLHWName}</strong>
              </div>
              <div>
                <span className="text-slate-400">EDD Date: </span>
                <span>{p.eddDate}</span>
              </div>
              <div>
                <span className="text-slate-400">Parity: </span>
                <span>{p.parity} Living (Prev C-Sec: {p.previousCesareans})</span>
              </div>
              <div>
                <span className="text-slate-400">ANC Visits: </span>
                <span>{p.ancVisitsCount} logged</span>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
              <a
                href={`tel:${p.patientPhone}`}
                className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 rounded-lg text-xs font-semibold text-slate-700 flex items-center gap-1"
              >
                <Phone size={12} />
                <span>Call Patient ({p.patientPhone})</span>
              </a>

              <Link
                href={`/app/lhw/pregnancies/${p.id}`}
                className="px-4 py-1.5 bg-red-600 hover:bg-red-700 text-white rounded-lg text-xs font-bold shadow-sm transition-colors"
              >
                Manage Clinical Escalation →
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
