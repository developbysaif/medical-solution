/**
 * PRISMA DATABASE SEED SCRIPT
 * 
 * Pakistan LHW Maternal & Child Health Digital Toolkit
 * Populates normalized PostgreSQL tables with clearly marked synthetic demonstration data.
 */

const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting Database Seeding...');

  // 1. Seed Province & Districts
  const punjab = await prisma.province.upsert({
    where: { code: 'PB' },
    update: {},
    create: {
      name: 'Punjab',
      nameUrdu: 'پنجاب',
      code: 'PB',
    },
  });

  const rawalpindi = await prisma.district.upsert({
    where: { id: 'DIST-RAWALPINDI' },
    update: {},
    create: {
      id: 'DIST-RAWALPINDI',
      provinceId: punjab.id,
      name: 'Rawalpindi',
      nameUrdu: 'راولپنڈی',
    },
  });

  // 2. Seed Union Councils
  const morgahUC = await prisma.unionCouncil.upsert({
    where: { id: 'UC-14-MORGAH' },
    update: {},
    create: {
      id: 'UC-14-MORGAH',
      districtId: rawalpindi.id,
      name: 'UC-14 Morgah',
      nameUrdu: 'یوسی 14 مورگاہ',
    },
  });

  // 3. Seed Health Facilities
  const dhq = await prisma.facility.upsert({
    where: { id: 'FAC-001' },
    update: {},
    create: {
      id: 'FAC-001',
      districtId: rawalpindi.id,
      unionCouncilId: morgahUC.id,
      name: 'DHQ Hospital Rawalpindi',
      nameUrdu: 'ڈسٹرکٹ ہیڈ کوارٹر ہسپتال راولپنڈی',
      type: 'DHQ',
      address: 'Kashmir Road, Rawalpindi',
      phone: '+92-51-9290301',
      emergencyPhone: '1122',
      hasObstetricUnit: true,
      hasCEmONC: true,
      hasBloodBank: true,
      hasAmbulance: true,
    },
  });

  // 4. Seed Clinical Rules (v1.0.4)
  const ruleHDP = await prisma.clinicalRule.upsert({
    where: { ruleCode: 'CR-HDP-001' },
    update: {},
    create: {
      ruleCode: 'CR-HDP-001',
      version: '1.0.4',
      title: 'Severe Preeclampsia & Hypertensive Emergency',
      titleUrdu: 'شدید پری ایکلیمپشیا اور ہائی بلڈ پریشر',
      description: 'Triggered when BP >= 140/90 mmHg with severe headache, visual blurring, or epigastric pain.',
      conditionsLogic: JSON.stringify({ systolicBP: { gte: 140 }, diastolicBP: { gte: 90 }, dangerSigns: ['headache', 'vision'] }),
      conditionsDescription: 'Systolic BP >= 140 mmHg OR Diastolic BP >= 90 mmHg with persistent headache',
      riskCategory: 'HIGH_RISK',
      actionRequired: 'Immediate emergency referral via Rescue 1122 to CEmONC facility.',
      referralRecommended: true,
      sourceGuideline: 'Pakistan National Maternal Health Guidelines 2024 & WHO ANC Guidelines',
      sourceReference: 'MoNHSRC 2024 Section 4.2',
      effectiveDate: new Date('2024-02-01'),
      status: 'APPROVED',
      approvedBy: 'National Maternal Advisory Council',
      approvalDate: new Date('2024-01-20'),
    },
  });

  console.log('✅ Database Seeding Completed Successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
