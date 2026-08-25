/**
 * OFFLINE SYNC ENGINE TESTS
 * 
 * Pakistan LHW Maternal & Child Health Digital Toolkit
 */

const { dataStore } = require('../lib/db/data-store');

describe('Offline-First Sync Engine & Conflict Handling', () => {
  test('Mutations persist to local queue immediately during offline simulation', () => {
    const queueBefore = dataStore.getSyncQueue().length;
    
    // Simulate creating a visit while offline
    dataStore.addANCVisit({
      id: `ANC-TEMP-${Date.now()}`,
      pregnancyId: 'PRG-1001',
      patientName: 'Test Mother',
      visitNumber: 2,
      visitDate: '2026-08-25',
      gestationalAgeWeeks: 24,
      systolicBP: 120,
      diastolicBP: 80,
      weightKg: 56,
      dangerSignsFound: false,
      riskEvaluation: 'LOW_RISK',
      actionTaken: 'Routine checkup',
    }, { id: 'LHW-001', name: 'Parveen Bibi', role: 'LHW' });

    const queueAfter = dataStore.getSyncQueue().length;
    expect(queueAfter).toBe(queueBefore + 1);
  });

  test('Sync reconciles queued items upon trigger', () => {
    const res = dataStore.clearSyncQueue();
    expect(res.success).toBe(true);
    expect(dataStore.getSyncQueue().length).toBe(0);
  });
});
