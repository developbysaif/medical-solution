'use client';

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { useSync } from '@/context/SyncContext';
import { formatDate } from '@/lib/utils/helpers';
import {

  WifiOff,
  RefreshCw,
  CheckCircle2,




} from 'lucide-react';

export default function LHWSyncPage() {
  const { isUrdu, t } = useLanguage();
  const {
    syncStatus,
    pendingCount,
    syncQueue,
    lastSyncTime,
    toggleNetworkSimulation,
    triggerSync,
    simulateOffline,
  } = useSync();

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-in fade-in duration-200">
      <div>
        <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">
          {isUrdu ? 'آف لائن ڈیٹا سنک سنٹر' : 'Offline-First Synchronization Center'}
        </h1>
        <p className="text-xs text-slate-500">
          All maternal registrations, vitals, and danger screenings are safely stored locally on this device.
        </p>
      </div>

      {/* Main Status Hero Card */}
      <div
        className={`p-6 sm:p-8 rounded-3xl border shadow-sm space-y-6 ${
          syncStatus === 'OFFLINE'
            ? 'bg-amber-50 border-amber-300'
            : syncStatus === 'SYNC_COMPLETE'
            ? 'bg-emerald-50 border-emerald-300'
            : 'bg-white border-slate-200'
        }`}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div
              className={`w-14 h-14 rounded-2xl flex items-center justify-center font-bold ${
                syncStatus === 'OFFLINE'
                  ? 'bg-amber-500 text-white'
                  : syncStatus === 'SYNCING'
                  ? 'bg-teal-600 text-white'
                  : 'bg-emerald-600 text-white'
              }`}
            >
              {syncStatus === 'OFFLINE' ? (
                <WifiOff size={26} className="animate-pulse" />
              ) : syncStatus === 'SYNCING' ? (
                <RefreshCw size={26} className="animate-spin" />
              ) : (
                <CheckCircle2 size={26} />
              )}
            </div>

            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Network & Storage Health
              </div>
              <h2 className="text-xl font-extrabold text-slate-900">
                {syncStatus === 'OFFLINE'
                  ? 'Offline Mode Active'
                  : syncStatus === 'SYNCING'
                  ? 'Syncing with District Server...'
                  : 'System Connected & Synced'}
              </h2>
              <div className="text-xs text-slate-600 mt-0.5">
                Last synchronized: {lastSyncTime ? formatDate(lastSyncTime) : 'Just now'}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => triggerSync()}
              disabled={syncStatus === 'SYNCING'}
              className="px-5 py-2.5 bg-teal-700 hover:bg-teal-800 disabled:opacity-50 text-white rounded-xl text-xs sm:text-sm font-bold shadow-md transition-colors flex items-center gap-2"
            >
              <RefreshCw size={15} className={syncStatus === 'SYNCING' ? 'animate-spin' : ''} />
              <span>{t('syncNow')}</span>
            </button>

            <button
              onClick={toggleNetworkSimulation}
              className={`px-4 py-2.5 rounded-xl text-xs font-mono border font-semibold transition-colors ${
                simulateOffline
                  ? 'bg-amber-900 text-amber-100 border-amber-700'
                  : 'bg-slate-100 text-slate-700 border-slate-300 hover:bg-slate-200'
              }`}
            >
              {simulateOffline ? 'Disable Offline Sim' : 'Simulate Offline Mode'}
            </button>
          </div>
        </div>

        {/* Sync Queue Summary */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-4 border-t border-slate-200/60 text-xs">
          <div className="bg-white/80 p-3 rounded-xl border border-slate-200">
            <span className="text-slate-400">Pending Queue:</span>
            <div className="text-lg font-black text-slate-900">{pendingCount} Records</div>
          </div>
          <div className="bg-white/80 p-3 rounded-xl border border-slate-200">
            <span className="text-slate-400">Local DB Status:</span>
            <div className="text-lg font-black text-emerald-700">Healthy (SQLite)</div>
          </div>
          <div className="bg-white/80 p-3 rounded-xl border border-slate-200 col-span-2 sm:col-span-1">
            <span className="text-slate-400">Conflict Handling:</span>
            <div className="text-sm font-bold text-slate-800">Auto-Resolved (Server Wins)</div>
          </div>
        </div>
      </div>

      {/* Sync Queue Inspection Log */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <h3 className="text-sm font-bold text-slate-900">Local Device Queue Inspector</h3>
          <span className="font-mono text-xs text-slate-400">{syncQueue.length} items</span>
        </div>

        {syncQueue.length === 0 ? (
          <div className="text-center py-10 space-y-2 text-xs text-slate-400">
            <CheckCircle2 size={24} className="text-emerald-500 mx-auto" />
            <div>No pending records in offline queue. All data is synchronized.</div>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {syncQueue.map((item) => (
              <div key={item.id} className="py-3 flex items-center justify-between text-xs">
                <div>
                  <div className="font-bold text-slate-800">
                    {item.entityType} ({item.action})
                  </div>
                  <div className="text-[11px] text-slate-500">
                    Queued: {formatDate(item.timestamp)} • Retries: {item.retryCount}
                  </div>
                </div>
                <span className="bg-amber-100 text-amber-800 font-bold px-2 py-0.5 rounded-full text-[10px]">
                  {item.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
