'use client';

import React from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import {
  HeartPulse,
  ShieldCheck,

  Phone,
  Mail,
  MapPin,
  FileText,
  Lock,

} from 'lucide-react';

export const Footer = () => {
  const { t, isUrdu } = useLanguage();

  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800">
      {/* Top Banner */}
      <div className="border-b border-slate-800 py-10 bg-slate-950/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-teal-600/20 border border-teal-500/30 flex items-center justify-center text-teal-400">
              <HeartPulse size={26} />
            </div>
            <div>
              <h3 className="text-white text-base sm:text-lg font-bold">
                {isUrdu ? 'پاکستان کے زچہ و بچہ ہیلتھ پروگرام کا ڈیجیٹل شراکت دار' : 'Partnering for Maternal & Child Health in Pakistan'}
              </h3>
              <p className="text-xs sm:text-sm text-slate-400">
                {isUrdu
                  ? 'حمل کے اندراج سے لے کر خطرات کی نشاندہی، ہسپتال ریفرل اور فالو اپ تک — ایک مربوط نظام'
                  : 'From pregnancy registration to risk detection, emergency referral, and follow-up — one unified workflow.'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 flex-shrink-0">
            <Link
              href="/pilot"
              className="px-4 py-2 rounded-lg bg-teal-600 hover:bg-teal-500 text-white text-xs sm:text-sm font-semibold transition-colors"
            >
              {isUrdu ? 'ڈسٹرکٹ پائلٹ کا جائزہ لیں' : 'Explore District Pilot'}
            </Link>
            <Link
              href="/request-demo"
              className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs sm:text-sm font-medium transition-colors"
            >
              {t('requestDemo')}
            </Link>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          {/* Brand Col */}
          <div className="col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-teal-600 flex items-center justify-center text-white font-bold">
                <HeartPulse size={18} />
              </div>
              <span className="font-bold text-white text-base">LHW Health Pakistan</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              An offline-first digital maternal & child health toolkit designed specifically for Lady Health Workers (LHWs), Community Midwives, and District Health Programs across Pakistan.
            </p>
            <div className="space-y-1.5 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <MapPin size={14} className="text-teal-400" />
                <span>Islamabad & Provincial Health Hubs, Pakistan</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={14} className="text-teal-400" />
                <span>pilot@lhw-health.pk</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={14} className="text-teal-400" />
                <span>+92-51-9200000 (GovTech Advisory)</span>
              </div>
            </div>
          </div>

          {/* Solutions Col */}
          <div>
            <h4 className="text-white text-xs uppercase tracking-wider font-semibold mb-3">
              Stakeholders
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <Link href="/for-lhws" className="hover:text-teal-300 transition-colors">
                  {t('forLHWs')}
                </Link>
              </li>
              <li>
                <Link href="/for-supervisors" className="hover:text-teal-300 transition-colors">
                  {t('forSupervisors')}
                </Link>
              </li>
              <li>
                <Link href="/for-government" className="hover:text-teal-300 transition-colors">
                  {t('forGovernment')}
                </Link>
              </li>
              <li>
                <Link href="/for-ngos" className="hover:text-teal-300 transition-colors">
                  {t('forNGOs')}
                </Link>
              </li>
              <li>
                <Link href="/solutions" className="hover:text-teal-300 transition-colors">
                  Complete Solution Map
                </Link>
              </li>
            </ul>
          </div>

          {/* Product & Governance */}
          <div>
            <h4 className="text-white text-xs uppercase tracking-wider font-semibold mb-3">
              Platform & Safety
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <Link href="/technology" className="hover:text-teal-300 transition-colors">
                  Offline-First Architecture
                </Link>
              </li>
              <li>
                <Link href="/ai-safety" className="hover:text-teal-300 transition-colors">
                  Controlled AI Safety
                </Link>
              </li>
              <li>
                <Link href="/resources" className="hover:text-teal-300 transition-colors">
                  Clinical Protocols
                </Link>
              </li>
              <li>
                <Link href="/roadmap" className="hover:text-teal-300 transition-colors">
                  6-Month Roadmap
                </Link>
              </li>
              <li>
                <Link href="/impact" className="hover:text-teal-300 transition-colors">
                  Impact Framework
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal & Governance */}
          <div>
            <h4 className="text-white text-xs uppercase tracking-wider font-semibold mb-3">
              Governance
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <Link href="/privacy" className="hover:text-teal-300 transition-colors flex items-center gap-1">
                  <Lock size={12} />
                  <span>Privacy & Data Policy</span>
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-teal-300 transition-colors flex items-center gap-1">
                  <FileText size={12} />
                  <span>Terms & Disclaimer</span>
                </Link>
              </li>
              <li>
                <Link href="/partnerships" className="hover:text-teal-300 transition-colors">
                  Partner with Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-teal-300 transition-colors">
                  Contact Support
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Medical Safety Disclaimer Notice */}
        <div className="mt-10 pt-6 border-t border-slate-800/80 bg-slate-950/60 p-4 rounded-xl text-[11px] text-slate-400 leading-relaxed">
          <div className="flex items-start gap-2.5">
            <ShieldCheck size={18} className="text-teal-400 flex-shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold text-slate-200">Clinical Decision Support Notice: </span>
              This digital health platform is designed strictly as a workflow, data capture, and risk-stratification toolkit for Lady Health Workers and health supervisors according to approved Pakistan Ministry of National Health Services protocols. It does not replace qualified physicians, provide autonomous medical diagnoses, or prescribe treatments. All statistics and facility data in this prototype environment are synthetic for demonstration and training.
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="mt-6 pt-4 border-t border-slate-800/50 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-2">
          <div>
            © {new Date().getFullYear()} LHW Digital Maternal & Child Health Toolkit. Developed for Pakistan's Frontline Healthcare.
          </div>
          <div className="flex items-center gap-4">
            <span className="text-slate-400">English / اردو Supported</span>
            <span>•</span>
            <Link href="/privacy" className="hover:underline">Privacy</Link>
            <span>•</span>
            <Link href="/terms" className="hover:underline">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
