'use client';

import React, { useState, useEffect } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { dataStore } from '@/lib/db/data-store';

import { formatDate } from '@/lib/utils/helpers';
import { Search, Lock } from 'lucide-react';

export default function AdminAuditLogsPage() {
  const { isUrdu } = useLanguage();
  const [logs, setLogs] = useState([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    setLogs(dataStore.getAuditLogs());
  }, []);

  const filtered = logs.filter(
    (l) =>
      l.action.toLowerCase().includes(search.toLowerCase()) ||
      l.userName.toLowerCase().includes(search.toLowerCase()) ||
      l.details.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-200 text-slate-800 text-xs font-semibold">
            <Lock size={13} />
            <span>Immutable Regulatory Audit Trail</span>
          </div>
          <h1 className="text-xl sm:text-3xl font-extrabold text-slate-900 mt-1">
            {isUrdu ? 'سیکیورٹی آڈٹ لاگز و سرگرمیاں' : 'Security & Clinical Compliance Audit Logs'}
          </h1>
          <p className="text-xs text-slate-500">
            Immutable log of all user logins, risk evaluations, referrals, data syncs, and protocol modifications.
          </p>
        </div>

        <span className="font-mono text-xs text-slate-500 bg-white px-3 py-1.5 rounded-xl border border-slate-200">
          {logs.length} Total Audit Records
        </span>
      </div>

      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
        <div className="relative w-full sm:w-80">
          <Search size={16} className="absolute left-3 top-3 text-slate-400" />
          <input
            type="text"
            placeholder="Search audit actions, users, details..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 border rounded-xl text-xs sm:text-sm focus:ring-2 focus:ring-rose-600 focus:outline-none"
          />
        </div>
      </div>

      {/* Logs Table */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left rtl:text-right text-xs">
            <thead className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider text-[10px]">
              <tr>
                <th className="p-3.5">Timestamp</th>
                <th className="p-3.5">User Identity</th>
                <th className="p-3.5">Action Code</th>
                <th className="p-3.5">Entity / ID</th>
                <th className="p-3.5">Audit Details</th>
                <th className="p-3.5">IP Address</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700 font-medium">
              {filtered.map((log) => (
                <tr key={log.id} className="hover:bg-slate-50 transition-colors">
                  <td className="p-3.5 font-mono text-[11px] text-slate-500">{formatDate(log.timestamp)}</td>
                  <td className="p-3.5">
                    <div className="font-bold text-slate-900">{log.userName}</div>
                    <div className="text-[10px] text-slate-400 font-mono">{log.userRole} ({log.userId})</div>
                  </td>
                  <td className="p-3.5">
                    <span className="font-mono text-[10px] bg-slate-100 text-slate-800 font-bold px-2 py-0.5 rounded border border-slate-200">
                      {log.action}
                    </span>
                  </td>
                  <td className="p-3.5 font-mono text-[11px] text-teal-800 font-semibold">{log.entityId}</td>
                  <td className="p-3.5 text-slate-600 max-w-sm">{log.details}</td>
                  <td className="p-3.5 font-mono text-[11px] text-slate-400">{log.ipAddress}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
