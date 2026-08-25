'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { dataStore } from '@/lib/db/data-store';

import { RiskBadge } from '@/components/ui/RiskBadge';
import { Search, } from 'lucide-react';

export default function SupervisorPregnanciesPage() {
  const { isUrdu } = useLanguage();
  const [pregnancies, setPregnancies] = useState([]);
  const [search, setSearch] = useState('');
  const [selectedTehsil, setSelectedTehsil] = useState('ALL');
  const [selectedRisk, setSelectedRisk] = useState('ALL');

  useEffect(() => {
    setPregnancies(dataStore.getPregnancies());
  }, []);

  const filtered = pregnancies.filter((p) => {
    const matchSearch =
      p.patientName.toLowerCase().includes(search.toLowerCase()) ||
      p.unionCouncil.toLowerCase().includes(search.toLowerCase()) ||
      p.assignedLHWName.toLowerCase().includes(search.toLowerCase());
    const matchTehsil = selectedTehsil === 'ALL' || p.tehsil === selectedTehsil;
    const matchRisk = selectedRisk === 'ALL' || p.currentRiskLevel === selectedRisk;
    return matchSearch && matchTehsil && matchRisk;
  });

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-3xl font-extrabold text-slate-900">
            {isUrdu ? 'ضلعی رجسٹریشن ڈائرکٹری' : 'District Pregnancy Registry'}
          </h1>
          <p className="text-xs text-slate-500">
            Complete database of {pregnancies.length} registered pregnancies in Rawalpindi District.
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row gap-3 items-center justify-between">
        <div className="relative w-full sm:w-80">
          <Search size={16} className="absolute left-3 top-3 text-slate-400" />
          <input
            type="text"
            placeholder="Search by mother, phone, or LHW..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 border rounded-xl text-xs sm:text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <select
            value={selectedTehsil}
            onChange={(e) => setSelectedTehsil(e.target.value)}
            className="px-3 py-2 border rounded-xl text-xs font-semibold bg-white"
          >
            <option value="ALL">All Tehsils</option>
            <option value="Rawalpindi">Rawalpindi</option>
            <option value="Gujar Khan">Gujar Khan</option>
            <option value="Taxila">Taxila</option>
            <option value="Kahuta">Kahuta</option>
            <option value="Murree">Murree</option>
          </select>

          <select
            value={selectedRisk}
            onChange={(e) => setSelectedRisk(e.target.value)}
            className="px-3 py-2 border rounded-xl text-xs font-semibold bg-white"
          >
            <option value="ALL">All Risk Levels</option>
            <option value="HIGH_RISK">High Risk</option>
            <option value="NEEDS_REVIEW">Needs Review</option>
            <option value="LOW_RISK">Low Risk</option>
          </select>
        </div>
      </div>

      {/* Registry Table */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left rtl:text-right text-xs">
            <thead className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider text-[10px]">
              <tr>
                <th className="p-3.5">ID</th>
                <th className="p-3.5">Mother Name</th>
                <th className="p-3.5">Age & GA</th>
                <th className="p-3.5">Tehsil / UC</th>
                <th className="p-3.5">Assigned LHW</th>
                <th className="p-3.5">ANC Count</th>
                <th className="p-3.5">Risk Level</th>
                <th className="p-3.5">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700 font-medium">
              {filtered.slice(0, 50).map((p) => (
                <tr key={p.id} className="hover:bg-slate-50 transition-colors">
                  <td className="p-3.5 font-mono text-slate-400 font-bold">{p.id}</td>
                  <td className="p-3.5 font-bold text-slate-900">{p.patientName}</td>
                  <td className="p-3.5">Age {p.patientAge} • <strong className="text-teal-800">{p.gestationalAgeWeeks}w</strong></td>
                  <td className="p-3.5">{p.unionCouncil}</td>
                  <td className="p-3.5">{p.assignedLHWName}</td>
                  <td className="p-3.5">{p.ancVisitsCount} / 4</td>
                  <td className="p-3.5">
                    <RiskBadge level={p.currentRiskLevel} size="sm" />
                  </td>
                  <td className="p-3.5">
                    <Link
                      href={`/app/lhw/pregnancies/${p.id}`}
                      className="text-teal-700 hover:underline font-semibold"
                    >
                      View Profile →
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
