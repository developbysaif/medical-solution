'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLanguage } from '@/context/LanguageContext';
import {
  Users,
  ShieldAlert,
  Sliders,
  Building2,
  MessageSquare,

  Cpu,
  KeyRound,
  History,
  BrainCircuit,
} from 'lucide-react';

export const AdminSidebar = () => {
  const pathname = usePathname();
  const { isUrdu } = useLanguage();

  const links = [
    { href: '/app/admin/clinical-rules', label: isUrdu ? 'طبی قواعد و پروٹوکول' : 'Clinical Rule Engine', icon: Cpu, isCritical: true },
    { href: '/app/admin/ai-pipeline', label: isUrdu ? 'اے آئی سیفٹی اور RAG پائپ لائن' : 'AI Safety & RAG Pipeline', icon: BrainCircuit, isCritical: true },
    { href: '/app/admin/facilities', label: isUrdu ? 'طبی سہولیات (ڈائرکٹری)' : 'Facility Directory', icon: Building2 },
    { href: '/app/admin/users', label: isUrdu ? 'صارفین کا انتظام' : 'User Management', icon: Users },
    { href: '/app/admin/roles', label: isUrdu ? 'اختیارات و رولز (RBAC)' : 'Roles & Permissions', icon: KeyRound },
    { href: '/app/admin/messages', label: isUrdu ? 'نوٹیفکیشن سانچے' : 'SMS / Voice Templates', icon: MessageSquare },
    { href: '/app/admin/audit-logs', label: isUrdu ? 'آڈٹ لاگز و سرگرمیاں' : 'Audit Logs & Security', icon: History },
    { href: '/app/admin/system-settings', label: isUrdu ? 'سسٹم سیٹنگز' : 'System Configuration', icon: Sliders },
  ];

  return (
    <aside className="w-64 bg-slate-900 text-slate-300 min-h-[calc(100vh-65px)] p-4 flex flex-col justify-between hidden md:flex border-r border-slate-800">
      <div className="space-y-6">
        <div className="bg-slate-800/80 rounded-xl p-3.5 border border-slate-700/60">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-rose-600/30 border border-rose-500/40 flex items-center justify-center text-rose-300 font-bold">
              <ShieldAlert size={18} />
            </div>
            <div>
              <div className="text-xs font-bold text-white leading-tight">
                {isUrdu ? 'قومی ایڈمن و پروٹوکول' : 'Admin & Governance'}
              </div>
              <div className="text-[10px] text-rose-400 font-medium">
                {isUrdu ? 'طبی پروٹوکول مینجمنٹ' : 'Clinical Protocols'}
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
                    ? 'bg-rose-600 text-white font-bold shadow-md shadow-rose-700/30'
                    : link.isCritical
                    ? 'text-rose-300 hover:bg-rose-950/40 hover:text-rose-200 border border-rose-800/30'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <Icon size={16} className={link.isCritical ? 'text-rose-400' : ''} />
                <span>{link.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="pt-4 border-t border-slate-800 text-[10px] text-slate-500 text-center">
        National Maternal Advisory Board • MoNHSRC
      </div>
    </aside>
  );
};
