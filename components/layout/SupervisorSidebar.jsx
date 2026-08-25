'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLanguage } from '@/context/LanguageContext';
import {
  LayoutDashboard,
  Users2,
  AlertOctagon,
  Ambulance,
  CalendarX,
  LineChart,
  FileSpreadsheet,
  BrainCircuit,
  Building2,
  Settings,
  ShieldCheck,
} from 'lucide-react';

export const SupervisorSidebar = () => {
  const pathname = usePathname();
  const { isUrdu } = useLanguage();

  const links = [
    { href: '/app/supervisor/dashboard', label: isUrdu ? 'ضلعی ڈیش بورڈ' : 'District Dashboard', icon: LayoutDashboard },
    { href: '/app/supervisor/high-risk', label: isUrdu ? 'ہائی رسک ٹرائی ایج' : 'High-Risk Triage', icon: AlertOctagon, highlight: true },
    { href: '/app/supervisor/referrals', label: isUrdu ? 'ریفرل ٹریکنگ' : 'Referral Tracking', icon: Ambulance },
    { href: '/app/supervisor/lhws', label: isUrdu ? 'ایل ایچ ڈبلیو مانیٹرنگ' : 'LHW Performance', icon: Users2 },
    { href: '/app/supervisor/pregnancies', label: isUrdu ? 'رجسٹریشن ڈائرکٹری' : 'Pregnancy Registry', icon: Users2 },
    { href: '/app/supervisor/overdue', label: isUrdu ? 'تاخیر شدہ وزٹس' : 'Overdue Visits', icon: CalendarX },
    { href: '/app/supervisor/facilities', label: isUrdu ? 'ہسپتال و بی ایچ یو' : 'Health Facilities', icon: Building2 },
    { href: '/app/supervisor/analytics', label: isUrdu ? 'پروگرام اینالیٹکس' : 'DHIS-2 Analytics', icon: LineChart },
    { href: '/app/supervisor/reports', label: isUrdu ? 'رپورٹس و ڈیٹا ایکسپورٹ' : 'Reports & CSV Export', icon: FileSpreadsheet },
    { href: '/app/supervisor/ai-reports', label: isUrdu ? 'اے آئی ضلعی بریفنگ' : 'AI District Briefing', icon: BrainCircuit, isSpecial: true },
    { href: '/app/supervisor/settings', label: isUrdu ? 'سیٹنگز' : 'Settings', icon: Settings },
  ];

  return (
    <aside className="w-64 bg-slate-900 text-slate-300 min-h-[calc(100vh-65px)] p-4 flex flex-col justify-between hidden md:flex border-r border-slate-800">
      <div className="space-y-6">
        <div className="bg-slate-800/80 rounded-xl p-3.5 border border-slate-700/60">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-blue-600/30 border border-blue-500/40 flex items-center justify-center text-blue-300 font-bold">
              <ShieldCheck size={18} />
            </div>
            <div>
              <div className="text-xs font-bold text-white leading-tight">
                {isUrdu ? 'ضلعی نگران پورٹل' : 'District Supervisor'}
              </div>
              <div className="text-[10px] text-blue-400 font-medium">
                {isUrdu ? 'نگرانی و تجزیات' : 'Oversight & Analytics'}
              </div>
            </div>
          </div>
        </div>

        <nav className="space-y-1">
          {links.map((link) => {
            const Icon = link.icon;
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                  isActive
                    ? 'bg-blue-600 text-white font-bold shadow-md shadow-blue-700/30'
                    : link.highlight
                    ? 'text-red-300 hover:bg-red-950/40 hover:text-red-200'
                    : link.isSpecial
                    ? 'text-teal-300 hover:bg-teal-950/60 hover:text-teal-200 border border-teal-800/40'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <Icon size={16} className={link.highlight ? 'text-red-400' : link.isSpecial ? 'text-teal-400' : ''} />
                <span>{link.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="pt-4 border-t border-slate-800 text-[10px] text-slate-500 text-center">
        District Health Office (DHO) • Pakistan
      </div>
    </aside>
  );
};
