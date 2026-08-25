'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useLanguage } from '@/context/LanguageContext';
import { useAuth } from '@/context/AuthContext';
import { dataStore } from '@/lib/db/data-store';
import { calculateEDD, calculateGestationalAge } from '@/lib/utils/helpers';

import {

  ChevronRight,
  ChevronLeft,
  CheckCircle2,


} from 'lucide-react';

export default function NewPregnancyPage() {
  const { t, isUrdu } = useLanguage();
  const { currentUser } = useAuth();
  const router = useRouter();

  const [step, setStep] = useState(1);

  // Form State
  const [fullName, setFullName] = useState('');
  const [fullNameUrdu, setFullNameUrdu] = useState('');
  const [husbandName, setHusbandName] = useState('');
  const [husbandNameUrdu, setHusbandNameUrdu] = useState('');
  const [age, setAge] = useState(24);
  const [phone, setPhone] = useState('+92-300-');
  const [emergencyContact, setEmergencyContact] = useState('+92-301-');
  const [bloodGroup, setBloodGroup] = useState('B+');

  const [unionCouncil, setUnionCouncil] = useState(currentUser.unionCouncil || 'UC-14 Morgah');
  const [village, setVillage] = useState('Sector 4, Main Street');
  const [address, setAddress] = useState('House 45, Street 2');

  const [lmpDate, setLmpDate] = useState('2026-03-01');
  const [gravida, setGravida] = useState(2);
  const [parity, setParity] = useState(1);
  const [livingChildren, setLivingChildren] = useState(1);
  const [previousCesareans, setPreviousCesareans] = useState(0);
  const [previousStillbirths, setPreviousStillbirths] = useState(0);

  // Computed EDD and GA
  const edd = calculateEDD(lmpDate);
  const ga = calculateGestationalAge(lmpDate);

  const handleSave = (e) => {
    e.preventDefault();

    const patientId = `PAT-${Date.now()}`;
    const pregnancyId = `PRG-${Date.now()}`;

    const newPatient = {
      id: patientId,
      fullName: fullName || 'Fatima Bibi',
      fullNameUrdu: fullNameUrdu || 'فاطمہ بی بی',
      husbandName: husbandName || 'Muhammad Imran',
      husbandNameUrdu: husbandNameUrdu || 'محمد عمران',
      age,
      phone,
      emergencyContact,
      address,
      addressUrdu: address,
      district: currentUser.district,
      tehsil: currentUser.tehsil,
      unionCouncil,
      village,
      assignedLHWId: currentUser.id,
      assignedLHWName: currentUser.name,
      registeredDate: new Date().toISOString().split('T')[0],
      bloodGroup,
    };

    const newPregnancy = {
      id: pregnancyId,
      patientId,
      patientName: newPatient.fullName,
      patientNameUrdu: newPatient.fullNameUrdu,
      patientAge: age,
      patientPhone: phone,
      district: currentUser.district,
      tehsil: currentUser.tehsil,
      unionCouncil,
      assignedLHWId: currentUser.id,
      assignedLHWName: currentUser.name,
      gravida,
      parity,
      livingChildren,
      previousCesareans,
      previousStillbirths,
      previousMiscarriages: 0,
      lmpDate,
      eddDate: edd,
      gestationalAgeWeeks: ga.weeks || 24,
      currentRiskLevel: previousCesareans >= 2 || parity >= 5 ? 'NEEDS_REVIEW' : 'LOW_RISK',
      riskReasons: previousCesareans >= 2 ? ['Previous 2+ C-Sections: Institutional Delivery Required'] : [],
      riskReasonsUrdu: previousCesareans >= 2 ? ['پچھلے 2 آپریشن: ہسپتال میں ڈلیوری ضروری ہے'] : [],
      status: 'ACTIVE',
      ancVisitsCount: 0,
      nextScheduledVisit: new Date(Date.now() + 14 * 86400000).toISOString().split('T')[0],
      isHighRisk: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    dataStore.addPregnancy(newPregnancy, newPatient, currentUser);
    router.push(`/app/lhw/pregnancies/${pregnancyId}`);
  };

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-3xl border border-slate-200 shadow-md overflow-hidden animate-in fade-in duration-200">
      {/* Header Stepper */}
      <div className="bg-slate-900 text-white p-6 border-b border-slate-800">
        <div className="flex items-center justify-between mb-4">
          <div>
            <span className="text-xs uppercase tracking-wider text-teal-400 font-bold">
              {isUrdu ? 'نئے حمل کا اندراج' : 'New Pregnancy Registration'}
            </span>
            <h1 className="text-xl font-bold text-white">
              {isUrdu ? 'مریضہ اور حمل کی تفصیلات' : 'Mother & Clinical Profile'}
            </h1>
          </div>
          <span className="text-xs bg-teal-900 text-teal-300 px-3 py-1 rounded-full font-mono font-bold">
            Step {step} of 3
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {['1. Demographics', '2. Location', '3. Obstetric History'].map((label, idx) => (
            <div
              key={idx}
              className={`text-center py-1.5 rounded-lg text-xs font-semibold ${
                step === idx + 1
                  ? 'bg-teal-600 text-white'
                  : step > idx + 1
                  ? 'bg-teal-950 text-teal-300 border border-teal-800'
                  : 'bg-slate-800 text-slate-500'
              }`}
            >
              {label}
            </div>
          ))}
        </div>
      </div>

      <form onSubmit={handleSave} className="p-6 sm:p-8 space-y-6">
        {/* STEP 1: Demographics */}
        {step === 1 && (
          <div className="space-y-4 animate-in fade-in duration-150">
            <h3 className="text-sm font-bold text-slate-900">1. Patient Personal Demographics</h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Mother Full Name (English)
                </label>
                <input
                  required
                  type="text"
                  placeholder="e.g. Fatima Bibi"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full px-3 py-2 border rounded-xl text-sm focus:ring-2 focus:ring-teal-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Mother Full Name (Urdu / اردو)
                </label>
                <input
                  type="text"
                  placeholder="مثلاً فاطمہ بی بی"
                  value={fullNameUrdu}
                  onChange={(e) => setFullNameUrdu(e.target.value)}
                  className="w-full px-3 py-2 border rounded-xl text-sm focus:ring-2 focus:ring-teal-600 font-urdu"
                  dir="rtl"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Husband Name
                </label>
                <input
                  required
                  type="text"
                  placeholder="e.g. Muhammad Imran"
                  value={husbandName}
                  onChange={(e) => setHusbandName(e.target.value)}
                  className="w-full px-3 py-2 border rounded-xl text-sm focus:ring-2 focus:ring-teal-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Mother Age (Years)
                </label>
                <input
                  required
                  type="number"
                  min={14}
                  max={50}
                  value={age}
                  onChange={(e) => setAge(Number(e.target.value))}
                  className="w-full px-3 py-2 border rounded-xl text-sm focus:ring-2 focus:ring-teal-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Primary Mobile Number
                </label>
                <input
                  required
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3 py-2 border rounded-xl text-sm focus:ring-2 focus:ring-teal-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Emergency Contact (Family)
                </label>
                <input
                  required
                  type="tel"
                  value={emergencyContact}
                  onChange={(e) => setEmergencyContact(e.target.value)}
                  className="w-full px-3 py-2 border rounded-xl text-sm focus:ring-2 focus:ring-teal-600"
                />
              </div>
            </div>

            <div className="pt-4 flex justify-end">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="px-6 py-2.5 bg-teal-700 hover:bg-teal-800 text-white rounded-xl text-sm font-bold flex items-center gap-2"
              >
                <span>Next (Location Details)</span>
                <ChevronRight size={16} className="rtl:rotate-180" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: Location */}
        {step === 2 && (
          <div className="space-y-4 animate-in fade-in duration-150">
            <h3 className="text-sm font-bold text-slate-900">2. Catchment Area & Location</h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  District & Tehsil
                </label>
                <input
                  disabled
                  type="text"
                  value={`${currentUser.district} • ${currentUser.tehsil}`}
                  className="w-full px-3 py-2 border rounded-xl text-sm bg-slate-100 text-slate-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Union Council (UC)
                </label>
                <input
                  required
                  type="text"
                  value={unionCouncil}
                  onChange={(e) => setUnionCouncil(e.target.value)}
                  className="w-full px-3 py-2 border rounded-xl text-sm focus:ring-2 focus:ring-teal-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Village / Mohallah
                </label>
                <input
                  required
                  type="text"
                  value={village}
                  onChange={(e) => setVillage(e.target.value)}
                  className="w-full px-3 py-2 border rounded-xl text-sm focus:ring-2 focus:ring-teal-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  House / Street Address
                </label>
                <input
                  required
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full px-3 py-2 border rounded-xl text-sm focus:ring-2 focus:ring-teal-600"
                />
              </div>
            </div>

            <div className="pt-4 flex items-center justify-between">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="px-4 py-2 border rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-50 flex items-center gap-1"
              >
                <ChevronLeft size={14} className="rtl:rotate-180" />
                <span>Back</span>
              </button>
              <button
                type="button"
                onClick={() => setStep(3)}
                className="px-6 py-2.5 bg-teal-700 hover:bg-teal-800 text-white rounded-xl text-sm font-bold flex items-center gap-2"
              >
                <span>Next (Obstetric History)</span>
                <ChevronRight size={16} className="rtl:rotate-180" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: Obstetric History & Calculation */}
        {step === 3 && (
          <div className="space-y-5 animate-in fade-in duration-150">
            <h3 className="text-sm font-bold text-slate-900">3. Obstetric History & LMP Dates</h3>

            <div className="bg-teal-50 p-4 rounded-2xl border border-teal-200 space-y-3">
              <div>
                <label className="block text-xs font-bold text-teal-950 uppercase tracking-wider mb-1">
                  Last Menstrual Period Date (LMP)
                </label>
                <input
                  required
                  type="date"
                  value={lmpDate}
                  onChange={(e) => setLmpDate(e.target.value)}
                  className="w-full px-3 py-2 border border-teal-300 rounded-xl text-sm bg-white font-bold text-teal-900"
                />
              </div>

              {/* Real-time automated calculations */}
              <div className="grid grid-cols-2 gap-3 pt-2 border-t border-teal-200/60">
                <div className="bg-white p-2.5 rounded-xl border border-teal-200">
                  <div className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">
                    Gestational Age
                  </div>
                  <div className="text-base font-extrabold text-teal-800">{ga.text}</div>
                </div>
                <div className="bg-white p-2.5 rounded-xl border border-teal-200">
                  <div className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">
                    Estimated Due Date (EDD)
                  </div>
                  <div className="text-base font-extrabold text-teal-800">{edd || '—'}</div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Gravida</label>
                <input
                  type="number"
                  min={1}
                  value={gravida}
                  onChange={(e) => setGravida(Number(e.target.value))}
                  className="w-full px-3 py-2 border rounded-xl text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Parity</label>
                <input
                  type="number"
                  min={0}
                  value={parity}
                  onChange={(e) => setParity(Number(e.target.value))}
                  className="w-full px-3 py-2 border rounded-xl text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Living Children</label>
                <input
                  type="number"
                  min={0}
                  value={livingChildren}
                  onChange={(e) => setLivingChildren(Number(e.target.value))}
                  className="w-full px-3 py-2 border rounded-xl text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Prev C-Sections</label>
                <input
                  type="number"
                  min={0}
                  value={previousCesareans}
                  onChange={(e) => setPreviousCesareans(Number(e.target.value))}
                  className="w-full px-3 py-2 border rounded-xl text-sm"
                />
              </div>
            </div>

            <div className="pt-4 flex items-center justify-between border-t border-slate-100">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="px-4 py-2 border rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-50 flex items-center gap-1"
              >
                <ChevronLeft size={14} className="rtl:rotate-180" />
                <span>Back</span>
              </button>
              <button
                type="submit"
                className="px-8 py-3 bg-teal-700 hover:bg-teal-800 text-white rounded-xl text-sm font-bold shadow-md transition-all hover:scale-[1.02] flex items-center gap-2"
              >
                <CheckCircle2 size={16} />
                <span>Complete Registration</span>
              </button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}
