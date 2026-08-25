'use client';

import React from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { useLanguage } from '@/context/LanguageContext';
import {

  WifiOff,
  Languages,

  AlertTriangle,
  ArrowRight,

  BatteryCharging,
} from 'lucide-react';

export default function ForLHWsPage() {
  const { isUrdu } = useLanguage();

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs uppercase tracking-wider text-teal-700 font-bold">
            Frontline Field Experience
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900">
            {isUrdu ? 'لیڈی ہیلتھ ورکرز (LHWs) کے لیے ڈیزائن' : 'Built for the Reality of Pakistan’s Frontline Workers'}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Lady Health Workers serve in challenging environments—rural terrain, limited digital literacy, low battery life, and intermittent 2G/3G mobile signals. We built the field toolkit specifically for these conditions.
          </p>
        </div>

        {/* 4 Feature Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <div className="w-10 h-10 rounded-xl bg-teal-50 border border-teal-200 text-teal-700 flex items-center justify-center">
              <WifiOff size={20} />
            </div>
            <h3 className="text-base font-bold text-slate-900">100% Offline Data Entry</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Never worry about lost internet. All registrations, visits, and screening records are saved locally and synced in the background.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <div className="w-10 h-10 rounded-xl bg-purple-50 border border-purple-200 text-purple-700 flex items-center justify-center">
              <Languages size={20} />
            </div>
            <h3 className="text-base font-bold text-slate-900">Native Urdu & Voice Ready</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Full RTL Urdu text layout with familiar terminology approved by maternal health trainers for frictionless understanding.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <div className="w-10 h-10 rounded-xl bg-red-50 border border-red-200 text-red-600 flex items-center justify-center">
              <AlertTriangle size={20} />
            </div>
            <h3 className="text-base font-bold text-slate-900">Big Yes/No Touch Controls</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              No complicated text fields during clinical screening. Large buttons for quick, error-free danger-sign checklist completion.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center">
              <BatteryCharging size={20} />
            </div>
            <h3 className="text-base font-bold text-slate-900">Battery & Data Efficient</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Ultra-lightweight footprint optimized for affordable Android smartphones with minimal battery drain during door-to-door rounds.
            </p>
          </div>
        </div>

        {/* CTA banner */}
        <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 border border-slate-800 text-center space-y-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold">
            Experience the LHW Mobile Flow Firsthand
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto">
            Test the live simulator right in your browser—register a mother, record blood pressure, and view the automated referral slip.
          </p>
          <div className="pt-2">
            <Link
              href="/app/lhw/dashboard"
              className="inline-flex items-center gap-2 px-6 py-3 bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs sm:text-sm rounded-xl shadow-lg transition-colors"
            >
              <span>Open LHW Field App Demo</span>
              <ArrowRight size={15} className="rtl:rotate-180" />
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
