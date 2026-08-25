'use client';

import React from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { useLanguage } from '@/context/LanguageContext';
import {
  Smartphone,
  BarChart3,
  Building2,
  Users,
  CheckCircle2,
  ArrowRight,


} from 'lucide-react';

export default function SolutionsPage() {
  const { isUrdu } = useLanguage();

  const solutions = [
    {
      title: 'For Lady Health Workers (LHWs)',
      titleUrdu: 'لیڈی ہیلتھ ورکرز کے لیے',
      href: '/for-lhws',
      icon: Smartphone,
      color: 'bg-teal-50 text-teal-700 border-teal-200',
      desc: 'Mobile-first, offline-capable toolkit designed for fast household data capture, danger-sign screening with large Yes/No buttons, and automated referral slips.',
      features: [
        '100% Offline operation with local auto-save',
        'Urdu language interface & RTL support',
        '7-step guided danger screening wizard',
        'Automated gestational age & EDD calculation',
      ],
    },
    {
      title: 'For Lady Health Supervisors (LHS)',
      titleUrdu: 'ہیلتھ سپروائزرز کے لیے',
      href: '/for-supervisors',
      icon: BarChart3,
      color: 'bg-blue-50 text-blue-700 border-blue-200',
      desc: 'District management portal giving real-time oversight of LHW household visit compliance, high-risk case triage, and referral loop closures.',
      features: [
        'Live high-risk triage emergency queue',
        'Tehsil & Union Council performance heatmaps',
        'Overdue ANC visit alerts & tracking',
        'One-click CSV & DHIS-2 compatible export',
      ],
    },
    {
      title: 'For Government Health Departments',
      titleUrdu: 'حکومت اور پالیسی سازوں کے لیے',
      href: '/for-government',
      icon: Building2,
      color: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      desc: 'Provincial and national health policy integration aligning with IRMNCH goals, maternal death surveillance, and healthcare facility resource planning.',
      features: [
        'Standardized national protocol rule versioning',
        'Enterprise RBAC and immutable audit logs',
        'Comprehensive EmONC facility capacity mapping',
        'District pilot deployment & training framework',
      ],
    },
    {
      title: 'For NGOs & Donor Programs',
      titleUrdu: 'این جی اوز اور بین الاقوامی ڈونرز کے لیے',
      href: '/for-ngos',
      icon: Users,
      color: 'bg-purple-50 text-purple-700 border-purple-200',
      desc: 'Impact-driven M&E reporting for donor-funded maternal health initiatives, providing verifiable evidence of ANC uptake and referral timeliness.',
      features: [
        'Evidence-based outcome measurement',
        'Synthetic and de-identified research datasets',
        'Custom grant indicator tracking (ANC4+ coverage)',
        'Scalable multi-district pilot infrastructure',
      ],
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs uppercase tracking-wider text-teal-700 font-bold">
            Tailored Ecosystem
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900">
            {isUrdu ? 'تمام اسٹیک ہولڈرز کے لیے حل' : 'Solutions Across the Health System'}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Maternal healthcare requires collaboration between field workers, clinical supervisors, provincial ministries, and international partners. Explore how our platform solves specific challenges for each role.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {solutions.map((sol, idx) => {
            const Icon = sol.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm hover:shadow-md transition-shadow space-y-6 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center border ${sol.color}`}>
                      <Icon size={24} />
                    </div>
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                      Module 0{idx + 1}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900">
                    {isUrdu ? sol.titleUrdu : sol.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {sol.desc}
                  </p>

                  <div className="pt-2 space-y-2">
                    {sol.features.map((f, fIdx) => (
                      <div key={fIdx} className="flex items-center gap-2 text-xs text-slate-700">
                        <CheckCircle2 size={14} className="text-teal-600 flex-shrink-0" />
                        <span>{f}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100">
                  <Link
                    href={sol.href}
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-teal-700 hover:text-teal-800 transition-colors"
                  >
                    <span>Read Full Stakeholder Breakdown</span>
                    <ArrowRight size={15} className="rtl:rotate-180" />
                  </Link>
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
