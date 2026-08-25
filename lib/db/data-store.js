 function _optionalChain(ops) { let lastAccessLHS = undefined; let value = ops[0]; let i = 1; while (i < ops.length) { const op = ops[i]; const fn = ops[i + 1]; i += 2; if ((op === 'optionalAccess' || op === 'optionalCall') && value == null) { return undefined; } if (op === 'access' || op === 'optionalAccess') { lastAccessLHS = value; value = fn(value); } else if (op === 'call' || op === 'optionalCall') { value = fn((...args) => value.call(lastAccessLHS, ...args)); lastAccessLHS = undefined; } } return value; }












import {
  DEMO_FACILITIES,


  DEMO_PATIENTS,
  DEMO_PREGNANCIES,
  DEMO_ANC_VISITS,
  DEMO_SCREENINGS,
  DEMO_REFERRALS,
  DEMO_POSTNATAL,
  DEMO_NOTIFICATIONS,
  DEMO_AUDIT_LOGS,
} from './synthetic-data';

const STORAGE_KEYS = {
  PREGNANCIES: 'lhw_mch_pregnancies_v1',
  PATIENTS: 'lhw_mch_patients_v1',
  ANC_VISITS: 'lhw_mch_anc_visits_v1',
  SCREENINGS: 'lhw_mch_screenings_v1',
  REFERRALS: 'lhw_mch_referrals_v1',
  POSTNATAL: 'lhw_mch_postnatal_v1',
  FACILITIES: 'lhw_mch_facilities_v1',
  NOTIFICATIONS: 'lhw_mch_notifications_v1',
  AUDIT_LOGS: 'lhw_mch_audit_logs_v1',
  SYNC_QUEUE: 'lhw_mch_sync_queue_v1',
  CURRENT_USER: 'lhw_mch_current_user_v1',
};

class DataStore {
  

  constructor() {
    this.isBrowser = typeof window !== 'undefined';
  }

   getItem(key, defaultData) {
    if (!this.isBrowser) return defaultData;
    try {
      const stored = localStorage.getItem(key);
      if (stored) {
        return JSON.parse(stored);
      }
      // Initialize with default
      localStorage.setItem(key, JSON.stringify(defaultData));
      return defaultData;
    } catch (e) {
      console.warn('LocalStorage access failed, using memory default', e);
      return defaultData;
    }
  }

   setItem(key, data) {
    if (!this.isBrowser) return;
    try {
      localStorage.setItem(key, JSON.stringify(data));
    } catch (e) {
      console.error('LocalStorage write error', e);
    }
  }

  // PREGNANCIES
  getPregnancies() {
    return this.getItem(STORAGE_KEYS.PREGNANCIES, DEMO_PREGNANCIES);
  }

  getPregnancyById(id) {
    return this.getPregnancies().find((p) => p.id === id);
  }

  addPregnancy(pregnancy, patient, auditUser) {
    const pregnancies = this.getPregnancies();
    const patients = this.getPatients();

    pregnancies.unshift(pregnancy);
    patients.unshift(patient);

    this.setItem(STORAGE_KEYS.PREGNANCIES, pregnancies);
    this.setItem(STORAGE_KEYS.PATIENTS, patients);

    // Queue for sync if offline
    this.addToSyncQueue({
      id: `SYNC-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      entityType: 'PREGNANCY',
      action: 'CREATE',
      payload: { pregnancy, patient },
      timestamp: new Date().toISOString(),
      retryCount: 0,
      status: 'PENDING',
    });

    this.addAuditLog({
      id: `AUD-${Date.now()}`,
      timestamp: new Date().toISOString(),
      userId: auditUser?.id || pregnancy.assignedLHWId,
      userName: auditUser?.name || pregnancy.assignedLHWName,
      userRole: auditUser?.role || 'LHW',
      action: 'REGISTER_PREGNANCY',
      entityType: 'PREGNANCY',
      entityId: pregnancy.id,
      details: `Registered pregnancy for ${pregnancy.patientName} (${pregnancy.gestationalAgeWeeks} weeks GA).`,
      ipAddress: '192.168.1.100',
    });
  }

  updatePregnancy(id, updates, auditUser) {
    const pregnancies = this.getPregnancies();
    const index = pregnancies.findIndex((p) => p.id === id);
    if (index === -1) return undefined;

    pregnancies[index] = {
      ...pregnancies[index],
      ...updates,
      updatedAt: new Date().toISOString(),
    };

    this.setItem(STORAGE_KEYS.PREGNANCIES, pregnancies);

    this.addAuditLog({
      id: `AUD-${Date.now()}`,
      timestamp: new Date().toISOString(),
      userId: auditUser?.id || 'SYSTEM',
      userName: auditUser?.name || 'System User',
      userRole: auditUser?.role || 'LHW',
      action: 'UPDATE_PREGNANCY',
      entityType: 'PREGNANCY',
      entityId: id,
      details: `Updated pregnancy record: ${Object.keys(updates).join(', ')}`,
      ipAddress: '192.168.1.100',
    });

    return pregnancies[index];
  }

  // PATIENTS
  getPatients() {
    return this.getItem(STORAGE_KEYS.PATIENTS, DEMO_PATIENTS);
  }

  getPatientById(id) {
    return this.getPatients().find((p) => p.id === id);
  }

  // ANC VISITS
  getANCVisits(pregnancyId) {
    const visits = this.getItem(STORAGE_KEYS.ANC_VISITS, DEMO_ANC_VISITS);
    if (pregnancyId) {
      return visits.filter((v) => v.pregnancyId === pregnancyId);
    }
    return visits;
  }

  addANCVisit(visit, auditUser) {
    const visits = this.getANCVisits();
    visits.unshift(visit);
    this.setItem(STORAGE_KEYS.ANC_VISITS, visits);

    // Update pregnancy visit count
    const pregnancy = this.getPregnancyById(visit.pregnancyId);
    if (pregnancy) {
      this.updatePregnancy(
        pregnancy.id,
        {
          ancVisitsCount: pregnancy.ancVisitsCount + 1,
          lastVisitDate: visit.visitDate,
          nextScheduledVisit: visit.nextVisitDate,
          currentRiskLevel: visit.riskEvaluation !== 'LOW_RISK' ? visit.riskEvaluation : pregnancy.currentRiskLevel,
          isHighRisk: visit.riskEvaluation === 'HIGH_RISK' || pregnancy.isHighRisk,
        },
        auditUser
      );
    }

    this.addToSyncQueue({
      id: `SYNC-${Date.now()}`,
      entityType: 'ANC_VISIT',
      action: 'CREATE',
      payload: visit,
      timestamp: new Date().toISOString(),
      retryCount: 0,
      status: 'PENDING',
    });

    this.addAuditLog({
      id: `AUD-${Date.now()}`,
      timestamp: new Date().toISOString(),
      userId: auditUser?.id || visit.lhwId,
      userName: auditUser?.name || visit.lhwName,
      userRole: auditUser?.role || 'LHW',
      action: 'RECORD_ANC_VISIT',
      entityType: 'ANC_VISIT',
      entityId: visit.id,
      details: `Recorded Visit #${visit.visitNumber} for ${visit.patientName}. BP: ${visit.systolicBP}/${visit.diastolicBP}.`,
      ipAddress: '192.168.1.100',
    });
  }

  // SCREENINGS
  getScreenings(pregnancyId) {
    const screenings = this.getItem(STORAGE_KEYS.SCREENINGS, DEMO_SCREENINGS);
    if (pregnancyId) {
      return screenings.filter((s) => s.pregnancyId === pregnancyId);
    }
    return screenings;
  }

  addScreening(screening, auditUser) {
    const screenings = this.getScreenings();
    screenings.unshift(screening);
    this.setItem(STORAGE_KEYS.SCREENINGS, screenings);

    // Update pregnancy risk level
    const pregnancy = this.getPregnancyById(screening.pregnancyId);
    if (pregnancy) {
      this.updatePregnancy(
        pregnancy.id,
        {
          currentRiskLevel: screening.evaluatedRiskLevel,
          isHighRisk: screening.evaluatedRiskLevel === 'HIGH_RISK',
          riskReasons: screening.clinicalSummary ? [screening.clinicalSummary] : pregnancy.riskReasons,
        },
        auditUser
      );
    }

    this.addToSyncQueue({
      id: `SYNC-${Date.now()}`,
      entityType: 'SCREENING',
      action: 'CREATE',
      payload: screening,
      timestamp: new Date().toISOString(),
      retryCount: 0,
      status: 'PENDING',
    });

    this.addAuditLog({
      id: `AUD-${Date.now()}`,
      timestamp: new Date().toISOString(),
      userId: auditUser?.id || screening.lhwId,
      userName: auditUser?.name || screening.lhwName,
      userRole: auditUser?.role || 'LHW',
      action: 'EVALUATE_DANGER_SIGNS',
      entityType: 'SCREENING',
      entityId: screening.id,
      details: `Evaluated danger signs for ${screening.patientName}. Risk: ${screening.evaluatedRiskLevel}. Rules triggered: ${screening.triggeredRuleIds.join(', ') || 'None'}.`,
      ipAddress: '192.168.1.100',
    });
  }

  // REFERRALS
  getReferrals(pregnancyId) {
    const referrals = this.getItem(STORAGE_KEYS.REFERRALS, DEMO_REFERRALS);
    if (pregnancyId) {
      return referrals.filter((r) => r.pregnancyId === pregnancyId);
    }
    return referrals;
  }

  addReferral(referral, auditUser) {
    const referrals = this.getReferrals();
    referrals.unshift(referral);
    this.setItem(STORAGE_KEYS.REFERRALS, referrals);

    this.addToSyncQueue({
      id: `SYNC-${Date.now()}`,
      entityType: 'REFERRAL',
      action: 'CREATE',
      payload: referral,
      timestamp: new Date().toISOString(),
      retryCount: 0,
      status: 'PENDING',
    });

    this.addAuditLog({
      id: `AUD-${Date.now()}`,
      timestamp: new Date().toISOString(),
      userId: auditUser?.id || referral.lhwId,
      userName: auditUser?.name || referral.lhwName,
      userRole: auditUser?.role || 'LHW',
      action: 'CREATE_REFERRAL',
      entityType: 'REFERRAL',
      entityId: referral.id,
      details: `Initiated ${referral.urgency} referral for ${referral.patientName} to ${referral.targetFacilityName}. Reason: ${referral.reason}.`,
      ipAddress: '192.168.1.100',
    });
  }

  updateReferralStatus(
    id,
    status,
    notes,
    outcome,
    auditUser
  ) {
    const referrals = this.getReferrals();
    const index = referrals.findIndex((r) => r.id === id);
    if (index === -1) return undefined;

    referrals[index] = {
      ...referrals[index],
      status,
      statusNotes: notes || referrals[index].statusNotes,
      clinicalOutcomeSummary: outcome || referrals[index].clinicalOutcomeSummary,
      completedAt: status === 'COMPLETED' ? new Date().toISOString() : referrals[index].completedAt,
      followUpStatus: status === 'COMPLETED' ? 'DONE' : referrals[index].followUpStatus,
    };

    this.setItem(STORAGE_KEYS.REFERRALS, referrals);

    this.addAuditLog({
      id: `AUD-${Date.now()}`,
      timestamp: new Date().toISOString(),
      userId: auditUser?.id || 'SYSTEM',
      userName: auditUser?.name || 'System User',
      userRole: auditUser?.role || 'SUPERVISOR',
      action: 'UPDATE_REFERRAL_STATUS',
      entityType: 'REFERRAL',
      entityId: id,
      details: `Referral status updated to ${status}. Notes: ${notes || 'N/A'}`,
      ipAddress: '192.168.1.100',
    });

    return referrals[index];
  }

  // FACILITIES
  getFacilities() {
    return this.getItem(STORAGE_KEYS.FACILITIES, DEMO_FACILITIES);
  }

  // POSTNATAL
  getPostnatalRecords() {
    return this.getItem(STORAGE_KEYS.POSTNATAL, DEMO_POSTNATAL);
  }

  addPostnatalRecord(record, auditUser) {
    const records = this.getPostnatalRecords();
    records.unshift(record);
    this.setItem(STORAGE_KEYS.POSTNATAL, records);

    this.addToSyncQueue({
      id: `SYNC-${Date.now()}`,
      entityType: 'POSTNATAL',
      action: 'CREATE',
      payload: record,
      timestamp: new Date().toISOString(),
      retryCount: 0,
      status: 'PENDING',
    });

    this.addAuditLog({
      id: `AUD-${Date.now()}`,
      timestamp: new Date().toISOString(),
      userId: auditUser?.id || record.lhwId,
      userName: auditUser?.name || 'LHW',
      userRole: auditUser?.role || 'LHW',
      action: 'RECORD_POSTNATAL_CHECK',
      entityType: 'PREGNANCY',
      entityId: record.pregnancyId,
      details: `Recorded ${record.postnatalCheckStage} postnatal check for ${record.patientName}. Outcome: ${record.outcome}.`,
      ipAddress: '192.168.1.100',
    });
  }

  // NOTIFICATIONS
  getNotifications() {
    return this.getItem(STORAGE_KEYS.NOTIFICATIONS, DEMO_NOTIFICATIONS);
  }

  sendNotification(notif) {
    const list = this.getNotifications();
    list.unshift(notif);
    this.setItem(STORAGE_KEYS.NOTIFICATIONS, list);
  }

  // AUDIT LOGS
  getAuditLogs() {
    return this.getItem(STORAGE_KEYS.AUDIT_LOGS, DEMO_AUDIT_LOGS);
  }

  addAuditLog(log) {
    const logs = this.getAuditLogs();
    logs.unshift(log);
    // Keep last 200 logs
    if (logs.length > 200) logs.length = 200;
    this.setItem(STORAGE_KEYS.AUDIT_LOGS, logs);
  }

  // SYNC QUEUE
  getSyncQueue() {
    return this.getItem(STORAGE_KEYS.SYNC_QUEUE, []);
  }

  addToSyncQueue(item) {
    const queue = this.getSyncQueue();
    queue.push(item);
    this.setItem(STORAGE_KEYS.SYNC_QUEUE, queue);
  }

  clearSyncQueue() {
    this.setItem(STORAGE_KEYS.SYNC_QUEUE, []);
  }

  // RESET TO DEFAULT DEMO STATE
  resetToDefaultDemoData() {
    if (!this.isBrowser) return;
    localStorage.setItem(STORAGE_KEYS.PREGNANCIES, JSON.stringify(DEMO_PREGNANCIES));
    localStorage.setItem(STORAGE_KEYS.PATIENTS, JSON.stringify(DEMO_PATIENTS));
    localStorage.setItem(STORAGE_KEYS.ANC_VISITS, JSON.stringify(DEMO_ANC_VISITS));
    localStorage.setItem(STORAGE_KEYS.SCREENINGS, JSON.stringify(DEMO_SCREENINGS));
    localStorage.setItem(STORAGE_KEYS.REFERRALS, JSON.stringify(DEMO_REFERRALS));
    localStorage.setItem(STORAGE_KEYS.POSTNATAL, JSON.stringify(DEMO_POSTNATAL));
    localStorage.setItem(STORAGE_KEYS.FACILITIES, JSON.stringify(DEMO_FACILITIES));
    localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(DEMO_NOTIFICATIONS));
    localStorage.setItem(STORAGE_KEYS.AUDIT_LOGS, JSON.stringify(DEMO_AUDIT_LOGS));
    localStorage.setItem(STORAGE_KEYS.SYNC_QUEUE, JSON.stringify([]));
  }
}

export const dataStore = new DataStore();
