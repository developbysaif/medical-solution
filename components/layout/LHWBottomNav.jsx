'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLanguage } from '@/context/LanguageContext';
import {
  LayoutDashboard,
  UserPlus,
  AlertTriangle,
  Ambulance,
  Bot,
} from 'lucide-react';

export const LHWBottomNav = () => {
  const pathname = usePathname();
  const { isUrdu } = useLanguage();

  const navItems = [
    { href: '/app/lhw/dashboard', label: isUrdu ? 'ہوم' : 'Home', icon: LayoutDashboard },
    { href: '/app/lhw/pregnancies/new', label: isUrdu ? 'اندراج' : 'Register', icon: UserPlus },
    { href: '/app/lhw/screening', label: isUrdu ? 'خطرات' : 'Screening', icon: AlertTriangle, isCritical: true },
    { href: '/app/lhw/referrals', label: isUrdu ? 'ریفرل' : 'Referral', icon: Ambulance },
    { href: '/app/lhw/ai-assistant', label: isUrdu ? 'اے آئی' : 'AI Help', icon: Bot },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-slate-900 border-t border-slate-800 text-slate-300 px-2 py-1.5 flex items-center justify-around shadow-2xl safe-area-bottom">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = pathname === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`flex flex-col items-center justify-center p-1.5 rounded-lg text-center transition-all ${
              isActive
                ? 'text-teal-400 font-bold scale-105'
                : item.isCritical
                ? 'text-red-400 font-semibold'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <div
              className={`p-1 rounded-md ${
                item.isCritical ? 'bg-red-950/60 border border-red-800/40 text-red-400' : ''
              }`}
            >
              <Icon size={item.isCritical ? 20 : 18} />
            </div>
            <span className="text-[10px] mt-0.5 tracking-tight">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
};
