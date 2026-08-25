'use client';

import React from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { useLanguage } from '@/context/LanguageContext';
import { ShieldCheck, Target, Users, } from 'lucide-react';

export default function AboutPage() {
  const { isUrdu } = useLanguage();

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs uppercase tracking-wider text-teal-700 font-bold">
            Mission & Vision
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900">
            {isUrdu ? 'ہمارا مشن: پاکستان کی فرنٹ لائن ہیلتھ کی ڈیجیٹلائزیشن' : 'Empowering Pakistan’s Frontline Health Workers'}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            The LHW Digital Maternal & Child Health Platform is built on a clear principle: Frontline health workers do not need more complex generic SaaS tools—they need a clinically grounded, reliable, offline-first digital workflow designed specifically for Pakistan’s healthcare reality.
          </p>
        </div>

        {/* Core Principles */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <div className="w-10 h-10 rounded-xl bg-teal-50 border border-teal-200 text-teal-700 flex items-center justify-center">
              <Target size={20} />
            </div>
            <h3 className="text-base font-bold text-slate-900">Workflow is the Product</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              We focus on digitizing the actual daily routine of Lady Health Workers: household visits, pregnancy registration, blood pressure checks, danger-sign screening, and referral loop closure.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200 text-blue-700 flex items-center justify-center">
              <ShieldCheck size={20} />
            </div>
            <h3 className="text-base font-bold text-slate-900">Clinical Safety First</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Technology should never hallucinate medical advice. Our platform utilizes deterministic, version-controlled clinical rules approved by national maternal health guidelines.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center">
              <Users size={20} />
            </div>
            <h3 className="text-base font-bold text-slate-900">Frontline Human Centricity</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Designed for low-end Android devices, intermittent connectivity, Urdu language literacy, and extreme field conditions across Pakistan’s 150+ districts.
            </p>
          </div>
        </div>

        {/* Stakeholder Commitment */}
        <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 border border-slate-800 space-y-6">
          <div className="max-w-3xl space-y-3">
            <span className="text-xs uppercase tracking-wider text-teal-400 font-bold">
              National Health Alignment
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold">
              Built in Harmony with Pakistan&apos;s IRMNCH & LHW Programs
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Our architecture is designed to integrate with the District Health Information System (DHIS-2), Primary & Secondary Healthcare Departments of Punjab, Sindh, Khyber Pakhtunkhwa, and Balochistan, and international development partners (UNICEF, WHO, UNFPA).
            </p>
          </div>

          <div className="pt-2 flex flex-wrap gap-4">
            <Link
              href="/for-government"
              className="px-5 py-2.5 bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs sm:text-sm rounded-xl transition-colors"
            >
              Government Integration Details
            </Link>
            <Link
              href="/pilot"
              className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-semibold text-xs sm:text-sm rounded-xl transition-colors"
            >
              Pilot Engagement Framework
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
