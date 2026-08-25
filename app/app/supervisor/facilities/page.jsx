'use client';

import React, { useState, useEffect } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { dataStore } from '@/lib/db/data-store';

import {


  CheckCircle2,
  XCircle,


} from 'lucide-react';

export default function SupervisorFacilitiesPage() {
  const { isUrdu } = useLanguage();
  const [facilities, setFacilities] = useState([]);

  useEffect(() => {
    setFacilities(dataStore.getFacilities());
  }, []);

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-3xl font-extrabold text-slate-900">
            {isUrdu ? 'صحت کی سہولیات کی ڈائرکٹری' : 'Health Facility Directory & EmONC Mapping'}
          </h1>
          <p className="text-xs text-slate-500">
            Directory of DHQ, THQ, RHC, and BHU health facilities with emergency obstetric capabilities.
          </p>
        </div>

        <span className="bg-teal-100 text-teal-800 text-xs font-bold px-3 py-1 rounded-full border border-teal-300">
          {facilities.length} Facilities in Network
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {facilities.map((fac) => (
          <div
            key={fac.id}
            className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="font-mono text-[10px] text-teal-800 bg-teal-50 px-2 py-0.5 rounded font-bold border border-teal-200">
                  {fac.type} Facility
                </span>
                <h3 className="text-base font-bold text-slate-900 mt-1">{fac.name}</h3>
                <div className="text-xs text-slate-500">{fac.address} • {fac.tehsil}</div>
              </div>
              <span className="bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full text-[10px]">
                Active
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs text-slate-700 bg-slate-50 p-3 rounded-2xl border border-slate-100">
              <div className="flex items-center gap-1.5">
                {fac.hasObstetricCare ? (
                  <CheckCircle2 size={14} className="text-emerald-600" />
                ) : (
                  <XCircle size={14} className="text-slate-400" />
                )}
                <span>Obstetric Unit</span>
              </div>
              <div className="flex items-center gap-1.5">
                {fac.hasComprehensiveEmONC ? (
                  <CheckCircle2 size={14} className="text-emerald-600" />
                ) : (
                  <XCircle size={14} className="text-slate-400" />
                )}
                <span>CEmONC (C-Section)</span>
              </div>
              <div className="flex items-center gap-1.5">
                {fac.hasBloodBank ? (
                  <CheckCircle2 size={14} className="text-emerald-600" />
                ) : (
                  <XCircle size={14} className="text-slate-400" />
                )}
                <span>Blood Bank</span>
              </div>
              <div className="flex items-center gap-1.5">
                {fac.hasAmbulanceService ? (
                  <CheckCircle2 size={14} className="text-emerald-600" />
                ) : (
                  <XCircle size={14} className="text-slate-400" />
                )}
                <span>Ambulance 1122</span>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
              <span>Emergency Hotline: <strong className="text-red-600 font-mono">{fac.emergencyPhone}</strong></span>
              <a href={`tel:${fac.phone}`} className="text-teal-700 font-semibold hover:underline font-mono">
                {fac.phone}
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
