'use client';

import React from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { useLanguage } from '@/context/LanguageContext';
import { FileCheck, AlertTriangle } from 'lucide-react';

export default function TermsPage() {
  const { isUrdu } = useLanguage();

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />

      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-200 text-slate-800 text-xs font-semibold">
            <FileCheck size={13} />
            <span>Terms of Use & Clinical Disclaimer</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
            Terms of Use & Medical Governance
          </h1>
          <p className="text-xs text-slate-500">
            Version 1.0.4 • Applicable to Pilot Implementations and Demonstration Environments
          </p>
        </div>

        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm space-y-8 text-xs sm:text-sm text-slate-700 leading-relaxed">
          {/* Medical Safety Constraint */}
          <div className="bg-red-50 p-5 rounded-2xl border border-red-200 text-red-950 space-y-2">
            <div className="flex items-center gap-2 font-bold text-sm text-red-900">
              <AlertTriangle size={18} className="text-red-600" />
              <span>Mandatory Medical Safety & Non-Diagnostic Disclaimer</span>
            </div>
            <p className="text-xs leading-relaxed text-red-900">
              The LHW Digital Maternal & Child Health Platform is an operational decision-support and data capture toolkit for community health workers. It does NOT provide autonomous medical diagnoses, establish doctor-patient relationships, replace certified obstetricians, or prescribe pharmaceutical treatments. All emergency referrals must be confirmed by qualified medical officers at designated EmONC health facilities.
            </p>
          </div>

          <section className="space-y-3">
            <h2 className="text-base sm:text-lg font-bold text-slate-900">
              1. Authorized User Roles & Responsibilities
            </h2>
            <p>
              Users are granted access strictly according to their organizational roles (LHW, Lady Health Supervisor, Medical Officer, System Administrator). Users must maintain the confidentiality of patient communications and never share account credentials.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base sm:text-lg font-bold text-slate-900">
              2. Clinical Protocol Versioning & Governance
            </h2>
            <p>
              Only clinical rules approved by the designated Maternal & Child Health Advisory Committee may be loaded into the production screening engine. Unauthorized modification of rule parameters is prohibited and audited.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base sm:text-lg font-bold text-slate-900">
              3. Demonstration & Synthetic Data Environment
            </h2>
            <p>
              This online instance is deployed as an evaluation prototype. All health facility names, phone numbers, and patient demographics are synthetically generated and do not represent actual live clinical encounters.
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
