'use client';

import React, { useState, useEffect } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { useAuth } from '@/context/AuthContext';
import { dataStore } from '@/lib/db/data-store';

import { RiskBadge } from '@/components/ui/RiskBadge';
import { getReferralStatusClasses, formatDate } from '@/lib/utils/helpers';
import {

  PhoneCall,

  CheckCircle2,
  Building2,
  AlertTriangle,


} from 'lucide-react';

export default function LHWReferralsPage() {
  const { isUrdu } = useLanguage();
  const { currentUser } = useAuth();
  const [referrals, setReferrals] = useState([]);
  const [selectedStatus, setSelectedStatus] = useState('ALL');

  useEffect(() => {
    setReferrals(dataStore.getReferrals());
  }, []);

  const handleUpdateStatus = (id, newStatus) => {
    const updated = dataStore.updateReferralStatus(
      id,
      newStatus,
      `Status updated to ${newStatus} by ${currentUser.name}.`,
      newStatus === 'COMPLETED' ? 'Maternal stabilization complete at EmONC facility.' : undefined,
      currentUser
    );
    if (updated) {
      setReferrals(dataStore.getReferrals());
    }
  };

  const filtered = referrals.filter((r) =>
    selectedStatus === 'ALL' ? true : r.status === selectedStatus
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">
            {isUrdu ? 'ہسپتال ریفرل اور ایمبولینس ٹریکنگ' : 'Emergency Referral & Transit Tracking'}
          </h1>
          <p className="text-xs text-slate-500">
            {isUrdu
              ? 'ریسکیو 1122 اور ڈسٹرکٹ ہسپتالوں کے ساتھ ہم آہنگ ایمرجنسی ریفرل سسٹم'
              : 'Continuous tracking from community danger flag to hospital admission'}
          </p>
        </div>

        {/* 1122 Quick Hotline */}
        <a
          href="tel:1122"
          className="inline-flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-xl text-xs sm:text-sm font-bold shadow-md transition-colors self-start sm:self-auto"
        >
          <PhoneCall size={16} />
          <span>Call Rescue 1122 Ambulance</span>
        </a>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
        {['ALL', 'PENDING', 'IN_TRANSIT', 'ARRIVED', 'COMPLETED'].map((st) => (
          <button
            key={st}
            onClick={() => setSelectedStatus(st)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
              selectedStatus === st
                ? 'bg-teal-700 text-white shadow-sm'
                : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            {st}
          </button>
        ))}
      </div>

      {/* Referrals Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((ref) => {
          const stBadge = getReferralStatusClasses(ref.status);
          return (
            <div
              key={ref.id}
              className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200 shadow-sm space-y-4 hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="font-mono text-[10px] text-slate-400 font-bold">{ref.id}</span>
                  <h3 className="text-base font-bold text-slate-900">{ref.patientName}</h3>
                  <div className="text-xs text-slate-500">{ref.fromUnionCouncil}</div>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <span
                    className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${stBadge.bg} ${stBadge.text}`}
                  >
                    {stBadge.label}
                  </span>
                  <RiskBadge level={ref.riskLevel} size="sm" />
                </div>
              </div>

              {/* Target Facility & Reason */}
              <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-100 space-y-2 text-xs">
                <div className="flex items-start gap-2">
                  <Building2 size={16} className="text-teal-700 flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="text-slate-400">Target Facility: </span>
                    <strong className="text-slate-800">{ref.targetFacilityName}</strong> ({ref.targetFacilityType})
                  </div>
                </div>

                <div className="flex items-start gap-2 text-red-700">
                  <AlertTriangle size={16} className="flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="text-slate-400">Complication: </span>
                    <strong>{ref.reason}</strong>
                  </div>
                </div>
              </div>

              {/* Meta & Transport */}
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>Initiated: {formatDate(ref.initiatedAt)}</span>
                <span className="font-mono text-[11px] bg-slate-100 px-2 py-0.5 rounded">
                  {ref.transportMode}
                </span>
              </div>

              {/* Status Update Action Buttons */}
              <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                <a
                  href={`tel:${ref.patientPhone}`}
                  className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 rounded-lg text-xs font-semibold text-slate-700 flex items-center gap-1"
                >
                  <PhoneCall size={12} />
                  <span>Call Family</span>
                </a>

                <div className="flex items-center gap-1.5">
                  {ref.status === 'PENDING' && (
                    <button
                      onClick={() => handleUpdateStatus(ref.id, 'IN_TRANSIT')}
                      className="px-3 py-1.5 bg-purple-600 hover:bg-purple-700 text-white rounded-lg text-xs font-bold transition-colors"
                    >
                      Dispatch 1122
                    </button>
                  )}

                  {ref.status === 'IN_TRANSIT' && (
                    <button
                      onClick={() => handleUpdateStatus(ref.id, 'ARRIVED')}
                      className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-bold transition-colors"
                    >
                      Mark Arrived
                    </button>
                  )}

                  {ref.status === 'ARRIVED' && (
                    <button
                      onClick={() => handleUpdateStatus(ref.id, 'COMPLETED')}
                      className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold transition-colors"
                    >
                      Mark Completed
                    </button>
                  )}

                  {ref.status === 'COMPLETED' && (
                    <span className="text-xs text-emerald-700 font-bold flex items-center gap-1">
                      <CheckCircle2 size={14} />
                      <span>Loop Closed</span>
                    </span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
