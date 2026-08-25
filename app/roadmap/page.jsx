'use client';

import React from 'react';

import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { useLanguage } from '@/context/LanguageContext';
import { CheckCircle2, } from 'lucide-react';

export default function RoadmapPage() {
  const { isUrdu } = useLanguage();

  const months = [
    {
      month: 'MONTH 1',
      title: 'Clinical Advisory & Requirements Mapping',
      items: [
        'Form National Maternal Clinical Advisory Committee',
        'Map Pakistan MoNHSRC & WHO guidelines into rule schemas',
        'Complete LHW field UX research across rural union councils',
        'Finalize bilingual (Urdu / English) clinical terminology glossary',
      ],
      status: 'COMPLETED',
    },
    {
      month: 'MONTH 2',
      title: 'Mobile Architecture & Offline Database',
      items: [
        'Build PWA & Flutter mobile foundation with SQLite persistence',
        'Implement pregnancy registration wizard with gestational age calculator',
        'Implement role-based authentication and secure session tokens',
        'Establish offline queuing and local data integrity models',
      ],
      status: 'COMPLETED',
    },
    {
      month: 'MONTH 3',
      title: 'Screening Engine & Sync Pipeline',
      items: [
        'Implement 7-step danger-sign screening wizard',
        'Integrate deterministic clinical rule engine (v1.0)',
        'Build background delta synchronizer with conflict resolution',
        'Deploy PostgreSQL backend with relational data integrity',
      ],
      status: 'CURRENT',
    },
    {
      month: 'MONTH 4',
      title: 'Messaging & Supervisor Triage Portal',
      items: [
        'Implement SMS and Voice/IVR notification dispatcher in Urdu',
        'Build Health Facility Directory (BHU, RHC, THQ, DHQ)',
        'Deploy Supervisor high-risk triage queue & referral tracker',
        'Conduct end-to-end penetration and security testing',
      ],
      status: 'UPCOMING',
    },
    {
      month: 'MONTH 5',
      title: 'District Pilot & Frontline Training',
      items: [
        'Deploy pilot in 5 selected Union Councils (50 LHWs, 5 Supervisors)',
        'Conduct in-person master trainer workshops with LHWs',
        'Monitor live synchronization health and data completeness',
        'Iterate on frontline UX feedback and low-bandwidth optimizations',
      ],
      status: 'UPCOMING',
    },
    {
      month: 'MONTH 6',
      title: 'Evaluation & National Scale Package',
      items: [
        'Synthesize pilot outcome indicators (ANC 4+ rate, referral delay)',
        'Publish verified impact report and clinical safety audit',
        'Present grant and procurement package to Provincial Health Secretariats',
        'Transition Phase 2: Child nutrition & expanded growth monitoring',
      ],
      status: 'UPCOMING',
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs uppercase tracking-wider text-teal-700 font-bold">
            6-Month Strategic Plan
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900">
            {isUrdu ? 'پروڈکٹ روڈ میپ' : 'Platform Engineering & Deployment Roadmap'}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Follow our verified 6-month product journey from clinical advisory to mobile architecture, offline sync, district deployment, and provincial scaling.
          </p>
        </div>

        {/* Roadmap Timeline */}
        <div className="space-y-6 max-w-4xl mx-auto">
          {months.map((m, idx) => (
            <div
              key={idx}
              className={`p-6 sm:p-8 rounded-3xl border transition-all ${
                m.status === 'COMPLETED'
                  ? 'bg-white border-emerald-200 shadow-sm'
                  : m.status === 'CURRENT'
                  ? 'bg-teal-50/70 border-teal-300 shadow-md ring-2 ring-teal-600/20'
                  : 'bg-white border-slate-200'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className="font-mono text-xs font-bold text-teal-800 bg-teal-100/70 px-3 py-1 rounded-full">
                  {m.month}
                </span>
                <span
                  className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                    m.status === 'COMPLETED'
                      ? 'bg-emerald-100 text-emerald-800'
                      : m.status === 'CURRENT'
                      ? 'bg-teal-600 text-white animate-pulse'
                      : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {m.status}
                </span>
              </div>

              <h3 className="text-lg font-bold text-slate-900 mb-3">{m.title}</h3>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-600">
                {m.items.map((it, iIdx) => (
                  <li key={iIdx} className="flex items-start gap-2">
                    <CheckCircle2
                      size={14}
                      className={`flex-shrink-0 mt-0.5 ${
                        m.status === 'COMPLETED' ? 'text-emerald-600' : 'text-teal-600'
                      }`}
                    />
                    <span>{it}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
