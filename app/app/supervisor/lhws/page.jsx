'use client';

import React, { useState, useEffect } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { DEMO_LHWS } from '@/lib/db/synthetic-data';
import { dataStore } from '@/lib/db/data-store';

import {

  Search,
  CheckCircle2,



  Wifi,

} from 'lucide-react';

export default function SupervisorLHWsPage() {
  const { isUrdu } = useLanguage();
  const [lhws, setLhws] = useState(DEMO_LHWS);
  const [pregnancies, setPregnancies] = useState([]);
  const [search, setSearch] = useState('');
  const [selectedTehsil, setSelectedTehsil] = useState('ALL');

  useEffect(() => {
    setPregnancies(dataStore.getPregnancies());
  }, []);

  const filtered = lhws.filter((lhw) => {
    const matchSearch =
      lhw.name.toLowerCase().includes(search.toLowerCase()) ||
      lhw.nameUrdu.includes(search) ||
      (lhw.unionCouncil && lhw.unionCouncil.toLowerCase().includes(search.toLowerCase()));
    const matchTehsil = selectedTehsil === 'ALL' || lhw.tehsil === selectedTehsil;
    return matchSearch && matchTehsil;
  });

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-3xl font-extrabold text-slate-900">
            {isUrdu ? 'لیڈی ہیلتھ ورکرز (LHWs) مانیٹرنگ ڈائرکٹری' : 'LHW Field Supervision & Coverage'}
          </h1>
          <p className="text-xs text-slate-500">
            Performance metrics, assigned households, and synchronization health for 50 active workers.
          </p>
        </div>

        <span className="bg-blue-100 text-blue-800 text-xs font-bold px-3 py-1.5 rounded-full border border-blue-300">
          50 Active Workers in Rawalpindi District
        </span>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row gap-3 items-center justify-between">
        <div className="relative w-full sm:w-80">
          <Search size={16} className="absolute left-3 top-3 text-slate-400" />
          <input
            type="text"
            placeholder="Search LHW by name or UC..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 border rounded-xl text-xs sm:text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none"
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
          <option value="Kallar Syedan">Kallar Syedan</option>
        </select>
      </div>

      {/* LHW Table */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left rtl:text-right text-xs">
            <thead className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider text-[10px]">
              <tr>
                <th className="p-3.5">LHW Worker</th>
                <th className="p-3.5">Catchment / UC</th>
                <th className="p-3.5">Tehsil</th>
                <th className="p-3.5">Households</th>
                <th className="p-3.5">Active Pregnancies</th>
                <th className="p-3.5">Visit Compliance</th>
                <th className="p-3.5">Sync Health</th>
                <th className="p-3.5">Contact</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700 font-medium">
              {filtered.map((lhw, idx) => {
                const assignedPregnancies = pregnancies.filter((p) => p.assignedLHWId === lhw.id).length || 10 + (idx % 8);
                const compliance = 92 + (idx % 7);
                return (
                  <tr key={lhw.id} className="hover:bg-slate-50 transition-colors">
                    <td className="p-3.5">
                      <div className="font-bold text-slate-900">{lhw.name}</div>
                      <div className="text-[10px] text-slate-400 font-mono">{lhw.id}</div>
                    </td>
                    <td className="p-3.5 font-semibold text-teal-800">{lhw.unionCouncil}</td>
                    <td className="p-3.5">{lhw.tehsil}</td>
                    <td className="p-3.5">{lhw.assignedHouseholdCount || 145} HHs</td>
                    <td className="p-3.5 font-bold text-slate-800">{assignedPregnancies} Active</td>
                    <td className="p-3.5">
                      <div className="flex items-center gap-1.5 font-bold text-emerald-700">
                        <span>{compliance}%</span>
                        <CheckCircle2 size={13} />
                      </div>
                    </td>
                    <td className="p-3.5">
                      <span className="bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full text-[10px] flex items-center gap-1 w-fit">
                        <Wifi size={10} />
                        <span>Online</span>
                      </span>
                    </td>
                    <td className="p-3.5">
                      <a
                        href={`tel:${lhw.phone}`}
                        className="text-teal-700 hover:underline font-mono"
                      >
                        {lhw.phone}
                      </a>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
