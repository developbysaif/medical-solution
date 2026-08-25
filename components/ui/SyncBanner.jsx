'use client';

import React from 'react';
import { useSync } from '@/context/SyncContext';
import { useLanguage } from '@/context/LanguageContext';
import { Wifi, WifiOff, RefreshCw, CheckCircle2, AlertCircle } from 'lucide-react';

export const SyncBanner = () => {
  const {
    syncStatus,
    pendingCount,
    isOnline,
    toggleNetworkSimulation,
    triggerSync,
    simulateOffline,
  } = useSync();
  const { t, isUrdu } = useLanguage();

  return (
    <div className="bg-slate-900 text-white text-xs px-3 py-1.5 flex flex-wrap items-center justify-between gap-2 border-b border-slate-800">
      {/* Status indicator */}
      <div className="flex items-center gap-2">
        {syncStatus === 'OFFLINE' && (
          <span className="flex items-center gap-1 text-amber-400 font-medium">
            <WifiOff size={14} className="animate-pulse" />
            <span>
              {isUrdu
                ? `آف لائن موڈ — ${pendingCount} ریکارڈ محفوظ ہیں (انٹرنیٹ پر خودکار سنک ہوں گے)`
                : `Offline Mode — ${pendingCount} records safely saved locally`}
            </span>
          </span>
        )}

        {syncStatus === 'SYNCING' && (
          <span className="flex items-center gap-1 text-teal-300 font-medium">
            <RefreshCw size={14} className="animate-spin" />
            <span>{isUrdu ? 'سرور سے سنک ہو رہا ہے...' : 'Syncing records with District Server...'}</span>
          </span>
        )}

        {syncStatus === 'SYNC_COMPLETE' && (
          <span className="flex items-center gap-1 text-emerald-400 font-medium">
            <CheckCircle2 size={14} />
            <span>{isUrdu ? 'تمام ریکارڈز محفوظ اور سنک ہو چکے ہیں' : 'All records synchronized successfully'}</span>
          </span>
        )}

        {syncStatus === 'SYNC_FAILED' && (
          <span className="flex items-center gap-1 text-red-400 font-medium">
            <AlertCircle size={14} />
            <span>{isUrdu ? 'سنک نہیں ہو سکا (نیٹ ورک دستیاب نہیں)' : 'Sync failed — retry when connected'}</span>
          </span>
        )}

        {syncStatus === 'ONLINE' && (
          <span className="flex items-center gap-1 text-teal-400 font-medium">
            <Wifi size={14} />
            <span>
              {pendingCount > 0
                ? `${pendingCount} ${t('recordsReadyToSync')}`
                : isUrdu
                ? 'آن لائن کنیکٹڈ — سسٹم تیار ہے'
                : 'Online — District Server Connected'}
            </span>
          </span>
        )}
      </div>

      {/* Action controls */}
      <div className="flex items-center gap-2">
        {pendingCount > 0 && isOnline && (
          <button
            onClick={() => triggerSync()}
            className="bg-teal-600 hover:bg-teal-500 text-white px-2 py-0.5 rounded font-medium text-xs flex items-center gap-1 transition-colors"
          >
            <RefreshCw size={11} />
            <span>{t('syncNow')} ({pendingCount})</span>
          </button>
        )}

        {/* Network simulator toggle */}
        <button
          onClick={toggleNetworkSimulation}
          className={`px-2 py-0.5 rounded font-mono text-[11px] border transition-colors ${
            simulateOffline
              ? 'bg-amber-950/80 text-amber-300 border-amber-600 hover:bg-amber-900'
              : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
          }`}
          title="Toggle network connectivity simulation"
        >
          {simulateOffline ? '🔌 SIM: OFFLINE' : '🟢 SIM: ONLINE'}
        </button>
      </div>
    </div>
  );
};
