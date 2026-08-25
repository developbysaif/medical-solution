'use client';

import React, { useState, useEffect } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { dataStore } from '@/lib/db/data-store';

import { Plus, } from 'lucide-react';

export default function AdminFacilitiesPage() {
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
            {isUrdu ? 'طبی سہولیات کا انتظام (Facility Directory)' : 'Health Facility & EmONC Directory'}
          </h1>
          <p className="text-xs text-slate-500">
            Maintain district hospital capabilities, blood bank statuses, and emergency hotlines.
          </p>
        </div>

        <button className="px-4 py-2.5 bg-rose-700 hover:bg-rose-800 text-white rounded-xl text-xs sm:text-sm font-bold shadow-md transition-colors flex items-center gap-1.5 self-start sm:self-auto">
          <Plus size={16} />
          <span>Add New Health Facility</span>
        </button>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left rtl:text-right text-xs">
            <thead className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider text-[10px]">
              <tr>
                <th className="p-3.5">Facility Name</th>
                <th className="p-3.5">Type</th>
                <th className="p-3.5">District / Tehsil</th>
                <th className="p-3.5">Obstetric Unit</th>
                <th className="p-3.5">CEmONC</th>
                <th className="p-3.5">Blood Bank</th>
                <th className="p-3.5">Ambulance</th>
                <th className="p-3.5">Emergency Contact</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700 font-medium">
              {facilities.map((fac) => (
                <tr key={fac.id} className="hover:bg-slate-50 transition-colors">
                  <td className="p-3.5 font-bold text-slate-900">{fac.name}</td>
                  <td className="p-3.5">
                    <span className="font-mono text-[10px] bg-teal-50 text-teal-800 font-bold px-2 py-0.5 rounded border border-teal-200">
                      {fac.type}
                    </span>
                  </td>
                  <td className="p-3.5">{fac.district} • {fac.tehsil}</td>
                  <td className="p-3.5">{fac.hasObstetricCare ? '✓ Yes' : 'No'}</td>
                  <td className="p-3.5">{fac.hasComprehensiveEmONC ? '✓ Yes' : 'No'}</td>
                  <td className="p-3.5">{fac.hasBloodBank ? '✓ Yes' : 'No'}</td>
                  <td className="p-3.5">{fac.hasAmbulanceService ? '✓ 1122' : 'No'}</td>
                  <td className="p-3.5 font-mono text-red-600 font-bold">{fac.emergencyPhone}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
