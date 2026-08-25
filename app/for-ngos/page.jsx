'use client';

import React from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { useLanguage } from '@/context/LanguageContext';
import {

  Award,
  BarChart2,
  Globe2,


  ArrowRight,
} from 'lucide-react';

export default function ForNGOsPage() {
  const { isUrdu } = useLanguage();

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs uppercase tracking-wider text-teal-700 font-bold">
            Development Partners & Donors
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900">
            {isUrdu ? 'این جی اوز اور بین الاقوامی فنڈنگ اداروں کے لیے' : 'Verifiable Evidence for Maternal & Child Health Grants'}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            International development organizations and donor agencies (UNICEF, WHO, Gates Foundation, FCDO, USAID) need rigorous, tamper-proof tracking of frontline health outcomes. We replace unverified surveys with live operational telemetry.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <div className="w-10 h-10 rounded-xl bg-purple-50 border border-purple-200 text-purple-700 flex items-center justify-center">
              <BarChart2 size={20} />
            </div>
            <h3 className="text-base font-bold text-slate-900">Granular M&E Indicators</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Track key donor KPIs including ANC 4+ completion rate, danger-sign screening coverage %, and median referral transfer delays by Tehsil.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <div className="w-10 h-10 rounded-xl bg-teal-50 border border-teal-200 text-teal-700 flex items-center justify-center">
              <Award size={20} />
            </div>
            <h3 className="text-base font-bold text-slate-900">Grant Impact Measurement</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Generate standardized pilot impact reports and audit-ready data packages for quarterly donor evaluations and peer-reviewed research.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200 text-blue-700 flex items-center justify-center">
              <Globe2 size={20} />
            </div>
            <h3 className="text-base font-bold text-slate-900">Multi-District Scalability</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Quickly scale interventions from a single pilot Union Council to entire rural divisions with centralized clinical rule management.
            </p>
          </div>
        </div>

        <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 border border-slate-800 text-center space-y-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold">
            Partner With Us on Maternal Health Grants
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto">
            Discuss grant proposal integration, budget frameworks, and joint pilot execution with our technical team.
          </p>
          <div className="pt-2">
            <Link
              href="/partnerships"
              className="inline-flex items-center gap-2 px-6 py-3 bg-purple-500 hover:bg-purple-400 text-slate-950 font-bold text-xs sm:text-sm rounded-xl shadow-lg transition-colors"
            >
              <span>Explore Partnership Opportunities</span>
              <ArrowRight size={15} className="rtl:rotate-180" />
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
