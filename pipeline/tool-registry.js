/**
 * AI TOOL CALLING & RBAC DISPATCH ENGINE
 * 
 * Pakistan LHW Maternal & Child Health Platform
 * Implements strict role authorization before invoking data and workflow tools.
 */

import { dataStore } from '../lib/db/data-store.js';
import { APPROVED_CLINICAL_RULES } from '../lib/rules-engine.js';
import { vectorRetriever } from './vector-retriever.js';

export const AI_TOOLS_REGISTRY = {
  getPregnancyRecord: {
    name: 'getPregnancyRecord',
    description: 'Retrieves patient demographic and gestational details by pregnancy ID',
    allowedRoles: ['LHW', 'SUPERVISOR', 'CLINICIAN', 'ADMIN'],
    handler: (params, user) => {
      const p = dataStore.getPregnancyById(params.pregnancyId);
      if (!p) return { error: 'Pregnancy record not found' };
      // Enforce Catchment Isolation for LHW
      if (user.role === 'LHW' && p.assignedLHWId !== user.id && p.unionCouncil !== user.unionCouncil) {
        return { error: 'Access Denied: Record outside assigned Union Council catchment area' };
      }
      return { success: true, data: p };
    },
  },

  getVisitHistory: {
    name: 'getVisitHistory',
    description: 'Retrieves ANC visit vitals, blood pressure readings, and IFA distribution records',
    allowedRoles: ['LHW', 'SUPERVISOR', 'CLINICIAN', 'ADMIN'],
    handler: (params) => {
      const visits = dataStore.getANCVisits(params.pregnancyId);
      return { success: true, count: visits.length, data: visits };
    },
  },

  getScreeningHistory: {
    name: 'getScreeningHistory',
    description: 'Retrieves maternal danger-sign screening outcomes and rule engine flags',
    allowedRoles: ['LHW', 'SUPERVISOR', 'CLINICIAN', 'ADMIN'],
    handler: (params) => {
      const screenings = dataStore.getDangerSignScreenings(params.pregnancyId);
      return { success: true, count: screenings.length, data: screenings };
    },
  },

  getReferralStatus: {
    name: 'getReferralStatus',
    description: 'Retrieves emergency referral tracking, ambulance transit, and facility loop status',
    allowedRoles: ['LHW', 'SUPERVISOR', 'CLINICIAN', 'ADMIN'],
    handler: (params) => {
      const referrals = dataStore.getReferrals(params.pregnancyId);
      return { success: true, count: referrals.length, data: referrals };
    },
  },

  getApprovedProtocol: {
    name: 'getApprovedProtocol',
    description: 'Retrieves authoritative Pakistan MoNHSRC and WHO clinical guideline text',
    allowedRoles: ['LHW', 'SUPERVISOR', 'CLINICIAN', 'ADMIN'],
    handler: (params, user) => {
      const results = vectorRetriever.retrieve({
        query: params.topicQuery || 'maternal clinical guidelines',
        userRole: user.role,
        language: params.language || 'en',
        topK: 2,
      });
      return { success: true, count: results.length, data: results };
    },
  },

  getFacilityInformation: {
    name: 'getFacilityInformation',
    description: 'Retrieves DHQ, THQ, RHC and BHU hospital metadata, CEmONC capabilities, and blood banks',
    allowedRoles: ['LHW', 'SUPERVISOR', 'CLINICIAN', 'ADMIN'],
    handler: (params) => {
      const facilities = dataStore.getFacilities();
      if (params.facilityId) {
        const f = facilities.find((x) => x.id === params.facilityId);
        return f ? { success: true, data: f } : { error: 'Facility not found' };
      }
      return { success: true, count: facilities.length, data: facilities };
    },
  },

  generateVisitSummary: {
    name: 'generateVisitSummary',
    description: 'Synthesizes structured ANC visit vitals and screening into a clean clinical summary',
    allowedRoles: ['LHW', 'SUPERVISOR', 'CLINICIAN', 'ADMIN'],
    handler: (params) => {
      const p = dataStore.getPregnancyById(params.pregnancyId);
      if (!p) return { error: 'Patient not found' };
      return {
        success: true,
        summary: `Antenatal Visit Summary for ${p.patientName} (${p.gestationalAgeWeeks}w GA, Parity: ${p.parity}):\n- Risk Category: ${p.currentRiskLevel}\n- Flags: ${p.riskReasons.join(', ') || 'No danger signs detected'}\n- Scheduled Next Visit: ${p.nextScheduledVisitDate}`,
      };
    },
  },

  generateSupervisorReport: {
    name: 'generateSupervisorReport',
    description: 'Synthesizes aggregate district KPIs and high-risk case distributions for executive review',
    allowedRoles: ['SUPERVISOR', 'ADMIN'], // Restricted from LHW role
    handler: (params, user) => {
      if (user.role === 'LHW') {
        return { error: 'Access Denied: Supervisor reports require LHS or District Administrator role' };
      }
      const pregnancies = dataStore.getPregnancies();
      const highRisk = pregnancies.filter((x) => x.currentRiskLevel === 'HIGH_RISK');
      const referrals = dataStore.getReferrals();
      return {
        success: true,
        report: `District Executive Briefing (${user.district}):\n- Total Active Cohort: ${pregnancies.length} registered mothers\n- High-Risk Emergency Flags: ${highRisk.length}\n- Active Emergency Referrals: ${referrals.filter((r) => r.status === 'PENDING' || r.status === 'IN_TRANSIT').length}\n- Referral Loop Closure: ${referrals.filter((r) => r.status === 'COMPLETED').length} verified admissions`,
      };
    },
  },
};

/**
 * Execute tool with role authorization check
 */
export function executeAITool(toolName, params, currentUser) {
  const tool = AI_TOOLS_REGISTRY[toolName];
  if (!tool) {
    return { error: `Tool '${toolName}' does not exist in registry` };
  }

  // Enforce Role-Based Access Control
  if (!tool.allowedRoles.includes(currentUser.role)) {
    return {
      error: `Access Denied: User role '${currentUser.role}' is not authorized to execute '${toolName}'`,
    };
  }

  return tool.handler(params, currentUser);
}
