

export const CLINICAL_RULES_VERSION = 'v1.0.4-PAK-MCH';

export const APPROVED_CLINICAL_RULES = [
  {
    id: 'CR-001',
    code: 'RULE_SEVERE_PREECLAMPSIA',
    title: 'Severe Preeclampsia Danger Sign Screen',
    titleUrdu: 'شدید پری ایکلیمپشیا (خطرناک ہائی بلڈ پریشر)',
    description: 'Triggers when elevated BP is accompanied by neurological danger signs (severe headache, visual disturbance) or marked edema.',
    version: '1.0.4',
    source: 'Pakistan National Maternal Health Guidelines 2024 / WHO ANC Recommendation Section 4.2',
    riskLevel: 'HIGH_RISK',
    status: 'APPROVED',
    approvedBy: 'National Maternal & Child Health Advisory Committee, Islamabad',
    approvalDate: '2024-01-15',
    effectiveDate: '2024-02-01',
    conditionsDescription: 'Systolic BP >= 140 mmHg OR Diastolic BP >= 90 mmHg WITH (Severe Headache OR Blurred Vision OR Facial/Hand Swelling)',
    referralRecommendation: 'Immediate emergency transfer to nearest Comprehensive EmONC facility (THQ/DHQ). Prepare for urgent obstetric stabilization.',
    referralRecommendationUrdu: 'فوری طور پر قریبی ایمرجنسی ہسپتال (THQ/DHQ) منتقل کریں۔ ہنگامی طبی معائنے کی ضرورت ہے۔',
  },
  {
    id: 'CR-002',
    code: 'RULE_CRITICAL_HYPERTENSION',
    title: 'Severe Hypertensive Emergency in Pregnancy',
    titleUrdu: 'انتہائی شدید ہائی بلڈ پریشر (ایمرجنسی)',
    description: 'Severe systolic elevation >= 160 or diastolic elevation >= 110 mmHg regardless of secondary symptoms.',
    version: '1.0.4',
    source: 'Pakistan MoNHSRC Obstetric Emergency Protocol 2024',
    riskLevel: 'HIGH_RISK',
    status: 'APPROVED',
    approvedBy: 'National Maternal & Child Health Advisory Committee, Islamabad',
    approvalDate: '2024-01-15',
    effectiveDate: '2024-02-01',
    conditionsDescription: 'Systolic BP >= 160 mmHg OR Diastolic BP >= 110 mmHg',
    referralRecommendation: 'Emergency hospital referral. Critical risk of eclamptic seizure or placental abruption.',
    referralRecommendationUrdu: 'ہنگامی ہسپتال ریفرل۔ جھٹکے (دورے) یا دیگر پیچیدگیوں کا شدید خطرہ۔',
  },
  {
    id: 'CR-003',
    code: 'RULE_ANTEPARTUM_HEMORRHAGE',
    title: 'Antepartum Vaginal Bleeding',
    titleUrdu: 'دورانِ حمل خون کا اخراج (Vaginal Bleeding)',
    description: 'Any active vaginal bleeding during the second or third trimester.',
    version: '1.0.4',
    source: 'WHO Recommendations on Antenatal Care for a Positive Pregnancy Experience',
    riskLevel: 'HIGH_RISK',
    status: 'APPROVED',
    approvedBy: 'National Maternal & Child Health Advisory Committee, Islamabad',
    approvalDate: '2024-01-15',
    effectiveDate: '2024-02-01',
    conditionsDescription: 'hasVaginalBleeding === true at any gestational stage',
    referralRecommendation: 'Immediate emergency referral. Arrange safe transport (Ambulance 1122). Do not perform digital vaginal examination.',
    referralRecommendationUrdu: 'فوری ایمرجنسی ریفرل۔ محفوظ ایمبولینس (1122) کا انتظام کریں۔ اندرونی معائنہ ہرگز نہ کریں۔',
  },
  {
    id: 'CR-004',
    code: 'RULE_FETAL_MOVEMENT_DECREASE',
    title: 'Markedly Reduced or Absent Fetal Movements',
    titleUrdu: 'بچے کی حرکت میں واضح کمی یا بندش',
    description: 'Mother reports significant reduction or absence of baby movements in the last 12-24 hours after 24 weeks gestation.',
    version: '1.0.4',
    source: 'Pakistan National MCH Guidelines & RCOG Fetal Movement Advisory',
    riskLevel: 'HIGH_RISK',
    status: 'APPROVED',
    approvedBy: 'National Maternal & Child Health Advisory Committee, Islamabad',
    approvalDate: '2024-01-15',
    effectiveDate: '2024-02-01',
    conditionsDescription: 'hasReducedFetalMovement === true and Gestational Age >= 24 weeks',
    referralRecommendation: 'Urgent referral for Cardiotocography (CTG) and ultrasound biophysical profile at THQ or DHQ.',
    referralRecommendationUrdu: 'بچے کے دل کی دھڑکن اور الٹراساؤنڈ معائنے کے لیے فوری تحصیل یا ڈسٹرکٹ ہسپتال ریفر کریں۔',
  },
  {
    id: 'CR-005',
    code: 'RULE_MATERNAL_SEPSIS_SUSPICION',
    title: 'Maternal Pyrexia & Potential Sepsis',
    titleUrdu: 'تیز بخار اور انفیکشن کے خطرات',
    description: 'High fever (>38.5C / 101F) with rigors, abdominal tenderness, or foul vaginal discharge.',
    version: '1.0.4',
    source: 'Surviving Sepsis Campaign in Obstetrics & Pakistan MoNHSRC SOP',
    riskLevel: 'HIGH_RISK',
    status: 'APPROVED',
    approvedBy: 'National Maternal & Child Health Advisory Committee, Islamabad',
    approvalDate: '2024-01-15',
    effectiveDate: '2024-02-01',
    conditionsDescription: 'hasHighFever === true WITH (hasSevereAbdominalPain === true OR foul symptoms)',
    referralRecommendation: 'Urgent clinical evaluation at nearest RHC/THQ for parenteral antibiotics and sepsis workup.',
    referralRecommendationUrdu: 'اینٹی بائیوٹک اور فوری معائنے کے لیے قریبی رورل ہیلتھ سنٹر یا ٹی ایچ کیو ہسپتال منتقل کریں۔',
  },
  {
    id: 'CR-006',
    code: 'RULE_PRETERM_PROM',
    title: 'Premature Rupture of Membranes (Water Breaking Early)',
    titleUrdu: 'وقت سے پہلے پانی کی تھیلی کا پھٹنا',
    description: 'Continuous leaking of watery amniotic fluid prior to full term.',
    version: '1.0.4',
    source: 'Pakistan Maternal Health Protocols 2024',
    riskLevel: 'HIGH_RISK',
    status: 'APPROVED',
    approvedBy: 'National Maternal & Child Health Advisory Committee, Islamabad',
    approvalDate: '2024-01-15',
    effectiveDate: '2024-02-01',
    conditionsDescription: 'hasWaterBreakingEarly === true',
    referralRecommendation: 'Immediate transfer to facility with neonatal resuscitation and pediatric nursery (THQ/DHQ).',
    referralRecommendationUrdu: 'بچے کے فوری علاج اور نگہداشت کی سہولت والے ہسپتال منتقل کریں۔',
  },
  {
    id: 'CR-007',
    code: 'RULE_MODERATE_HYPERTENSION_ISOLATED',
    title: 'Mild-to-Moderate Gestational Hypertension (Isolated)',
    titleUrdu: 'معتدل بلڈ پریشر میں اضافہ',
    description: 'Elevated BP without acute systemic danger signs.',
    version: '1.0.4',
    source: 'Pakistan National Maternal Guidelines 2024',
    riskLevel: 'NEEDS_REVIEW',
    status: 'APPROVED',
    approvedBy: 'National Maternal & Child Health Advisory Committee, Islamabad',
    approvalDate: '2024-01-15',
    effectiveDate: '2024-02-01',
    conditionsDescription: '(Systolic BP >= 140 OR Diastolic BP >= 90) AND no visual disturbance or severe headache',
    referralRecommendation: 'Schedule medical officer evaluation at RHC within 48 hours. Monitor BP daily and advise bed rest.',
    referralRecommendationUrdu: '48 گھنٹوں کے اندر میڈیکل آفیسر سے چیک اپ کروائیں اور روزانہ بلڈ پریشر چیک کریں۔',
  },
  {
    id: 'CR-008',
    code: 'RULE_OBSTETRIC_HISTORY_RISK',
    title: 'High-Risk Obstetric History (Grand Multipara / Previous C-Section)',
    titleUrdu: 'پچھلے حمل کی پیچیدگیاں یا متعدد آپریشن',
    description: 'Parity >= 5 or previous stillbirth/multiple cesareans requiring planned institutional delivery.',
    version: '1.0.4',
    source: 'National LHW Program Care Protocol',
    riskLevel: 'NEEDS_REVIEW',
    status: 'APPROVED',
    approvedBy: 'National Maternal & Child Health Advisory Committee, Islamabad',
    approvalDate: '2024-01-15',
    effectiveDate: '2024-02-01',
    conditionsDescription: 'Parity >= 5 OR Previous C-Sections >= 2 OR Previous Stillbirths >= 1',
    referralRecommendation: 'Plan birth delivery exclusively at an EmONC-equipped facility. Ensure blood donor matching.',
    referralRecommendationUrdu: 'پیدائش کا منصوبہ صرف بڑے ہسپتال میں بنائیں اور خون کے عطیہ دہندگان کا پہلے سے انتظام رکھیں۔',
  },
];













/**
 * Deterministic Clinical Rule Engine
 * Evaluates patient screening inputs against verified Pakistan maternal protocols.
 * Guarantees zero hallucination and 100% offline predictability.
 */
export function evaluateMaternalScreening(
  screening












,
  obstetricHistory





) {
  const triggered = [];

  const sys = screening.systolicBP || 0;
  const dia = screening.diastolicBP || 0;
  const ga = screening.gestationalAgeWeeks || 20;

  // 1. Check Critical Hypertension
  if (sys >= 160 || dia >= 110) {
    const rule = APPROVED_CLINICAL_RULES.find((r) => r.code === 'RULE_CRITICAL_HYPERTENSION');
    if (rule) triggered.push(rule);
  }

  // 2. Check Severe Preeclampsia Danger Signs
  if (
    (sys >= 140 || dia >= 90) &&
    (screening.hasSevereHeadache || screening.hasBlurredVision || screening.hasSwellingFaceHands)
  ) {
    const rule = APPROVED_CLINICAL_RULES.find((r) => r.code === 'RULE_SEVERE_PREECLAMPSIA');
    if (rule && !triggered.some((r) => r.code === rule.code)) triggered.push(rule);
  }

  // 3. Check Vaginal Bleeding
  if (screening.hasVaginalBleeding) {
    const rule = APPROVED_CLINICAL_RULES.find((r) => r.code === 'RULE_ANTEPARTUM_HEMORRHAGE');
    if (rule) triggered.push(rule);
  }

  // 4. Check Reduced Fetal Movement
  if (screening.hasReducedFetalMovement && ga >= 24) {
    const rule = APPROVED_CLINICAL_RULES.find((r) => r.code === 'RULE_FETAL_MOVEMENT_DECREASE');
    if (rule) triggered.push(rule);
  }

  // 5. Check High Fever / Sepsis danger
  if (screening.hasHighFever && (screening.hasSevereAbdominalPain || sys < 90)) {
    const rule = APPROVED_CLINICAL_RULES.find((r) => r.code === 'RULE_MATERNAL_SEPSIS_SUSPICION');
    if (rule) triggered.push(rule);
  }

  // 6. Check PROM
  if (screening.hasWaterBreakingEarly) {
    const rule = APPROVED_CLINICAL_RULES.find((r) => r.code === 'RULE_PRETERM_PROM');
    if (rule) triggered.push(rule);
  }

  // 7. Check Isolated Moderate Hypertension
  if (
    (sys >= 140 || dia >= 90) &&
    !triggered.some((r) => r.riskLevel === 'HIGH_RISK')
  ) {
    const rule = APPROVED_CLINICAL_RULES.find((r) => r.code === 'RULE_MODERATE_HYPERTENSION_ISOLATED');
    if (rule) triggered.push(rule);
  }

  // 8. Check Obstetric History Risk
  if (obstetricHistory) {
    const isGrandMultipara = (obstetricHistory.parity || 0) >= 5;
    const isMultipleCSection = (obstetricHistory.previousCesareans || 0) >= 2;
    const hasStillbirth = (obstetricHistory.previousStillbirths || 0) >= 1;
    if (isGrandMultipara || isMultipleCSection || hasStillbirth) {
      const rule = APPROVED_CLINICAL_RULES.find((r) => r.code === 'RULE_OBSTETRIC_HISTORY_RISK');
      if (rule && !triggered.some((r) => r.code === rule.code)) triggered.push(rule);
    }
  }

  // Determine overall risk level
  const hasHighRisk = triggered.some((r) => r.riskLevel === 'HIGH_RISK');
  const hasNeedsReview = triggered.some((r) => r.riskLevel === 'NEEDS_REVIEW');

  let riskLevel = 'LOW_RISK';
  let urgency = 'ROUTINE';
  let recommendedFacilityType = 'BHU';

  if (hasHighRisk) {
    riskLevel = 'HIGH_RISK';
    urgency = 'EMERGENCY';
    recommendedFacilityType = 'THQ';
  } else if (hasNeedsReview) {
    riskLevel = 'NEEDS_REVIEW';
    urgency = 'URGENT';
    recommendedFacilityType = 'RHC';
  }

  // Compose summaries
  let summary = '';
  let summaryUrdu = '';
  const actionPoints = [];
  const actionPointsUrdu = [];

  if (riskLevel === 'HIGH_RISK') {
    summary = `CRITICAL ALERT: ${triggered.length} clinical danger sign(s) triggered. Immediate hospital transfer required as per Pakistan National Maternal Guidelines.`;
    summaryUrdu = `اہم انتباہ: مریضہ میں ${triggered.length} خطرے کی علامات پائی گئی ہیں۔ قومی پروٹوکول کے مطابق فوری ہسپتال ریفرل لازمی ہے۔`;
    actionPoints.push('Call Emergency Transport / Rescue 1122 immediately');
    actionPoints.push('Notify Family & Health Supervisor of urgent transfer');
    actionPoints.push('Direct patient to nearest THQ/DHQ EmONC facility');
    actionPointsUrdu.push('فوری طور پر ایمبولینس (1122) یا ایمرجنسی گاڑی کا انتظام کریں');
    actionPointsUrdu.push('نگران سپروائزر اور فیملی کو فوری مطلع کریں');
    actionPointsUrdu.push('مریضہ کو تحصیل یا ڈسٹرکٹ ہسپتال لے جائیں');
  } else if (riskLevel === 'NEEDS_REVIEW') {
    summary = `ATTENTION: ${triggered.length} risk factor(s) identified requiring Medical Officer review within 24-48 hours.`;
    summaryUrdu = `توجہ طلب: مریضہ میں ${triggered.length} خطرے کے عوامل ہیں جن کے لیے 24 سے 48 گھنٹوں میں ڈاکٹر کا معائنہ ضروری ہے۔`;
    actionPoints.push('Schedule RHC Medical Officer visit within 48 hours');
    actionPoints.push('Advise rest and continue prescribed Iron-Folic Acid');
    actionPoints.push('Educate family on emergency danger signs');
    actionPointsUrdu.push('48 گھنٹوں کے اندر قریبی بی ایچ یو یا آر ایچ سی ڈاکٹر سے رجوع کریں');
    actionPointsUrdu.push('آرام اور آئرن فولک ایسڈ کی باقاعدہ خوراک کی تاکید کریں');
    actionPointsUrdu.push('خاندان کو خطرے کی علامات کے بارے میں آگاہ کریں');
  } else {
    summary = 'Routine Maternal Status: Normal clinical parameters. Continue scheduled Antenatal Care (ANC) visits and preventive supplementation.';
    summaryUrdu = 'نارمل کیفیت: تمام طبی اشارے تسلی بخش ہیں۔ معمول کے مطابق اے این سی وزٹس اور آئرن کی گولیاں جاری رکھیں۔';
    actionPoints.push('Continue monthly ANC visits');
    actionPoints.push('Provide Iron-Folic Acid & Tetanus Toxoid as scheduled');
    actionPoints.push('Advise balanced diet and hydration');
    actionPointsUrdu.push('ماہانہ اے این سی وزٹ کا شیڈول جاری رکھیں');
    actionPointsUrdu.push('آئرن کی گولیاں اور حفاظتی ٹیکوں کا تسلسل برقرار رکھیں');
    actionPointsUrdu.push('متوازن غذا اور پانی کا زیادہ استعمال تجویز کریں');
  }

  return {
    riskLevel,
    riskCategory: riskLevel,
    referralRequired: riskLevel === 'HIGH_RISK',
    primaryAction: summary,
    matchedRules: triggered.map((r) => ({ ruleId: r.id || r.code, title: r.title, riskLevel: r.riskLevel })),
    triggeredRules: triggered,
    summary,
    summaryUrdu,
    referralRecommended: riskLevel === 'HIGH_RISK' || riskLevel === 'NEEDS_REVIEW',
    recommendedFacilityType,
    urgency,
    actionPoints,
    actionPointsUrdu,
  };
}

export function evaluateClinicalRisk(params = {}) {
  const screeningInput = {
    systolicBP: params.systolicBP || 0,
    diastolicBP: params.diastolicBP || 0,
    gestationalAgeWeeks: params.gestationalAgeWeeks || 20,
    hasSevereHeadache: params.hasSevereHeadache || false,
    hasBlurredVision: params.hasVisualDisturbances || params.hasBlurredVision || false,
    hasSwellingFaceHands: params.hasFacialSwelling || params.hasSwellingFaceHands || false,
    hasVaginalBleeding: params.hasVaginalBleeding || false,
    hasReducedFetalMovement: params.hasReducedFetalMovements || params.hasReducedFetalMovement || false,
    hasHighFever: params.hasFeverOrFoulDischarge || params.hasHighFever || false,
    hasSevereAbdominalPain: params.hasSevereAbdominalPain || false,
    hasWaterBreakingEarly: params.hasFluidLeaking || params.hasWaterBreakingEarly || false,
  };

  const historyInput = {
    parity: params.parity || 0,
    previousCesareans: params.previousCesareans || 0,
    previousStillbirths: params.previousStillbirths || 0,
  };

  return evaluateMaternalScreening(screeningInput, historyInput);
}

