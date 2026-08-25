'use client';

import React from 'react';

import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { useLanguage } from '@/context/LanguageContext';
import {
  Cpu,
  Database,
  Smartphone,
  Server,
  Layers,
  Lock,

  RefreshCw,
  MessageSquare,

} from 'lucide-react';

export default function TechnologyPage() {
  const { isUrdu } = useLanguage();

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs uppercase tracking-wider text-teal-700 font-bold">
            Technical Architecture
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900">
            {isUrdu ? 'تکنیکی ڈھانچہ اور ٹیکنالوجی' : 'Robust, Offline-First Architecture'}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Designed to withstand low bandwidth, intermittent rural power, and harsh field environments through client-side persistence, deterministic rule evaluation, and secure encrypted APIs.
          </p>
        </div>

        {/* Visual Flow Diagram */}
        <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 border border-slate-800 space-y-8">
          <h2 className="text-xl sm:text-2xl font-bold text-center">
            System Dataflow & Component Architecture
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-slate-800/80 p-5 rounded-2xl border border-slate-700 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-teal-500/20 text-teal-300 flex items-center justify-center">
                <Smartphone size={20} />
              </div>
              <h3 className="font-bold text-sm text-white">1. LHW Client</h3>
              <p className="text-xs text-slate-400">
                PWA / Flutter Mobile client running local SQLite / IndexedDB. Zero network lag for field visits.
              </p>
            </div>

            <div className="bg-slate-800/80 p-5 rounded-2xl border border-slate-700 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-blue-500/20 text-blue-300 flex items-center justify-center">
                <RefreshCw size={20} />
              </div>
              <h3 className="font-bold text-sm text-white">2. Sync Engine</h3>
              <p className="text-xs text-slate-400">
                Bidirectional queued synchronizer with automatic conflict resolution and delta sync payloads.
              </p>
            </div>

            <div className="bg-slate-800/80 p-5 rounded-2xl border border-slate-700 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-purple-500/20 text-purple-300 flex items-center justify-center">
                <Cpu size={20} />
              </div>
              <h3 className="font-bold text-sm text-white">3. Rule Engine</h3>
              <p className="text-xs text-slate-400">
                Deterministic rule evaluator grounded in version-controlled national maternal health guidelines.
              </p>
            </div>

            <div className="bg-slate-800/80 p-5 rounded-2xl border border-slate-700 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-300 flex items-center justify-center">
                <Server size={20} />
              </div>
              <h3 className="font-bold text-sm text-white">4. Secure Backend</h3>
              <p className="text-xs text-slate-400">
                PostgreSQL database, REST APIs, role-based access control, and DHIS-2 data exports.
              </p>
            </div>
          </div>

          {/* Messaging Layer */}
          <div className="bg-slate-950/60 p-5 rounded-2xl border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <MessageSquare size={22} className="text-teal-400 flex-shrink-0" />
              <div>
                <div className="text-xs font-bold text-white">Multichannel Messaging Layer</div>
                <div className="text-[11px] text-slate-400">
                  Automated SMS, WhatsApp, and Voice IVR appointment reminders in Urdu and regional languages.
                </div>
              </div>
            </div>
            <span className="text-[10px] font-mono bg-teal-900/60 text-teal-300 px-3 py-1 rounded-full border border-teal-700 flex-shrink-0">
              MOCKED & TELCO-READY
            </span>
          </div>
        </div>

        {/* Technology Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <div className="w-10 h-10 rounded-xl bg-teal-50 border border-teal-200 text-teal-700 flex items-center justify-center">
              <Lock size={20} />
            </div>
            <h3 className="text-base font-bold text-slate-900">Security & Encryption</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              TLS 1.3 encryption in transit, AES-256 at rest, strict JWT session verification, and no client-side exposure of patient credentials.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200 text-blue-700 flex items-center justify-center">
              <Layers size={20} />
            </div>
            <h3 className="text-base font-bold text-slate-900">Modular Extensibility</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Phase-2 architecture ready for child growth monitoring (MUAC, weight-for-age) and expanded vaccination schedules without refactoring.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center">
              <Database size={20} />
            </div>
            <h3 className="text-base font-bold text-slate-900">Relational Integrity</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Fully indexed PostgreSQL schema linking Patient, Pregnancy, ANC visits, Danger Screenings, and Referrals with complete referential integrity.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
