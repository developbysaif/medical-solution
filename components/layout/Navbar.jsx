'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLanguage } from '@/context/LanguageContext';
import { LanguageToggle } from '../ui/LanguageToggle';
import {
  HeartPulse,
  Menu,
  X,
  ChevronDown,
  Smartphone,
  BarChart3,
  Building2,
  Users,
  ShieldCheck,
  Cpu,
  Layers,
  ArrowUpRight,
} from 'lucide-react';

export const Navbar = () => {
  const { t, isUrdu } = useLanguage();
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [solutionsDropdown, setSolutionsDropdown] = useState(false);
  const [moreDropdown, setMoreDropdown] = useState(false);

  const solRef = useRef(null);
  const moreRef = useRef(null);

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (solRef.current && !solRef.current.contains(e.target)) {
        setSolutionsDropdown(false);
      }
      if (moreRef.current && !moreRef.current.contains(e.target)) {
        setMoreDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const solutionLinks = [
    { href: '/for-lhws', label: t('forLHWs') || 'For Lady Health Workers', icon: Smartphone, desc: 'Offline-first field toolkit with simple danger-sign screening' },
    { href: '/for-supervisors', label: t('forSupervisors') || 'For Lady Health Supervisors', icon: BarChart3, desc: 'District oversight, LHS tracking & high-risk emergency queue' },
    { href: '/for-government', label: t('forGovernment') || 'For Health Departments', icon: Building2, desc: 'Provincial DHIS-2 alignment, pilot telemetry & health policy' },
    { href: '/for-ngos', label: t('forNGOs') || 'For Donors & NGOs', icon: Users, desc: 'Evidence generation, maternal mortality reduction & reporting' },
  ];

  const moreLinks = [
    { href: '/technology', label: t('technology') || 'Technology Stack', icon: Cpu, desc: 'Offline-first SQLite sync & deterministic rule engine' },
    { href: '/ai-safety', label: t('aiSafety') || 'AI Clinical Safety', icon: ShieldCheck, desc: 'Non-diagnostic assistant with strict protocol guardrails' },
    { href: '/resources', label: t('resources') || 'Knowledge Resources', icon: Layers, desc: 'MoNHSRC clinical guidelines & WHO training manuals' },
    { href: '/partnerships', label: t('partnerships') || 'Partnerships', icon: Users, desc: 'Scaling with provincial health directorates and NGOs' },
    { href: '/roadmap', label: t('roadmap') || 'Product Roadmap', icon: ArrowUpRight, desc: 'Phase 1-3 rollouts: Postnatal, Newborn, and USSD' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
      {/* Top Banner Notice */}
      <div className="bg-teal-900 text-teal-100 text-[11px] py-1 px-4 text-center border-b border-teal-800 flex items-center justify-center gap-2">
        <span className="bg-teal-700 text-teal-100 font-bold px-2 py-0.5 rounded text-[10px] tracking-wide uppercase">
          Pakistan Health-Tech
        </span>
        <span className="truncate">
          {isUrdu
            ? 'ایل ایچ ڈبلیو ڈیجیٹل ایم سی ایچ ٹول کٹ — قومی پروٹوکول پر مبنی زچہ و بچہ ہیلتھ ورک فلو'
            : 'LHW Digital Maternal & Child Health Toolkit — Frontline Care Workflow for Pakistan'}
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-18">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-2.5 group flex-shrink-0">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-teal-600 to-teal-800 flex items-center justify-center text-white shadow-md shadow-teal-700/20 group-hover:scale-105 transition-transform flex-shrink-0">
              <HeartPulse size={20} className="text-teal-100" />
            </div>
            <div className="flex flex-col">
              <div className="font-extrabold text-slate-900 text-base sm:text-lg tracking-tight leading-none group-hover:text-teal-700 transition-colors whitespace-nowrap">
                LHW Health<span className="text-teal-600">.pk</span>
              </div>
              <div className="text-[10px] font-medium text-slate-500 tracking-tight leading-tight mt-0.5 whitespace-nowrap">
                {isUrdu ? 'قومی زچہ و بچہ ڈیجیٹل پلیٹ فارم' : 'Maternal & Child Health'}
              </div>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-1.5 text-xs xl:text-[13px] font-medium">
            <Link
              href="/"
              className={`px-2.5 py-1.5 rounded-lg whitespace-nowrap transition-colors ${
                pathname === '/'
                  ? 'text-teal-800 bg-teal-50 font-bold'
                  : 'text-slate-600 hover:text-teal-700 hover:bg-slate-50'
              }`}
            >
              {t('home') || 'Home'}
            </Link>

            <Link
              href="/how-it-works"
              className={`px-2.5 py-1.5 rounded-lg whitespace-nowrap transition-colors ${
                pathname === '/how-it-works'
                  ? 'text-teal-800 bg-teal-50 font-bold'
                  : 'text-slate-600 hover:text-teal-700 hover:bg-slate-50'
              }`}
            >
              {t('howItWorks') || 'How It Works'}
            </Link>

            {/* Solutions Dropdown */}
            <div
              ref={solRef}
              className="relative"
              onMouseEnter={() => setSolutionsDropdown(true)}
              onMouseLeave={() => setSolutionsDropdown(false)}
            >
              <button
                onClick={() => setSolutionsDropdown(!solutionsDropdown)}
                className={`px-2.5 py-1.5 rounded-lg whitespace-nowrap transition-colors inline-flex items-center gap-1 ${
                  pathname.startsWith('/for-') || pathname === '/solutions'
                    ? 'text-teal-800 bg-teal-50 font-bold'
                    : 'text-slate-600 hover:text-teal-700 hover:bg-slate-50'
                }`}
              >
                <span>{t('solutions') || 'Solutions'}</span>
                <ChevronDown size={13} className={`text-slate-400 transition-transform ${solutionsDropdown ? 'rotate-180' : ''}`} />
              </button>

              {solutionsDropdown && (
                <div className="absolute top-full left-0 w-80 bg-white rounded-2xl shadow-xl border border-slate-200 p-2 z-50 animate-in fade-in slide-in-from-top-1 duration-150">
                  <div className="text-[10px] uppercase tracking-wider text-slate-400 font-bold px-3 py-1 mb-1">
                    Stakeholder Solutions
                  </div>
                  {solutionLinks.map((sol) => {
                    const Icon = sol.icon;
                    return (
                      <Link
                        key={sol.href}
                        href={sol.href}
                        onClick={() => setSolutionsDropdown(false)}
                        className="flex items-start gap-2.5 p-2.5 rounded-xl hover:bg-teal-50/80 transition-colors group"
                      >
                        <div className="w-7 h-7 rounded-lg bg-teal-100/70 text-teal-700 flex items-center justify-center flex-shrink-0 group-hover:bg-teal-600 group-hover:text-white transition-colors">
                          <Icon size={14} />
                        </div>
                        <div>
                          <div className="text-xs font-bold text-slate-900 group-hover:text-teal-800 leading-snug">
                            {sol.label}
                          </div>
                          <div className="text-[11px] text-slate-500 leading-tight">
                            {sol.desc}
                          </div>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>

            <Link
              href="/impact"
              className={`px-2.5 py-1.5 rounded-lg whitespace-nowrap transition-colors ${
                pathname === '/impact'
                  ? 'text-teal-800 bg-teal-50 font-bold'
                  : 'text-slate-600 hover:text-teal-700 hover:bg-slate-50'
              }`}
            >
              {t('impact') || 'Impact'}
            </Link>

            <Link
              href="/pilot"
              className={`px-2.5 py-1.5 rounded-lg whitespace-nowrap transition-colors ${
                pathname === '/pilot'
                  ? 'text-teal-800 bg-teal-50 font-bold'
                  : 'text-slate-600 hover:text-teal-700 hover:bg-slate-50'
              }`}
            >
              {t('pilot') || 'Pilot Program'}
            </Link>

            {/* Platform / More Dropdown */}
            <div
              ref={moreRef}
              className="relative"
              onMouseEnter={() => setMoreDropdown(true)}
              onMouseLeave={() => setMoreDropdown(false)}
            >
              <button
                onClick={() => setMoreDropdown(!moreDropdown)}
                className={`px-2.5 py-1.5 rounded-lg whitespace-nowrap transition-colors inline-flex items-center gap-1 ${
                  ['/technology', '/ai-safety', '/resources', '/partnerships', '/roadmap'].includes(pathname)
                    ? 'text-teal-800 bg-teal-50 font-bold'
                    : 'text-slate-600 hover:text-teal-700 hover:bg-slate-50'
                }`}
              >
                <span>Platform</span>
                <ChevronDown size={13} className={`text-slate-400 transition-transform ${moreDropdown ? 'rotate-180' : ''}`} />
              </button>

              {moreDropdown && (
                <div className="absolute top-full left-0 w-80 bg-white rounded-2xl shadow-xl border border-slate-200 p-2 z-50 animate-in fade-in slide-in-from-top-1 duration-150">
                  <div className="text-[10px] uppercase tracking-wider text-slate-400 font-bold px-3 py-1 mb-1">
                    Platform Deep Dives
                  </div>
                  {moreLinks.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMoreDropdown(false)}
                        className="flex items-start gap-2.5 p-2 rounded-xl hover:bg-teal-50/80 transition-colors group"
                      >
                        <div className="w-7 h-7 rounded-lg bg-teal-100/70 text-teal-700 flex items-center justify-center flex-shrink-0 group-hover:bg-teal-600 group-hover:text-white transition-colors">
                          <Icon size={14} />
                        </div>
                        <div>
                          <div className="text-xs font-bold text-slate-900 group-hover:text-teal-800">
                            {item.label}
                          </div>
                          <div className="text-[11px] text-slate-500 leading-tight">
                            {item.desc}
                          </div>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          </nav>

          {/* Right Header Action Buttons */}
          <div className="hidden md:flex items-center gap-2 flex-shrink-0">
            <LanguageToggle size="sm" />

            <Link
              href="/app/lhw/dashboard"
              className="px-3 py-1.5 rounded-lg text-xs font-bold text-teal-800 bg-teal-50 hover:bg-teal-100 border border-teal-200 transition-colors whitespace-nowrap flex items-center gap-1.5 shadow-sm"
            >
              <Smartphone size={13} className="text-teal-700" />
              <span>{isUrdu ? 'ایپ ڈیمو' : 'Live App Demo'}</span>
            </Link>

            <Link
              href="/request-demo"
              className="px-3.5 py-1.5 rounded-lg text-xs font-bold bg-teal-700 hover:bg-teal-800 text-white shadow-sm transition-all hover:scale-[1.02] whitespace-nowrap"
            >
              {t('requestDemo') || 'Request Pilot'}
            </Link>
          </div>

          {/* Mobile Hamburger & Language */}
          <div className="flex md:hidden items-center gap-1.5">
            <LanguageToggle size="sm" />
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 rounded-lg text-slate-700 hover:bg-slate-100 border border-slate-200"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-6 space-y-2 shadow-xl animate-in slide-in-from-top-2 duration-150 max-h-[85vh] overflow-y-auto">
          <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider px-2">Navigation</div>
          {[
            { href: '/', label: t('home') || 'Home' },
            { href: '/how-it-works', label: t('howItWorks') || 'How It Works' },
            { href: '/solutions', label: t('solutions') || 'Solutions' },
            { href: '/for-lhws', label: '• ' + (t('forLHWs') || 'For Lady Health Workers') },
            { href: '/for-supervisors', label: '• ' + (t('forSupervisors') || 'For Supervisors') },
            { href: '/for-government', label: '• ' + (t('forGovernment') || 'For Health Departments') },
            { href: '/for-ngos', label: '• ' + (t('forNGOs') || 'For Donors & NGOs') },
            { href: '/impact', label: t('impact') || 'Impact & Evidence' },
            { href: '/technology', label: t('technology') || 'Technology Stack' },
            { href: '/ai-safety', label: t('aiSafety') || 'AI Clinical Safety' },
            { href: '/pilot', label: t('pilot') || 'Pilot Program' },
            { href: '/resources', label: t('resources') || 'Knowledge Resources' },
            { href: '/partnerships', label: t('partnerships') || 'Partnerships' },
            { href: '/contact', label: t('contact') || 'Contact Us' },
          ].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-xs font-semibold text-slate-800 hover:bg-teal-50 hover:text-teal-700"
            >
              {link.label}
            </Link>
          ))}

          <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
            <Link
              href="/app/lhw/dashboard"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center px-4 py-2.5 rounded-xl text-xs font-bold text-teal-800 bg-teal-50 border border-teal-200 shadow-sm flex items-center justify-center gap-1.5"
            >
              <Smartphone size={15} />
              <span>{isUrdu ? 'ایل ایچ ڈبلیو لائیو ایپ ڈیمو' : 'Open Live App Demo'}</span>
            </Link>
            <Link
              href="/request-demo"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center px-4 py-2.5 rounded-xl text-xs font-bold bg-teal-700 text-white shadow-md"
            >
              {t('requestDemo') || 'Request Pilot'}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
