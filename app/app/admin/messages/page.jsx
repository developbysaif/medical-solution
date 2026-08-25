'use client';

import React, { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { Save, CheckCircle2, } from 'lucide-react';

export default function AdminMessagesPage() {
  const { isUrdu } = useLanguage();
  const [saved, setSaved] = useState(false);

  const [templates, setTemplates] = useState([
    {
      id: 'TPL-001',
      title: 'ANC Routine Checkup Reminder',
      textEn: 'Dear Mother, reminder from your Lady Health Worker: Your next maternal checkup is scheduled for upcoming Tuesday.',
      textUrdu: 'محترمہ، آپ کی لیڈی ہیلتھ ورکر کی طرف سے یاد دہانی: آپ کا اگلا معائنہ منگل کے لیے طے ہے۔ وقت پر تشریف لائیں۔',
    },
    {
      id: 'TPL-002',
      title: 'High-Risk Danger Sign Alert',
      textEn: 'URGENT: Danger signs detected during screening. Please immediately proceed to DHQ/THQ Hospital or call 1122.',
      textUrdu: 'ضروری: سکریننگ میں خطرے کی علامات سامنے آئی ہیں۔ فوراً قریبی بڑے ہسپتال تشریف لے جائیں یا 1122 پر رابطہ کریں۔',
    },
    {
      id: 'TPL-003',
      title: 'Iron-Folic Acid Counseling Note',
      textEn: 'Health Tip: Take your Iron tablet with water after meals. Avoid drinking tea immediately before or after.',
      textUrdu: 'صحت کا مشورہ: آئرن کی گولی کھانے کے بعد پانی سے لیں۔ چائے کے ساتھ ہرگز استعمال نہ کریں۔',
    },
  ]);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-3xl font-extrabold text-slate-900">
            {isUrdu ? 'نوٹیفکیشن سانچے (SMS & Voice Templates)' : 'SMS & Voice Notification Templates'}
          </h1>
          <p className="text-xs text-slate-500">
            Configure bilingual templates for patient reminders, high-risk family alerts, and health education.
          </p>
        </div>

        <button
          onClick={handleSave}
          className="px-4 py-2.5 bg-rose-700 hover:bg-rose-800 text-white rounded-xl text-xs sm:text-sm font-bold shadow-md transition-colors flex items-center gap-1.5 self-start sm:self-auto"
        >
          <Save size={16} />
          <span>Save Template Changes</span>
        </button>
      </div>

      {saved && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-4 rounded-2xl text-xs flex items-center gap-2">
          <CheckCircle2 size={16} className="text-emerald-600 flex-shrink-0" />
          <span>Notification templates successfully updated across all gateway dispatchers.</span>
        </div>
      )}

      <div className="space-y-4">
        {templates.map((tpl, idx) => (
          <div
            key={tpl.id}
            className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-3"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900">{tpl.title}</h3>
              <span className="font-mono text-[10px] text-slate-400 font-bold">{tpl.id}</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="block text-slate-500 font-bold mb-1">English Message Text</label>
                <textarea
                  rows={3}
                  defaultValue={tpl.textEn}
                  className="w-full px-3 py-2 border rounded-xl"
                />
              </div>

              <div>
                <label className="block text-slate-500 font-bold mb-1">Urdu Message Text (اردو)</label>
                <textarea
                  rows={3}
                  defaultValue={tpl.textUrdu}
                  className="w-full px-3 py-2 border rounded-xl font-urdu leading-loose"
                  dir="rtl"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
