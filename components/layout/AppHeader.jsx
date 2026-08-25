'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { useAuth, DEMO_USERS } from '@/context/AuthContext';
import { useLanguage } from '@/context/LanguageContext';
import { useSync } from '@/context/SyncContext';
import { LanguageToggle } from '../ui/LanguageToggle';
import {
  HeartPulse,
  ChevronDown,
  Wifi,
  WifiOff,
  RefreshCw,
  Home,
} from 'lucide-react';

export const AppHeader = () => {
  const { currentUser, switchRole } = useAuth();
  const { isUrdu, t } = useLanguage();
  const { syncStatus, pendingCount, triggerSync, simulateOffline } = useSync();
  const [roleDropdownOpen, setRoleDropdownOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  const handleRoleSwitch = (role) => {
    switchRole(role);
    setRoleDropdownOpen(false);
    if (role === 'LHW') router.push('/app/lhw/dashboard');
    else if (role === 'SUPERVISOR') router.push('/app/supervisor/dashboard');
    else if (role === 'CLINICIAN') router.push('/app/clinician/dashboard');
    else if (role === 'PROGRAM_MANAGER') router.push('/app/program-manager/dashboard');
    else if (role === 'ADMIN') router.push('/app/admin/clinical-rules');
  };

  const getRoleBadge = (role) => {
    switch (role) {
      case 'LHW':
        return { label: 'LHW Field Worker', bg: 'bg-emerald-100 text-emerald-800 border-emerald-300' };
      case 'SUPERVISOR':
        return { label: 'Health Supervisor (LHS)', bg: 'bg-blue-100 text-blue-800 border-blue-300' };
      case 'CLINICIAN':
        return { label: 'Hospital Clinician (CEmONC)', bg: 'bg-purple-100 text-purple-800 border-purple-300' };
      case 'PROGRAM_MANAGER':
        return { label: 'National Program Manager', bg: 'bg-indigo-100 text-indigo-800 border-indigo-300' };
      case 'ADMIN':
        return { label: 'System Administrator', bg: 'bg-rose-100 text-rose-800 border-rose-300' };
      default:
        return { label: 'User', bg: 'bg-slate-100 text-slate-800 border-slate-300' };
    }
  };

  const badge = getRoleBadge(currentUser.role);

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-40 shadow-sm">
      {/* Demo Warning strip */}
      <div className="bg-amber-500 text-amber-950 font-medium text-[10px] sm:text-xs py-0.5 px-4 text-center flex items-center justify-center gap-1">
        <span className="font-bold uppercase tracking-wider">⚠️ Synthetic Demo:</span>
        <span>{t('demoNotice')}</span>
      </div>

      <div className="px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between gap-3">
        {/* Left: Brand + Section Switcher */}
        <div className="flex items-center gap-3 sm:gap-6">
          <Link href="/" className="flex items-center gap-2 group flex-shrink-0">
            <div className="w-8 h-8 rounded-lg bg-teal-700 flex items-center justify-center text-white font-bold shadow-sm">
              <HeartPulse size={18} />
            </div>
            <div className="hidden sm:block">
              <div className="font-bold text-slate-900 text-sm leading-tight">
                LHW Health<span className="text-teal-600">.pk</span>
              </div>
              <div className="text-[10px] text-slate-500 font-medium">
                {currentUser.district} • {currentUser.tehsil}
              </div>
            </div>
          </Link>

          {/* Quick Module Switch Tabs */}
          <div className="hidden lg:flex items-center bg-slate-100 p-0.5 rounded-lg border border-slate-200 text-xs font-medium">
            <Link
              href="/app/lhw/dashboard"
              className={`px-2.5 py-1 rounded-md transition-colors ${
                pathname.startsWith('/app/lhw')
                  ? 'bg-white text-teal-800 font-bold shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              LHW Field
            </Link>
            <Link
              href="/app/supervisor/dashboard"
              className={`px-2.5 py-1 rounded-md transition-colors ${
                pathname.startsWith('/app/supervisor')
                  ? 'bg-white text-teal-800 font-bold shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Supervisor
            </Link>
            <Link
              href="/app/clinician/dashboard"
              className={`px-2.5 py-1 rounded-md transition-colors ${
                pathname.startsWith('/app/clinician')
                  ? 'bg-white text-teal-800 font-bold shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Clinician
            </Link>
            <Link
              href="/app/program-manager/dashboard"
              className={`px-2.5 py-1 rounded-md transition-colors ${
                pathname.startsWith('/app/program-manager')
                  ? 'bg-white text-teal-800 font-bold shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Policy & Indicators
            </Link>
            <Link
              href="/app/admin/clinical-rules"
              className={`px-2.5 py-1 rounded-md transition-colors ${
                pathname.startsWith('/app/admin')
                  ? 'bg-white text-teal-800 font-bold shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Admin
            </Link>
          </div>
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Sync Trigger Pill */}
          <button
            onClick={() => triggerSync()}
            className={`hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs border font-medium transition-colors ${
              simulateOffline
                ? 'bg-amber-50 text-amber-800 border-amber-300'
                : pendingCount > 0
                ? 'bg-teal-50 text-teal-800 border-teal-300 animate-pulse'
                : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
            }`}
            title="Click to sync data with server"
          >
            {simulateOffline ? (
              <WifiOff size={13} className="text-amber-600" />
            ) : syncStatus === 'SYNCING' ? (
              <RefreshCw size={13} className="animate-spin text-teal-600" />
            ) : (
              <Wifi size={13} className="text-emerald-600" />
            )}
            <span>{pendingCount > 0 ? `${pendingCount} to Sync` : 'Synced'}</span>
          </button>

          <LanguageToggle size="sm" />

          {/* Role Switcher Dropdown */}
          <div className="relative">
            <button
              onClick={() => setRoleDropdownOpen(!roleDropdownOpen)}
              className="flex items-center gap-2 p-1.5 sm:px-3 sm:py-1.5 rounded-lg border border-slate-300 hover:bg-slate-50 transition-colors text-left"
            >
              <div className="w-7 h-7 rounded-full bg-teal-800 text-white flex items-center justify-center text-xs font-bold flex-shrink-0">
                {currentUser.name.charAt(0)}
              </div>
              <div className="hidden sm:block">
                <div className="text-xs font-bold text-slate-800 leading-tight">
                  {isUrdu ? currentUser.nameUrdu : currentUser.name}
                </div>
                <div className="text-[10px] text-slate-500 font-medium">{badge.label}</div>
              </div>
              <ChevronDown size={14} className="text-slate-500" />
            </button>

            {roleDropdownOpen && (
              <div className="absolute right-0 rtl:right-auto rtl:left-0 mt-2 w-64 bg-white rounded-xl shadow-xl border border-slate-200 p-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                <div className="text-[11px] uppercase tracking-wider text-slate-400 font-bold px-3 py-1 mb-1">
                  Switch Demo Persona (1-Click)
                </div>
                {['LHW', 'SUPERVISOR', 'CLINICIAN', 'PROGRAM_MANAGER', 'ADMIN'].map((r) => {
                  const u = DEMO_USERS[r];
                  if (!u) return null;
                  const isSelected = currentUser.role === r;
                  return (
                    <button
                      key={r}
                      onClick={() => handleRoleSwitch(r)}
                      className={`w-full text-left rtl:text-right px-3 py-2 rounded-lg text-xs flex items-center justify-between transition-colors ${
                        isSelected
                          ? 'bg-teal-50 text-teal-900 font-bold border border-teal-200'
                          : 'text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <div>
                        <div className="font-semibold">{u.name}</div>
                        <div className="text-[10px] text-slate-500">{r} • {u.district}</div>
                      </div>
                      {isSelected && <span className="w-2 h-2 rounded-full bg-teal-600"></span>}
                    </button>
                  );
                })}

                <div className="border-t border-slate-100 my-1 pt-1">
                  <Link
                    href="/"
                    onClick={() => setRoleDropdownOpen(false)}
                    className="w-full text-left rtl:text-right px-3 py-1.5 rounded-lg text-xs text-slate-600 hover:bg-slate-50 flex items-center gap-2"
                  >
                    <Home size={13} />
                    <span>Return to Public Website</span>
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
