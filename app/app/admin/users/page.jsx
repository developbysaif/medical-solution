'use client';

import React, { } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { DEMO_LHWS, DEMO_SUPERVISORS } from '@/lib/db/synthetic-data';

import { Plus, } from 'lucide-react';

export default function AdminUsersPage() {
  const { isUrdu } = useLanguage();
  const allUsers = [
    ...DEMO_SUPERVISORS,
    ...DEMO_LHWS.slice(0, 20),
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-3xl font-extrabold text-slate-900">
            {isUrdu ? 'صارفین اور رسائی کا انتظام' : 'User Management & Access Control'}
          </h1>
          <p className="text-xs text-slate-500">
            Manage system accounts for Lady Health Workers, Supervisors, Clinicians, and Administrators.
          </p>
        </div>

        <button className="px-4 py-2.5 bg-rose-700 hover:bg-rose-800 text-white rounded-xl text-xs sm:text-sm font-bold shadow-md transition-colors flex items-center gap-1.5 self-start sm:self-auto">
          <Plus size={16} />
          <span>Register New Staff Account</span>
        </button>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left rtl:text-right text-xs">
            <thead className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider text-[10px]">
              <tr>
                <th className="p-3.5">User Name</th>
                <th className="p-3.5">Assigned Role</th>
                <th className="p-3.5">District / Region</th>
                <th className="p-3.5">Email</th>
                <th className="p-3.5">Phone</th>
                <th className="p-3.5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700 font-medium">
              {allUsers.map((u) => (
                <tr key={u.id} className="hover:bg-slate-50 transition-colors">
                  <td className="p-3.5">
                    <div className="font-bold text-slate-900">{u.name}</div>
                    <div className="text-[10px] text-slate-400 font-mono">{u.id}</div>
                  </td>
                  <td className="p-3.5">
                    <span
                      className={`font-mono text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        u.role === 'SUPERVISOR'
                          ? 'bg-blue-100 text-blue-800'
                          : u.role === 'ADMIN'
                          ? 'bg-rose-100 text-rose-800'
                          : 'bg-emerald-100 text-emerald-800'
                      }`}
                    >
                      {u.role}
                    </span>
                  </td>
                  <td className="p-3.5">{u.district} • {u.tehsil}</td>
                  <td className="p-3.5 font-mono text-slate-500">{u.email}</td>
                  <td className="p-3.5 font-mono">{u.phone}</td>
                  <td className="p-3.5">
                    <span className="text-emerald-700 font-bold text-[11px]">✓ Active</span>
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
