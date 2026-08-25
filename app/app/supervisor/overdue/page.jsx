'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { dataStore } from '@/lib/db/data-store';

import { RiskBadge } from '@/components/ui/RiskBadge';
import { CalendarX, Phone, } from 'lucide-react';

export default function SupervisorOverduePage() {
  const { isUrdu } = useLanguage();
  const [pregnancies, setPregnancies] = useState([]);

  useEffect(() => {
    setPregnancies(dataStore.getPregnancies());
  }, []);

  // Filter cases where GA >= 28 weeks but ANC visits < 3 (Overdue compliance)
  const overdueCases = pregnancies.filter((p) => p.gestationalAgeWeeks >= 28 && p.ancVisitsCount < 3);

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      <div>
        <h1 className="text-xl sm:text-3xl font-extrabold text-slate-900">
          {isUrdu ? 'تاخیر شدہ وزٹس اور فالو اپ' : 'Overdue ANC Visits & Missed Checkups'}
        </h1>
        <p className="text-xs text-slate-500">
          Mothers in 3rd trimester who have missed scheduled Antenatal Care visits.
        </p>
      </div>

      <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 text-xs text-amber-900 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <CalendarX size={18} className="text-amber-700 flex-shrink-0" />
          <span>
            <strong>{overdueCases.length} Mothers</strong> are overdue for Contact 3 or Contact 4 antenatal checks.
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {overdueCases.slice(0, 30).map((p) => (
          <div
            key={p.id}
            className="bg-white rounded-3xl p-5 border border-slate-200 shadow-sm space-y-3 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-base font-bold text-slate-900">{p.patientName}</h3>
                <div className="text-xs text-slate-500">{p.unionCouncil}</div>
              </div>
              <RiskBadge level={p.currentRiskLevel} size="sm" />
            </div>

            <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100 text-xs space-y-1">
              <div><span className="text-slate-400">Gestational Age: </span><strong>{p.gestationalAgeWeeks} Weeks</strong></div>
              <div><span className="text-slate-400">Completed Visits: </span><span className="text-amber-700 font-bold">{p.ancVisitsCount} / 4 visits</span></div>
              <div><span className="text-slate-400">Assigned LHW: </span><strong>{p.assignedLHWName}</strong></div>
            </div>

            <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
              <a href={`tel:${p.patientPhone}`} className="text-teal-700 hover:underline flex items-center gap-1 font-semibold">
                <Phone size={12} />
                <span>Call Patient</span>
              </a>
              <Link href={`/app/lhw/pregnancies/${p.id}`} className="text-slate-600 hover:text-teal-700 font-bold">
                View Profile →
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
