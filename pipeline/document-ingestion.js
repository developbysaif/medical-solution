/**
 * DOCUMENT INGESTION & SEMANTIC CHUNKING ENGINE
 * 
 * Pakistan LHW Maternal & Child Health Platform
 * Implements semantic chunking by clinical topic, heading, SOP workflow, and strict metadata attachment.
 */

import { validateChunkMetadata } from './metadata-schema.js';
import { OFFICIAL_SOURCES_REGISTRY } from './source-trust-hierarchy.js';

export const INGESTED_KNOWLEDGE_CHUNKS = [
  // 1. Severe Preeclampsia & Hypertensive Emergency (National Pakistan Guidelines)
  {
    chunkId: 'CHK_PAK_MCH_001',
    documentId: 'PAK_MOH_MCH_2024',
    title: 'Management of Hypertensive Disorders of Pregnancy (HDP) & Severe Preeclampsia',
    organization: 'Ministry of National Health Services, Regulations & Coordination (MoNHSRC)',
    country: 'Pakistan',
    language: 'en',
    topic: 'Antenatal Clinical Care',
    subtopic: 'Severe Preeclampsia & Eclampsia',
    documentType: 'National Clinical Guideline',
    version: 'v1.0.4-PAK-MCH',
    publicationDate: '2024-01-15',
    effectiveDate: '2024-02-01',
    sourceUrl: 'https://nhsrc.gov.pk/guidelines/maternal-health-2024',
    trustLevel: 1,
    clinical: true,
    approvedForRag: true,
    reviewStatus: 'APPROVED',
    reviewedBy: 'Dr. Shahida Zaidi, National Maternal Advisory Council',
    reviewDate: '2024-01-20',
    allowedRoles: ['LHW', 'SUPERVISOR', 'CLINICIAN', 'ADMIN'],
    sectionHeading: 'Section 4.2: Frontline Detection & Emergency Referral for Elevated Blood Pressure',
    content: `According to the approved Pakistan National Guidelines for Maternal & Newborn Health (2024, Section 4.2):
1. Blood pressure equal to or exceeding 140/90 mmHg recorded on two occasions or Systolic BP >= 160 mmHg / Diastolic BP >= 110 mmHg on a single reading is a critical red flag.
2. If accompanied by severe persistent headache, epigastric pain, visual disturbances (blurring or flashing spots), or hyperreflexia, this represents imminent eclampsia / severe preeclampsia.
3. Frontline Action for Lady Health Workers (LHWs): Do NOT attempt home management. Immediately initiate emergency referral to a Comprehensive Emergency Obstetric & Newborn Care (CEmONC) facility (DHQ or Tertiary Teaching Hospital).
4. Contact Rescue 1122 ambulance service immediately and notify the receiving facility. Keep the mother calm and positioned in the left lateral position during transit.`,
    contentUrdu: `پاکستان کے منظور شدہ قومی زچہ و بچہ گائیڈلائنز 2024 (سیکشن 4.2) کے مطابق:
1. اگر بلڈ پریشر 140/90 سے زیادہ ہو، یا اوپر والا 160 یا نیچے والا 110 سے بڑھ جائے تو یہ ہائی رسک علامت ہے۔
2. اگر ساتھ شدید سر درد، آنکھوں کے آگے دھندلاپن، یا پیٹ کے اوپری حصے میں درد ہو تو یہ شدید خطرہ (Preeclampsia) ہے۔
3. ایل ایچ ڈبلیو فوری طور پر ریسکیو 1122 ایمبولینس کے ذریعے ڈی ایچ کیو یا قریبی بڑے ہسپتال ریفر کریں۔ مریضہ کو بائیں کروٹ لٹائیں۔`,
    clinicalRecommendations: [
      'Immediate referral to CEmONC facility (DHQ / THQ)',
      'Notify receiving facility prior to arrival',
      'Position patient in left lateral tilt during transport',
      'Strictly avoid unapproved oral sedatives or anti-hypertensive home trials by frontline cadre',
    ],
    tags: ['blood pressure', 'hypertension', 'preeclampsia', 'eclampsia', 'headache', 'danger signs'],
  },

  // 2. Antepartum Hemorrhage (Vaginal Bleeding in Pregnancy)
  {
    chunkId: 'CHK_PAK_MCH_002',
    documentId: 'PAK_MOH_MCH_2024',
    title: 'Antepartum Hemorrhage (APH) & Obstetric Bleeding Management',
    organization: 'Ministry of National Health Services, Regulations & Coordination (MoNHSRC)',
    country: 'Pakistan',
    language: 'en',
    topic: 'Obstetric Emergencies',
    subtopic: 'Antepartum Hemorrhage',
    documentType: 'National Clinical Guideline',
    version: 'v1.0.4-PAK-MCH',
    publicationDate: '2024-01-15',
    effectiveDate: '2024-02-01',
    sourceUrl: 'https://nhsrc.gov.pk/guidelines/maternal-health-2024',
    trustLevel: 1,
    clinical: true,
    approvedForRag: true,
    reviewStatus: 'APPROVED',
    reviewedBy: 'Dr. Shahida Zaidi, National Maternal Advisory Council',
    reviewDate: '2024-01-20',
    allowedRoles: ['LHW', 'SUPERVISOR', 'CLINICIAN', 'ADMIN'],
    sectionHeading: 'Section 5.1: Vaginal Bleeding During 2nd and 3rd Trimester',
    content: `Under National Protocol v1.0.4:
1. ANY vaginal bleeding after 20 weeks of gestation (with or without abdominal pain) is an obstetric emergency indicative of Placenta Previa or Abruptio Placentae.
2. Frontline Warning: Digital vaginal examination (per vaginum / PV examination) is STRICTLY PROHIBITED in field and primary care settings as it may provoke catastrophic hemorrhage.
3. Action: Immediate emergency transfer to a hospital with functioning Blood Bank and Surgical C-Section facilities (DHQ / Tertiary Hospital). Arrange 2 voluntary blood donors from family.`,
    contentUrdu: `قومی پروٹوکول کے مطابق حمل کے 20 ہفتوں بعد اندام نہانی سے خون آنا فوری ایمرجنسی ہے۔ فیلڈ میں اندرونی معائنہ (PV exam) ہرگز نہ کریں۔ فوری طور پر ایسے ہسپتال ریفر کریں جہاں بلڈ بینک اور آپریشن کی سہولت موجود ہو۔ ساتھ خون کے 2 عطیہ دہندگان کا بندوبست کریں۔`,
    clinicalRecommendations: [
      'Zero digital vaginal examinations at primary/community level',
      'Immediate referral to hospital with C-section and blood bank capabilities',
      'Mobilize 2 blood donors immediately',
    ],
    tags: ['bleeding', 'antepartum hemorrhage', 'placenta previa', 'abruptio placentae', 'blood bank'],
  },

  // 3. WHO 4-Contact & 8-Contact ANC Model & Digital Adaptation
  {
    chunkId: 'CHK_WHO_ANC_001',
    documentId: 'WHO_ANC_DAK_2020',
    title: 'WHO Antenatal Care Contact Schedule & Core Preventive Interventions',
    organization: 'World Health Organization (WHO)',
    country: 'Global',
    language: 'en',
    topic: 'Antenatal Care Routine Model',
    subtopic: 'Contact Schedule & Timing',
    documentType: 'SMART Guideline Digital Adaptation',
    version: 'ISBN-978-92-4-002030-6',
    publicationDate: '2021-03-10',
    effectiveDate: '2021-04-01',
    sourceUrl: 'https://www.who.int/publications/i/item/9789240020306',
    trustLevel: 3,
    clinical: true,
    approvedForRag: true,
    reviewStatus: 'APPROVED',
    reviewedBy: 'WHO SMART Guidelines Expert Review Committee',
    reviewDate: '2021-03-15',
    allowedRoles: ['LHW', 'SUPERVISOR', 'CLINICIAN', 'ADMIN'],
    sectionHeading: 'Decision Table ANC.DT.01: Contact Schedule Timing',
    content: `WHO Antenatal Care Protocol & Pakistan Digital Adaptation Model:
- Minimum Essential Frontline Schedule (4 Core Contacts in Community Setting):
  1. Contact 1: First Trimester (up to 12 weeks GA) - Registration, EDD calculation, Baseline Vitals, Tetanus Toxoid 1, Daily Iron-Folic Acid initiation.
  2. Contact 2: 20-24 weeks GA - Fetal growth assessment, Fundal height, Blood pressure, Tetanus Toxoid 2 (4 weeks after TT1).
  3. Contact 3: 28-32 weeks GA - Screening for maternal danger signs, severe anemia, fetal kick count counseling.
  4. Contact 4: 36-38 weeks GA - Birth preparedness planning, institutional delivery identification, emergency transport arrangement.
- Routine Supplementation: Daily elemental iron (30-60mg) + 400mcg folic acid throughout pregnancy.`,
    contentUrdu: `ڈبلیو ایچ او اور قومی پروگرام کے تحت حمل کے 4 بنیادی معائنے:
1. پہلا معائنہ (پہلے 12 ہفتے): رجسٹریشن، متوقع تاریخ پیدائش، بلڈ پریشر، ٹی ٹی 1، آئرن اور فولک ایسڈ کا آغاز۔
2. دوسرا معائنہ (20 سے 24 ہفتے): بچے کی نشوونما، پیٹ کا ناپ، بلڈ پریشر، ٹی ٹی 2 ٹیکہ۔
3. تیسرا معائنہ (28 سے 32 ہفتے): خطرے کی علامات اور خون کی کمی کی جانچ، بچے کی حرکت کا مشاہدہ۔
4. چوتھا معائنہ (36 سے 38 ہفتے): ہسپتال میں ڈلیوری کا حتمی پلان اور ایمبولینس کا انتظام۔`,
    clinicalRecommendations: [
      'Ensure 100% IFA compliance (30 tablets/month)',
      'Administer TT1 at first contact and TT2 at 4-week interval',
      'Screen Blood Pressure and maternal weight at every contact',
    ],
    tags: ['anc schedule', 'trimester', 'iron folic acid', 'tetanus toxoid', 'birth preparedness'],
  },

  // 4. Reduced Fetal Movements in 3rd Trimester
  {
    chunkId: 'CHK_PAK_MCH_003',
    documentId: 'PAK_MOH_MCH_2024',
    title: 'Reduced Fetal Movements (RFM) & Fetal Well-being Assessment',
    organization: 'Ministry of National Health Services, Regulations & Coordination (MoNHSRC)',
    country: 'Pakistan',
    language: 'en',
    topic: 'Fetal Well-being',
    subtopic: 'Fetal Movements & Kick Counts',
    documentType: 'National Clinical Guideline',
    version: 'v1.0.4-PAK-MCH',
    publicationDate: '2024-01-15',
    effectiveDate: '2024-02-01',
    sourceUrl: 'https://nhsrc.gov.pk/guidelines/maternal-health-2024',
    trustLevel: 1,
    clinical: true,
    approvedForRag: true,
    reviewStatus: 'APPROVED',
    reviewedBy: 'Dr. Shahida Zaidi, National Maternal Advisory Council',
    reviewDate: '2024-01-20',
    allowedRoles: ['LHW', 'SUPERVISOR', 'CLINICIAN', 'ADMIN'],
    sectionHeading: 'Section 6.4: Evaluation of Fetal Activity in 3rd Trimester (>28 Weeks)',
    content: `Approved Clinical Rule for Fetal Movement Screening:
- Normal Movement Baseline: A healthy fetus moves at least 10 times in a 2-hour period when the mother is resting quietly on her side (Cardiff Count-to-Ten method).
- Danger Threshold: Fewer than 10 fetal movements within 2 hours, or complete cessation of movements for 6 consecutive hours after 28 weeks of gestation.
- Frontline Protocol: Counsel mother to lie on left side, drink cold water or have a snack, and count movements for 1 hour. If movements remain <4 or absent, IMMEDIATELY refer to THQ/DHQ hospital for Cardiotocography (CTG) and obstetric ultrasound.`,
    contentUrdu: `تیسری سہ ماہی (28 ہفتے کے بعد) بچے کی حرکت کی جانچ:
اگر بچہ 2 گھنٹے میں 10 بار سے کم حرکت کرے یا حرکت بالکل محسوس نہ ہو تو یہ بچے کی جان کے لیے خطرہ ہو سکتا ہے۔ ماں کو فوری بائیں کروٹ لٹائیں، کچھ میٹھا یا ٹھنڈا پانی پلائیں۔ اگر حرکت نہ ہو تو فوری ہسپتال ریفر کریں جہاں سی ٹی جی اور الٹراساؤنڈ ہو سکے۔`,
    clinicalRecommendations: [
      'Urgent ultrasound and CTG monitoring at THQ/DHQ level',
      'Do not delay referral beyond 2 hours if movements are absent',
    ],
    tags: ['fetal movement', 'kick count', 'fetal distress', 'ultrasound', 'ctg'],
  },

  // 5. Premature Rupture of Membranes (PROM) & Sepsis Prevention
  {
    chunkId: 'CHK_PAK_MCH_004',
    documentId: 'PAK_MOH_MCH_2024',
    title: 'Premature Rupture of Membranes (PROM) & Chorioamnionitis Protocol',
    organization: 'Ministry of National Health Services, Regulations & Coordination (MoNHSRC)',
    country: 'Pakistan',
    language: 'en',
    topic: 'Intrapartum & Preterm Complications',
    subtopic: 'Membrane Rupture & Sepsis',
    documentType: 'National Clinical Guideline',
    version: 'v1.0.4-PAK-MCH',
    publicationDate: '2024-01-15',
    effectiveDate: '2024-02-01',
    sourceUrl: 'https://nhsrc.gov.pk/guidelines/maternal-health-2024',
    trustLevel: 1,
    clinical: true,
    approvedForRag: true,
    reviewStatus: 'APPROVED',
    reviewedBy: 'Dr. Shahida Zaidi, National Maternal Advisory Council',
    reviewDate: '2024-01-20',
    allowedRoles: ['LHW', 'SUPERVISOR', 'CLINICIAN', 'ADMIN'],
    sectionHeading: 'Section 7.2: Water Breaking Prior to Onset of Labor',
    content: `Clinical Guidelines for PROM (Leaking of Amniotic Fluid):
1. Sudden gush or continuous watery vaginal discharge before 37 weeks (PPROM) or before labor pains is Premature Rupture of Membranes.
2. Danger signs of infection (Chorioamnionitis): Foul-smelling amniotic fluid, maternal fever (>38.0°C / 100.4°F), rapid maternal pulse (>100 bpm), or uterine tenderness.
3. Protocol: Apply sterile perineal pad. Avoid any vaginal examinations in the field. Refer immediately to 24/7 EmONC facility for prophylactic antibiotics and delivery management.`,
    contentUrdu: `وقت سے پہلے پانی کی تھیلی کا پھٹنا (PROM):
اگر دردوں سے پہلے یا 37 ہفتوں سے پہلے پانی پڑ جائے تو انفیکشن کا شدید خطرہ ہوتا ہے۔ اگر پانی سے بدبو آ رہی ہو یا تیز بخار ہو تو فوراً ہسپتال پہنچائیں۔ کوئی اندرونی معائنہ نہ کریں اور صاف پیڈ کا استعمال کریں۔`,
    clinicalRecommendations: [
      'Zero digital vaginal checks',
      'Immediate referral for antibiotic prophylaxis and sterile speculum assessment',
    ],
    tags: ['prom', 'leaking fluid', 'amniotic fluid', 'fever', 'maternal sepsis'],
  },

  // 6. IRMNCH LHW Referral & Rescue 1122 Workflow
  {
    chunkId: 'CHK_LHW_REF_001',
    documentId: 'PUNJAB_IRMNCH_LHW_SOP_2023',
    title: 'LHW Emergency Referral Workflow & Rescue 1122 Ambulance Dispatch',
    organization: 'Punjab Primary & Secondary Healthcare Department',
    country: 'Pakistan',
    language: 'en',
    topic: 'Field Operating SOPs',
    subtopic: 'Emergency Referral & Ambulance Coordination',
    documentType: 'Provincial Operating Protocol',
    version: 'v3.2-IRMNCH-PB',
    publicationDate: '2023-08-15',
    effectiveDate: '2023-09-01',
    sourceUrl: 'https://pshealthpunjab.gov.pk/irmnch/lhw-sops',
    trustLevel: 1,
    clinical: false,
    approvedForRag: true,
    reviewStatus: 'APPROVED',
    reviewedBy: 'District Health Officer (DHO) Clinical Panel',
    reviewDate: '2023-08-25',
    allowedRoles: ['LHW', 'SUPERVISOR', 'CLINICIAN', 'ADMIN'],
    sectionHeading: 'Standard Operating Procedure Ref-04: Emergency Transfer Protocol',
    content: `Punjab IRMNCH Frontline Referral Standard Operating Procedure:
Step 1: When any of the 7 maternal danger signs are detected, the LHW must immediately generate a digital referral slip with priority code 'EMERGENCY'.
Step 2: Dial Rescue 1122 helpline directly or provide the family with the direct emergency link. Give patient age, gestational weeks, primary danger sign, and exact household GPS/Union Council location.
Step 3: Accompany the patient or coordinate with the Lady Health Supervisor (LHS) to notify the on-duty Medical Officer at the receiving DHQ/THQ emergency labor room.
Step 4: Record referral status in the digital toolkit as 'IN_TRANSIT' and follow up within 24 hours to verify hospital arrival ('ARRIVED') or completion ('COMPLETED').`,
    contentUrdu: `ایل ایچ ڈبلیو ایمرجنسی ریفرل اور 1122 ایمبولینس کا طریقہ کار:
1. خطرے کی علامت سامنے آنے پر فوراً ایپ میں ایمرجنسی ریفرل سلپ بنائیں۔
2. ریسکیو 1122 پر کال کر کے مریضہ کا نام، حمل کا مہینہ، خطرے کی علامت اور گھر کا مکمل پتہ لکھوائیں۔
3. لیڈی ہیلتھ سپروائزر کو اطلاع دیں تاکہ متعلقہ ہسپتال کے لیبر روم کو مطلع کیا جا سکے۔
4. 24 گھنٹے کے اندر ہسپتال پہنچنے کی تصدیق کر کے ایپ میں اندراج کریں۔`,
    clinicalRecommendations: [
      'Follow up within 24 hours of referral dispatch',
      'Ensure family has national identity card (CNIC) and maternal card',
    ],
    tags: ['referral', 'rescue 1122', 'ambulance', 'emergency transfer', 'supervision'],
  },

  // 7. Maternal Nutrition & Iron-Folic Acid Counseling (Patient Education)
  {
    chunkId: 'CHK_EDU_NUT_001',
    documentId: 'PAK_NNS_2018',
    title: 'Maternal Dietary Diversity & Iron-Folic Acid Compliance Counseling Guide',
    organization: 'Ministry of National Health Services, Regulations & Coordination & UNICEF',
    country: 'Pakistan',
    language: 'bilingual',
    topic: 'Health Education & Nutrition',
    subtopic: 'Anemia Prevention & Diet',
    documentType: 'National Nutrition Assessment',
    version: 'NNS-PAK-2018-KEY',
    publicationDate: '2019-06-15',
    effectiveDate: '2019-06-15',
    sourceUrl: 'https://www.unicef.org/pakistan/reports/national-nutrition-survey-2018',
    trustLevel: 6,
    clinical: false,
    approvedForRag: true,
    reviewStatus: 'APPROVED',
    reviewedBy: 'National Nutrition Cell',
    reviewDate: '2019-07-01',
    allowedRoles: ['LHW', 'SUPERVISOR', 'CLINICIAN', 'ADMIN'],
    sectionHeading: 'Counseling Card Nut-02: Daily Iron Tablet Use & Diet',
    content: `Patient Education Counseling Key Messages:
1. Iron & Folic Acid: Take one iron tablet every day with water after a meal. Never take iron tablets with chai (tea), coffee, or milk, as tea blocks iron absorption.
2. Dietary Diversity: Consume dark green leafy vegetables (Palak, Saag), lentils (Daal), eggs, and citrus fruits (Malta, Lemon) which enhance iron absorption through Vitamin C.
3. Extra Nutrition in Pregnancy: An expectant mother needs one extra healthy meal or snack every day and adequate clean drinking water.`,
    contentUrdu: `حاملہ خواتین کی خوراک اور آئرن کی گولیوں کے لیے مشورے:
1. آئرن کی گولی روزانہ کھانے کے بعد پانی کے ساتھ لیں۔ چائے یا دودھ کے ساتھ ہرگز نہ لیں کیونکہ چائے خون بننے کے عمل کو روکتی ہے۔
2. ہری سبزیوں (پالک، ساگ)، دالوں، انڈوں اور لیموں/مالٹے کا استعمال بڑھائیں۔
3. حمل کے دوران ایک وقت کا اضافی کھانا اور صاف پانی کا زیادہ استعمال کریں۔`,
    clinicalRecommendations: [
      'Daily IFA supplementation throughout pregnancy and 3 months postpartum',
    ],
    tags: ['nutrition', 'iron tablet', 'anemia', 'diet', 'counseling', 'urdu'],
  },
];

// Validate all chunks on load
INGESTED_KNOWLEDGE_CHUNKS.forEach((chunk) => {
  const res = validateChunkMetadata(chunk);
  if (!res.isValid) {
    console.error(`Invalid chunk detected: ${chunk.chunkId}`, res.errors);
  }
});
