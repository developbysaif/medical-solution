'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { DEMO_LHWS, DEMO_SUPERVISORS } from '@/lib/db/synthetic-data';

export const DEMO_USERS = {
  LHW: DEMO_LHWS[0], // Parveen Bibi (Rawalpindi)
  SUPERVISOR: DEMO_SUPERVISORS[0], // Dr. Ayesha Malik (Rawalpindi)
  CLINICIAN: {
    id: 'DOC-001',
    name: 'Dr. Tariq Mahmood (Obs/Gyn)',
    nameUrdu: 'ڈاکٹر طارق محمود',
    email: 'tariq.mahmood@dhq.punjab.gov.pk',
    phone: '+92-300-9876543',
    role: 'CLINICIAN',
    district: 'Rawalpindi',
    tehsil: 'Rawalpindi',
    facilityId: 'FAC-001',
    isActive: true,
  },
  ADMIN: {
    id: 'ADM-001',
    name: 'National Program Administrator',
    nameUrdu: 'قومی پروگرام ایڈمنسٹریٹر',
    email: 'admin@lhw.gov.pk',
    phone: '+92-51-9200000',
    role: 'ADMIN',
    district: 'Islamabad Capital Territory',
    tehsil: 'Islamabad',
    isActive: true,
  },
  PROGRAM_MANAGER: {
    id: 'PM-001',
    name: 'Director General IRMNCH Policy',
    nameUrdu: 'ڈائریکٹر جنرل زچہ و بچہ پالیسی',
    email: 'dg.irmnch@health.gov.pk',
    phone: '+92-51-9211111',
    role: 'PROGRAM_MANAGER',
    district: 'Federal Secretariat',
    tehsil: 'Islamabad',
    isActive: true,
  },
};

const AuthContext = createContext(undefined);

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(DEMO_USERS.LHW);
  const [isAuthenticated, setIsAuthenticated] = useState(true);

  useEffect(() => {
    try {
      const stored = localStorage.getItem('lhw_mch_active_user');
      if (stored) {
        setCurrentUser(JSON.parse(stored));
      }
    } catch (e) {
      // ignore
    }
  }, []);

  const switchRole = (role) => {
    const newUser = DEMO_USERS[role] || DEMO_USERS.LHW;
    setCurrentUser(newUser);
    setIsAuthenticated(true);
    try {
      localStorage.setItem('lhw_mch_active_user', JSON.stringify(newUser));
    } catch (e2) {
      // ignore
    }
  };

  const loginAs = (user) => {
    setCurrentUser(user);
    setIsAuthenticated(true);
    try {
      localStorage.setItem('lhw_mch_active_user', JSON.stringify(user));
    } catch (e3) {
      // ignore
    }
  };

  const logout = () => {
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider value={{ currentUser, switchRole, loginAs, logout, isAuthenticated }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
