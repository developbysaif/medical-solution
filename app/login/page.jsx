'use client';

import React from 'react';
import { useRouter } from 'next/navigation';

import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { useAuth, DEMO_USERS } from '@/context/AuthContext';
import { useLanguage } from '@/context/LanguageContext';

import {

  Smartphone,
  BarChart3,
  Stethoscope,
  ShieldAlert,
  ArrowRight,

  Lock,
} from 'lucide-react';

export default function LoginPage() {
  const { switchRole } = useAuth();
  const { isUrdu } = useLanguage();
  const router = useRouter();

  const handleSelectRole = (role) => {
    switchRole(role);
    if (role === 'LHW') router.push('/app/lhw/dashboard');
    else if (role === 'SUPERVISOR') router.push('/app/supervisor/dashboard');
    else if (role === 'ADMIN') router.push('/app/admin/clinical-rules');
    else if (role === 'CLINICIAN') router.push('/app/supervisor/high-risk');
  };

  const personas = [
    {
      role: 'LHW' ,
      title: 'Lady Health Worker (Field)',
      titleUrdu: 'لیڈی ہیلتھ ورکر (فیلڈ)',
      user: DEMO_USERS.LHW,
      icon: Smartphone,
      color: 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:border-emerald-500',
      btnColor: 'bg-emerald-700 hover:bg-emerald-800',
      desc: 'Parveen Bibi • UC-14 Morgah, Rawalpindi. Access mobile household visits, danger screening, and local sync queue.',
    },
    {
      role: 'SUPERVISOR' ,
      title: 'Health Supervisor (LHS)',
      titleUrdu: 'لیڈی ہیلتھ سپروائزر (LHS)',
      user: DEMO_USERS.SUPERVISOR,
      icon: BarChart3,
      color: 'bg-blue-50 text-blue-700 border-blue-200 hover:border-blue-500',
      btnColor: 'bg-blue-700 hover:bg-blue-800',
      desc: 'Dr. Ayesha Malik • Rawalpindi District. Access district dashboard, 50 LHW metrics, high-risk triage, and referral loop tracking.',
    },
    {
      role: 'CLINICIAN' ,
      title: 'Hospital Doctor / Medical Officer',
      titleUrdu: 'ڈاکٹر / میڈیکل آفیسر',
      user: DEMO_USERS.CLINICIAN,
      icon: Stethoscope,
      color: 'bg-purple-50 text-purple-700 border-purple-200 hover:border-purple-500',
      btnColor: 'bg-purple-700 hover:bg-purple-800',
      desc: 'Dr. Tariq Mahmood • DHQ Hospital Rawalpindi. Review incoming community danger-sign referrals and log hospital clinical outcomes.',
    },
    {
      role: 'ADMIN' ,
      title: 'National Program Admin',
      titleUrdu: 'سسٹم ایڈمنسٹریٹر',
      user: DEMO_USERS.ADMIN,
      icon: ShieldAlert,
      color: 'bg-rose-50 text-rose-700 border-rose-200 hover:border-rose-500',
      btnColor: 'bg-rose-700 hover:bg-rose-800',
      desc: 'National Directorate Islamabad. Version control clinical screening rules (v1.0.4), facility directory, and audit logs.',
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />

      <main className="flex-1 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-100 text-teal-800 text-xs font-semibold">
            <Lock size={13} />
            <span>1-Click Role-Based Authentication</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
            {isUrdu ? 'پورٹل لاگ ان / کردار کا انتخاب' : 'Select Your Portal Persona'}
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 max-w-xl mx-auto leading-relaxed">
            Choose a demo persona below to explore the platform with pre-populated synthetic records for Rawalpindi District.
          </p>
        </div>

        {/* Persona Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {personas.map((p) => {
            const Icon = p.icon;
            return (
              <div
                key={p.role}
                className={`bg-white rounded-3xl p-6 sm:p-8 border shadow-sm transition-all flex flex-col justify-between space-y-6 ${p.color}`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl flex items-center justify-center bg-white shadow-sm border border-slate-200">
                      <Icon size={24} />
                    </div>
                    <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-full bg-white border border-slate-200">
                      {p.role}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-slate-900">
                      {isUrdu ? p.titleUrdu : p.title}
                    </h3>
                    <div className="text-xs font-semibold text-slate-700 mt-0.5">
                      {p.user.name} ({p.user.nameUrdu})
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed">{p.desc}</p>
                </div>

                <div>
                  <button
                    onClick={() => handleSelectRole(p.role)}
                    className={`w-full py-3 text-white rounded-xl text-xs sm:text-sm font-bold shadow-md transition-all hover:scale-[1.01] flex items-center justify-center gap-2 ${p.btnColor}`}
                  >
                    <span>Launch Portal as {p.role}</span>
                    <ArrowRight size={15} className="rtl:rotate-180" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </main>

      <Footer />
    </div>
  );
}
