'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { useAuth } from '@/context/AuthContext';
import { dataStore } from '@/lib/db/data-store';
import { RiskBadge } from '@/components/ui/RiskBadge';
import { formatDate } from '@/lib/utils/helpers';
import {
  Stethoscope,
  AlertOctagon,
  Building2,
  Phone,
  CheckCircle2,
  FileCheck,
  Ambulance,
  History,
  ShieldCheck,
} from 'lucide-react';

export default function ClinicianDashboardPage() {
  const { isUrdu } = useLanguage();
  const { currentUser } = useAuth();

  const [referrals, setReferrals] = useState([]);
  const [selectedRef, setSelectedRef] = useState(null);
  const [outcomeNotes, setOutcomeNotes] = useState('');
  const [newStatus, setNewStatus] = useState('ARRIVED');
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    const list = dataStore.getReferrals();
    setReferrals(list);
    if (list.length > 0) setSelectedRef(list[0]);
  }, []);

  const handleUpdateReferral = (e) => {
    e.preventDefault();
    if (!selectedRef) return;

    dataStore.updateReferralStatus(
      selectedRef.id,
      newStatus,
      outcomeNotes || `Clinical review completed by ${currentUser.name} (${newStatus})`,
      currentUser
    );

    setReferrals(dataStore.getReferrals());
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  const pendingCases = referrals.filter((r) => r.status === 'PENDING' || r.status === 'IN_TRANSIT');
  const arrivedCases = referrals.filter((r) => r.status === 'ARRIVED');
  const completedCases = referrals.filter((r) => r.status === 'COMPLETED');

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-100 text-purple-800 text-xs font-semibold">
            <Building2 size={13} />
            <span>DHQ Hospital Rawalpindi • Emergency Obstetric Labor Ward (CEmONC)</span>
          </div>
          <h1 className="text-xl sm:text-3xl font-extrabold text-slate-900 mt-1">
            {isUrdu ? 'طبی معالج و ہسپتال ریفرل ڈیسک' : 'Clinician Review & Emergency Admission Desk'}
          </h1>
          <p className="text-xs text-slate-500">
            Clinical management of high-risk obstetric cases transferred from frontline Lady Health Workers.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3.5 py-1.5 bg-red-100 text-red-800 font-bold rounded-xl text-xs border border-red-300">
            {pendingCases.length} In-Transit
          </span>
          <span className="px-3.5 py-1.5 bg-emerald-100 text-emerald-800 font-bold rounded-xl text-xs border border-emerald-300">
            {completedCases.length} Loop Closed
          </span>
        </div>
      </div>

      {/* Triage Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Referred Cases Queue */}
        <div className="lg:col-span-5 bg-white rounded-3xl p-5 border border-slate-200 shadow-sm space-y-3">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-sm font-bold text-slate-900">Referred Patients Queue</h3>
            <span className="text-xs font-mono text-slate-400">{referrals.length} total</span>
          </div>

          <div className="space-y-2.5 max-h-[600px] overflow-y-auto pr-1">
            {referrals.map((ref) => {
              const isSelected = selectedRef?.id === ref.id;
              return (
                <button
                  key={ref.id}
                  onClick={() => {
                    setSelectedRef(ref);
                    setNewStatus(ref.status === 'PENDING' ? 'ARRIVED' : 'COMPLETED');
                  }}
                  className={`w-full text-left p-4 rounded-2xl border transition-all space-y-1.5 ${
                    isSelected
                      ? 'bg-purple-50/80 border-purple-400 ring-2 ring-purple-500/20 shadow-sm'
                      : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] font-bold text-slate-800">{ref.id}</span>
                    <span
                      className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${
                        ref.status === 'COMPLETED'
                          ? 'bg-emerald-100 text-emerald-800'
                          : ref.status === 'ARRIVED'
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {ref.status}
                    </span>
                  </div>

                  <h4 className="text-xs font-bold text-slate-900 leading-snug">{ref.patientName}</h4>
                  <div className="text-[11px] text-red-700 font-semibold">{ref.reason}</div>
                  <div className="text-[10px] text-slate-500 flex items-center justify-between pt-1">
                    <span>From: {ref.fromUnionCouncil}</span>
                    <span>LHW: {ref.lhwName}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Column: Case Review & Clinical Documentation */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
          {selectedRef ? (
            <>
              <div className="flex items-start justify-between border-b border-slate-100 pb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold bg-slate-100 px-2 py-0.5 rounded text-slate-700">
                      {selectedRef.id}
                    </span>
                    <span className="bg-red-100 text-red-800 text-[10px] font-bold px-2.5 py-0.5 rounded-full">
                      EMERGENCY REFERRAL
                    </span>
                  </div>
                  <h2 className="text-lg font-bold text-slate-900 mt-2">{selectedRef.patientName}</h2>
                  <div className="text-xs text-slate-500">
                    Transferred from {selectedRef.fromUnionCouncil} • Transport: {selectedRef.transportMode}
                  </div>
                </div>

                <a
                  href={`tel:${selectedRef.patientPhone}`}
                  className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 rounded-xl text-xs font-semibold text-slate-700 flex items-center gap-1.5"
                >
                  <Phone size={13} />
                  <span>Call Family ({selectedRef.patientPhone})</span>
                </a>
              </div>

              {/* Danger Sign Summary */}
              <div className="bg-red-50 p-4 rounded-2xl border border-red-200 text-xs text-red-950 space-y-1.5">
                <div className="font-bold flex items-center gap-1.5">
                  <AlertOctagon size={16} className="text-red-700" />
                  <span>Screened Obstetric Complication:</span>
                </div>
                <p className="font-medium text-red-900">{selectedRef.reason}</p>
                <div className="text-[11px] text-red-700 pt-1">
                  Referred by LHW: <strong>{selectedRef.lhwName}</strong> ({selectedRef.lhwPhone}) on {formatDate(selectedRef.initiatedAt)}
                </div>
              </div>

              {isSaved && (
                <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-3.5 rounded-2xl text-xs flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-emerald-600 flex-shrink-0" />
                  <span>Clinical review and referral outcome updated successfully!</span>
                </div>
              )}

              {/* Document Clinical Review Form */}
              <form onSubmit={handleUpdateReferral} className="space-y-4 text-xs">
                <h3 className="font-bold text-slate-900 text-sm">Medical Officer Assessment & Outcome</h3>

                <div>
                  <label className="block font-bold text-slate-700 uppercase mb-1">Referral Status</label>
                  <select
                    value={newStatus}
                    onChange={(e) => setNewStatus(e.target.value)}
                    className="w-full px-3 py-2.5 border rounded-xl bg-white font-semibold"
                  >
                    <option value="ARRIVED">ARRIVED (Patient received in Labor Room)</option>
                    <option value="COMPLETED">COMPLETED (Admitted / Treatment Completed)</option>
                    <option value="CANCELLED">CANCELLED / TRANSFERRED (Re-routed to Tertiary Center)</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 uppercase mb-1">Clinical Review Notes</label>
                  <textarea
                    rows={3}
                    value={outcomeNotes}
                    onChange={(e) => setOutcomeNotes(e.target.value)}
                    placeholder="Document clinical diagnosis, IV fluids/Magnesium Sulphate initiated, or admission to Ward..."
                    className="w-full px-3 py-2.5 border rounded-xl"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-purple-700 hover:bg-purple-800 text-white rounded-xl font-bold shadow-md transition-colors flex items-center justify-center gap-2"
                >
                  <FileCheck size={16} />
                  <span>Sign & Save Clinical Review</span>
                </button>
              </form>
            </>
          ) : (
            <div className="text-center py-20 text-xs text-slate-400">
              Select a referred patient from the queue to conduct clinical review.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
