'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { dataStore } from '@/lib/db/data-store';

import { RiskBadge } from '@/components/ui/RiskBadge';
import {
  UserPlus,
  Search,

  Phone,

  ChevronRight,

} from 'lucide-react';

export default function LHWPregnanciesPage() {
  const { t, isUrdu } = useLanguage();
  const [pregnancies, setPregnancies] = useState([]);
  const [search, setSearch] = useState('');
  const [selectedRisk, setSelectedRisk] = useState('ALL');

  useEffect(() => {
    setPregnancies(dataStore.getPregnancies());
  }, []);

  const filtered = pregnancies.filter((p) => {
    const matchSearch =
      p.patientName.toLowerCase().includes(search.toLowerCase()) ||
      p.patientNameUrdu.includes(search) ||
      p.patientPhone.includes(search) ||
      p.unionCouncil.toLowerCase().includes(search.toLowerCase());

    const matchRisk =
      selectedRisk === 'ALL' || p.currentRiskLevel === selectedRisk;

    return matchSearch && matchRisk;
  });

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">
            {isUrdu ? 'حمل کا ریکارڈ اور رجسٹری' : 'Pregnancy Registry'}
          </h1>
          <p className="text-xs text-slate-500">
            {filtered.length} {isUrdu ? 'حاملہ خواتین کا ریکارڈ موجود ہے' : 'registered pregnant mothers in district database'}
          </p>
        </div>

        <Link
          href="/app/lhw/pregnancies/new"
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-teal-700 hover:bg-teal-800 text-white rounded-xl text-xs sm:text-sm font-bold shadow-sm transition-colors"
        >
          <UserPlus size={16} />
          <span>{t('registerPregnancy')}</span>
        </Link>
      </div>

      {/* Search & Filter Controls */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row gap-3 items-center justify-between">
        <div className="relative w-full sm:w-80">
          <Search size={16} className="absolute left-3 rtl:left-auto rtl:right-3 top-3 text-slate-400" />
          <input
            type="text"
            placeholder={isUrdu ? 'نام، موبائل نمبر یا یو سی سے تلاش کریں...' : 'Search by name, phone, or UC...'}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 rtl:pl-3 rtl:pr-9 pr-3 py-2 border border-slate-300 rounded-xl text-xs sm:text-sm focus:ring-2 focus:ring-teal-600 focus:outline-none"
          />
        </div>

        {/* Risk Filter Tabs */}
        <div className="flex items-center gap-1.5 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
          {[
            { id: 'ALL', label: 'All Cases' },
            { id: 'HIGH_RISK', label: 'High Risk' },
            { id: 'NEEDS_REVIEW', label: 'Needs Review' },
            { id: 'LOW_RISK', label: 'Low Risk' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSelectedRisk(tab.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                selectedRisk === tab.id
                  ? 'bg-teal-700 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Patient Cards List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.slice(0, 30).map((p) => (
          <Link
            key={p.id}
            href={`/app/lhw/pregnancies/${p.id}`}
            className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm hover:shadow-md hover:border-teal-500 transition-all space-y-3 block group"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="text-sm font-bold text-slate-900 group-hover:text-teal-700 transition-colors">
                  {isUrdu ? p.patientNameUrdu : p.patientName}
                </h3>
                <span className="text-[11px] text-slate-500">
                  Age {p.patientAge} • {p.unionCouncil}
                </span>
              </div>
              <RiskBadge level={p.currentRiskLevel} size="sm" />
            </div>

            <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-600 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
              <div>
                <span className="text-slate-400">GA Weeks: </span>
                <span className="font-bold text-teal-800">{p.gestationalAgeWeeks}w</span>
              </div>
              <div>
                <span className="text-slate-400">EDD: </span>
                <span>{p.eddDate}</span>
              </div>
              <div>
                <span className="text-slate-400">ANC Visits: </span>
                <span>{p.ancVisitsCount} logged</span>
              </div>
              <div>
                <span className="text-slate-400">Parity: </span>
                <span>{p.parity} living</span>
              </div>
            </div>

            {p.riskReasons.length > 0 && (
              <div className="text-[11px] font-medium text-red-700 truncate">
                ⚠️ {p.riskReasons[0]}
              </div>
            )}

            <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-teal-700 font-semibold">
              <span className="flex items-center gap-1">
                <Phone size={12} className="text-slate-400" />
                <span>{p.patientPhone}</span>
              </span>
              <span className="flex items-center gap-1 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 transition-transform">
                <span>View Profile</span>
                <ChevronRight size={14} className="rtl:rotate-180" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
