/**
 * CLINICAL RULE ENGINE UNIT & INTEGRATION TESTS
 * 
 * Pakistan LHW Maternal & Child Health Digital Toolkit
 */

const { evaluateClinicalRisk, APPROVED_CLINICAL_RULES } = require('../lib/rules-engine');

describe('Deterministic Clinical Rule Engine (v1.0.4)', () => {
  test('Rule Engine loads all approved MoNHSRC/WHO clinical rules', () => {
    expect(APPROVED_CLINICAL_RULES.length).toBeGreaterThan(0);
    const allApproved = APPROVED_CLINICAL_RULES.every((r) => r.status === 'APPROVED');
    expect(allApproved).toBe(true);
  });

  test('Triggers HIGH_RISK on Severe Preeclampsia (BP 150/95 with severe headache)', () => {
    const result = evaluateClinicalRisk({
      systolicBP: 150,
      diastolicBP: 95,
      gestationalAgeWeeks: 28,
      hasSevereHeadache: true,
      hasVisualDisturbances: true,
    });

    expect(result.riskCategory).toBe('HIGH_RISK');
    expect(result.referralRequired).toBe(true);
    expect(result.matchedRules.some((r) => r.ruleId === 'CR-HDP-001')).toBe(true);
  });

  test('Triggers HIGH_RISK on Antepartum Vaginal Bleeding', () => {
    const result = evaluateClinicalRisk({
      systolicBP: 110,
      diastolicBP: 70,
      gestationalAgeWeeks: 30,
      hasVaginalBleeding: true,
    });

    expect(result.riskCategory).toBe('HIGH_RISK');
    expect(result.referralRequired).toBe(true);
    expect(result.matchedRules.some((r) => r.ruleId === 'CR-APH-001')).toBe(true);
  });

  test('Classifies normal physiological pregnancy as LOW_RISK', () => {
    const result = evaluateClinicalRisk({
      systolicBP: 118,
      diastolicBP: 76,
      gestationalAgeWeeks: 16,
      hasSevereHeadache: false,
      hasVaginalBleeding: false,
      hasReducedFetalMovements: false,
      hasFeverOrFoulDischarge: false,
    });

    expect(result.riskCategory).toBe('LOW_RISK');
    expect(result.referralRequired).toBe(false);
  });
});
