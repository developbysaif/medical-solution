'use client';

import React from 'react';

import { getRiskBadgeClasses } from '@/lib/utils/helpers';
import { useLanguage } from '@/context/LanguageContext';
import { AlertTriangle, CheckCircle2, AlertCircle } from 'lucide-react';








export const RiskBadge = ({
  level,
  showIcon = true,
  size = 'md',
  className = '',
}) => {
  const { isUrdu } = useLanguage();
  const { bg, text, border, label, labelUrdu } = getRiskBadgeClasses(level);

  const sizeClasses = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2.5 py-1 text-xs sm:text-sm font-medium',
    lg: 'px-3 py-1.5 text-sm sm:text-base font-semibold',
  }[size];

  const renderIcon = () => {
    if (!showIcon) return null;
    const iconSize = size === 'sm' ? 12 : size === 'md' ? 14 : 16;
    if (level === 'HIGH_RISK') return <AlertTriangle size={iconSize} className="inline mr-1 rtl:mr-0 rtl:ml-1 flex-shrink-0 animate-pulse text-red-600" />;
    if (level === 'NEEDS_REVIEW') return <AlertCircle size={iconSize} className="inline mr-1 rtl:mr-0 rtl:ml-1 flex-shrink-0 text-amber-600" />;
    return <CheckCircle2 size={iconSize} className="inline mr-1 rtl:mr-0 rtl:ml-1 flex-shrink-0 text-emerald-600" />;
  };

  return (
    <span
      className={`inline-flex items-center rounded-full border ${bg} ${text} ${border} ${sizeClasses} ${className}`}
    >
      {renderIcon()}
      <span>{isUrdu ? labelUrdu : label}</span>
    </span>
  );
};
