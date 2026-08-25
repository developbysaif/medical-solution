'use client';

import React from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { useLanguage } from '@/context/LanguageContext';
import { ShieldCheck, Lock, Database, UserCheck, EyeOff, FileText } from 'lucide-react';

export default function PrivacyPage() {
  const { isUrdu } = useLanguage();

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />

      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-100 text-teal-800 text-xs font-semibold">
            <Lock size={13} />
            <span>Data Governance & Ethics</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
            Privacy, Patient Confidentiality & Data Security
          </h1>
          <p className="text-xs text-slate-500">
            Last Updated: August 2026 • Designed in accordance with Pakistan Digital Health & Bioethics Principles
          </p>
        </div>

        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm space-y-8 text-xs sm:text-sm text-slate-700 leading-relaxed">
          {/* Section 1 */}
          <section className="space-y-3">
            <h2 className="text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2">
              <ShieldCheck size={20} className="text-teal-700" />
              <span>1. Ethical Positioning & Regulatory Framework</span>
            </h2>
            <p>
              This platform is designed with privacy and security principles in mind. We do not make sweeping claims of blanket compliance with every jurisdiction; rather, we strictly implement core international and national data protection tenets: explicit informed consent, data minimization, end-to-end encryption, role-based access control, and complete audit logging.
            </p>
          </section>

          {/* Section 2 */}
          <section className="space-y-3">
            <h2 className="text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2">
              <Database size={20} className="text-teal-700" />
              <span>2. Data Minimization & Patient Identifiers</span>
            </h2>
            <p>
              Frontline Lady Health Workers collect only the data strictly necessary for maternal danger screening and emergency obstetric referral (e.g., LMP, parity, vitals, contact phone, and danger symptoms). Personally identifiable health data is partitioned and restricted to authorized local care providers.
            </p>
          </section>

          {/* Section 3 */}
          <section className="space-y-3">
            <h2 className="text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2">
              <EyeOff size={20} className="text-teal-700" />
              <span>3. De-Identification in Analytics & Research</span>
            </h2>
            <p>
              District, provincial, and donor analytical dashboards operate exclusively on de-identified, aggregated indicators (e.g., percentage of high-risk flags in Tehsil X, median referral delays). Patient names, national IDs (CNIC), and exact residential addresses are never exposed in public or macro analytical views.
            </p>
          </section>

          {/* Section 4 */}
          <section className="space-y-3">
            <h2 className="text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2">
              <Lock size={20} className="text-teal-700" />
              <span>4. Technical Security & Encryption Architecture</span>
            </h2>
            <p>
              • <strong>In Transit:</strong> All communication between mobile PWA clients and backend servers utilizes Transport Layer Security (TLS 1.3).<br />
              • <strong>At Rest:</strong> Sensitive database entities are encrypted using standard AES-256 algorithms.<br />
              • <strong>Offline Storage:</strong> Local device queues are partitioned and safeguarded against unauthorized extraction.
            </p>
          </section>

          {/* Section 5 */}
          <section className="space-y-3">
            <h2 className="text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2">
              <UserCheck size={20} className="text-teal-700" />
              <span>5. Role-Based Access Control (RBAC) & Audit Trails</span>
            </h2>
            <p>
              Every access attempt, record creation, rule evaluation, and referral status change produces an immutable audit event recording user ID, timestamp, and action description. LHWs can only access mothers within their assigned catchment area.
            </p>
          </section>

          {/* Section 6 */}
          <section className="space-y-3">
            <h2 className="text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2">
              <FileText size={20} className="text-teal-700" />
              <span>6. Prototype & Synthetic Data Disclosure</span>
            </h2>
            <p className="bg-amber-50 p-4 rounded-xl border border-amber-200 text-amber-900">
              <strong>Notice:</strong> All patient profiles, names, phone numbers, and facilities presented in this live demonstration environment are 100% synthetic generated data for software testing, interface evaluation, and training. No real patient data has been processed or stored.
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
