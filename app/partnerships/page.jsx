'use client';

import React from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { useLanguage } from '@/context/LanguageContext';
import {




  Handshake,
  ArrowRight,

} from 'lucide-react';

export default function PartnershipsPage() {
  const { isUrdu } = useLanguage();

  const partnerTypes = [
    {
      title: 'Provincial Health Departments',
      titleUrdu: 'صوبائی محکمہ صحت',
      desc: 'Deploy district pilots, align clinical rule versions with provincial IRMNCH programs, and train Lady Health Supervisors.',
      cta: 'Initiate Government MoUs',
    },
    {
      title: 'International NGOs & Donors',
      titleUrdu: 'بین الاقوامی ڈونرز و این جی اوز',
      desc: 'Integrate the platform into maternal health grants, monitor verifiable indicators, and expand evidence-based care.',
      cta: 'Discuss Grant Integration',
    },
    {
      title: 'Teaching Hospitals & EmONC Facilities',
      titleUrdu: 'ہسپتال اور ایمرجنسی سنٹرز',
      desc: 'Connect DHQ and THQ obstetric triage desks with frontline LHW community referral alerts.',
      cta: 'Join Referral Network',
    },
    {
      title: 'Telecom & CSR Programs',
      titleUrdu: 'ٹیلی کام و ڈیجیٹل شراکت دار',
      desc: 'Provide zero-rated mobile data packages and SMS/IVR bundles for Lady Health Workers in remote union councils.',
      cta: 'Explore CSR Synergies',
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs uppercase tracking-wider text-teal-700 font-bold">
            Collaborative Ecosystem
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900">
            {isUrdu ? 'ہمارے ساتھ شراکت داری کریں' : 'Partner with Pakistan’s MCH Initiative'}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Maternal mortality reduction requires systemic alignment across government health programs, civil society, hospital networks, and international development funders.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {partnerTypes.map((p, idx) => (
            <div
              key={idx}
              className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm hover:shadow-md transition-shadow space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center font-bold">
                  <Handshake size={20} />
                </div>
                <h3 className="text-lg font-bold text-slate-900">
                  {isUrdu ? p.titleUrdu : p.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">{p.desc}</p>
              </div>

              <div className="pt-4 border-t border-slate-100">
                <Link
                  href="/request-demo"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-700 hover:text-teal-800"
                >
                  <span>{p.cta}</span>
                  <ArrowRight size={14} className="rtl:rotate-180" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
