'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { useLanguage } from '@/context/LanguageContext';
import {
  Rocket,
  CheckCircle2,





  ShieldCheck,
} from 'lucide-react';

export default function RequestDemoPage() {
  const { isUrdu, t } = useLanguage();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs uppercase tracking-wider text-teal-700 font-bold">
            Pilot Initiation
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900">
            {isUrdu ? 'ڈسٹرکٹ پائلٹ کی درخواست کریں' : 'Request a District Health Pilot'}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Partner with us to deploy the LHW Digital Maternal & Child Health Platform across your district or program catchment area.
          </p>
        </div>

        <div className="max-w-3xl mx-auto bg-white p-6 sm:p-10 rounded-3xl border border-slate-200 shadow-md">
          {submitted ? (
            <div className="text-center py-12 space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-inner">
                <CheckCircle2 size={36} />
              </div>
              <h3 className="text-xl font-bold text-slate-900">
                Pilot Request Submitted Successfully
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto leading-relaxed">
                Thank you for your interest. A senior health-tech architect will review your district parameters and contact you to schedule an initial clinical & technical briefing.
              </p>
              <div className="pt-4 flex justify-center gap-3">
                <Link
                  href="/app/lhw/dashboard"
                  className="px-5 py-2.5 bg-teal-700 hover:bg-teal-800 text-white rounded-xl text-xs sm:text-sm font-bold transition-colors"
                >
                  Explore Interactive App Demo
                </Link>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="border-b border-slate-100 pb-4">
                <h3 className="text-base font-bold text-slate-900">
                  1. Contact & Institutional Details
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Representative Name
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="e.g. Dr. Ayesha Malik"
                    className="w-full px-3 py-2.5 border rounded-xl text-sm focus:ring-2 focus:ring-teal-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Official Designation
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="e.g. District Health Officer (DHO) / M&E Lead"
                    className="w-full px-3 py-2.5 border rounded-xl text-sm focus:ring-2 focus:ring-teal-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Work Email
                  </label>
                  <input
                    required
                    type="email"
                    placeholder="ayesha@health.punjab.gov.pk"
                    className="w-full px-3 py-2.5 border rounded-xl text-sm focus:ring-2 focus:ring-teal-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Phone / WhatsApp Number
                  </label>
                  <input
                    required
                    type="tel"
                    placeholder="+92-300-1234567"
                    className="w-full px-3 py-2.5 border rounded-xl text-sm focus:ring-2 focus:ring-teal-600"
                  />
                </div>
              </div>

              <div className="border-b border-slate-100 pb-4 pt-2">
                <h3 className="text-base font-bold text-slate-900">
                  2. Proposed Pilot Scope
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Target Province / Region
                  </label>
                  <select className="w-full px-3 py-2.5 border rounded-xl text-sm focus:ring-2 focus:ring-teal-600 bg-white">
                    <option>Punjab</option>
                    <option>Sindh</option>
                    <option>Khyber Pakhtunkhwa (KP)</option>
                    <option>Balochistan</option>
                    <option>Islamabad Capital Territory</option>
                    <option>Gilgit-Baltistan / AJK</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Target District
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="e.g. Rawalpindi / Faisalabad / Swat"
                    className="w-full px-3 py-2.5 border rounded-xl text-sm focus:ring-2 focus:ring-teal-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Estimated LHWs in Pilot
                  </label>
                  <select className="w-full px-3 py-2.5 border rounded-xl text-sm focus:ring-2 focus:ring-teal-600 bg-white">
                    <option>25 - 50 LHWs (Single Tehsil / Cluster)</option>
                    <option>50 - 150 LHWs (Sub-District)</option>
                    <option>150 - 500 LHWs (Full District)</option>
                    <option>500+ LHWs (Multi-District)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Primary Funder / Partner
                  </label>
                  <select className="w-full px-3 py-2.5 border rounded-xl text-sm focus:ring-2 focus:ring-teal-600 bg-white">
                    <option>Provincial Health Department (Govt)</option>
                    <option>International NGO / Donor Grant</option>
                    <option>Hospital Trust / Foundation</option>
                    <option>CSR / Telecom Partner</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Additional Program Context or Objectives
                </label>
                <textarea
                  rows={3}
                  placeholder="Share details on current maternal mortality challenges, existing LHW devices, or grant timelines..."
                  className="w-full px-3 py-2 border rounded-xl text-sm focus:ring-2 focus:ring-teal-600"
                />
              </div>

              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-[11px] text-slate-500 flex items-start gap-2">
                <ShieldCheck size={16} className="text-teal-700 flex-shrink-0 mt-0.5" />
                <span>
                  All pilot applications are handled confidentially under government data governance standards. Submitting this request does not constitute a commercial commitment.
                </span>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-teal-700 hover:bg-teal-800 text-white font-bold text-sm rounded-xl shadow-lg transition-all hover:scale-[1.01] flex items-center justify-center gap-2"
              >
                <Rocket size={17} />
                <span>Submit Pilot Application</span>
              </button>
            </form>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
