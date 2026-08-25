













export const DEMO_FACILITIES = [
  {
    id: 'FAC-001',
    name: 'District Headquarter (DHQ) Hospital Rawalpindi',
    nameUrdu: 'ڈسٹرکٹ ہیڈ کوارٹر ہسپتال راولپنڈی',
    type: 'DHQ',
    district: 'Rawalpindi',
    tehsil: 'Rawalpindi',
    address: 'Kashmir Road, Saddar, Rawalpindi',
    phone: '+92-51-9290301',
    emergencyPhone: '1122 / +92-51-9290305',
    hasObstetricCare: true,
    hasComprehensiveEmONC: true,
    hasBloodBank: true,
    hasAmbulanceService: true,
    isActive: true,
    isDemoFacility: true,
  },
  {
    id: 'FAC-002',
    name: 'Tehsil Headquarter (THQ) Hospital Gujar Khan',
    nameUrdu: 'تحصیل ہیڈ کوارٹر ہسپتال گوجر خان',
    type: 'THQ',
    district: 'Rawalpindi',
    tehsil: 'Gujar Khan',
    address: 'G.T. Road, Gujar Khan',
    phone: '+92-51-3510204',
    emergencyPhone: '+92-51-3510999',
    hasObstetricCare: true,
    hasComprehensiveEmONC: true,
    hasBloodBank: true,
    hasAmbulanceService: true,
    isActive: true,
    isDemoFacility: true,
  },
  {
    id: 'FAC-003',
    name: 'Tehsil Headquarter (THQ) Hospital Taxila',
    nameUrdu: 'تحصیل ہیڈ کوارٹر ہسپتال ٹیکسلا',
    type: 'THQ',
    district: 'Rawalpindi',
    tehsil: 'Taxila',
    address: 'Near Museum Road, Taxila',
    phone: '+92-51-4536700',
    emergencyPhone: '+92-51-4536705',
    hasObstetricCare: true,
    hasComprehensiveEmONC: true,
    hasBloodBank: true,
    hasAmbulanceService: true,
    isActive: true,
    isDemoFacility: true,
  },
  {
    id: 'FAC-004',
    name: 'Rural Health Center (RHC) Kahuta',
    nameUrdu: 'رورل ہیلتھ سنٹر کہوٹہ',
    type: 'RHC',
    district: 'Rawalpindi',
    tehsil: 'Kahuta',
    address: 'Main Bazar, Kahuta',
    phone: '+92-51-3311202',
    emergencyPhone: '+92-51-3311200',
    hasObstetricCare: true,
    hasComprehensiveEmONC: false,
    hasBloodBank: false,
    hasAmbulanceService: true,
    isActive: true,
    isDemoFacility: true,
  },
  {
    id: 'FAC-005',
    name: 'Rural Health Center (RHC) Mandra',
    nameUrdu: 'رورل ہیلتھ سنٹر مندرہ',
    type: 'RHC',
    district: 'Rawalpindi',
    tehsil: 'Gujar Khan',
    address: 'Chakwal Road, Mandra',
    phone: '+92-51-3591100',
    emergencyPhone: '+92-51-3591105',
    hasObstetricCare: true,
    hasComprehensiveEmONC: false,
    hasBloodBank: false,
    hasAmbulanceService: true,
    isActive: true,
    isDemoFacility: true,
  },
  {
    id: 'FAC-006',
    name: 'Basic Health Unit (BHU) Morgah',
    nameUrdu: 'بنیادی مرکز صحت مورگاہ',
    type: 'BHU',
    district: 'Rawalpindi',
    tehsil: 'Rawalpindi',
    address: 'Morgah Village, UC-14',
    phone: '+92-51-5487010',
    emergencyPhone: '+92-51-5487011',
    hasObstetricCare: true,
    hasComprehensiveEmONC: false,
    hasBloodBank: false,
    hasAmbulanceService: false,
    isActive: true,
    isDemoFacility: true,
  },
  {
    id: 'FAC-007',
    name: 'Basic Health Unit (BHU) Dhoke Ratta',
    nameUrdu: 'بنیادی مرکز صحت ڈھوک رتہ',
    type: 'BHU',
    district: 'Rawalpindi',
    tehsil: 'Rawalpindi',
    address: 'Dhoke Ratta, UC-08',
    phone: '+92-51-5554120',
    emergencyPhone: '+92-51-5554122',
    hasObstetricCare: true,
    hasComprehensiveEmONC: false,
    hasBloodBank: false,
    hasAmbulanceService: false,
    isActive: true,
    isDemoFacility: true,
  },
  {
    id: 'FAC-008',
    name: 'Holy Family Hospital (Tertiary Teaching Hospital)',
    nameUrdu: 'ہولی فیملی ہسپتال راولپنڈی',
    type: 'TERTIARY',
    district: 'Rawalpindi',
    tehsil: 'Rawalpindi',
    address: 'Satellite Town, Rawalpindi',
    phone: '+92-51-9290321',
    emergencyPhone: '1122',
    hasObstetricCare: true,
    hasComprehensiveEmONC: true,
    hasBloodBank: true,
    hasAmbulanceService: true,
    isActive: true,
    isDemoFacility: true,
  },
];

export const DEMO_SUPERVISORS = [
  {
    id: 'SUP-001',
    name: 'Dr. Ayesha Malik',
    nameUrdu: 'ڈاکٹر عائشہ ملک',
    email: 'ayesha.malik@health.punjab.gov.pk',
    phone: '+92-300-5544111',
    role: 'SUPERVISOR',
    district: 'Rawalpindi',
    tehsil: 'Rawalpindi',
    assignedLHWCount: 28,
    isActive: true,
  },
  {
    id: 'SUP-002',
    name: 'Dr. Farzana Bukhari',
    nameUrdu: 'ڈاکٹر فرزانہ بخاری',
    email: 'farzana.bukhari@health.punjab.gov.pk',
    phone: '+92-301-4433222',
    role: 'SUPERVISOR',
    district: 'Lahore',
    tehsil: 'Shalimar',
    assignedLHWCount: 32,
    isActive: true,
  },
  {
    id: 'SUP-003',
    name: 'Dr. Shabana Kausar',
    nameUrdu: 'ڈاکٹر شبانہ کوثر',
    email: 'shabana.kausar@health.kp.gov.pk',
    phone: '+92-333-9122334',
    role: 'SUPERVISOR',
    district: 'Peshawar',
    tehsil: 'Peshawar City',
    assignedLHWCount: 25,
    isActive: true,
  },
  {
    id: 'SUP-004',
    name: 'Dr. Samina Baloch',
    nameUrdu: 'ڈاکٹر ثمینہ بلوچ',
    email: 'samina.baloch@health.gob.pk',
    phone: '+92-321-8877665',
    role: 'SUPERVISOR',
    district: 'Quetta',
    tehsil: 'Chiltan',
    assignedLHWCount: 20,
    isActive: true,
  },
  {
    id: 'SUP-005',
    name: 'Dr. Nabila Memon',
    nameUrdu: 'ڈاکٹر نبیلہ میمن',
    email: 'nabila.memon@health.sindh.gov.pk',
    phone: '+92-300-2211998',
    role: 'SUPERVISOR',
    district: 'Hyderabad',
    tehsil: 'Latifabad',
    assignedLHWCount: 30,
    isActive: true,
  },
];

export const DEMO_LHWS = [
  {
    id: 'LHW-001',
    name: 'Parveen Bibi',
    nameUrdu: 'پروین بی بی',
    email: 'parveen.bibi@lhw.gov.pk',
    phone: '+92-312-5501001',
    role: 'LHW',
    district: 'Rawalpindi',
    tehsil: 'Rawalpindi',
    unionCouncil: 'UC-14 Morgah',
    assignedHouseholdCount: 154,
    isActive: true,
  },
  {
    id: 'LHW-002',
    name: 'Kausar Shaheen',
    nameUrdu: 'کوثر شاہین',
    email: 'kausar.shaheen@lhw.gov.pk',
    phone: '+92-312-5501002',
    role: 'LHW',
    district: 'Rawalpindi',
    tehsil: 'Rawalpindi',
    unionCouncil: 'UC-08 Dhoke Ratta',
    assignedHouseholdCount: 142,
    isActive: true,
  },
  {
    id: 'LHW-003',
    name: 'Rashida Bano',
    nameUrdu: 'راشدہ بانو',
    email: 'rashida.bano@lhw.gov.pk',
    phone: '+92-312-5501003',
    role: 'LHW',
    district: 'Rawalpindi',
    tehsil: 'Gujar Khan',
    unionCouncil: 'UC-22 Mandra',
    assignedHouseholdCount: 160,
    isActive: true,
  },
  {
    id: 'LHW-004',
    name: 'Shazia Akhtar',
    nameUrdu: 'شازیہ اختر',
    email: 'shazia.akhtar@lhw.gov.pk',
    phone: '+92-312-5501004',
    role: 'LHW',
    district: 'Rawalpindi',
    tehsil: 'Taxila',
    unionCouncil: 'UC-04 Wah Cantt',
    assignedHouseholdCount: 138,
    isActive: true,
  },
  {
    id: 'LHW-005',
    name: 'Zubaida Khatoon',
    nameUrdu: 'زبیدہ خاتون',
    email: 'zubaida.khatoon@lhw.gov.pk',
    phone: '+92-312-5501005',
    role: 'LHW',
    district: 'Rawalpindi',
    tehsil: 'Kahuta',
    unionCouncil: 'UC-11 Nara',
    assignedHouseholdCount: 120,
    isActive: true,
  },
];

// Generate 45 additional synthetic LHWs across Pakistan
const lhwNames = [
  { en: 'Nasreen Akhtar', ur: 'نسرین اختر' },
  { en: 'Farhat Jabeen', ur: 'فرحت جبین' },
  { en: 'Shamim Fatima', ur: 'شمیم فاطمہ' },
  { en: 'Rubina Yasmin', ur: 'روبینہ یاسمین' },
  { en: 'Tahira Parveen', ur: 'طاہرہ پروین' },
  { en: 'Shagufta Naz', ur: 'شگفتہ ناز' },
  { en: 'Sultana Begum', ur: 'سلطانہ بیگم' },
  { en: 'Asia Noreen', ur: 'آسیہ نورین' },
  { en: 'Munaza Batool', ur: 'منزہ بتول' },
  { en: 'Bushra Bibi', ur: 'بشریٰ بی بی' },
  { en: 'Saima Kanwal', ur: 'صائمہ کنول' },
  { en: 'Najma Shaheen', ur: 'نجمہ شاہین' },
  { en: 'Rehana Kausar', ur: 'ریحانہ کوثر' },
  { en: 'Fouzia Qadir', ur: 'فوزیہ قادر' },
  { en: 'Tasleem Akhtar', ur: 'تسلیم اختر' },
];

const tehsils = ['Rawalpindi', 'Gujar Khan', 'Taxila', 'Kahuta', 'Murree', 'Kallar Syedan', 'Kotli Sattian'];
const ucs = ['UC-01', 'UC-02', 'UC-05', 'UC-09', 'UC-12', 'UC-15', 'UC-18', 'UC-24', 'UC-30'];

for (let i = 6; i <= 50; i++) {
  const nameObj = lhwNames[(i - 6) % lhwNames.length];
  const tehsil = tehsils[i % tehsils.length];
  const uc = ucs[i % ucs.length];
  DEMO_LHWS.push({
    id: `LHW-${String(i).padStart(3, '0')}`,
    name: `${nameObj.en} (${i})`,
    nameUrdu: `${nameObj.ur}`,
    email: `lhw.${i}@punjab.gov.pk`,
    phone: `+92-312-550${String(1000 + i).slice(1)}`,
    role: 'LHW',
    district: 'Rawalpindi',
    tehsil,
    unionCouncil: `${uc} ${tehsil}`,
    assignedHouseholdCount: 130 + (i % 40),
    isActive: true,
  });
}

// Generate realistic synthetic patients and pregnancies
const firstNames = [
  { en: 'Fatima', ur: 'فاطمہ' },
  { en: 'Zainab', ur: 'زینب' },
  { en: 'Maryam', ur: 'مریم' },
  { en: 'Ayesha', ur: 'عائشہ' },
  { en: 'Khadija', ur: 'خدیجہ' },
  { en: 'Sadia', ur: 'سعدیہ' },
  { en: 'Hina', ur: 'حنا' },
  { en: 'Sanam', ur: 'صنم' },
  { en: 'Rabia', ur: 'رابعہ' },
  { en: 'Shumaila', ur: 'شمائلہ' },
  { en: 'Farida', ur: 'فریدہ' },
  { en: 'Ghazala', ur: 'غزالہ' },
  { en: 'Noreen', ur: 'نورین' },
  { en: 'Samreen', ur: 'ثمرین' },
  { en: 'Shabana', ur: 'شبانہ' },
  { en: 'Gulalai', ur: 'گلالئی' },
  { en: 'Bibi Bakhtawar', ur: 'بی بی بختاور' },
  { en: 'Tahira', ur: 'طاہرہ' },
  { en: 'Humaira', ur: 'حمیرا' },
  { en: 'Nazia', ur: 'نازیہ' },
];

const husbandNames = [
  { en: 'Muhammad Imran', ur: 'محمد عمران' },
  { en: 'Tariq Mehmood', ur: 'طارق محمود' },
  { en: 'Shahid Ali', ur: 'شاہد علی' },
  { en: 'Bilal Ahmed', ur: 'بلال احمد' },
  { en: 'Zulfiqar Khan', ur: 'ذوالفقار خان' },
  { en: 'Naveed Akhtar', ur: 'نوید اختر' },
  { en: 'Rashid Hussain', ur: 'راشد حسین' },
  { en: 'Asif Javed', ur: 'آصف جاوید' },
  { en: 'Sajid Mehmood', ur: 'ساجد محمود' },
  { en: 'Kashif Ali', ur: 'کاشف علی' },
  { en: 'Waseem Akram', ur: 'وسیم اکرم' },
  { en: 'Irfan Ullah', ur: 'عرفان اللہ' },
];

export const DEMO_PATIENTS = [];
export const DEMO_PREGNANCIES = [];
export const DEMO_ANC_VISITS = [];
export const DEMO_SCREENINGS = [];
export const DEMO_REFERRALS = [];
export const DEMO_POSTNATAL = [];
export const DEMO_NOTIFICATIONS = [];
export const DEMO_AUDIT_LOGS = [];

// Seed 500 Synthetic Pregnancies
const baseDate = new Date('2026-08-25');

for (let i = 1; i <= 500; i++) {
  const patientId = `PAT-${String(i).padStart(4, '0')}`;
  const pregnancyId = `PRG-${String(i).padStart(4, '0')}`;
  const fName = firstNames[(i * 7) % firstNames.length];
  const hName = husbandNames[(i * 3) % husbandNames.length];
  const lhw = DEMO_LHWS[(i - 1) % DEMO_LHWS.length];
  const age = 18 + (i % 24); // Age between 18 and 41
  
  // Calculate realistic gestational weeks (from 4 to 39 weeks)
  const gaWeeks = 6 + (i % 34);
  const lmp = new Date(baseDate.getTime() - gaWeeks * 7 * 24 * 60 * 60 * 1000);
  const edd = new Date(lmp.getTime() + 280 * 24 * 60 * 60 * 1000);

  const parity = i % 6;
  const gravida = parity + (i % 2);
  const livingChildren = parity;
  const prevCesareans = parity >= 2 && i % 4 === 0 ? 1 : i % 10 === 0 ? 2 : 0;
  const prevStillbirths = i % 15 === 0 ? 1 : 0;

  // Determine Risk Distribution (75% LOW_RISK, 15% NEEDS_REVIEW, 10% HIGH_RISK)
  let riskLevel = 'LOW_RISK';
  const riskReasons = [];
  const riskReasonsUrdu = [];

  if (i % 10 === 0) {
    riskLevel = 'HIGH_RISK';
    riskReasons.push('Severe Elevated BP (>=140/90) with Persistent Throbbing Headache');
    riskReasonsUrdu.push('شدید ہائی بلڈ پریشر اور سر میں مسلسل شدید درد');
  } else if (i % 17 === 0) {
    riskLevel = 'HIGH_RISK';
    riskReasons.push('Antepartum Spotting / Vaginal Bleeding at 32 weeks');
    riskReasonsUrdu.push('حمل میں خون کا اخراج (Vaginal Bleeding)');
  } else if (i % 7 === 0) {
    riskLevel = 'NEEDS_REVIEW';
    riskReasons.push('Mild Gestational Hypertension (BP 140/92) requiring 48h re-evaluation');
    riskReasonsUrdu.push('معتدل بلڈ پریشر میں اضافہ — 48 گھنٹوں میں چیک اپ مطلوب');
  } else if (prevCesareans >= 2 || parity >= 5) {
    riskLevel = 'NEEDS_REVIEW';
    riskReasons.push('High parity / Previous Cesarean birth delivery plan needed');
    riskReasonsUrdu.push('پچھلا بڑا آپریشن / ہسپتال میں ڈلیوری کا منصوبہ درکار');
  }

  const patient = {
    id: patientId,
    nationalId: `37405-${String(1000000 + i).slice(1)}-${i % 2 === 0 ? 2 : 4}`,
    fullName: `${fName.en} Bibi`,
    fullNameUrdu: `${fName.ur} بی بی`,
    husbandName: hName.en,
    husbandNameUrdu: hName.ur,
    age,
    phone: `+92-300-${String(2000000 + i).slice(1)}`,
    emergencyContact: `+92-301-${String(3000000 + i).slice(1)}`,
    address: `House #${10 + (i % 90)}, Street 4, ${lhw.unionCouncil}`,
    addressUrdu: `مکان نمبر ${10 + (i % 90)}، گلی 4، ${lhw.unionCouncil}`,
    district: lhw.district,
    tehsil: lhw.tehsil,
    unionCouncil: lhw.unionCouncil || 'UC-01',
    village: `Village ${lhw.tehsil} Sector ${i % 5 + 1}`,
    assignedLHWId: lhw.id,
    assignedLHWName: lhw.name,
    registeredDate: lmp.toISOString().split('T')[0],
    bloodGroup: ['B+', 'O+', 'A+', 'AB+', 'O-'][i % 5],
  };

  const ancVisitsCount = Math.min(Math.floor(gaWeeks / 8) + 1, 4);
  const nextVisitDays = 14 + (i % 14);
  const nextVisitDate = new Date(baseDate.getTime() + nextVisitDays * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
  const lastVisitDate = new Date(baseDate.getTime() - (i % 20) * 24 * 60 * 60 * 1000).toISOString().split('T')[0];

  const pregnancy = {
    id: pregnancyId,
    patientId,
    patientName: patient.fullName,
    patientNameUrdu: patient.fullNameUrdu,
    patientAge: age,
    patientPhone: patient.phone,
    district: patient.district,
    tehsil: patient.tehsil,
    unionCouncil: patient.unionCouncil,
    assignedLHWId: lhw.id,
    assignedLHWName: lhw.name,
    gravida,
    parity,
    livingChildren,
    previousCesareans: prevCesareans,
    previousStillbirths: prevStillbirths,
    previousMiscarriages: i % 8 === 0 ? 1 : 0,
    lmpDate: lmp.toISOString().split('T')[0],
    eddDate: edd.toISOString().split('T')[0],
    gestationalAgeWeeks: gaWeeks,
    currentRiskLevel: riskLevel,
    riskReasons,
    riskReasonsUrdu,
    status: 'ACTIVE',
    ancVisitsCount,
    lastVisitDate,
    nextScheduledVisit: nextVisitDate,
    isHighRisk: riskLevel === 'HIGH_RISK',
    notes: 'Registered under National LHW Program standard protocol.',
    createdAt: lmp.toISOString(),
    updatedAt: new Date(baseDate.getTime() - (i % 5) * 24 * 60 * 60 * 1000).toISOString(),
  };

  DEMO_PATIENTS.push(patient);
  DEMO_PREGNANCIES.push(pregnancy);

  // Generate Sample ANC Visits for first 150 pregnancies
  if (i <= 150) {
    const isHypertensive = riskLevel === 'HIGH_RISK' || riskLevel === 'NEEDS_REVIEW';
    const sys = isHypertensive ? 140 + (i % 25) : 110 + (i % 15);
    const dia = isHypertensive ? 90 + (i % 15) : 70 + (i % 10);

    const visit = {
      id: `ANC-${String(i).padStart(4, '0')}`,
      pregnancyId,
      patientId,
      patientName: patient.fullName,
      visitNumber: ancVisitsCount,
      visitDate: lastVisitDate,
      gestationalAgeWeeks: gaWeeks,
      lhwId: lhw.id,
      lhwName: lhw.name,
      systolicBP: sys,
      diastolicBP: dia,
      weightKg: 52 + (i % 18),
      fundalHeightCm: gaWeeks >= 16 ? gaWeeks - 1 : undefined,
      fetalHeartRate: gaWeeks >= 20 ? 138 + (i % 18) : undefined,
      tetanusToxoidDose: gaWeeks > 20 ? 'TT2' : 'TT1',
      ironFolicAcidGiven: true,
      tabletsDistributedCount: 30,
      complaints: isHypertensive ? ['Mild dizziness', 'Headache'] : ['Mild nausea'],
      complaintsUrdu: isHypertensive ? ['ہلکا چکر', 'سر درد'] : ['ہلکی متلی'],
      dangerSignsFound: isHypertensive,
      riskEvaluation: riskLevel,
      actionTaken: isHypertensive ? 'Flagged for supervisor review and clinical referral.' : 'Provided routine counseling and 30 IFA tablets.',
      actionTakenUrdu: isHypertensive ? 'سپروائزر کو مطلع کیا اور ہسپتال ریفرل تجویز کیا۔' : 'معمول کی کونسلنگ اور آئرن کی گولیاں فراہم کیں۔',
      nextVisitDate,
      syncStatus: 'SYNCED',
      createdAt: lastVisitDate,
    };
    DEMO_ANC_VISITS.push(visit);
  }

  // Generate Sample Referrals for High-Risk and select Needs Review cases (approx 35 referrals)
  if (riskLevel === 'HIGH_RISK' || (riskLevel === 'NEEDS_REVIEW' && i % 3 === 0)) {
    const referralId = `REF-${String(DEMO_REFERRALS.length + 1).padStart(3, '0')}`;
    const facility = DEMO_FACILITIES[DEMO_REFERRALS.length % DEMO_FACILITIES.length];
    const statuses = [
      'PENDING',
      'REFERRED',
      'IN_TRANSIT',
      'ARRIVED',
      'COMPLETED',
    ];
    const refStatus = statuses[DEMO_REFERRALS.length % statuses.length];

    const referral = {
      id: referralId,
      pregnancyId,
      patientId,
      patientName: patient.fullName,
      patientPhone: patient.phone,
      lhwId: lhw.id,
      lhwName: lhw.name,
      lhwPhone: lhw.phone,
      riskLevel,
      reason: riskReasons[0] || 'Urgent Clinical Complication Detected',
      reasonUrdu: riskReasonsUrdu[0] || 'حمل میں پیچیدگی کا شبہ',
      urgency: riskLevel === 'HIGH_RISK' ? 'EMERGENCY' : 'URGENT',
      fromUnionCouncil: patient.unionCouncil,
      targetFacilityId: facility.id,
      targetFacilityName: facility.name,
      targetFacilityType: facility.type,
      status: refStatus,
      statusNotes: `Case tracked by LHS Dr. Ayesha Malik via LHW ${lhw.name}.`,
      initiatedAt: new Date(baseDate.getTime() - (DEMO_REFERRALS.length + 1) * 8 * 60 * 60 * 1000).toISOString(),
      transportMode: 'AMBULANCE_1122',
      followUpStatus: refStatus === 'COMPLETED' ? 'DONE' : 'PENDING',
      clinicalOutcomeSummary: refStatus === 'COMPLETED' ? 'Evaluated by On-Duty Gynaecologist. Started Antihypertensives (Methyldopa).' : undefined,
    };
    DEMO_REFERRALS.push(referral);
  }
}

// Generate Notifications log
for (let i = 1; i <= 25; i++) {
  const patient = DEMO_PATIENTS[i % DEMO_PATIENTS.length];
  DEMO_NOTIFICATIONS.push({
    id: `NOTIF-${String(i).padStart(3, '0')}`,
    recipientPhone: patient.phone,
    recipientName: patient.fullName,
    recipientRole: 'PATIENT',
    channel: i % 2 === 0 ? 'SMS' : 'WHATSAPP',
    type: i % 3 === 0 ? 'HIGH_RISK_ALERT' : 'ANC_REMINDER',
    title: 'ANC Follow-up Scheduled',
    messageText: `Dear ${patient.fullName}, your Lady Health Worker ${patient.assignedLHWName} has scheduled your next maternal check-up for upcoming Tuesday. Please visit BHU or keep IFA tablets ready.`,
    messageTextUrdu: `محترمہ ${patient.fullNameUrdu}، آپ کی لیڈی ہیلتھ ورکر ${patient.assignedLHWName} نے آپ کے اگلے معائنے کا شیڈول تیار کیا ہے۔ براہ کرم اپنی آئرن کی گولیاں باقاعدگی سے لیں۔`,
    language: 'UR',
    scheduledTime: new Date(baseDate.getTime() - i * 3600000).toISOString(),
    sentTime: new Date(baseDate.getTime() - (i - 0.5) * 3600000).toISOString(),
    status: 'DELIVERED',
    retryCount: 0,
  });
}

// Generate Initial Audit Logs
DEMO_AUDIT_LOGS.push(
  {
    id: 'AUD-001',
    timestamp: '2026-08-25T08:15:00Z',
    userId: 'LHW-001',
    userName: 'Parveen Bibi',
    userRole: 'LHW',
    action: 'REGISTER_PREGNANCY',
    entityType: 'PREGNANCY',
    entityId: 'PRG-0001',
    details: 'Registered pregnancy for Fatima Bibi (Age 24, LMP 2026-02-10).',
    ipAddress: '192.168.10.45',
  },
  {
    id: 'AUD-002',
    timestamp: '2026-08-25T08:30:00Z',
    userId: 'LHW-001',
    userName: 'Parveen Bibi',
    userRole: 'LHW',
    action: 'EVALUATE_DANGER_SIGNS',
    entityType: 'SCREENING',
    entityId: 'SCR-0001',
    details: 'Screening triggered RULE_SEVERE_PREECLAMPSIA (BP 148/96 + headache). Generated HIGH_RISK referral to DHQ Rawalpindi.',
    ipAddress: '192.168.10.45',
  },
  {
    id: 'AUD-003',
    timestamp: '2026-08-25T09:00:00Z',
    userId: 'SUP-001',
    userName: 'Dr. Ayesha Malik',
    userRole: 'SUPERVISOR',
    action: 'VERIFY_REFERRAL_TRANSIT',
    entityType: 'REFERRAL',
    entityId: 'REF-001',
    details: 'Confirmed ambulance dispatch (Rescue 1122) for patient Fatima Bibi.',
    ipAddress: '10.20.4.11',
  }
);
