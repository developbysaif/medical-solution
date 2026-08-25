'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { useAuth } from '@/context/AuthContext';
import { dataStore } from '@/lib/db/data-store';

import { RiskBadge } from '@/components/ui/RiskBadge';
import { formatDate } from '@/lib/utils/helpers';
import {



  Phone,
  MapPin,
  AlertTriangle,
  Stethoscope,





  ArrowLeft,

} from 'lucide-react';

export default function PregnancyProfilePage() {
  const params = useParams();
  const id = params?.id ;
  const router = useRouter();
  const { t, isUrdu } = useLanguage();
  const { currentUser } = useAuth();

  const [pregnancy, setPregnancy] = useState(null);
  const [patient, setPatient] = useState(null);
  const [visits, setVisits] = useState([]);
  const [screenings, setScreenings] = useState([]);
  const [referrals, setReferrals] = useState([]);
  const [activeTab, setActiveTab] = useState('timeline');

  useEffect(() => {
    if (!id) return;
    const prg = dataStore.getPregnancyById(id);
    if (prg) {
      setPregnancy(prg);
      const pat = dataStore.getPatientById(prg.patientId);
      setPatient(pat || null);
      setVisits(dataStore.getANCVisits(prg.id));
      setScreenings(dataStore.getScreenings(prg.id));
      setReferrals(dataStore.getReferrals(prg.id));
    }
  }, [id]);

  if (!pregnancy) {
    return (
      <div className="text-center py-20 space-y-3">
        <div className="text-sm text-slate-500">Pregnancy record not found.</div>
        <Link href="/app/lhw/pregnancies" className="text-xs font-bold text-teal-700 underline">
          ← Back to Registry
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Top Navigation / Breadcrumb */}
      <div className="flex items-center justify-between">
        <Link
          href="/app/lhw/pregnancies"
          className="inline-flex items-center gap-1 text-xs font-bold text-slate-600 hover:text-teal-700"
        >
          <ArrowLeft size={14} className="rtl:rotate-180" />
          <span>Back to Registry</span>
        </Link>
        <span className="font-mono text-xs text-slate-400 font-semibold">{pregnancy.id}</span>
      </div>

      {/* Main Patient Header Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-2xl bg-teal-100 text-teal-800 flex items-center justify-center font-bold text-xl flex-shrink-0">
              {pregnancy.patientName.charAt(0)}
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2.5">
                <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                  {isUrdu ? pregnancy.patientNameUrdu : pregnancy.patientName}
                </h1>
                <RiskBadge level={pregnancy.currentRiskLevel} size="md" />
              </div>
              <p className="text-xs text-slate-500">
                Husband: {patient?.husbandName || '—'} • Age: {pregnancy.patientAge} • {pregnancy.unionCouncil}
              </p>
              <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600 pt-1">
                <span className="flex items-center gap-1">
                  <Phone size={12} className="text-slate-400" />
                  <a href={`tel:${pregnancy.patientPhone}`} className="text-teal-700 hover:underline">
                    {pregnancy.patientPhone}
                  </a>
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <MapPin size={12} className="text-slate-400" />
                  <span>{patient?.address || pregnancy.unionCouncil}</span>
                </span>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href={`/app/lhw/screening?pregnancyId=${pregnancy.id}`}
              className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-xl text-xs font-bold shadow-sm transition-colors flex items-center gap-1.5"
            >
              <AlertTriangle size={14} />
              <span>Danger Screen</span>
            </Link>
            <Link
              href={`/app/lhw/visits?pregnancyId=${pregnancy.id}`}
              className="px-4 py-2 bg-teal-700 hover:bg-teal-800 text-white rounded-xl text-xs font-bold shadow-sm transition-colors flex items-center gap-1.5"
            >
              <Stethoscope size={14} />
              <span>Record ANC Visit</span>
            </Link>
          </div>
        </div>

        {/* Clinical Summary Metric Chips */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-slate-100">
          <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100">
            <div className="text-[10px] uppercase font-bold text-slate-400">Gestational Age</div>
            <div className="text-lg font-black text-teal-800">{pregnancy.gestationalAgeWeeks} Weeks</div>
          </div>
          <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100">
            <div className="text-[10px] uppercase font-bold text-slate-400">Due Date (EDD)</div>
            <div className="text-base font-bold text-slate-800">{pregnancy.eddDate}</div>
          </div>
          <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100">
            <div className="text-[10px] uppercase font-bold text-slate-400">ANC Visits Logged</div>
            <div className="text-lg font-black text-slate-800">{pregnancy.ancVisitsCount} / 4+</div>
          </div>
          <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100">
            <div className="text-[10px] uppercase font-bold text-slate-400">Obstetric Parity</div>
            <div className="text-base font-bold text-slate-800">{pregnancy.parity} Living (G{pregnancy.gravida})</div>
          </div>
        </div>

        {/* Risk Alerts if any */}
        {pregnancy.riskReasons.length > 0 && (
          <div className="bg-red-50 p-4 rounded-2xl border border-red-200 text-xs text-red-900 space-y-1">
            <div className="font-bold flex items-center gap-1.5">
              <AlertTriangle size={15} className="text-red-600" />
              <span>Active Risk Criteria Detected:</span>
            </div>
            <ul className="list-disc list-inside space-y-0.5 text-red-800 font-medium">
              {pregnancy.riskReasons.map((r, idx) => (
                <li key={idx}>{r}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Profile Section Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-2 overflow-x-auto">
        {[
          { id: 'timeline', label: 'Continuous Care Timeline' },
          { id: 'visits', label: `ANC Visits (${visits.length})` },
          { id: 'screenings', label: `Danger Screenings (${screenings.length})` },
          { id: 'referrals', label: `Referrals (${referrals.length})` },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id )}
            className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-colors ${
              activeTab === tab.id
                ? 'bg-teal-700 text-white shadow-sm'
                : 'text-slate-600 hover:bg-slate-200'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* TAB CONTENT: Visual Care Timeline */}
      {activeTab === 'timeline' && (
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-6">
          <h3 className="text-sm font-bold text-slate-900">Maternal Continuum of Care Workflow</h3>

          <div className="space-y-6 relative before:absolute before:left-4 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200 rtl:before:left-auto rtl:before:right-4">
            {/* Event 1: Registration */}
            <div className="relative pl-9 rtl:pl-0 rtl:pr-9 space-y-1">
              <div className="w-8 h-8 rounded-full bg-teal-600 text-white flex items-center justify-center absolute left-0 rtl:left-auto rtl:right-0 top-0 text-xs font-bold shadow-sm">
                1
              </div>
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold text-slate-900">Pregnancy Registered</h4>
                <span className="text-[10px] text-slate-400">{formatDate(pregnancy.createdAt)}</span>
              </div>
              <p className="text-xs text-slate-600">
                Registered by LHW {pregnancy.assignedLHWName}. LMP: {pregnancy.lmpDate}, EDD: {pregnancy.eddDate}.
              </p>
            </div>

            {/* Event 2: ANC Visits */}
            <div className="relative pl-9 rtl:pl-0 rtl:pr-9 space-y-1">
              <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center absolute left-0 rtl:left-auto rtl:right-0 top-0 text-xs font-bold shadow-sm">
                2
              </div>
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold text-slate-900">Antenatal Checkups</h4>
                <span className="text-[10px] text-slate-400">{visits.length} Visits Logged</span>
              </div>
              <p className="text-xs text-slate-600">
                Vitals monitored, Iron-Folic Acid distributed, and routine counseling provided.
              </p>
            </div>

            {/* Event 3: Danger Screening */}
            <div className="relative pl-9 rtl:pl-0 rtl:pr-9 space-y-1">
              <div className="w-8 h-8 rounded-full bg-purple-600 text-white flex items-center justify-center absolute left-0 rtl:left-auto rtl:right-0 top-0 text-xs font-bold shadow-sm">
                3
              </div>
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold text-slate-900">Danger-Sign Screening</h4>
                <RiskBadge level={pregnancy.currentRiskLevel} size="sm" />
              </div>
              <p className="text-xs text-slate-600">
                Evaluated against Pakistan MoNHSRC protocol rule engine.
              </p>
            </div>

            {/* Event 4: Referral Status */}
            <div className="relative pl-9 rtl:pl-0 rtl:pr-9 space-y-1">
              <div className="w-8 h-8 rounded-full bg-amber-600 text-white flex items-center justify-center absolute left-0 rtl:left-auto rtl:right-0 top-0 text-xs font-bold shadow-sm">
                4
              </div>
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold text-slate-900">EmONC Referral Coordination</h4>
                <span className="text-[10px] text-slate-400">{referrals.length} active referral(s)</span>
              </div>
              <p className="text-xs text-slate-600">
                Linked with Rescue 1122 ambulance hotlines and supervisor triage queues.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* TAB CONTENT: Visits List */}
      {activeTab === 'visits' && (
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900">Recorded ANC Visits</h3>
            <Link
              href={`/app/lhw/visits?pregnancyId=${pregnancy.id}`}
              className="text-xs font-bold text-teal-700 hover:underline"
            >
              + Record New Visit
            </Link>
          </div>

          {visits.length === 0 ? (
            <div className="text-center py-8 text-xs text-slate-400">
              No ANC visits recorded yet for this pregnancy.
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {visits.map((v) => (
                <div key={v.id} className="py-3 flex items-center justify-between text-xs">
                  <div>
                    <div className="font-bold text-slate-800">
                      Visit #{v.visitNumber} • {formatDate(v.visitDate)}
                    </div>
                    <div className="text-slate-500">
                      BP: <strong className="text-slate-800">{v.systolicBP}/{v.diastolicBP} mmHg</strong> • Weight: {v.weightKg} kg • IFA Given: {v.ironFolicAcidGiven ? 'Yes' : 'No'}
                    </div>
                  </div>
                  <RiskBadge level={v.riskEvaluation} size="sm" />
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB CONTENT: Screenings */}
      {activeTab === 'screenings' && (
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900">Danger-Sign Screenings</h3>
            <Link
              href={`/app/lhw/screening?pregnancyId=${pregnancy.id}`}
              className="text-xs font-bold text-red-600 hover:underline"
            >
              + Start Danger Screening
            </Link>
          </div>

          {screenings.length === 0 ? (
            <div className="text-center py-8 text-xs text-slate-400">
              No danger screenings recorded yet.
            </div>
          ) : (
            <div className="space-y-3">
              {screenings.map((s) => (
                <div key={s.id} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-800">{formatDate(s.screeningDate)}</span>
                    <RiskBadge level={s.evaluatedRiskLevel} size="sm" />
                  </div>
                  <div className="text-slate-700">{s.clinicalSummary}</div>
                  <div className="text-[11px] text-slate-500">
                    BP: {s.systolicBP}/{s.diastolicBP} • Evaluator: LHW {s.lhwName}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB CONTENT: Referrals */}
      {activeTab === 'referrals' && (
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
          <h3 className="text-sm font-bold text-slate-900">Hospital Referrals</h3>
          {referrals.length === 0 ? (
            <div className="text-center py-8 text-xs text-slate-400">
              No emergency referrals recorded for this patient.
            </div>
          ) : (
            <div className="space-y-3">
              {referrals.map((r) => (
                <div key={r.id} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-900">{r.targetFacilityName}</span>
                    <span className="px-2 py-0.5 rounded-full font-bold bg-amber-100 text-amber-800 text-[10px]">
                      {r.status}
                    </span>
                  </div>
                  <p className="text-slate-700"><strong>Reason:</strong> {r.reason}</p>
                  <div className="text-[11px] text-slate-500 flex items-center justify-between">
                    <span>Initiated: {formatDate(r.initiatedAt)}</span>
                    <span>Transport: {r.transportMode}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
