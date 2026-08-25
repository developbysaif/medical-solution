'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { useLanguage } from '@/context/LanguageContext';
import { useAuth } from '@/context/AuthContext';
import { dataStore } from '@/lib/db/data-store';
import { Stethoscope, CheckCircle2 } from 'lucide-react';

function ANCVisitsContent() {
  const searchParams = useSearchParams();
  const preselectedPrgId = searchParams ? searchParams.get('pregnancyId') || '' : '';
  const router = useRouter();
  const { t, isUrdu } = useLanguage();
  const { currentUser } = useAuth();

  const [pregnancies, setPregnancies] = useState([]);
  const [selectedPregnancyId, setSelectedPregnancyId] = useState(preselectedPrgId);
  const [systolicBP, setSystolicBP] = useState(120);
  const [diastolicBP, setDiastolicBP] = useState(80);
  const [weightKg, setWeightKg] = useState(58);
  const [fundalHeightCm, setFundalHeightCm] = useState(26);
  const [tetanusDose, setTetanusDose] = useState('TT2');
  const [ironFolicAcidGiven, setIronFolicAcidGiven] = useState(true);
  const [tabletsCount, setTabletsCount] = useState(30);
  const [complaint, setComplaint] = useState('');
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    const list = dataStore.getPregnancies();
    setPregnancies(list);
    if (!selectedPregnancyId && list.length > 0) {
      setSelectedPregnancyId(list[0].id);
    }
  }, [selectedPregnancyId]);

  const selectedPrg = pregnancies.find((p) => p.id === selectedPregnancyId);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedPrg) return;

    const isHypertensive = systolicBP >= 140 || diastolicBP >= 90;

    const visit = {
      id: `ANC-${Date.now()}`,
      pregnancyId: selectedPrg.id,
      patientId: selectedPrg.patientId,
      patientName: selectedPrg.patientName,
      visitNumber: selectedPrg.ancVisitsCount + 1,
      visitDate: new Date().toISOString().split('T')[0],
      gestationalAgeWeeks: selectedPrg.gestationalAgeWeeks,
      lhwId: currentUser.id,
      lhwName: currentUser.name,
      systolicBP,
      diastolicBP,
      weightKg,
      fundalHeightCm,
      tetanusToxoidDose: tetanusDose,
      ironFolicAcidGiven,
      tabletsDistributedCount: tabletsCount,
      complaints: complaint ? [complaint] : ['None reported'],
      complaintsUrdu: complaint ? [complaint] : ['کوئی شکایت نہیں'],
      dangerSignsFound: isHypertensive,
      riskEvaluation: isHypertensive ? 'HIGH_RISK' : 'LOW_RISK',
      actionTaken: isHypertensive
        ? 'High BP detected during visit. Initiated clinical referral.'
        : `Routine checkup complete. Distributed ${tabletsCount} IFA tablets.`,
      actionTakenUrdu: isHypertensive
        ? 'بلڈ پریشر زیادہ ہونے پر ہسپتال ریفرل تجویز کیا۔'
        : `معمول کا معائنہ مکمل۔ ${tabletsCount} آئرن کی گولیاں فراہم کیں۔`,
      nextVisitDate: new Date(Date.now() + 14 * 86400000).toISOString().split('T')[0],
      syncStatus: 'PENDING',
      createdAt: new Date().toISOString(),
    };

    dataStore.addANCVisit(visit, currentUser);
    setIsSaved(true);
    setTimeout(() => {
      router.push(`/app/lhw/pregnancies/${selectedPrg.id}`);
    }, 1200);
  };

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-3xl border border-slate-200 shadow-md p-6 sm:p-8 space-y-6 animate-in fade-in duration-200">
      <div className="flex items-center justify-between border-b border-slate-100 pb-4">
        <div>
          <span className="text-xs uppercase tracking-wider text-teal-700 font-bold">
            Routine Maternal Care
          </span>
          <h1 className="text-xl font-bold text-slate-900">
            {isUrdu ? 'اے این سی معائنہ درج کریں' : 'Record Antenatal Care (ANC) Visit'}
          </h1>
        </div>
        <div className="w-10 h-10 rounded-2xl bg-teal-50 text-teal-700 flex items-center justify-center">
          <Stethoscope size={22} />
        </div>
      </div>

      {isSaved ? (
        <div className="text-center py-10 space-y-3">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
            <CheckCircle2 size={36} />
          </div>
          <h3 className="text-lg font-bold text-slate-900">ANC Visit Recorded Successfully!</h3>
          <p className="text-xs text-slate-500">Redirecting to patient profile...</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Select Patient
            </label>
            <select
              value={selectedPregnancyId}
              onChange={(e) => setSelectedPregnancyId(e.target.value)}
              className="w-full px-3 py-2.5 border rounded-xl text-sm focus:ring-2 focus:ring-teal-600 bg-white"
            >
              {pregnancies.slice(0, 50).map((p) => (
                <option key={p.id} value={p.id}>
                  {p.patientName} (Age {p.patientAge}) • {p.gestationalAgeWeeks}w GA • {p.unionCouncil}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Systolic BP (mmHg)
              </label>
              <input
                required
                type="number"
                min={70}
                max={240}
                value={systolicBP}
                onChange={(e) => setSystolicBP(Number(e.target.value))}
                className="w-full px-3 py-2 border rounded-xl text-base font-bold text-slate-800"
              />
            </div>

            <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Diastolic BP (mmHg)
              </label>
              <input
                required
                type="number"
                min={40}
                max={150}
                value={diastolicBP}
                onChange={(e) => setDiastolicBP(Number(e.target.value))}
                className="w-full px-3 py-2 border rounded-xl text-base font-bold text-slate-800"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Maternal Weight (Kg)
              </label>
              <input
                required
                type="number"
                min={35}
                max={140}
                value={weightKg}
                onChange={(e) => setWeightKg(Number(e.target.value))}
                className="w-full px-3 py-2 border rounded-xl text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Fundal Height (cm)
              </label>
              <input
                type="number"
                min={10}
                max={45}
                value={fundalHeightCm}
                onChange={(e) => setFundalHeightCm(Number(e.target.value))}
                className="w-full px-3 py-2 border rounded-xl text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Tetanus Toxoid (TT) Dose
              </label>
              <select
                value={tetanusDose}
                onChange={(e) => setTetanusDose(e.target.value)}
                className="w-full px-3 py-2 border rounded-xl text-sm bg-white"
              >
                <option value="NONE">None Given Today</option>
                <option value="TT1">TT-1 (1st Contact)</option>
                <option value="TT2">TT-2 (4 weeks after TT1)</option>
                <option value="BOOSTER">Booster Dose</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Iron-Folic Acid Given
              </label>
              <div className="flex items-center gap-3 pt-1">
                <label className="flex items-center gap-1.5 text-xs font-bold text-slate-800 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={ironFolicAcidGiven}
                    onChange={(e) => setIronFolicAcidGiven(e.target.checked)}
                    className="w-4 h-4 text-teal-600 rounded"
                  />
                  <span>Provide 30 Tablets (1 Month)</span>
                </label>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Complaints / Notes
            </label>
            <input
              type="text"
              placeholder="e.g. Mild morning sickness, counsels on hydration..."
              value={complaint}
              onChange={(e) => setComplaint(e.target.value)}
              className="w-full px-3 py-2 border rounded-xl text-sm focus:ring-2 focus:ring-teal-600"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-teal-700 hover:bg-teal-800 text-white rounded-xl font-bold text-sm shadow-md transition-colors flex items-center justify-center gap-2"
          >
            <CheckCircle2 size={16} />
            <span>Save ANC Visit Record</span>
          </button>
        </form>
      )}
    </div>
  );
}

export default function ANCVisitsPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-xs text-slate-500">Loading visit form...</div>}>
      <ANCVisitsContent />
    </Suspense>
  );
}
