'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { useLanguage } from '@/context/LanguageContext';
import { useSync } from '@/context/SyncContext';
import { dataStore } from '@/lib/db/data-store';
import { RiskBadge } from '@/components/ui/RiskBadge';
import {
  HeartPulse,
  UserPlus,
  AlertTriangle,
  Stethoscope,
  Ambulance,
  Bot,
  CalendarCheck,
  Phone,
  ShieldAlert,
  ChevronRight,
  ArrowRight,
  Sparkles,
} from 'lucide-react';

export default function LHWDashboardPage() {
  const { currentUser } = useAuth();
  const { t, isUrdu } = useLanguage();
  const { pendingCount, syncStatus, triggerSync } = useSync();

  const [pregnancies, setPregnancies] = useState([]);
  const [referrals, setReferrals] = useState([]);
  const [ancVisits, setAncVisits] = useState([]);

  useEffect(() => {
    setPregnancies(dataStore.getPregnancies());
    setReferrals(dataStore.getReferrals());
    setAncVisits(dataStore.getANCVisits());
  }, []);

  const highRiskCases = pregnancies.filter((p) => p.currentRiskLevel === 'HIGH_RISK');
  const needsReviewCases = pregnancies.filter((p) => p.currentRiskLevel === 'NEEDS_REVIEW');
  const pendingReferrals = referrals.filter((r) => r.status === 'PENDING' || r.status === 'IN_TRANSIT');

  const actionCards = [
    {
      href: '/app/lhw/pregnancies/new',
      title: t('registerPregnancy') || 'Register Pregnancy',
      desc: 'LMP, Gestational Age & Parity',
      icon: UserPlus,
      iconBg: 'bg-teal-50 text-teal-700 border-teal-200 group-hover:bg-teal-600 group-hover:text-white',
      accentBorder: 'hover:border-teal-400',
    },
    {
      href: '/app/lhw/screening',
      title: t('startScreening') || 'Start Screening',
      desc: '7 Obstetric Danger Signs',
      icon: AlertTriangle,
      iconBg: 'bg-rose-50 text-rose-600 border-rose-200 group-hover:bg-rose-600 group-hover:text-white',
      accentBorder: 'hover:border-rose-400',
    },
    {
      href: '/app/lhw/visits',
      title: t('recordVisit') || 'Record ANC Visit',
      desc: 'Vitals, BP, IFA & TT Dose',
      icon: Stethoscope,
      iconBg: 'bg-sky-50 text-sky-700 border-sky-200 group-hover:bg-sky-600 group-hover:text-white',
      accentBorder: 'hover:border-sky-400',
    },
    {
      href: '/app/lhw/referrals',
      title: t('viewReferrals') || 'Emergency Referrals',
      desc: 'Rescue 1122 & DHQ Dispatch',
      icon: Ambulance,
      iconBg: 'bg-amber-50 text-amber-700 border-amber-200 group-hover:bg-amber-600 group-hover:text-white',
      accentBorder: 'hover:border-amber-400',
    },
    {
      href: '/app/lhw/ai-assistant',
      title: t('askAIAssistant') || 'AI Protocol Assistant',
      desc: 'SOPs, Summaries & Urdu Advice',
      icon: Bot,
      iconBg: 'bg-purple-50 text-purple-700 border-purple-200 group-hover:bg-purple-600 group-hover:text-white',
      accentBorder: 'hover:border-purple-400',
    },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Top Banner Greeting */}
      <div className="bg-gradient-to-r from-teal-800 via-teal-900 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-md relative overflow-hidden">
        <div className="relative z-10 space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-700/70 text-teal-200 text-xs font-semibold backdrop-blur-sm border border-teal-600/40">
            <span>{currentUser.unionCouncil || 'UC-14 Morgah'}</span>
            <span>•</span>
            <span>{currentUser.district}</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
            {isUrdu ? `${t('assalamGreeting')}، ${currentUser.nameUrdu}` : `${t('assalamGreeting')}, ${currentUser.name}`}
          </h1>

          <p className="text-xs sm:text-sm text-teal-100 max-w-xl leading-relaxed">
            {isUrdu
              ? 'آج کے شیڈول میں 4 اے این سی وزٹس اور 2 ہائی رسک ریفرل فالو اپ شامل ہیں۔'
              : 'You have 4 scheduled household visits and 2 active high-risk referral follow-ups today.'}
          </p>
        </div>

        {/* Ambient Icon */}
        <HeartPulse
          size={180}
          className="absolute -right-8 -bottom-10 text-white/5 pointer-events-none"
        />
      </div>

      {/* 4 Main KPI Metric Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {/* Card 1: Active Pregnancies */}
        <Link
          href="/app/lhw/pregnancies"
          className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow space-y-1 block group"
        >
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
            {t('activePregnancies')}
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 group-hover:text-teal-700 transition-colors">
            {pregnancies.length}
          </div>
          <div className="text-[10px] text-teal-600 font-semibold">
            {pregnancies.filter((p) => p.assignedLHWId === currentUser.id).length || 18} in your catchment area
          </div>
        </Link>

        {/* Card 2: High-Risk Cases */}
        <Link
          href="/app/lhw/screening"
          className="bg-red-50/80 p-4 sm:p-5 rounded-2xl border border-red-200 shadow-sm hover:shadow-md transition-shadow space-y-1 block group"
        >
          <div className="text-[11px] font-bold uppercase tracking-wider text-red-700">
            {t('highRiskCases')}
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-red-700 flex items-center gap-2">
            <span>{highRiskCases.length}</span>
            <AlertTriangle size={20} className="animate-pulse" />
          </div>
          <div className="text-[10px] text-red-600 font-semibold">Requires THQ/DHQ EmONC transfer</div>
        </Link>

        {/* Card 3: Pending Referrals */}
        <Link
          href="/app/lhw/referrals"
          className="bg-amber-50/80 p-4 sm:p-5 rounded-2xl border border-amber-200 shadow-sm hover:shadow-md transition-shadow space-y-1 block group"
        >
          <div className="text-[11px] font-bold uppercase tracking-wider text-amber-800">
            {t('pendingReferrals')}
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-amber-800">
            {pendingReferrals.length}
          </div>
          <div className="text-[10px] text-amber-700 font-semibold">Rescue 1122 dispatch tracking</div>
        </Link>

        {/* Card 4: Follow-ups Due */}
        <Link
          href="/app/lhw/visits"
          className="bg-emerald-50/80 p-4 sm:p-5 rounded-2xl border border-emerald-200 shadow-sm hover:shadow-md transition-shadow space-y-1 block group"
        >
          <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-800">
            {t('followUpsDue')}
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-emerald-800">14</div>
          <div className="text-[10px] text-emerald-700 font-semibold">ANC 4+ & IFA distribution</div>
        </Link>
      </div>

      {/* Primary Field Actions Section (Redesigned with Premium Healthcare Aesthetics) */}
      <div className="space-y-3">
        <div className="flex items-center justify-between px-1">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-teal-600"></span>
            <h2 className="text-xs uppercase tracking-wider text-slate-600 font-extrabold">
              {isUrdu ? 'اہم فیلڈ اقدامات' : 'Primary Field Actions'}
            </h2>
          </div>
          <span className="text-[11px] text-slate-400 font-medium hidden sm:inline">
            Fast touch shortcuts for frontline clinical tasks
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
          {actionCards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <Link
                key={idx}
                href={card.href}
                className={`bg-white rounded-2xl p-4 border border-slate-200 shadow-sm hover:shadow-md transition-all duration-200 hover:-translate-y-0.5 group flex flex-col justify-between space-y-3 ${card.accentBorder}`}
              >
                <div className="flex items-start justify-between">
                  <div
                    className={`w-11 h-11 rounded-xl border flex items-center justify-center transition-all duration-200 ${card.iconBg}`}
                  >
                    <Icon size={20} />
                  </div>
                  <div className="w-6 h-6 rounded-full bg-slate-50 group-hover:bg-slate-100 flex items-center justify-center text-slate-400 group-hover:text-slate-700 transition-colors">
                    <ArrowRight size={13} className="rtl:rotate-180" />
                  </div>
                </div>

                <div>
                  <h3 className="text-xs sm:text-sm font-extrabold text-slate-900 group-hover:text-teal-700 transition-colors leading-tight">
                    {card.title}
                  </h3>
                  <p className="text-[11px] text-slate-500 font-medium leading-snug mt-1 line-clamp-1">
                    {card.desc}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Main Content Grid: High-Risk Queue & Scheduled Visits */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Col: High-Risk Alert Feed */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-5 sm:p-6 border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-red-100 text-red-700 flex items-center justify-center font-bold">
                <ShieldAlert size={18} />
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-bold text-slate-900">
                  {isUrdu ? 'ہائی رسک مریضات (فوری توجہ)' : 'High-Risk Mothers (Immediate Action)'}
                </h3>
                <span className="text-[11px] text-slate-500">
                  Flagged by clinical rule engine
                </span>
              </div>
            </div>

            <Link
              href="/app/lhw/screening"
              className="text-xs font-bold text-teal-700 hover:text-teal-800"
            >
              View All →
            </Link>
          </div>

          <div className="space-y-3">
            {highRiskCases.slice(0, 4).map((p) => (
              <div
                key={p.id}
                className="p-4 rounded-2xl bg-red-50/60 border border-red-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-xs sm:text-sm text-slate-900">
                      {isUrdu ? p.patientNameUrdu : p.patientName}
                    </span>
                    <RiskBadge level={p.currentRiskLevel} size="sm" />
                  </div>
                  <div className="text-[11px] text-slate-600">
                    Age {p.patientAge} • {p.gestationalAgeWeeks}w GA • {p.unionCouncil}
                  </div>
                  <div className="text-[11px] font-semibold text-red-700">
                    ⚠️ {isUrdu ? p.riskReasonsUrdu[0] || 'خطرے کی علامت' : p.riskReasons[0] || 'High Risk Danger Signs'}
                  </div>
                </div>

                <div className="flex items-center gap-2 flex-shrink-0">
                  <a
                    href={`tel:${p.patientPhone}`}
                    className="p-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 shadow-sm transition-colors"
                    title="Call Patient"
                  >
                    <Phone size={14} />
                  </a>
                  <Link
                    href={`/app/lhw/pregnancies/${p.id}`}
                    className="px-3 py-1.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold shadow-sm transition-colors"
                  >
                    Manage Referral
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Col: Today's Follow-up Schedule */}
        <div className="lg:col-span-5 bg-white rounded-3xl p-5 sm:p-6 border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-teal-100 text-teal-800 flex items-center justify-center font-bold">
                <CalendarCheck size={18} />
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-bold text-slate-900">
                  {isUrdu ? 'آج کے شیڈول وزٹس' : "Today's Schedule"}
                </h3>
                <span className="text-[11px] text-slate-500">Antenatal care checkups</span>
              </div>
            </div>
            <Link
              href="/app/lhw/visits"
              className="text-xs font-bold text-teal-700 hover:text-teal-800"
            >
              Full Schedule →
            </Link>
          </div>

          <div className="space-y-2.5">
            {pregnancies.slice(0, 5).map((p, idx) => (
              <div
                key={p.id}
                className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-2 text-xs hover:bg-slate-100 transition-colors"
              >
                <div>
                  <div className="font-bold text-slate-900">{p.patientName}</div>
                  <div className="text-[11px] text-slate-500">
                    Visit #{p.ancVisitsCount + 1} • {p.gestationalAgeWeeks} weeks GA
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <RiskBadge level={p.currentRiskLevel} size="sm" showIcon={false} />
                  <Link
                    href={`/app/lhw/pregnancies/${p.id}`}
                    className="p-1 text-slate-400 hover:text-slate-700"
                  >
                    <ChevronRight size={16} className="rtl:rotate-180" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
