'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLanguage } from '@/context/LanguageContext';
import {
  LayoutDashboard,
  Users,
  UserPlus,
  Stethoscope,
  AlertTriangle,
  Ambulance,
  CalendarCheck,
  Baby,
  Bot,
  RefreshCw,
  User,
  HeartPulse,
} from 'lucide-react';

export const LHWSidebar = () => {
  const pathname = usePathname();
  const { t, isUrdu } = useLanguage();

  const links = [
    { href: '/app/lhw/dashboard', label: isUrdu ? 'ڈیش بورڈ' : 'Dashboard', icon: LayoutDashboard },
    { href: '/app/lhw/pregnancies', label: isUrdu ? 'حمل کا ریکارڈ' : 'Pregnancies', icon: Users },
    { href: '/app/lhw/pregnancies/new', label: isUrdu ? 'حمل کا اندراج' : 'Register New', icon: UserPlus },
    { href: '/app/lhw/screening', label: isUrdu ? 'خطرے کا معائنہ' : 'Danger Screening', icon: AlertTriangle, highlight: true },
    { href: '/app/lhw/visits', label: isUrdu ? 'اے این سی وزٹس' : 'ANC Visits', icon: Stethoscope },
    { href: '/app/lhw/referrals', label: isUrdu ? 'ہسپتال ریفرلز' : 'Referrals', icon: Ambulance },
    { href: '/app/lhw/postnatal', label: isUrdu ? 'نوزائیدہ و زچہ (PNC)' : 'Postnatal & Baby', icon: Baby },
    { href: '/app/lhw/reminders', label: isUrdu ? 'یاد دہانی پیغامات' : 'Reminders / SMS', icon: CalendarCheck },
    { href: '/app/lhw/ai-assistant', label: isUrdu ? 'اے آئی اسسٹنٹ' : 'AI Health Assistant', icon: Bot, isSpecial: true },
    { href: '/app/lhw/sync', label: isUrdu ? 'آف لائن سنک سنٹر' : 'Offline Sync', icon: RefreshCw },
    { href: '/app/lhw/profile', label: isUrdu ? 'میری پروفائل' : 'LHW Profile', icon: User },
  ];

  return (
    <aside className="w-64 bg-slate-900 text-slate-300 min-h-[calc(100vh-65px)] p-4 flex flex-col justify-between hidden md:flex border-r border-slate-800">
      <div className="space-y-6">
        {/* LHW Badge Card */}
        <div className="bg-slate-800/80 rounded-xl p-3.5 border border-slate-700/60">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-teal-600/30 border border-teal-500/40 flex items-center justify-center text-teal-300 font-bold">
              <HeartPulse size={18} />
            </div>
            <div>
              <div className="text-xs font-bold text-white leading-tight">
                {isUrdu ? 'ایل ایچ ڈبلیو فیلڈ ٹول کٹ' : 'LHW Field Toolkit'}
              </div>
              <div className="text-[10px] text-teal-400 font-medium">
                {isUrdu ? 'آف لائن فعال' : 'Offline-First Ready'}
              </div>
            </div>
          </div>
        </div>

        {/* Navigation List */}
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
                    ? 'bg-teal-600 text-white font-bold shadow-md shadow-teal-700/30'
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

      {/* Footer Support Tag */}
      <div className="pt-4 border-t border-slate-800 text-[10px] text-slate-500 text-center">
        IRMNCH Program • Pakistan Protocol v1.0
      </div>
    </aside>
  );
};
