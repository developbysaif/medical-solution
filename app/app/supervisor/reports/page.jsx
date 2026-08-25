'use client';

import React, { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { dataStore } from '@/lib/db/data-store';
import {
  FileSpreadsheet,
  Download,
  CheckCircle2,
  FileText,

} from 'lucide-react';

export default function SupervisorReportsPage() {
  const { isUrdu } = useLanguage();
  const [downloaded, setDownloaded] = useState(null);

  const exportPregnanciesCSV = () => {
    const data = dataStore.getPregnancies();
    const headers = ['ID,PatientName,Age,Phone,UnionCouncil,GestationalWeeks,RiskLevel,ANCVisitsCount,EDDDate'];
    const rows = data.map(
      (p) => `${p.id},"${p.patientName}",${p.patientAge},"${p.patientPhone}","${p.unionCouncil}",${p.gestationalAgeWeeks},${p.currentRiskLevel},${p.ancVisitsCount},${p.eddDate}`
    );
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers, ...rows].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `District_Rawalpindi_Pregnancies_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setDownloaded('Pregnancies CSV');
    setTimeout(() => setDownloaded(null), 3000);
  };

  const exportReferralsCSV = () => {
    const data = dataStore.getReferrals();
    const headers = ['ReferralID,PatientName,Reason,FromUC,TargetFacility,Status,InitiatedAt'];
    const rows = data.map(
      (r) => `${r.id},"${r.patientName}","${r.reason}","${r.fromUnionCouncil}","${r.targetFacilityName}",${r.status},${r.initiatedAt}`
    );
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers, ...rows].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `District_Rawalpindi_Referrals_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setDownloaded('Referrals CSV');
    setTimeout(() => setDownloaded(null), 3000);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      <div>
        <h1 className="text-xl sm:text-3xl font-extrabold text-slate-900">
          {isUrdu ? 'رپورٹس اور ڈیٹا ایکسپورٹ' : 'Reports & Data Export Center'}
        </h1>
        <p className="text-xs text-slate-500">
          Download audit-ready CSV datasets and structured summaries for DHIS-2 reporting.
        </p>
      </div>

      {downloaded && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-4 rounded-2xl text-xs flex items-center gap-2">
          <CheckCircle2 size={16} className="text-emerald-600 flex-shrink-0" />
          <span>Successfully exported {downloaded} to your local device.</span>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4 flex flex-col justify-between">
          <div className="space-y-2">
            <div className="w-10 h-10 rounded-2xl bg-teal-50 text-teal-700 flex items-center justify-center">
              <FileSpreadsheet size={20} />
            </div>
            <h3 className="text-base font-bold text-slate-900">District Pregnancy Registry</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Export all 500 active registered cases with gestational age, parity, risk stratification, and assigned LHW IDs.
            </p>
          </div>
          <button
            onClick={exportPregnanciesCSV}
            className="w-full py-2.5 bg-teal-700 hover:bg-teal-800 text-white rounded-xl text-xs font-bold shadow-md transition-colors flex items-center justify-center gap-2"
          >
            <Download size={14} />
            <span>Download Pregnancies CSV</span>
          </button>
        </div>

        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4 flex flex-col justify-between">
          <div className="space-y-2">
            <div className="w-10 h-10 rounded-2xl bg-purple-50 text-purple-700 flex items-center justify-center">
              <FileSpreadsheet size={20} />
            </div>
            <h3 className="text-base font-bold text-slate-900">Referral Loop Tracker</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Export referral data including danger complications, origin union councils, target hospital routing, and transit outcomes.
            </p>
          </div>
          <button
            onClick={exportReferralsCSV}
            className="w-full py-2.5 bg-purple-700 hover:bg-purple-800 text-white rounded-xl text-xs font-bold shadow-md transition-colors flex items-center justify-center gap-2"
          >
            <Download size={14} />
            <span>Download Referrals CSV</span>
          </button>
        </div>

        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4 flex flex-col justify-between">
          <div className="space-y-2">
            <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-700 flex items-center justify-center">
              <FileText size={20} />
            </div>
            <h3 className="text-base font-bold text-slate-900">Monthly IRMNCH Summary</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Standardized aggregated indicators formatted for provincial DHIS-2 data entry.
            </p>
          </div>
          <button
            onClick={exportPregnanciesCSV}
            className="w-full py-2.5 bg-blue-700 hover:bg-blue-800 text-white rounded-xl text-xs font-bold shadow-md transition-colors flex items-center justify-center gap-2"
          >
            <Download size={14} />
            <span>Generate Monthly Summary</span>
          </button>
        </div>
      </div>
    </div>
  );
}
