'use client';

import React from 'react';
import { useAuth } from '@/context/AuthContext';
import { useLanguage } from '@/context/LanguageContext';











export default function LHWProfilePage() {
  const { currentUser } = useAuth();
  const { isUrdu } = useLanguage();

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center gap-5">
          <div className="w-20 h-20 rounded-3xl bg-teal-800 text-white flex items-center justify-center text-2xl font-bold shadow-lg shadow-teal-800/20">
            {currentUser.name.charAt(0)}
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                {isUrdu ? currentUser.nameUrdu : currentUser.name}
              </h1>
              <span className="bg-emerald-100 text-emerald-800 font-bold px-2.5 py-0.5 rounded-full text-xs border border-emerald-300">
                Active LHW
              </span>
            </div>
            <p className="text-xs text-slate-500">
              National Lady Health Worker Program • Rawalpindi Health Directorate
            </p>
            <div className="text-xs text-teal-800 font-semibold pt-1">
              ID: {currentUser.id} • Registered since 2021
            </div>
          </div>
        </div>

        {/* Catchment Info */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-100">
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-2 text-xs">
            <h3 className="font-bold text-slate-900">Assigned Catchment Area</h3>
            <div className="text-slate-600 space-y-1">
              <div><strong>District:</strong> {currentUser.district}</div>
              <div><strong>Tehsil:</strong> {currentUser.tehsil}</div>
              <div><strong>Union Council:</strong> {currentUser.unionCouncil}</div>
              <div><strong>Assigned Households:</strong> {currentUser.assignedHouseholdCount || 154} Families</div>
            </div>
          </div>

          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-2 text-xs">
            <h3 className="font-bold text-slate-900">Assigned LHS & Supervisor</h3>
            <div className="text-slate-600 space-y-1">
              <div><strong>Supervisor:</strong> Dr. Ayesha Malik (LHS)</div>
              <div><strong>Facility Link:</strong> BHU Morgah / DHQ Rawalpindi</div>
              <div><strong>Rescue Hotline:</strong> 1122 Ambulance Integrated</div>
              <div><strong>Sync Status:</strong> 100% Offline-First Enabled</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
