'use client';

import React from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { useLanguage } from '@/context/LanguageContext';
import {
  HeartPulse,
  Smartphone,
  WifiOff,

  Activity,



  CheckCircle2,
  ArrowRight,

  Bot,



  FileText,
  AlertTriangle,
} from 'lucide-react';

export default function LandingPage() {
  const { isUrdu, t } = useLanguage();

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />

      <main className="flex-1">
        {/* HERO SECTION */}
        <section className="relative overflow-hidden bg-gradient-to-b from-teal-950 via-teal-900 to-slate-900 text-white py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
          {/* Subtle background glow */}
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-7xl mx-auto relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              {/* Left Column: Copy & CTAs */}
              <div className="lg:col-span-7 space-y-6 text-center lg:text-left rtl:lg:text-right">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-800/80 border border-teal-600/50 text-teal-200 text-xs font-semibold">
                  <HeartPulse size={15} className="text-teal-300 animate-pulse" />
                  <span>
                    {isUrdu
                      ? 'پاکستان کی فرنٹ لائن میٹرنل ہیلتھ کے لیے ڈیجیٹل ورک فلو'
                      : 'Digital Platform for Frontline Maternal Healthcare in Pakistan'}
                  </span>
                </div>

                <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
                  {isUrdu ? (
                    <>
                      پاکستان کی لیڈی ہیلتھ ورکرز کے لیے{' '}
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-300 via-teal-200 to-emerald-300">
                        مربوط زچہ و بچہ ٹول کٹ
                      </span>
                    </>
                  ) : (
                    <>
                      Digital Tools for Pakistan&apos;s{' '}
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-300 via-teal-200 to-emerald-300">
                        Frontline Maternal Healthcare
                      </span>
                    </>
                  )}
                </h1>

                <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
                  {isUrdu
                    ? 'حمل کے اندراج سے لے کر خطرے کی نشاندہی، ایمبولینس ریفرل اور فالو اپ تک — لیڈی ہیلتھ ورکرز کو بااختیار بنانے والا آف لائن فعال ڈیجیٹل نظام۔'
                    : 'From pregnancy registration and risk screening to referral and follow-up, empower frontline health workers with an offline-first digital toolkit designed around clinical governance.'}
                </p>

                {/* CTAs */}
                <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5">
                  <Link
                    href="/request-demo"
                    className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-sm sm:text-base shadow-lg shadow-teal-500/25 transition-all hover:scale-[1.02] flex items-center justify-center gap-2"
                  >
                    <span>{isUrdu ? 'ڈسٹرکٹ پائلٹ کی درخواست کریں' : 'Request a District Pilot'}</span>
                    <ArrowRight size={16} className="rtl:rotate-180" />
                  </Link>

                  <Link
                    href="/app/lhw/dashboard"
                    className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-slate-800/90 hover:bg-slate-800 text-white border border-slate-700 font-semibold text-sm sm:text-base transition-colors flex items-center justify-center gap-2"
                  >
                    <Smartphone size={17} className="text-teal-400" />
                    <span>{isUrdu ? 'ایپ ڈیمو کا مشاہدہ کریں' : 'Explore the Platform Demo'}</span>
                  </Link>
                </div>

                {/* Sub-points */}
                <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-4 sm:gap-6 text-xs text-slate-400 font-medium">
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 size={14} className="text-teal-400" />
                    <span>100% Offline-First Architecture</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 size={14} className="text-teal-400" />
                    <span>Deterministic Rule Engine</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 size={14} className="text-teal-400" />
                    <span>Urdu & RTL Native</span>
                  </div>
                </div>
              </div>

              {/* Right Column: Hero Visual Card */}
              <div className="lg:col-span-5">
                <div className="bg-slate-800/90 backdrop-blur-xl border border-slate-700 rounded-2xl p-5 shadow-2xl space-y-4">
                  {/* Top Bar */}
                  <div className="flex items-center justify-between border-b border-slate-700 pb-3">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-red-500/80" />
                      <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                      <div className="w-3 h-3 rounded-full bg-green-500/80" />
                    </div>
                    <span className="text-[11px] font-mono text-teal-400 bg-teal-950/80 px-2 py-0.5 rounded border border-teal-800">
                      LIVE DEMO RUNTIME
                    </span>
                  </div>

                  {/* LHW Mock Screen Preview */}
                  <div className="bg-slate-900 rounded-xl p-4 border border-slate-800 space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="text-xs font-bold text-white">
                        {isUrdu ? 'السلام علیکم، پروین بی بی (LHW)' : 'Assalam-o-Alaikum, Parveen Bibi'}
                      </div>
                      <span className="bg-emerald-950 text-emerald-300 text-[10px] px-2 py-0.5 rounded-full border border-emerald-800">
                        UC-14 Morgah
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div className="bg-slate-800 p-2.5 rounded-lg border border-slate-700">
                        <div className="text-[10px] text-slate-400">Registered Pregnancies</div>
                        <div className="text-lg font-bold text-white">500</div>
                      </div>
                      <div className="bg-red-950/40 p-2.5 rounded-lg border border-red-800/50">
                        <div className="text-[10px] text-red-300">High-Risk Cases</div>
                        <div className="text-lg font-bold text-red-400">12 Alert</div>
                      </div>
                    </div>

                    {/* Danger alert mock */}
                    <div className="bg-red-900/30 border border-red-600/50 rounded-lg p-2.5 flex items-start gap-2 text-xs">
                      <AlertTriangle size={15} className="text-red-400 flex-shrink-0 mt-0.5 animate-pulse" />
                      <div className="space-y-0.5">
                        <div className="font-bold text-red-200">Severe Preeclampsia Flagged</div>
                        <div className="text-[11px] text-slate-300">
                          Fatima Bibi (BP 148/96 + Headache) → Routed to DHQ Rawalpindi
                        </div>
                      </div>
                    </div>

                    <Link
                      href="/app/lhw/screening"
                      className="block text-center py-2 bg-teal-600 hover:bg-teal-500 text-white rounded-lg text-xs font-bold transition-colors"
                    >
                      {isUrdu ? 'خطرے کی علامات کا معائنہ شروع کریں' : 'Start Danger-Sign Screening →'}
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* DATA-DRIVEN PROBLEM SECTION */}
        <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
            <span className="text-xs uppercase tracking-wider text-teal-700 font-bold">
              The Frontline Challenge
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900">
              {isUrdu ? 'پاکستان کے زچہ و بچہ شعبے کو درپیش چیلنجز' : 'Addressing Gaps in Frontline Maternal Care'}
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              According to the supplied blueprint and maternal health research, frontline healthcare workers in Pakistan encounter systemic barriers that delay early recognition and life-saving interventions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: 'Delayed Recognition',
                titleUrdu: 'پیچیدگیوں کی تاخیر سے نشاندہی',
                desc: 'Danger signs like severe preeclampsia and antepartum hemorrhage often go unnoticed until acute emergencies occur.',
                icon: AlertTriangle,
                color: 'text-red-600 bg-red-50 border-red-200',
              },
              {
                title: 'Antenatal Care Gaps',
                titleUrdu: 'اے این سی معائنوں میں تسلسل کی کمی',
                desc: 'Many rural mothers do not complete the recommended 4+ ANC visits due to lack of scheduled tracking.',
                icon: HeartPulse,
                color: 'text-amber-600 bg-amber-50 border-amber-200',
              },
              {
                title: 'Paper Registers & Weak Referrals',
                titleUrdu: 'کاغذی ریکارڈ اور غیر محفوظ ریفرل',
                desc: 'Manual paper registers cause lost follow-ups and uncoordinated transit to Comprehensive EmONC hospitals.',
                icon: FileText,
                color: 'text-blue-600 bg-blue-50 border-blue-200',
              },
              {
                title: 'Intermittent Connectivity',
                titleUrdu: 'دیہی علاقوں میں انٹرنیٹ کی عدم دستیابی',
                desc: 'Traditional cloud apps fail in rural Union Councils without resilient offline-first local data persistence.',
                icon: WifiOff,
                color: 'text-teal-600 bg-teal-50 border-teal-200',
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-shadow space-y-3"
                >
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center border ${item.color}`}>
                    <Icon size={20} />
                  </div>
                  <h3 className="text-base font-bold text-slate-900">
                    {isUrdu ? item.titleUrdu : item.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* WORKFLOW VISUALIZATION SECTION */}
        <section className="py-16 bg-slate-900 text-white px-4 sm:px-6 lg:px-8 border-y border-slate-800">
          <div className="max-w-7xl mx-auto space-y-12">
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <span className="text-xs uppercase tracking-wider text-teal-400 font-bold">
                End-to-End Care Continuity
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
                {isUrdu ? 'مکمل ڈیجیٹل زچہ و بچہ ورک فلو' : 'The Continuous Care Digital Workflow'}
              </h2>
              <p className="text-xs sm:text-sm text-slate-400">
                A seamless pipeline built around clinical rules and frontline accountability:
              </p>
            </div>

            {/* Workflow Pipeline Steps */}
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-3">
              {[
                { step: '1', title: 'Registration', desc: 'LMP, EDD, parity' },
                { step: '2', title: 'ANC Visits', desc: 'Vitals, IFA, TT' },
                { step: '3', title: 'Screening', desc: '7 danger signs' },
                { step: '4', title: 'Rule Engine', desc: 'Deterministic check' },
                { step: '5', title: 'Risk Flag', desc: 'LOW / REVIEW / HIGH' },
                { step: '6', title: 'Referral', desc: 'EmONC routing & 1122' },
                { step: '7', title: 'Follow-Up', desc: 'PNC 48h / 1w / 6w' },
                { step: '8', title: 'Analytics', desc: 'District oversight' },
              ].map((wf) => (
                <div
                  key={wf.step}
                  className="bg-slate-800/90 p-3.5 rounded-xl border border-slate-700 text-center space-y-1.5 relative group hover:border-teal-500 transition-colors"
                >
                  <div className="w-6 h-6 rounded-full bg-teal-600 text-white text-xs font-bold mx-auto flex items-center justify-center shadow-sm">
                    {wf.step}
                  </div>
                  <div className="text-xs font-bold text-slate-100">{wf.title}</div>
                  <div className="text-[10px] text-slate-400">{wf.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* KEY PLATFORM FEATURES */}
        <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-16">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-xs uppercase tracking-wider text-teal-700 font-bold">
              Core Capabilities
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900">
              {isUrdu ? 'پلیٹ فارم کی اہم خصوصیات' : 'Purpose-Built for Frontline Pakistan'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Every capability is engineered to function independently without relying on continuous internet connectivity or unverified AI outputs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-xl bg-teal-50 border border-teal-200 text-teal-700 flex items-center justify-center">
                <WifiOff size={24} />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Offline-First Data Architecture</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                LHWs can register pregnancies, record ANC visits, and run screenings completely offline. Data queues safely in local storage and synchronizes automatically upon network reconnection.
              </p>
              <Link href="/technology" className="inline-flex items-center gap-1 text-xs font-bold text-teal-700 hover:text-teal-800">
                <span>View Architecture</span>
                <ArrowRight size={13} className="rtl:rotate-180" />
              </Link>
            </div>

            {/* Feature 2 */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-xl bg-red-50 border border-red-200 text-red-600 flex items-center justify-center">
                <Activity size={24} />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Deterministic Clinical Rule Engine</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Evaluates screening responses against version-controlled Pakistan National Maternal Guidelines. Instantly flags risk levels (LOW, REVIEW, HIGH) without AI hallucinations.
              </p>
              <Link href="/resources" className="inline-flex items-center gap-1 text-xs font-bold text-teal-700 hover:text-teal-800">
                <span>Explore Rules</span>
                <ArrowRight size={13} className="rtl:rotate-180" />
              </Link>
            </div>

            {/* Feature 3 */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-xl bg-purple-50 border border-purple-200 text-purple-700 flex items-center justify-center">
                <Bot size={24} />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Controlled Protocol AI Assistant</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                A strictly governed assistant that explains protocol guidelines, generates Urdu patient education messages, and summarizes visits while strictly refusing autonomous medical diagnoses or prescriptions.
              </p>
              <Link href="/ai-safety" className="inline-flex items-center gap-1 text-xs font-bold text-teal-700 hover:text-teal-800">
                <span>AI Safety Guardrails</span>
                <ArrowRight size={13} className="rtl:rotate-180" />
              </Link>
            </div>
          </div>
        </section>

        {/* PILOT PROGRAM & CTA BANNER */}
        <section className="bg-gradient-to-br from-teal-900 via-teal-800 to-slate-900 text-white py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto text-center space-y-6">
            <div className="inline-block bg-teal-700/60 border border-teal-500/40 text-teal-200 text-xs px-3 py-1 rounded-full font-semibold">
              District Pilot Program 2026-2027
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
              Ready to Modernize Frontline Healthcare in Your District?
            </h2>
            <p className="text-xs sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
              We partner with Provincial Health Departments (Punjab, Sindh, KP, Balochistan), NGOs, and Donors to conduct validated district pilots with end-to-end training and DHIS-2 interoperability.
            </p>
            <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/request-demo"
                className="px-8 py-3.5 bg-teal-400 hover:bg-teal-300 text-slate-950 font-bold text-sm rounded-xl shadow-lg transition-all hover:scale-105"
              >
                {t('requestDemo')}
              </Link>
              <Link
                href="/pilot"
                className="px-6 py-3.5 bg-slate-800 hover:bg-slate-700 text-white border border-slate-600 font-semibold text-sm rounded-xl transition-colors"
              >
                View 6-Month Pilot Roadmap
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
