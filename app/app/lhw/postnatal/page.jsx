'use client';

import React, { useState, useEffect } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { useAuth } from '@/context/AuthContext';
import { dataStore } from '@/lib/db/data-store';


import { formatDate } from '@/lib/utils/helpers';
import {





  Plus,
} from 'lucide-react';

export default function PostnatalPage() {
  const { isUrdu } = useLanguage();
  const { currentUser } = useAuth();

  const [records, setRecords] = useState([]);
  const [pregnancies, setPregnancies] = useState([]);
  const [showModal, setShowModal] = useState(false);

  // Form State
  const [selectedPrgId, setSelectedPrgId] = useState('');
  const [deliveryDate, setDeliveryDate] = useState('2026-08-20');
  const [deliveryPlace, setDeliveryPlace] = useState('THQ');
  const [deliveryMode, setDeliveryMode] = useState('NORMAL_VAGINAL');
  const [outcome, setOutcome] = useState('LIVE_BIRTH');
  const [stage, setStage] = useState('48_HOURS');
  const [newbornWeight, setNewbornWeight] = useState(3.1);
  const [breastfeeding1h, setBreastfeeding1h] = useState(true);
  const [cordCare, setCordCare] = useState(true);

  useEffect(() => {
    setRecords(dataStore.getPostnatalRecords());
    const prgList = dataStore.getPregnancies();
    setPregnancies(prgList);
    if (prgList.length > 0) setSelectedPrgId(prgList[0].id);
  }, []);

  const handleSave = (e) => {
    e.preventDefault();
    const prg = pregnancies.find((p) => p.id === selectedPrgId);
    if (!prg) return;

    const newRecord = {
      id: `PNC-${Date.now()}`,
      pregnancyId: prg.id,
      patientId: prg.patientId,
      patientName: prg.patientName,
      lhwId: currentUser.id,
      deliveryDate,
      deliveryPlace,
      deliveryAttendant: 'DOCTOR',
      deliveryMode,
      outcome,
      postnatalCheckStage: stage,
      motherCondition: 'Stable maternal vitals. Lochia normal.',
      motherBP: '118/78',
      hasPostpartumHemorrhage: false,
      hasFoulLochiaOrFever: false,
      breastfeedingInitiatedWithin1Hour: breastfeeding1h,
      exclusiveBreastfeeding: true,
      newbornWeightKg: newbornWeight,
      newbornCordCareAppropriate: cordCare,
      immunizationGiven: ['BCG', 'OPV-0', 'HepB'],
      riskLevel: 'LOW_RISK',
      followUpDate: new Date(Date.now() + 7 * 86400000).toISOString().split('T')[0],
      notes: 'Provided essential newborn care counseling & maternal nutrition advice.',
    };

    dataStore.addPostnatalRecord(newRecord, currentUser);
    setRecords(dataStore.getPostnatalRecords());
    setShowModal(false);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-100 text-teal-800 text-xs font-semibold">
            <span>Phase 2 Modular Architecture</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-1">
            {isUrdu ? 'نوزائیدہ و زچہ معائنہ (PNC 48h / 1w / 6w)' : 'Postnatal & Newborn Care (PNC)'}
          </h1>
          <p className="text-xs text-slate-500">
            Follow-up checks at 48 hours, 1 week, and 6 weeks post-delivery.
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-teal-700 hover:bg-teal-800 text-white rounded-xl text-xs sm:text-sm font-bold shadow-sm transition-colors"
        >
          <Plus size={16} />
          <span>Record Postnatal Check</span>
        </button>
      </div>

      {/* Grid of Postnatal Records */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {records.map((r) => (
          <div
            key={r.id}
            className="bg-white rounded-3xl p-5 border border-slate-200 shadow-sm space-y-3 hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] text-slate-400 font-bold">{r.id}</span>
              <span className="bg-teal-50 text-teal-800 text-[10px] font-bold px-2 py-0.5 rounded-full border border-teal-200">
                {r.postnatalCheckStage.replace('_', ' ')}
              </span>
            </div>

            <div>
              <h3 className="text-sm font-bold text-slate-900">{r.patientName}</h3>
              <div className="text-xs text-slate-500">Delivery: {formatDate(r.deliveryDate)} ({r.deliveryPlace})</div>
            </div>

            <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100 grid grid-cols-2 gap-2 text-xs text-slate-700">
              <div>
                <span className="text-slate-400">Baby Weight: </span>
                <strong>{r.newbornWeightKg} kg</strong>
              </div>
              <div>
                <span className="text-slate-400">Mother BP: </span>
                <strong>{r.motherBP}</strong>
              </div>
              <div>
                <span className="text-slate-400">Breastfed 1h: </span>
                <span>{r.breastfeedingInitiatedWithin1Hour ? '✓ Yes' : 'No'}</span>
              </div>
              <div>
                <span className="text-slate-400">Cord Care: </span>
                <span>{r.newbornCordCareAppropriate ? '✓ Yes' : 'No'}</span>
              </div>
            </div>

            <div className="text-[11px] text-slate-500">
              Vaccines Given: <strong className="text-slate-700">{r.immunizationGiven.join(', ')}</strong>
            </div>
          </div>
        ))}
      </div>

      {/* Record Postnatal Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl border border-slate-200 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900">Record Postnatal / Newborn Check</h3>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-slate-700 text-sm">
                ✕
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 uppercase mb-1">Mother</label>
                <select
                  value={selectedPrgId}
                  onChange={(e) => setSelectedPrgId(e.target.value)}
                  className="w-full px-3 py-2 border rounded-xl bg-white"
                >
                  {pregnancies.slice(0, 30).map((p) => (
                    <option key={p.id} value={p.id}>{p.patientName} • {p.unionCouncil}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Check Stage</label>
                  <select
                    value={stage}
                    onChange={(e) => setStage(e.target.value )}
                    className="w-full px-3 py-2 border rounded-xl bg-white"
                  >
                    <option value="48_HOURS">48 Hours Check</option>
                    <option value="1_WEEK">1 Week Check</option>
                    <option value="6_WEEKS">6 Weeks Check</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Newborn Weight (kg)</label>
                  <input
                    type="number"
                    step="0.1"
                    value={newbornWeight}
                    onChange={(e) => setNewbornWeight(Number(e.target.value))}
                    className="w-full px-3 py-2 border rounded-xl"
                  />
                </div>
              </div>

              <div className="space-y-2 pt-2">
                <label className="flex items-center gap-2 cursor-pointer font-semibold text-slate-800">
                  <input
                    type="checkbox"
                    checked={breastfeeding1h}
                    onChange={(e) => setBreastfeeding1h(e.target.checked)}
                    className="rounded text-teal-600 w-4 h-4"
                  />
                  <span>Exclusive Breastfeeding initiated within 1 hour</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer font-semibold text-slate-800">
                  <input
                    type="checkbox"
                    checked={cordCare}
                    onChange={(e) => setCordCare(e.target.checked)}
                    className="rounded text-teal-600 w-4 h-4"
                  />
                  <span>Chlorhexidine 7.1% applied to umbilical cord</span>
                </label>
              </div>

              <div className="pt-3 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 border rounded-xl text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-teal-700 hover:bg-teal-800 text-white font-bold rounded-xl shadow-md"
                >
                  Save PNC Record
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
