'use client';

import React, { useState, useEffect } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { useAuth } from '@/context/AuthContext';
import { dataStore } from '@/lib/db/data-store';

import { formatDate } from '@/lib/utils/helpers';
import {

  Send,

  CheckCircle2,


} from 'lucide-react';

export default function LHWRemindersPage() {
  const { isUrdu } = useLanguage();
  const { currentUser } = useAuth();

  const [notifications, setNotifications] = useState([]);
  const [pregnancies, setPregnancies] = useState([]);
  const [selectedPrgId, setSelectedPrgId] = useState('');
  const [channel, setChannel] = useState('SMS');
  const [messageType, setMessageType] = useState('ANC_REMINDER');
  const [customTextUrdu, setCustomTextUrdu] = useState(
    'محترمہ، آپ کی لیڈی ہیلتھ ورکر کی طرف سے یاد دہانی: اپنے اگلے معائنے کے لیے منگل کو تشریف لائیں اور آئرن کی گولیاں باقاعدگی سے لیں۔'
  );
  const [isSent, setIsSent] = useState(false);

  useEffect(() => {
    setNotifications(dataStore.getNotifications());
    const list = dataStore.getPregnancies();
    setPregnancies(list);
    if (list.length > 0) setSelectedPrgId(list[0].id);
  }, []);

  const handleSend = (e) => {
    e.preventDefault();
    const prg = pregnancies.find((p) => p.id === selectedPrgId);
    if (!prg) return;

    const notif = {
      id: `NOTIF-${Date.now()}`,
      recipientPhone: prg.patientPhone,
      recipientName: prg.patientName,
      recipientRole: 'PATIENT',
      channel,
      type: messageType,
      title: 'Maternal Care Reminder',
      messageText: customTextUrdu,
      messageTextUrdu: customTextUrdu,
      language: 'UR',
      scheduledTime: new Date().toISOString(),
      sentTime: new Date().toISOString(),
      status: 'DELIVERED',
      retryCount: 0,
    };

    dataStore.sendNotification(notif);
    setNotifications(dataStore.getNotifications());
    setIsSent(true);
    setTimeout(() => setIsSent(false), 3000);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      <div>
        <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">
          {isUrdu ? 'یاد دہانی پیغامات اور ایس ایم ایس' : 'Patient Reminders & Messaging Dispatcher'}
        </h1>
        <p className="text-xs text-slate-500">
          Send automated ANC appointment reminders and health education in Urdu via SMS or WhatsApp.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Col: Dispatch Form */}
        <div className="lg:col-span-5 bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
          <h3 className="text-base font-bold text-slate-900">Dispatch Notification</h3>

          {isSent && (
            <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-3 rounded-2xl text-xs flex items-center gap-2">
              <CheckCircle2 size={16} className="text-emerald-600 flex-shrink-0" />
              <span>SMS queued and dispatched via Telco Gateway!</span>
            </div>
          )}

          <form onSubmit={handleSend} className="space-y-4 text-xs">
            <div>
              <label className="block font-bold text-slate-700 uppercase mb-1">Select Mother</label>
              <select
                value={selectedPrgId}
                onChange={(e) => setSelectedPrgId(e.target.value)}
                className="w-full px-3 py-2 border rounded-xl bg-white"
              >
                {pregnancies.slice(0, 30).map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.patientName} ({p.patientPhone})
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Channel</label>
                <select
                  value={channel}
                  onChange={(e) => setChannel(e.target.value )}
                  className="w-full px-3 py-2 border rounded-xl bg-white"
                >
                  <option value="SMS">SMS Gateway</option>
                  <option value="WHATSAPP">WhatsApp API</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Type</label>
                <select
                  value={messageType}
                  onChange={(e) => setMessageType(e.target.value )}
                  className="w-full px-3 py-2 border rounded-xl bg-white"
                >
                  <option value="ANC_REMINDER">ANC Visit Reminder</option>
                  <option value="HIGH_RISK_ALERT">High-Risk Follow-up</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Message Text (Urdu)</label>
              <textarea
                rows={3}
                value={customTextUrdu}
                onChange={(e) => setCustomTextUrdu(e.target.value)}
                className="w-full px-3 py-2 border rounded-xl font-urdu leading-loose"
                dir="rtl"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-teal-700 hover:bg-teal-800 text-white rounded-xl font-bold shadow-md transition-colors flex items-center justify-center gap-2"
            >
              <Send size={14} />
              <span>Send Reminder Now</span>
            </button>
          </form>
        </div>

        {/* Right Col: Notification Log */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-base font-bold text-slate-900">Recent Outbound Dispatch Log</h3>
            <span className="text-xs text-slate-400 font-mono">{notifications.length} logged</span>
          </div>

          <div className="space-y-3 max-h-[500px] overflow-y-auto pr-1">
            {notifications.map((n) => (
              <div key={n.id} className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs space-y-1.5">
                <div className="flex items-center justify-between">
                  <div className="font-bold text-slate-800">{n.recipientName} ({n.recipientPhone})</div>
                  <span className="bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full text-[10px]">
                    {n.status} • {n.channel}
                  </span>
                </div>
                <p className="text-slate-700 font-urdu leading-relaxed text-[11px]" dir="rtl">
                  {n.messageTextUrdu}
                </p>
                <div className="text-[10px] text-slate-400">Sent: {formatDate(n.sentTime)}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
