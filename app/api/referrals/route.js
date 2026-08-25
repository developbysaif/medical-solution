import { NextResponse } from 'next/server';
import { dbService } from '@/lib/server/db';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const pregnancyId = searchParams.get('pregnancyId');
    const referrals = dbService.getReferrals(pregnancyId);
    return NextResponse.json({ success: true, count: referrals.length, data: referrals });
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    if (!body.patientName || !body.reason) {
      return NextResponse.json({ success: false, error: 'patientName and reason are required' }, { status: 400 });
    }
    const ref = dbService.createReferral(body, { id: 'LHW-001', name: 'Parveen Bibi', role: 'LHW' });
    return NextResponse.json({ success: true, data: ref }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
