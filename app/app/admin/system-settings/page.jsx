'use client';

import React, { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { Save, CheckCircle2, } from 'lucide-react';

export default function AdminSystemSettingsPage() {
  const { isUrdu } = useLanguage();
  const [saved, setSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-in fade-in duration-200">
      <div>
        <h1 className="text-xl sm:text-3xl font-extrabold text-slate-900">
          {isUrdu ? 'قومی سسٹم کنفیگریشن' : 'National System Configuration'}
        </h1>
        <p className="text-xs text-slate-500">
          Configure national maternal clinical rule engine versions, gateway settings, and sync timeouts.
        </p>
      </div>

      {saved && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-4 rounded-2xl text-xs flex items-center gap-2">
          <CheckCircle2 size={16} className="text-emerald-600 flex-shrink-0" />
          <span>System configuration parameters saved and broadcast to all frontline nodes.</span>
        </div>
      )}

      <form onSubmit={handleSave} className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
        <h3 className="text-base font-bold text-slate-900">Clinical Protocol & Engine Flags</h3>

        <div className="space-y-4 text-xs">
          <div>
            <label className="block font-bold text-slate-700 uppercase mb-1">
              Active National Rule Engine Version
            </label>
            <input
              type="text"
              disabled
              value="v1.0.4-PAK-MCH (Approved by MoNHSRC)"
              className="w-full px-3 py-2 border rounded-xl bg-slate-100 text-slate-700 font-mono font-bold"
            />
          </div>

          <div>
            <label className="block font-bold text-slate-700 uppercase mb-1">
              Default Offline Queue Retention (Days)
            </label>
            <input
              type="number"
              defaultValue={30}
              className="w-full px-3 py-2 border rounded-xl"
            />
          </div>

          <div>
            <label className="block font-bold text-slate-700 uppercase mb-1">
              Primary SMS Telco Gateway API
            </label>
            <input
              type="text"
              defaultValue="https://api.pakistan-telecom.gov.pk/mhealth/v2/sms"
              className="w-full px-3 py-2 border rounded-xl font-mono text-slate-600"
            />
          </div>

          <div className="pt-2">
            <label className="flex items-center gap-2 cursor-pointer font-bold text-slate-800">
              <input
                type="checkbox"
                defaultChecked
                className="w-4 h-4 text-rose-600 rounded"
              />
              <span>Enforce strict non-diagnostic LLM guardrail filters on all AI queries</span>
            </label>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100 flex justify-end">
          <button
            type="submit"
            className="px-6 py-2.5 bg-rose-700 hover:bg-rose-800 text-white font-bold text-xs sm:text-sm rounded-xl shadow-md transition-colors flex items-center gap-1.5"
          >
            <Save size={15} />
            <span>Save Configuration</span>
          </button>
        </div>
      </form>
    </div>
  );
}
