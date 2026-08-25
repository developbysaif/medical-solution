'use client';

import React from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { useLanguage } from '@/context/LanguageContext';
import {
  UserPlus,
  Stethoscope,
  AlertTriangle,
  Cpu,
  Ambulance,
  Baby,
  BarChart3,

  ArrowRight,
} from 'lucide-react';

export default function HowItWorksPage() {
  const { isUrdu } = useLanguage();

  const steps = [
    {
      num: '01',
      title: 'Household Registration',
      titleUrdu: 'حمل کا اندراج',
      icon: UserPlus,
      desc: 'The Lady Health Worker registers the pregnant mother in her catchment area, recording LMP, gestational age, parity, previous delivery complications, and emergency phone contacts completely offline.',
    },
    {
      num: '02',
      title: 'Antenatal Visit & Vitals Tracking',
      titleUrdu: 'اے این سی وزٹ و بلڈ پریشر',
      icon: Stethoscope,
      desc: 'During monthly ANC visits, the worker logs systolic/diastolic blood pressure, maternal weight, fundal height, tetanus toxoid doses, and distributes 30-day supplies of Iron-Folic Acid.',
    },
    {
      num: '03',
      title: 'Danger-Sign Screening',
      titleUrdu: 'خطرے کی 7 علامات کا معائنہ',
      icon: AlertTriangle,
      desc: 'A simple 7-question checklist screens for vaginal bleeding, severe headache, blurred vision, sudden facial edema, reduced fetal movements, and water breaking.',
    },
    {
      num: '04',
      title: 'Deterministic Clinical Rule Evaluation',
      titleUrdu: 'قومی پروٹوکول کے مطابق جانچ',
      icon: Cpu,
      desc: 'The integrated rule engine immediately evaluates inputs against approved Pakistan National Guidelines. It categorizes risk into LOW_RISK, NEEDS_REVIEW, or HIGH_RISK with zero AI hallucination.',
    },
    {
      num: '05',
      title: 'Coordinated EmONC Referral',
      titleUrdu: 'ہسپتال ریفرل اور ایمبولینس',
      icon: Ambulance,
      desc: 'When high risk is detected, the app generates an urgent referral slip to the nearest THQ or DHQ hospital, alerts the family, and enables 1-tap connection to Rescue 1122 ambulance dispatch.',
    },
    {
      num: '06',
      title: 'Postnatal & Newborn Follow-Up',
      titleUrdu: 'پیدائش کے بعد فالو اپ (PNC)',
      icon: Baby,
      desc: 'Follow-up checks at 48 hours, 1 week, and 6 weeks monitor maternal recovery, postpartum hemorrhage, newborn cord care (chlorhexidine 7.1%), and immediate exclusive breastfeeding.',
    },
    {
      num: '07',
      title: 'Supervisor & District Analytics',
      titleUrdu: 'سپروائزر اور ضلعی تجزیات',
      icon: BarChart3,
      desc: 'Health Supervisors (LHS) and District Health Officers (DHO) gain real-time visibility into high-risk clusters, referral transit delays, LHW visit compliance, and sync health.',
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs uppercase tracking-wider text-teal-700 font-bold">
            Step-by-Step Architecture
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900">
            {isUrdu ? 'پلیٹ فارم کا طریقہ کار' : 'How the Platform Works'}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            From the rural doorstep in a Union Council to the District Headquarter Hospital emergency ward—our platform links every step of the maternal healthcare journey into one verifiable digital workflow.
          </p>
        </div>

        {/* Steps Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map((s) => {
            const Icon = s.icon;
            return (
              <div
                key={s.num}
                className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-all space-y-4 relative group"
              >
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-black text-slate-200 group-hover:text-teal-600 transition-colors font-mono">
                    {s.num}
                  </span>
                  <div className="w-10 h-10 rounded-xl bg-teal-50 border border-teal-200 text-teal-700 flex items-center justify-center">
                    <Icon size={20} />
                  </div>
                </div>
                <h3 className="text-base font-bold text-slate-900">
                  {isUrdu ? s.titleUrdu : s.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">{s.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Action Banner */}
        <div className="bg-teal-900 text-white rounded-2xl p-8 text-center space-y-4">
          <h2 className="text-xl sm:text-2xl font-bold">See the Workflow in Action</h2>
          <p className="text-xs sm:text-sm text-teal-100 max-w-xl mx-auto">
            Experience how an LHW registers a mother and completes a danger screening in under 2 minutes.
          </p>
          <div className="pt-2">
            <Link
              href="/app/lhw/screening"
              className="inline-flex items-center gap-2 px-6 py-3 bg-white text-teal-900 hover:bg-teal-50 font-bold text-xs sm:text-sm rounded-xl shadow-md transition-colors"
            >
              <span>Launch Interactive Screening Demo</span>
              <ArrowRight size={15} className="rtl:rotate-180" />
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
