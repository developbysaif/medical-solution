'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { useAuth } from '@/context/AuthContext';
import { dataStore } from '@/lib/db/data-store';
import { DEMO_LHWS } from '@/lib/db/synthetic-data';


import {


  AlertOctagon,




  BrainCircuit,


  ArrowRight,

  FileSpreadsheet,
} from 'lucide-react';

export default function SupervisorDashboardPage() {
  const { isUrdu } = useLanguage();
  const { currentUser } = useAuth();

  const [pregnancies, setPregnancies] = useState([]);
  const [referrals, setReferrals] = useState([]);
  const [visits, setVisits] = useState([]);
  const [selectedTehsil, setSelectedTehsil] = useState('ALL');

  useEffect(() => {
    setPregnancies(dataStore.getPregnancies());
    setReferrals(dataStore.getReferrals());
    setVisits(dataStore.getANCVisits());
  }, []);

  const highRisk = pregnancies.filter((p) => p.currentRiskLevel === 'HIGH_RISK');
  const needsReview = pregnancies.filter((p) => p.currentRiskLevel === 'NEEDS_REVIEW');
  const lowRisk = pregnancies.filter((p) => p.currentRiskLevel === 'LOW_RISK');
  const completedRef = referrals.filter((r) => r.status === 'COMPLETED');
  const pendingRef = referrals.filter((r) => r.status === 'PENDING' || r.status === 'IN_TRANSIT');

  const tehsilsList = ['Rawalpindi', 'Gujar Khan', 'Taxila', 'Kahuta', 'Murree', 'Kallar Syedan'];

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Header with Title & Export Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-blue-100 text-blue-800 text-xs font-semibold">
            <span>District Health Office (DHO) • Rawalpindi</span>
          </div>
          <h1 className="text-xl sm:text-3xl font-extrabold text-slate-900 mt-1">
            {isUrdu ? 'ضلعی میٹرنل ہیلتھ نگران پورٹل' : 'District Maternal Oversight Dashboard'}
          </h1>
          <p className="text-xs text-slate-500">
            Real-time telemetry from 50 Lady Health Workers across 7 Tehsils.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/app/supervisor/ai-reports"
            className="px-4 py-2 bg-purple-700 hover:bg-purple-800 text-white rounded-xl text-xs font-bold shadow-sm transition-colors flex items-center gap-1.5"
          >
            <BrainCircuit size={15} />
            <span>AI Executive Briefing</span>
          </Link>
          <Link
            href="/app/supervisor/reports"
            className="px-4 py-2 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 rounded-xl text-xs font-semibold shadow-sm transition-colors flex items-center gap-1.5"
          >
            <FileSpreadsheet size={15} />
            <span>Export CSV</span>
          </Link>
        </div>
      </div>

      {/* Top 8 KPI Metric Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
        {[
          { label: 'Total Pregnancies', val: pregnancies.length, color: 'text-slate-900 bg-white border-slate-200' },
          { label: 'ANC Visits Logged', val: visits.length, color: 'text-teal-700 bg-white border-slate-200' },
          { label: 'High-Risk Flags', val: highRisk.length, color: 'text-red-700 bg-red-50/80 border-red-200' },
          { label: 'Needs Review', val: needsReview.length, color: 'text-amber-800 bg-amber-50/80 border-amber-200' },
          { label: 'Active Referrals', val: pendingRef.length, color: 'text-purple-700 bg-white border-slate-200' },
          { label: 'Loop Closed', val: completedRef.length, color: 'text-emerald-700 bg-emerald-50/80 border-emerald-200' },
          { label: 'Active LHWs', val: DEMO_LHWS.length, color: 'text-blue-700 bg-white border-slate-200' },
          { label: 'Sync Health', val: '98.4%', color: 'text-emerald-800 bg-white border-slate-200' },
        ].map((kpi, idx) => (
          <div
            key={idx}
            className={`p-3.5 rounded-2xl border shadow-sm space-y-0.5 ${kpi.color}`}
          >
            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 truncate">
              {kpi.label}
            </div>
            <div className="text-xl sm:text-2xl font-black">{kpi.val}</div>
          </div>
        ))}
      </div>

      {/* Interactive Charts & Visual Analytics Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Chart 1: Tehsil-wise Pregnancy Density & Risk Distribution */}
        <div className="lg:col-span-8 bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <div>
              <h3 className="text-base font-bold text-slate-900">
                Tehsil-Wise Registered Cases & High-Risk Proportions
              </h3>
              <p className="text-xs text-slate-400">Total active cohort by sub-district administrative cluster</p>
            </div>
            <span className="text-xs font-mono font-bold text-teal-800 bg-teal-50 px-3 py-1 rounded-full border border-teal-200">
              Rawalpindi District
            </span>
          </div>

          {/* Responsive Bar Visualization */}
          <div className="space-y-3 pt-2">
            {[
              { tehsil: 'Rawalpindi City', count: 180, highRisk: 22, percentage: 85 },
              { tehsil: 'Gujar Khan', count: 110, highRisk: 14, percentage: 65 },
              { tehsil: 'Taxila', count: 85, highRisk: 9, percentage: 50 },
              { tehsil: 'Kahuta', count: 55, highRisk: 6, percentage: 38 },
              { tehsil: 'Murree', count: 40, highRisk: 4, percentage: 28 },
              { tehsil: 'Kallar Syedan', count: 30, highRisk: 3, percentage: 20 },
            ].map((row, idx) => (
              <div key={idx} className="space-y-1 text-xs">
                <div className="flex items-center justify-between font-semibold">
                  <span className="text-slate-800">{row.tehsil}</span>
                  <span className="text-slate-500">
                    <strong>{row.count}</strong> Pregnancies • <span className="text-red-600 font-bold">{row.highRisk} High-Risk</span>
                  </span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-3 flex overflow-hidden">
                  <div
                    style={{ width: `${(row.count / 200) * 100}%` }}
                    className="bg-teal-600 h-full rounded-l-full"
                  />
                  <div
                    style={{ width: `${(row.highRisk / 200) * 100 * 2}%` }}
                    className="bg-red-500 h-full rounded-r-full"
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-center gap-6 pt-3 border-t border-slate-100 text-[11px] text-slate-500">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-teal-600"></span>
              <span>Total Active Cohort</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-red-500"></span>
              <span>High-Risk Danger Sign Alerts</span>
            </div>
          </div>
        </div>

        {/* Chart 2: Referral Loop Closure & Clinical Risk Breakdown */}
        <div className="lg:col-span-4 bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-5">
          <div className="border-b border-slate-100 pb-3">
            <h3 className="text-base font-bold text-slate-900">Clinical Risk Stratification</h3>
            <p className="text-xs text-slate-400">Deterministic rule engine breakdown</p>
          </div>

          <div className="space-y-3">
            <div className="bg-emerald-50 p-4 rounded-2xl border border-emerald-200 flex items-center justify-between">
              <div>
                <div className="text-xs font-bold text-emerald-950">Low Risk / Routine</div>
                <div className="text-[11px] text-emerald-700">Scheduled for routine 4-ANC visits</div>
              </div>
              <div className="text-xl font-black text-emerald-800">{lowRisk.length}</div>
            </div>

            <div className="bg-amber-50 p-4 rounded-2xl border border-amber-200 flex items-center justify-between">
              <div>
                <div className="text-xs font-bold text-amber-950">Needs Review</div>
                <div className="text-[11px] text-amber-800">48h Medical Officer check at RHC</div>
              </div>
              <div className="text-xl font-black text-amber-800">{needsReview.length}</div>
            </div>

            <div className="bg-red-50 p-4 rounded-2xl border border-red-200 flex items-center justify-between">
              <div>
                <div className="text-xs font-bold text-red-950">High Risk (Danger Signs)</div>
                <div className="text-[11px] text-red-700">Immediate THQ/DHQ EmONC dispatch</div>
              </div>
              <div className="text-xl font-black text-red-700">{highRisk.length}</div>
            </div>
          </div>

          <Link
            href="/app/supervisor/high-risk"
            className="w-full py-2.5 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 shadow-sm transition-colors"
          >
            <span>Open High-Risk Triage Desk ({highRisk.length})</span>
            <ArrowRight size={14} className="rtl:rotate-180" />
          </Link>
        </div>
      </div>

      {/* Critical High-Risk Referrals Queue Table */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-red-100 text-red-700 flex items-center justify-center font-bold">
              <AlertOctagon size={18} />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">Urgent EmONC Referrals In-Progress</h3>
              <p className="text-xs text-slate-400">Monitored for ambulance transit and hospital confirmation</p>
            </div>
          </div>

          <Link
            href="/app/supervisor/referrals"
            className="text-xs font-bold text-teal-700 hover:underline"
          >
            View Full Referral Registry →
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left rtl:text-right text-xs">
            <thead className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider text-[10px]">
              <tr>
                <th className="p-3">Referral ID</th>
                <th className="p-3">Mother Name</th>
                <th className="p-3">Danger Complication</th>
                <th className="p-3">Origin (UC)</th>
                <th className="p-3">Target Facility</th>
                <th className="p-3">Assigned LHW</th>
                <th className="p-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700 font-medium">
              {referrals.slice(0, 6).map((ref) => (
                <tr key={ref.id} className="hover:bg-slate-50 transition-colors">
                  <td className="p-3 font-mono font-bold text-slate-900">{ref.id}</td>
                  <td className="p-3 font-bold text-slate-900">{ref.patientName}</td>
                  <td className="p-3 text-red-700 font-semibold">{ref.reason}</td>
                  <td className="p-3">{ref.fromUnionCouncil}</td>
                  <td className="p-3 font-semibold text-teal-800">{ref.targetFacilityName}</td>
                  <td className="p-3">{ref.lhwName}</td>
                  <td className="p-3">
                    <span className="bg-amber-100 text-amber-800 font-bold px-2 py-0.5 rounded-full text-[10px]">
                      {ref.status}
                    </span>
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
