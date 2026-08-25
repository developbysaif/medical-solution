'use client';

import React, { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { useAuth } from '@/context/AuthContext';
import { dataStore } from '@/lib/db/data-store';
import { Save, CheckCircle2, RotateCcw } from 'lucide-react';

export default function SupervisorSettingsPage() {
  const { isUrdu } = useLanguage();
  const { currentUser } = useAuth();

  const [saved, setSaved] = useState(false);
  const [resetNotice, setResetNotice] = useState(false);
  const [bpThreshold, setBpThreshold] = useState(140);
  const [smsAlerts, setSmsAlerts] = useState(true);

  const handleSave = (e) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleResetData = () => {
    if (confirm('Are you sure you want to reset all records back to default synthetic demo data?')) {
      dataStore.resetToDefaultDemoData();
      setResetNotice(true);
      setTimeout(() => {
        setResetNotice(false);
        window.location.reload();
      }, 1500);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-in fade-in duration-200">
      <div>
        <h1 className="text-xl sm:text-3xl font-extrabold text-slate-900">
          {isUrdu ? 'سپروائزر سیٹنگز' : 'Supervisor Portal Preferences'}
        </h1>
        <p className="text-xs text-slate-500">
          Configure district alerts, clinical thresholds, and demonstration data settings.
        </p>
      </div>

      {saved && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-4 rounded-2xl text-xs flex items-center gap-2">
          <CheckCircle2 size={16} className="text-emerald-600 flex-shrink-0" />
          <span>Settings saved successfully.</span>
        </div>
      )}

      {resetNotice && (
        <div className="bg-blue-50 border border-blue-200 text-blue-800 p-4 rounded-2xl text-xs flex items-center gap-2">
          <CheckCircle2 size={16} className="text-blue-600 flex-shrink-0" />
          <span>Demo database restored to default synthetic baseline. Reloading...</span>
        </div>
      )}

      <form onSubmit={handleSave} className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
        <h3 className="text-base font-bold text-slate-900">Clinical Alert Thresholds</h3>

        <div className="space-y-4 text-xs">
          <div>
            <label className="block font-bold text-slate-700 uppercase mb-1">
              Severe Hypertension Cutoff (Systolic BP)
            </label>
            <input
              type="number"
              value={bpThreshold}
              onChange={(e) => setBpThreshold(Number(e.target.value))}
              className="w-full px-3 py-2 border rounded-xl"
            />
            <span className="text-[11px] text-slate-400">Default: 140 mmHg per national protocol</span>
          </div>

          <div className="pt-2">
            <label className="flex items-center gap-2 cursor-pointer font-bold text-slate-800">
              <input
                type="checkbox"
                checked={smsAlerts}
                onChange={(e) => setSmsAlerts(e.target.checked)}
                className="w-4 h-4 text-teal-600 rounded"
              />
              <span>Send instant SMS alert to Supervisor on Critical Danger Flag</span>
            </label>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
          <button
            type="button"
            onClick={handleResetData}
            className="px-4 py-2 border border-red-300 text-red-700 hover:bg-red-50 rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5"
          >
            <RotateCcw size={14} />
            <span>Reset Demo Data</span>
          </button>

          <button
            type="submit"
            className="px-6 py-2.5 bg-blue-700 hover:bg-blue-800 text-white font-bold text-xs sm:text-sm rounded-xl shadow-md transition-colors flex items-center gap-1.5"
          >
            <Save size={15} />
            <span>Save Preferences</span>
          </button>
        </div>
      </form>
    </div>
  );
}
