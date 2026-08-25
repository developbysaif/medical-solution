/**
 * DATA QUALITY ASSURANCE & AUDIT ENGINE
 * 
 * Pakistan LHW Maternal & Child Health Platform
 * Implements automated validation checks on clinical, geographic, and pilot datasets.
 */

export class DataQualityChecker {
  /**
   * Evaluates a cohort of pregnancy records against clinical and structural integrity rules
   */
  evaluatePregnancyCohort(records) {
    const issues = [];
    const patientIdSet = new Set();
    let totalChecked = records.length;
    let validCount = 0;

    records.forEach((rec, idx) => {
      const recIssues = [];

      // 1. Duplicate Patient ID Check
      if (patientIdSet.has(rec.patientId)) {
        recIssues.push({ field: 'patientId', type: 'DUPLICATE_ID', msg: `Duplicate patient ID: ${rec.patientId}` });
      } else {
        patientIdSet.add(rec.patientId);
      }

      // 2. Maternal Age Validation (Physiologically plausible range: 12 to 55)
      if (!rec.patientAge || rec.patientAge < 12 || rec.patientAge > 55) {
        recIssues.push({ field: 'patientAge', type: 'INVALID_AGE', msg: `Invalid maternal age: ${rec.patientAge}` });
      }

      // 3. Gestational Age Validation (0 to 44 weeks)
      if (rec.gestationalAgeWeeks === undefined || rec.gestationalAgeWeeks < 0 || rec.gestationalAgeWeeks > 44) {
        recIssues.push({ field: 'gestationalAgeWeeks', type: 'INVALID_GA', msg: `Impossible gestational age: ${rec.gestationalAgeWeeks}w` });
      }

      // 4. Parity & Gravida Coherence
      if (rec.parity !== undefined && rec.gravida !== undefined && rec.parity >= rec.gravida) {
        recIssues.push({ field: 'parity/gravida', type: 'INCOHERENT_PARITY', msg: `Parity (${rec.parity}) cannot be >= Gravida (${rec.gravida})` });
      }

      // 5. Geographic Consistency (District & Union Council)
      if (!rec.district || !rec.unionCouncil) {
        recIssues.push({ field: 'geographic', type: 'MISSING_GEOGRAPHY', msg: 'Missing district or union council assignment' });
      }

      // 6. Risk Level Validity
      if (!['LOW_RISK', 'NEEDS_REVIEW', 'HIGH_RISK'].includes(rec.currentRiskLevel)) {
        recIssues.push({ field: 'currentRiskLevel', type: 'INVALID_RISK_LEVEL', msg: `Unknown risk level: ${rec.currentRiskLevel}` });
      }

      if (recIssues.length > 0) {
        issues.push({ index: idx, recordId: rec.id, patientName: rec.patientName, issues: recIssues });
      } else {
        validCount++;
      }
    });

    const qualityScore = totalChecked > 0 ? ((validCount / totalChecked) * 100).toFixed(1) : 100;

    return {
      timestamp: new Date().toISOString(),
      totalRecordsEvaluated: totalChecked,
      validRecordsCount: validCount,
      flaggedRecordsCount: issues.length,
      dataQualityScorePercent: Number(qualityScore),
      isProductionReady: issues.length === 0,
      detailedIssues: issues,
    };
  }

  /**
   * Verifies de-identification and consent flags for future ML datasets
   */
  evaluateMLDatasetCompliance(mlRecords) {
    const violations = [];

    mlRecords.forEach((rec, idx) => {
      // 1. Consent Verification
      if (!rec.patientConsentObtained) {
        violations.push({ index: idx, error: 'MISSING_INFORMED_CONSENT', msg: 'Record lacks explicit patient research consent' });
      }

      // 2. Direct PII Leak Check (CNIC, Exact Phone, Full Patient Name)
      if (rec.patientCnic || rec.patientPhone || rec.patientFullName) {
        violations.push({ index: idx, error: 'PII_DETECTED', msg: 'Direct PII found in ML feature table (CNIC/Phone/FullName)' });
      }

      // 3. De-identification Hash Check
      if (!rec.deidentifiedSubjectId || !rec.deidentifiedSubjectId.startsWith('SUBJ-')) {
        violations.push({ index: idx, error: 'INVALID_DEIDENTIFIED_ID', msg: 'Missing or malformed deidentified subject token' });
      }
    });

    return {
      timestamp: new Date().toISOString(),
      recordsChecked: mlRecords.length,
      violationsCount: violations.length,
      isCompliantForMLTraining: violations.length === 0,
      violations,
    };
  }
}

export const dataQualityChecker = new DataQualityChecker();
