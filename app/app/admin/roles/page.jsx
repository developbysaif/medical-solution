'use client';

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { CheckCircle2, XCircle, ShieldCheck } from 'lucide-react';

export default function AdminRolesPage() {
  const { isUrdu } = useLanguage();

  const permissions = [
    { feature: 'Register New Pregnancies', lhw: true, supervisor: true, clinician: false, admin: true },
    { feature: 'Record ANC Vitals & Danger Screenings', lhw: true, supervisor: true, clinician: true, admin: true },
    { feature: 'Dispatch Emergency Referrals (Rescue 1122)', lhw: true, supervisor: true, clinician: true, admin: true },
    { feature: 'Access High-Risk Triage Desk', lhw: false, supervisor: true, clinician: true, admin: true },
    { feature: 'Modify Clinical Rule Engines (v1.0.4)', lhw: false, supervisor: false, clinician: false, admin: true },
    { feature: 'Export District DHIS-2 CSVs', lhw: false, supervisor: true, clinician: false, admin: true },
    { feature: 'View Immutable Audit Security Logs', lhw: false, supervisor: false, clinician: false, admin: true },
    { feature: 'Controlled AI Assistant Protocol Access', lhw: true, supervisor: true, clinician: true, admin: true },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      <div>
        <h1 className="text-xl sm:text-3xl font-extrabold text-slate-900">
          {isUrdu ? 'اختیارات اور رول میٹرکس (RBAC)' : 'Role-Based Access Control (RBAC) Matrix'}
        </h1>
        <p className="text-xs text-slate-500">
          Strict least-privilege matrix enforced at both UI routing and backend API validation layers.
        </p>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden p-6 sm:p-8 space-y-6">
        <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
          <ShieldCheck size={20} className="text-teal-700" />
          <h3 className="text-base font-bold text-slate-900">Enforced Permission Map</h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left rtl:text-right text-xs">
            <thead className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider text-[10px]">
              <tr>
                <th className="p-3.5">System Capability</th>
                <th className="p-3.5 text-center">LHW Field</th>
                <th className="p-3.5 text-center">Supervisor (LHS)</th>
                <th className="p-3.5 text-center">Hospital Clinician</th>
                <th className="p-3.5 text-center">National Admin</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700 font-medium">
              {permissions.map((p, idx) => (
                <tr key={idx} className="hover:bg-slate-50 transition-colors">
                  <td className="p-3.5 font-bold text-slate-900">{p.feature}</td>
                  <td className="p-3.5 text-center">
                    {p.lhw ? <CheckCircle2 size={16} className="text-emerald-600 mx-auto" /> : <XCircle size={16} className="text-slate-300 mx-auto" />}
                  </td>
                  <td className="p-3.5 text-center">
                    {p.supervisor ? <CheckCircle2 size={16} className="text-emerald-600 mx-auto" /> : <XCircle size={16} className="text-slate-300 mx-auto" />}
                  </td>
                  <td className="p-3.5 text-center">
                    {p.clinician ? <CheckCircle2 size={16} className="text-emerald-600 mx-auto" /> : <XCircle size={16} className="text-slate-300 mx-auto" />}
                  </td>
                  <td className="p-3.5 text-center">
                    {p.admin ? <CheckCircle2 size={16} className="text-emerald-600 mx-auto" /> : <XCircle size={16} className="text-slate-300 mx-auto" />}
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
