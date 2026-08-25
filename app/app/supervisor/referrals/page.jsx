'use client';

import React, { useState, useEffect } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { dataStore } from '@/lib/db/data-store';


import { getReferralStatusClasses, } from '@/lib/utils/helpers';









export default function SupervisorReferralsPage() {
  const { isUrdu } = useLanguage();
  const [referrals, setReferrals] = useState([]);
  const [selectedStatus, setSelectedStatus] = useState('ALL');

  useEffect(() => {
    setReferrals(dataStore.getReferrals());
  }, []);

  const filtered = referrals.filter((r) =>
    selectedStatus === 'ALL' ? true : r.status === selectedStatus
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-3xl font-extrabold text-slate-900">
            {isUrdu ? 'ڈسٹرکٹ ریفرل اور ٹرانزٹ مانیٹرنگ' : 'District Referral Loop Tracking'}
          </h1>
          <p className="text-xs text-slate-500">
            Tracking referral turnaround, ambulance dispatch, and EmONC facility admissions.
          </p>
        </div>

        <span className="bg-purple-100 text-purple-800 text-xs font-bold px-3 py-1.5 rounded-full border border-purple-300">
          {referrals.length} Referrals Tracked
        </span>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
        {['ALL', 'PENDING', 'IN_TRANSIT', 'ARRIVED', 'COMPLETED'].map((st) => (
          <button
            key={st}
            onClick={() => setSelectedStatus(st)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
              selectedStatus === st
                ? 'bg-blue-700 text-white shadow-sm'
                : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            {st}
          </button>
        ))}
      </div>

      {/* Referrals Table */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left rtl:text-right text-xs">
            <thead className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider text-[10px]">
              <tr>
                <th className="p-3.5">Ref ID</th>
                <th className="p-3.5">Mother Name</th>
                <th className="p-3.5">Complication Reason</th>
                <th className="p-3.5">Origin UC</th>
                <th className="p-3.5">Target Facility</th>
                <th className="p-3.5">Assigned LHW</th>
                <th className="p-3.5">Transport</th>
                <th className="p-3.5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700 font-medium">
              {filtered.map((ref) => {
                const st = getReferralStatusClasses(ref.status);
                return (
                  <tr key={ref.id} className="hover:bg-slate-50 transition-colors">
                    <td className="p-3.5 font-mono text-slate-400 font-bold">{ref.id}</td>
                    <td className="p-3.5 font-bold text-slate-900">{ref.patientName}</td>
                    <td className="p-3.5 text-red-700 font-semibold max-w-xs">{ref.reason}</td>
                    <td className="p-3.5">{ref.fromUnionCouncil}</td>
                    <td className="p-3.5 font-semibold text-teal-800">{ref.targetFacilityName}</td>
                    <td className="p-3.5">{ref.lhwName}</td>
                    <td className="p-3.5 font-mono text-[11px]">{ref.transportMode}</td>
                    <td className="p-3.5">
                      <span className={`px-2.5 py-0.5 rounded-full font-bold text-[10px] ${st.bg} ${st.text}`}>
                        {st.label}
                      </span>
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
