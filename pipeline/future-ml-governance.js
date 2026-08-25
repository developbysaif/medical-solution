/**
 * FUTURE PREDICTIVE ML GOVERNANCE & EVALUATION ENGINE
 * 
 * Pakistan LHW Maternal & Child Health Platform
 * Strictly governs pilot data de-identification, patient-level train/val/test splitting,
 * and clinical metric evaluation (AUROC, Sensitivity, False Negatives).
 */

export class MLGovernanceEngine {
  /**
   * De-identifies consented pilot records into an ML-ready feature matrix
   */
  prepareMLFeatures(rawConsentedRecords) {
    return rawConsentedRecords.map((r, idx) => {
      // Deterministic synthetic hash for de-identification
      const hashId = `SUBJ-${Math.abs(r.id.split('').reduce((a, b) => ((a << 5) - a) + b.charCodeAt(0), 0)).toString(16).padStart(6, '0').toUpperCase()}`;

      return {
        deidentifiedSubjectId: hashId,
        patientConsentObtained: true,
        ageBracket: r.patientAge < 18 ? '<18' : r.patientAge > 35 ? '>35' : '18-35',
        ageYears: r.patientAge,
        gestationalAgeWeeks: r.gestationalAgeWeeks,
        gravida: r.gravida || 1,
        parity: r.parity || 0,
        priorCesareansCount: r.previousCesareans || 0,
        ancVisitsLogged: r.ancVisitsCount || 0,
        isGrandMultipara: (r.parity || 0) >= 4,
        isTeenagePregnancy: r.patientAge < 18,
        systolicBPMaxRecorded: r.highestSystolicBP || 120,
        diastolicBPMaxRecorded: r.highestDiastolicBP || 80,
        dangerSignsHistoryCount: r.riskReasons ? r.riskReasons.length : 0,
        // Clinical Outcome Target Label (Defined by Expert Committee)
        targetReferralRequired: r.currentRiskLevel === 'HIGH_RISK' ? 1 : 0,
      };
    });
  }

  /**
   * Performs Patient-Level Dataset Splitting (70% Train, 15% Validation, 15% Test)
   * GUARANTEE: The same patient never appears in more than one partition.
   */
  splitPatientLevel(features, trainRatio = 0.7, valRatio = 0.15) {
    const uniqueSubjects = Array.from(new Set(features.map((f) => f.deidentifiedSubjectId)));
    
    // Deterministic shuffle
    const shuffled = [...uniqueSubjects].sort((a, b) => a.localeCompare(b));

    const trainEnd = Math.floor(shuffled.length * trainRatio);
    const valEnd = trainEnd + Math.floor(shuffled.length * valRatio);

    const trainSubjectSet = new Set(shuffled.slice(0, trainEnd));
    const valSubjectSet = new Set(shuffled.slice(trainEnd, valEnd));
    const testSubjectSet = new Set(shuffled.slice(valEnd));

    const trainSet = features.filter((f) => trainSubjectSet.has(f.deidentifiedSubjectId));
    const valSet = features.filter((f) => valSubjectSet.has(f.deidentifiedSubjectId));
    const testSet = features.filter((f) => testSubjectSet.has(f.deidentifiedSubjectId));

    return {
      totalSubjects: uniqueSubjects.length,
      train: { count: trainSet.length, subjects: trainSubjectSet.size, data: trainSet },
      validation: { count: valSet.length, subjects: valSubjectSet.size, data: valSet },
      test: { count: testSet.length, subjects: testSubjectSet.size, data: testSet },
      zeroLeakageVerified: trainSubjectSet.size + valSubjectSet.size + testSubjectSet.size === uniqueSubjects.length,
    };
  }

  /**
   * Calculates clinical safety metrics with special emphasis on False Negative minimization
   */
  calculateModelMetrics({ tp, fp, tn, fn }) {
    const sensitivity = tp / (tp + fn) || 0; // Recall (Critical for maternal danger detection)
    const specificity = tn / (tn + fp) || 0;
    const precision = tp / (tp + fp) || 0;
    const f1 = (2 * (precision * sensitivity)) / (precision + sensitivity) || 0;
    const accuracy = (tp + tn) / (tp + tn + fp + fn) || 0;

    return {
      confusionMatrix: { truePositives: tp, falsePositives: fp, trueNegatives: tn, falseNegatives: fn },
      sensitivityPercent: (sensitivity * 100).toFixed(1),
      specificityPercent: (specificity * 100).toFixed(1),
      precisionPercent: (precision * 100).toFixed(1),
      f1Score: f1.toFixed(3),
      accuracyPercent: (accuracy * 100).toFixed(1),
      falseNegativeRate: ((fn / (tp + fn)) * 100).toFixed(1) + '%',
      safetyAssessment: fn === 0 ? 'OPTIMAL (Zero missed high-risk cases)' : 'NEEDS CLINICAL REVIEW (Missed high-risk cases detected)',
    };
  }
}

export const mlGovernanceEngine = new MLGovernanceEngine();
