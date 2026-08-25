'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useLanguage } from '@/context/LanguageContext';
import { useAuth } from '@/context/AuthContext';
import { dataStore } from '@/lib/db/data-store';
import { evaluateMaternalScreening, } from '@/lib/rules-engine';

import { RiskBadge } from '@/components/ui/RiskBadge';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronRight,
  ChevronLeft,

  Ambulance,
  PhoneCall,



  FileCheck2,
} from 'lucide-react';






export const ScreeningWizard = ({
  initialPregnancyId,
  onComplete,
}) => {
  const { t, isUrdu } = useLanguage();
  const { currentUser } = useAuth();
  const router = useRouter();

  const [step, setStep] = useState(1);
  const [pregnancies, setPregnancies] = useState([]);
  const [selectedPregnancyId, setSelectedPregnancyId] = useState(initialPregnancyId || '');
  const [selectedPregnancy, setSelectedPregnancy] = useState(null);

  // Vitals & Responses
  const [systolicBP, setSystolicBP] = useState(120);
  const [diastolicBP, setDiastolicBP] = useState(80);
  const [hasVaginalBleeding, setHasVaginalBleeding] = useState(false);
  const [hasSevereHeadache, setHasSevereHeadache] = useState(false);
  const [hasBlurredVision, setHasBlurredVision] = useState(false);
  const [hasSevereAbdominalPain, setHasSevereAbdominalPain] = useState(false);
  const [hasHighFever, setHasHighFever] = useState(false);
  const [hasReducedFetalMovement, setHasReducedFetalMovement] = useState(false);
  const [hasSwellingFaceHands, setHasSwellingFaceHands] = useState(false);
  const [hasWaterBreakingEarly, setHasWaterBreakingEarly] = useState(false);
  const [hasShortnessOfBreath, setHasShortnessOfBreath] = useState(false);

  // Evaluation Result
  const [evaluation, setEvaluation] = useState(null);
  const [selectedFacilityId, setSelectedFacilityId] = useState('FAC-001');
  const [isSaved, setIsSaved] = useState(false);

  const facilities = dataStore.getFacilities();

  useEffect(() => {
    const list = dataStore.getPregnancies();
    setPregnancies(list);
    if (initialPregnancyId) {
      const p = list.find((item) => item.id === initialPregnancyId);
      if (p) {
        setSelectedPregnancy(p);
        setSelectedPregnancyId(p.id);
      }
    } else if (list.length > 0) {
      setSelectedPregnancy(list[0]);
      setSelectedPregnancyId(list[0].id);
    }
  }, [initialPregnancyId]);

  const handleSelectPregnancy = (id) => {
    setSelectedPregnancyId(id);
    const p = pregnancies.find((item) => item.id === id);
    setSelectedPregnancy(p || null);
  };

  // Run Rule Engine Evaluation
  const runEvaluation = () => {
    const result = evaluateMaternalScreening(
      {
        systolicBP,
        diastolicBP,
        hasVaginalBleeding,
        hasSevereHeadache,
        hasBlurredVision,
        hasSevereAbdominalPain,
        hasHighFever,
        hasReducedFetalMovement,
        hasSwellingFaceHands,
        hasWaterBreakingEarly,
        hasShortnessOfBreath,
        gestationalAgeWeeks: selectedPregnancy?.gestationalAgeWeeks || 24,
      },
      {
        parity: selectedPregnancy?.parity,
        previousCesareans: selectedPregnancy?.previousCesareans,
        previousStillbirths: selectedPregnancy?.previousStillbirths,
        age: selectedPregnancy?.patientAge,
      }
    );
    setEvaluation(result);
  };

  const handleNextToEvaluation = () => {
    runEvaluation();
    setStep(4);
  };

  const handleSaveAndSubmit = () => {
    if (!selectedPregnancy || !evaluation) return;

    const screeningId = `SCR-${Date.now()}`;
    const screening = {
      id: screeningId,
      pregnancyId: selectedPregnancy.id,
      patientId: selectedPregnancy.patientId,
      patientName: selectedPregnancy.patientName,
      lhwId: currentUser.id,
      lhwName: currentUser.name,
      screeningDate: new Date().toISOString().split('T')[0],
      gestationalAgeWeeks: selectedPregnancy.gestationalAgeWeeks,
      hasVaginalBleeding,
      hasSevereHeadache,
      hasBlurredVision,
      hasSevereAbdominalPain,
      hasHighFever,
      hasReducedFetalMovement,
      hasSwellingFaceHands,
      hasWaterBreakingEarly,
      hasShortnessOfBreath,
      systolicBP,
      diastolicBP,
      evaluatedRiskLevel: evaluation.riskLevel,
      triggeredRuleIds: evaluation.triggeredRules.map((r) => r.code),
      clinicalSummary: evaluation.summary,
      clinicalSummaryUrdu: evaluation.summaryUrdu,
      referralRecommended: evaluation.referralRecommended,
      recommendedFacilityType: evaluation.recommendedFacilityType,
      isReferralInitiated: evaluation.referralRecommended,
      createdAt: new Date().toISOString(),
    };

    dataStore.addScreening(screening, currentUser);

    // If High Risk or Needs Review, automatically initiate referral record
    if (evaluation.referralRecommended) {
      const facility = facilities.find((f) => f.id === selectedFacilityId) || facilities[0];
      const referral = {
        id: `REF-${Date.now()}`,
        pregnancyId: selectedPregnancy.id,
        patientId: selectedPregnancy.patientId,
        patientName: selectedPregnancy.patientName,
        patientPhone: selectedPregnancy.patientPhone,
        lhwId: currentUser.id,
        lhwName: currentUser.name,
        lhwPhone: currentUser.phone,
        screeningId,
        riskLevel: evaluation.riskLevel,
        reason: evaluation || 'Danger signs identified during screening',
        reasonUrdu: evaluation || 'سکریننگ کے دوران خطرے کی علامات کی نشاندہی',
        urgency: evaluation.urgency,
        fromUnionCouncil: selectedPregnancy.unionCouncil,
        targetFacilityId: facility.id,
        targetFacilityName: facility.name,
        targetFacilityType: facility.type,
        status: 'PENDING',
        statusNotes: `Initiated by LHW ${currentUser.name} after rule evaluation.`,
        initiatedAt: new Date().toISOString(),
        transportMode: evaluation.riskLevel === 'HIGH_RISK' ? 'AMBULANCE_1122' : 'COMMUNITY_TRANSPORT',
        followUpStatus: 'PENDING',
      };
      dataStore.addReferral(referral, currentUser);
    }

    setIsSaved(true);
    setStep(7);
  };

  const stepsList = [
    { num: 1, label: isUrdu ? 'مریضہ کا انتخاب' : 'Select Patient' },
    { num: 2, label: isUrdu ? 'بلڈ پریشر و علامات' : 'Vitals' },
    { num: 3, label: isUrdu ? 'خطرے کی علامات' : 'Danger Signs' },
    { num: 4, label: isUrdu ? 'پروٹوکول معائنہ' : 'Rule Engine' },
    { num: 5, label: isUrdu ? 'خطرے کا درجہ' : 'Risk Status' },
    { num: 6, label: isUrdu ? 'ریفرل رہنمائی' : 'Referral' },
    { num: 7, label: isUrdu ? 'تکمیل' : 'Complete' },
  ];

  return (
    <div className="max-w-3xl mx-auto bg-white rounded-2xl border border-slate-200 shadow-md overflow-hidden">
      {/* Header Progress Stepper */}
      <div className="bg-slate-900 text-white p-4 sm:p-6 border-b border-slate-800">
        <div className="flex items-center justify-between mb-4">
          <div>
            <span className="text-xs uppercase tracking-wider text-teal-400 font-bold">
              {isUrdu ? 'قومی زچہ سکریننگ پروٹوکول' : 'Maternal Danger Screening'}
            </span>
            <h2 className="text-lg sm:text-xl font-bold text-white">
              {isUrdu ? 'خطرے کی علامات کا معائنہ' : 'Multi-Step Clinical Danger Screening'}
            </h2>
          </div>
          <div className="bg-teal-900/60 border border-teal-500/40 text-teal-300 text-xs px-3 py-1.5 rounded-full font-mono font-bold">
            {step} / 7
          </div>
        </div>

        {/* Step Indicator Pills */}
        <div className="flex items-center justify-between gap-1 overflow-x-auto pb-1">
          {stepsList.map((s) => (
            <div
              key={s.num}
              className={`flex-1 text-center py-1.5 px-1 rounded-md text-[11px] font-medium transition-all ${
                step === s.num
                  ? 'bg-teal-600 text-white font-bold'
                  : step > s.num
                  ? 'bg-teal-950 text-teal-400 border border-teal-800'
                  : 'bg-slate-800 text-slate-500'
              }`}
            >
              <span className="hidden sm:inline">{s.label}</span>
              <span className="sm:hidden">S{s.num}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="p-4 sm:p-6">
        {/* STEP 1: Select Patient */}
        {step === 1 && (
          <div className="space-y-4 animate-in fade-in duration-200">
            <div className="bg-teal-50 border border-teal-200 p-3.5 rounded-xl text-xs text-teal-900">
              {isUrdu
                ? 'براہ کرم اس حاملہ خاتون کا انتخاب کریں جس کا معائنہ کیا جا رہا ہے:'
                : 'Please select the registered pregnant mother you are currently screening:'}
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                {isUrdu ? 'رجسٹرڈ حاملہ خاتون' : 'Select Registered Pregnancy'}
              </label>
              <select
                value={selectedPregnancyId}
                onChange={(e) => handleSelectPregnancy(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-teal-600 focus:outline-none bg-white"
              >
                {pregnancies.slice(0, 50).map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.patientName} (Age {p.patientAge}) • {p.gestationalAgeWeeks}w GA • {p.unionCouncil}
                  </option>
                ))}
              </select>
            </div>

            {selectedPregnancy && (
              <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-slate-900">
                    {selectedPregnancy.patientName}
                  </span>
                  <RiskBadge level={selectedPregnancy.currentRiskLevel} size="sm" />
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs text-slate-600">
                  <div>
                    <span className="text-slate-400">Phone: </span>
                    {selectedPregnancy.patientPhone}
                  </div>
                  <div>
                    <span className="text-slate-400">Union Council: </span>
                    {selectedPregnancy.unionCouncil}
                  </div>
                  <div>
                    <span className="text-slate-400">Gestational Age: </span>
                    <span className="font-semibold text-teal-700">
                      {selectedPregnancy.gestationalAgeWeeks} weeks
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400">EDD Date: </span>
                    {selectedPregnancy.eddDate}
                  </div>
                  <div>
                    <span className="text-slate-400">Parity / Deliveries: </span>
                    {selectedPregnancy.parity}
                  </div>
                  <div>
                    <span className="text-slate-400">Prev. C-Sections: </span>
                    {selectedPregnancy.previousCesareans}
                  </div>
                </div>
              </div>
            )}

            <div className="pt-4 flex justify-end">
              <button
                onClick={() => setStep(2)}
                disabled={!selectedPregnancy}
                className="px-6 py-2.5 bg-teal-700 hover:bg-teal-800 text-white rounded-xl text-sm font-bold flex items-center gap-2 disabled:opacity-50 transition-colors"
              >
                <span>{isUrdu ? 'اگلا مرحلہ (بلڈ پریشر)' : 'Next (Clinical Vitals)'}</span>
                <ChevronRight size={16} className="rtl:rotate-180" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: Vitals Input */}
        {step === 2 && (
          <div className="space-y-5 animate-in fade-in duration-200">
            <h3 className="text-sm font-bold text-slate-900">
              {isUrdu ? 'بلڈ پریشر اور جسمانی معائنہ' : 'Step 2: Blood Pressure & Physical Vitals'}
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
                <label className="block text-xs font-bold text-slate-700">
                  {isUrdu ? 'سسٹولک بلڈ پریشر (اوپر والا)' : 'Systolic Blood Pressure (mmHg)'}
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    value={systolicBP}
                    onChange={(e) => setSystolicBP(Number(e.target.value))}
                    min={70}
                    max={240}
                    className="w-full px-3 py-2 border rounded-lg text-lg font-bold text-slate-800 focus:ring-2 focus:ring-teal-600 focus:outline-none"
                  />
                  <span className="text-xs text-slate-400 font-mono">mmHg</span>
                </div>
                <div className="text-[11px] text-slate-500">
                  {systolicBP >= 140 ? (
                    <span className="text-red-600 font-semibold">⚠️ High Blood Pressure (&ge;140)</span>
                  ) : (
                    <span className="text-emerald-600">✓ Normal Range</span>
                  )}
                </div>
              </div>

              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
                <label className="block text-xs font-bold text-slate-700">
                  {isUrdu ? 'ڈائیسٹولک بلڈ پریشر (نیچے والا)' : 'Diastolic Blood Pressure (mmHg)'}
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    value={diastolicBP}
                    onChange={(e) => setDiastolicBP(Number(e.target.value))}
                    min={40}
                    max={150}
                    className="w-full px-3 py-2 border rounded-lg text-lg font-bold text-slate-800 focus:ring-2 focus:ring-teal-600 focus:outline-none"
                  />
                  <span className="text-xs text-slate-400 font-mono">mmHg</span>
                </div>
                <div className="text-[11px] text-slate-500">
                  {diastolicBP >= 90 ? (
                    <span className="text-red-600 font-semibold">⚠️ High Diastolic (&ge;90)</span>
                  ) : (
                    <span className="text-emerald-600">✓ Normal Range</span>
                  )}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-slate-100">
              <button
                onClick={() => setStep(1)}
                className="px-4 py-2 border border-slate-300 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-50 flex items-center gap-1"
              >
                <ChevronLeft size={14} className="rtl:rotate-180" />
                <span>{isUrdu ? 'پیچھے' : 'Back'}</span>
              </button>
              <button
                onClick={() => setStep(3)}
                className="px-6 py-2.5 bg-teal-700 hover:bg-teal-800 text-white rounded-xl text-sm font-bold flex items-center gap-2"
              >
                <span>{isUrdu ? 'اگلا مرحلہ (علامات)' : 'Next (Danger Signs)'}</span>
                <ChevronRight size={16} className="rtl:rotate-180" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: Danger Signs Checklist */}
        {step === 3 && (
          <div className="space-y-4 animate-in fade-in duration-200">
            <h3 className="text-sm font-bold text-slate-900">
              {isUrdu ? 'خطرے کی علامات کی جانچ (Yes / No)' : 'Step 3: Protocol Danger-Signs Checklist'}
            </h3>
            <p className="text-xs text-slate-500">
              {isUrdu
                ? 'حاملہ خاتون سے نیچے دیے گئے سوالات پوچھیں اور جواب کا اندراج کریں:'
                : 'Carefully ask the mother the standard national danger sign questions:'}
            </p>

            <div className="space-y-2.5">
              {[
                {
                  id: 'bleeding',
                  label: 'Any vaginal bleeding or spotting?',
                  labelUrdu: 'کیا دورانِ حمل خون کا اخراج یا داغ لگ رہا ہے؟',
                  val: hasVaginalBleeding,
                  setter: setHasVaginalBleeding,
                  isCritical: true,
                },
                {
                  id: 'headache',
                  label: 'Severe throbbing headache not relieved by rest?',
                  labelUrdu: 'کیا سر میں شدید مسلسل درد ہے جو آرام سے بھی ٹھیک نہیں ہو رہا؟',
                  val: hasSevereHeadache,
                  setter: setHasSevereHeadache,
                  isCritical: true,
                },
                {
                  id: 'vision',
                  label: 'Blurred vision, seeing bright spots, or sudden darkness?',
                  labelUrdu: 'کیا آنکھوں کے آگے اندھیرا، چمکتے نقطے یا دھندلا پن ہے؟',
                  val: hasBlurredVision,
                  setter: setHasBlurredVision,
                  isCritical: true,
                },
                {
                  id: 'fetalMovement',
                  label: 'Noticeably reduced or absent baby movements in last 12h?',
                  labelUrdu: 'کیا بچے کی حرکت میں واضح کمی یا حرکت بالکل بند ہے؟',
                  val: hasReducedFetalMovement,
                  setter: setHasReducedFetalMovement,
                  isCritical: true,
                },
                {
                  id: 'swelling',
                  label: 'Sudden swelling of face, eyes, or hands in the morning?',
                  labelUrdu: 'کیا چہرے، آنکھوں یا ہاتھوں پر اچانک شدید سوجن ہے؟',
                  val: hasSwellingFaceHands,
                  setter: setHasSwellingFaceHands,
                  isCritical: false,
                },
                {
                  id: 'pain',
                  label: 'Severe persistent abdominal or upper stomach pain?',
                  labelUrdu: 'کیا پیٹ میں یا پسلیوں کے نیچے شدید ناقابل برداشت درد ہے؟',
                  val: hasSevereAbdominalPain,
                  setter: setHasSevereAbdominalPain,
                  isCritical: false,
                },
                {
                  id: 'waterBreaking',
                  label: 'Continuous watery discharge (water breaking early)?',
                  labelUrdu: 'کیا وقت سے پہلے پانی کی تھیلی پھٹ گئی ہے؟',
                  val: hasWaterBreakingEarly,
                  setter: setHasWaterBreakingEarly,
                  isCritical: true,
                },
                {
                  id: 'fever',
                  label: 'High fever with shivering or chills?',
                  labelUrdu: 'کیا تیز بخار یا سردی لگ کر کپکپی طاری ہے؟',
                  val: hasHighFever,
                  setter: setHasHighFever,
                  isCritical: false,
                },
              ].map((q) => (
                <div
                  key={q.id}
                  className={`p-3 rounded-xl border flex items-center justify-between gap-3 transition-colors ${
                    q.val
                      ? 'bg-red-50/70 border-red-300'
                      : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <div>
                    <div className="text-xs sm:text-sm font-semibold text-slate-800">
                      {isUrdu ? q.labelUrdu : q.label}
                    </div>
                    {q.isCritical && (
                      <span className="text-[10px] text-red-600 font-bold uppercase tracking-wider">
                        ★ Critical Danger Sign
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-1.5 flex-shrink-0">
                    <button
                      type="button"
                      onClick={() => q.setter(true)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                        q.val
                          ? 'bg-red-600 text-white shadow-sm'
                          : 'bg-white border border-slate-300 text-slate-700 hover:bg-red-50'
                      }`}
                    >
                      {isUrdu ? 'ہاں (Yes)' : 'Yes'}
                    </button>
                    <button
                      type="button"
                      onClick={() => q.setter(false)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                        !q.val
                          ? 'bg-teal-700 text-white shadow-sm'
                          : 'bg-white border border-slate-300 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      {isUrdu ? 'نہیں (No)' : 'No'}
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-slate-100">
              <button
                onClick={() => setStep(2)}
                className="px-4 py-2 border border-slate-300 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-50 flex items-center gap-1"
              >
                <ChevronLeft size={14} className="rtl:rotate-180" />
                <span>{isUrdu ? 'پیچھے' : 'Back'}</span>
              </button>
              <button
                onClick={handleNextToEvaluation}
                className="px-6 py-2.5 bg-teal-700 hover:bg-teal-800 text-white rounded-xl text-sm font-bold flex items-center gap-2"
              >
                <span>{isUrdu ? 'رول انجن سے جانچ کریں' : 'Evaluate with Rule Engine'}</span>
                <ChevronRight size={16} className="rtl:rotate-180" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 4 & 5: Rule Engine Evaluation Result */}
        {(step === 4 || step === 5) && evaluation && (
          <div className="space-y-5 animate-in fade-in duration-200">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs uppercase tracking-wider text-slate-400 font-bold">
                  Evaluation Outcome
                </span>
                <h3 className="text-base sm:text-lg font-bold text-slate-900">
                  {isUrdu ? 'طبی پروٹوکول کا نتیجہ' : 'Clinical Protocol Evaluation'}
                </h3>
              </div>
              <RiskBadge level={evaluation.riskLevel} size="lg" />
            </div>

            {/* Main Result Card */}
            <div
              className={`p-4 sm:p-5 rounded-2xl border ${
                evaluation.riskLevel === 'HIGH_RISK'
                  ? 'bg-red-50/80 border-red-300'
                  : evaluation.riskLevel === 'NEEDS_REVIEW'
                  ? 'bg-amber-50/80 border-amber-300'
                  : 'bg-emerald-50/80 border-emerald-300'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-xl bg-white shadow-sm flex-shrink-0">
                  {evaluation.riskLevel === 'HIGH_RISK' ? (
                    <AlertTriangle size={24} className="text-red-600 animate-pulse" />
                  ) : evaluation.riskLevel === 'NEEDS_REVIEW' ? (
                    <AlertTriangle size={24} className="text-amber-600" />
                  ) : (
                    <CheckCircle2 size={24} className="text-emerald-600" />
                  )}
                </div>
                <div className="space-y-1">
                  <h4 className="font-bold text-sm sm:text-base text-slate-900">
                    {isUrdu ? evaluation.summaryUrdu : evaluation.summary}
                  </h4>
                  <p className="text-xs text-slate-600">
                    Protocol: Pakistan National Maternal Guidelines 2024 / WHO ANC Recommendations
                  </p>
                </div>
              </div>

              {/* Triggered Rules List */}
              {evaluation.triggeredRules.length > 0 && (
                <div className="mt-4 pt-3 border-t border-slate-200/60 space-y-2">
                  <div className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                    {isUrdu ? 'فعال ہونے والے پروٹوکول قوانین:' : 'Triggered Clinical Rules:'}
                  </div>
                  {evaluation.triggeredRules.map((rule) => (
                    <div
                      key={rule.id}
                      className="bg-white/90 p-2.5 rounded-lg border border-slate-200 text-xs space-y-1"
                    >
                      <div className="font-bold text-slate-800 flex items-center justify-between">
                        <span>{isUrdu ? rule.titleUrdu : rule.title}</span>
                        <span className="font-mono text-[10px] text-slate-500">{rule.code}</span>
                      </div>
                      <p className="text-slate-600 text-[11px]">
                        {isUrdu ? rule.referralRecommendationUrdu : rule.referralRecommendation}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {/* Action Points */}
              <div className="mt-4 pt-3 border-t border-slate-200/60">
                <div className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  {isUrdu ? 'لازمی فیلڈ اقدامات:' : 'Mandatory Action Plan:'}
                </div>
                <ul className="space-y-1 text-xs text-slate-700 list-disc list-inside">
                  {(isUrdu ? evaluation.actionPointsUrdu : evaluation.actionPoints).map((act, idx) => (
                    <li key={idx} className="font-medium">
                      {act}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-slate-100">
              <button
                onClick={() => setStep(3)}
                className="px-4 py-2 border border-slate-300 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-50 flex items-center gap-1"
              >
                <ChevronLeft size={14} className="rtl:rotate-180" />
                <span>{isUrdu ? 'پیچھے' : 'Back'}</span>
              </button>
              <button
                onClick={() => setStep(6)}
                className="px-6 py-2.5 bg-teal-700 hover:bg-teal-800 text-white rounded-xl text-sm font-bold flex items-center gap-2"
              >
                <span>{isUrdu ? 'اگلا (ہسپتال ریفرل کا انتخاب)' : 'Next (Facility Routing)'}</span>
                <ChevronRight size={16} className="rtl:rotate-180" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 6: Referral Facility Selection */}
        {step === 6 && evaluation && (
          <div className="space-y-4 animate-in fade-in duration-200">
            <h3 className="text-sm font-bold text-slate-900">
              {isUrdu ? 'مرحلہ 6: ہسپتال ریفرل اور ایمبولینس انتظام' : 'Step 6: Referral Routing & Transport'}
            </h3>

            {evaluation.referralRecommended ? (
              <div className="space-y-3">
                <div className="bg-red-50 border border-red-200 p-3.5 rounded-xl text-xs text-red-900 flex items-start gap-2">
                  <Ambulance size={18} className="text-red-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold">Immediate Referral Required: </span>
                    Target EmONC facility should be notified. Rescue 1122 or community transport should be arranged immediately.
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    {isUrdu ? 'ریفرل کے لیے تجویز کردہ ہسپتال' : 'Target Health Facility (Demo Directory)'}
                  </label>
                  <select
                    value={selectedFacilityId}
                    onChange={(e) => setSelectedFacilityId(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-teal-600 bg-white"
                  >
                    {facilities.map((fac) => (
                      <option key={fac.id} value={fac.id}>
                        {fac.name} ({fac.type}) • {fac.tehsil}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs space-y-1.5">
                  <div className="font-semibold text-slate-800">Rescue 1122 Hotline Link:</div>
                  <div className="flex items-center gap-2">
                    <a
                      href="tel:1122"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-red-600 text-white rounded-lg text-xs font-bold hover:bg-red-700 transition-colors"
                    >
                      <PhoneCall size={12} />
                      <span>Call Rescue 1122</span>
                    </a>
                    <span className="text-slate-500 text-[11px]">Free emergency ambulance dispatch</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-emerald-50 border border-emerald-200 p-4 rounded-xl text-xs text-emerald-900">
                <div className="font-bold text-sm mb-1">✓ Routine Care Approved</div>
                No emergency hospital referral needed at this stage. Patient should continue monthly ANC visits, take daily Iron-Folic Acid, and notify LHW if any new symptoms arise.
              </div>
            )}

            <div className="flex items-center justify-between pt-4 border-t border-slate-100">
              <button
                onClick={() => setStep(5)}
                className="px-4 py-2 border border-slate-300 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-50 flex items-center gap-1"
              >
                <ChevronLeft size={14} className="rtl:rotate-180" />
                <span>{isUrdu ? 'پیچھے' : 'Back'}</span>
              </button>
              <button
                onClick={handleSaveAndSubmit}
                className="px-6 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-sm font-bold flex items-center gap-2 shadow-md transition-all hover:scale-[1.02]"
              >
                <FileCheck2 size={16} />
                <span>{isUrdu ? 'سکریننگ محفوظ کریں' : 'Save & Complete Screening'}</span>
              </button>
            </div>
          </div>
        )}

        {/* STEP 7: Completed State */}
        {step === 7 && isSaved && (
          <div className="text-center py-8 space-y-4 animate-in zoom-in-95 duration-200">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-inner">
              <CheckCircle2 size={36} />
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-bold text-slate-900">
                {isUrdu ? 'سکریننگ کامیابی سے محفوظ ہو گئی!' : 'Danger Screening Recorded Successfully!'}
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto mt-1">
                {isUrdu
                  ? 'ریکارڈ مقامی طور پر محفوظ کر لیا گیا ہے اور ڈسٹرکٹ ڈیش بورڈ پر اپ ڈیٹ ہو چکا ہے۔'
                  : 'Screening evaluation stored and queued for supervisor sync. Patient profile and referral status have been updated.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
              <button
                onClick={() => {
                  if (onComplete) onComplete();
                  else router.push('/app/lhw/dashboard');
                }}
                className="px-5 py-2.5 bg-teal-700 hover:bg-teal-800 text-white rounded-xl text-xs sm:text-sm font-bold transition-colors"
              >
                {isUrdu ? 'ڈیش بورڈ پر جائیں' : 'Back to Dashboard'}
              </button>
              {evaluation?.referralRecommended && (
                <button
                  onClick={() => router.push('/app/lhw/referrals')}
                  className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-xs sm:text-sm font-semibold transition-colors"
                >
                  {isUrdu ? 'ریفرل ٹریکنگ دیکھیں' : 'Track Referral Status'}
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
