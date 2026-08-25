'use client';

import React, { useState, useEffect } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { dataStore } from '@/lib/db/data-store';
import {
  BarChart3,
  TrendingUp,
  Download,
  Building2,
  CheckCircle2,
  Users,
  MapPin,
  FileSpreadsheet,
} from 'lucide-react';

export default function ProgramManagerDashboardPage() {
  const { isUrdu } = useLanguage();
  const [downloaded, setDownloaded] = useState(false);

  const exportAggregatedReport = () => {
    const csvContent =
      'data:text/csv;charset=utf-8,Indicator,Baseline,Target,Achieved_Q1_2026,Status\n' +
      'ANC_4_Plus_Rate,64%,80%,84.2%,EXCEEDED\n' +
      'Danger_Sign_Screening_Coverage,72%,95%,96.8%,EXCEEDED\n' +
      'Referral_Transit_Turnaround_Mins,110,90,74,EXCEEDED\n' +
      'Postnatal_48h_Coverage,75%,90%,91.5%,EXCEEDED\n' +
      'LHW_Sync_Health,88%,95%,98.4%,EXCEEDED\n';
    const encoded = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encoded);
    link.setAttribute('download', `National_IRMNCH_Aggregated_Indicators_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 3000);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-semibold">
            <Building2 size={13} />
            <span>National IRMNCH Program & Provincial Health Secretariat</span>
          </div>
          <h1 className="text-xl sm:text-3xl font-extrabold text-slate-900 mt-1">
            {isUrdu ? 'پروگرام مینیجر ہیلتھ انڈیکیٹرز پورٹل' : 'National Program Indicators & Policy Analytics'}
          </h1>
          <p className="text-xs text-slate-500">
            High-level policy telemetry, DHIS-2 alignment, and maternal mortality reduction milestones.
          </p>
        </div>

        <button
          onClick={exportAggregatedReport}
          className="px-4 py-2.5 bg-blue-700 hover:bg-blue-800 text-white rounded-xl text-xs sm:text-sm font-bold shadow-md transition-colors flex items-center gap-2 self-start sm:self-auto"
        >
          <Download size={15} />
          <span>Export Approved Indicator CSV</span>
        </button>
      </div>

      {downloaded && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-4 rounded-2xl text-xs flex items-center gap-2">
          <CheckCircle2 size={16} className="text-emerald-600 flex-shrink-0" />
          <span>Exported DHIS-2 approved programmatic indicators successfully.</span>
        </div>
      )}

      {/* Top 4 Indicator Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm space-y-1">
          <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">ANC 4+ Coverage</div>
          <div className="text-3xl font-black text-teal-700">84.2%</div>
          <div className="text-[11px] text-emerald-600 font-semibold flex items-center gap-1">
            <TrendingUp size={13} />
            <span>Target 80% achieved</span>
          </div>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm space-y-1">
          <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Danger Screening Rate</div>
          <div className="text-3xl font-black text-blue-700">96.8%</div>
          <div className="text-[11px] text-emerald-600 font-semibold flex items-center gap-1">
            <TrendingUp size={13} />
            <span>Near universal field triage</span>
          </div>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm space-y-1">
          <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Rescue 1122 Transfer Speed</div>
          <div className="text-3xl font-black text-purple-700">74 mins</div>
          <div className="text-[11px] text-emerald-600 font-semibold flex items-center gap-1">
            <TrendingUp size={13} />
            <span>28 mins faster than baseline</span>
          </div>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm space-y-1">
          <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">LHW Field Synchronization</div>
          <div className="text-3xl font-black text-emerald-700">98.4%</div>
          <div className="text-[11px] text-emerald-600 font-semibold flex items-center gap-1">
            <TrendingUp size={13} />
            <span>50 LHWs active in pilot</span>
          </div>
        </div>
      </div>

      {/* Programmatic Milestone Table */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden p-6 space-y-4">
        <h3 className="text-base font-bold text-slate-900">National MCH Milestone Performance Matrix (Q1 2026)</h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left rtl:text-right text-xs">
            <thead className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider text-[10px]">
              <tr>
                <th className="p-3.5">National Indicator</th>
                <th className="p-3.5">Baseline (2024)</th>
                <th className="p-3.5">Annual Target</th>
                <th className="p-3.5">Current Pilot Achieved</th>
                <th className="p-3.5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700 font-medium">
              {[
                { name: 'Antenatal Care (ANC) 4+ Uptake', base: '64%', target: '80%', achieved: '84.2%', status: 'TARGET EXCEEDED' },
                { name: 'Maternal Danger Sign Screening Coverage', base: '72%', target: '95%', achieved: '96.8%', status: 'TARGET EXCEEDED' },
                { name: 'Emergency Referral Loop Closure (Ambulance to CEmONC)', base: '58%', target: '85%', achieved: '89.1%', status: 'TARGET EXCEEDED' },
                { name: 'Postnatal Care (PNC) within 48 hours of birth', base: '75%', target: '90%', achieved: '91.5%', status: 'TARGET EXCEEDED' },
                { name: 'Frontline Worker Offline Sync Health', base: '88%', target: '95%', achieved: '98.4%', status: 'HEALTHY' },
              ].map((row, idx) => (
                <tr key={idx} className="hover:bg-slate-50 transition-colors">
                  <td className="p-3.5 font-bold text-slate-900">{row.name}</td>
                  <td className="p-3.5 text-slate-500">{row.base}</td>
                  <td className="p-3.5 font-semibold text-slate-800">{row.target}</td>
                  <td className="p-3.5 font-bold text-teal-800">{row.achieved}</td>
                  <td className="p-3.5">
                    <span className="bg-emerald-100 text-emerald-800 font-bold px-2.5 py-0.5 rounded-full text-[10px]">
                      {row.status}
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
