import { NextResponse } from 'next/server';
import { dbService } from '@/lib/server/db';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const pregnancyId = searchParams.get('pregnancyId');
    const visits = dbService.getANCVisits(pregnancyId);
    return NextResponse.json({ success: true, count: visits.length, data: visits });
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    if (!body.pregnancyId) {
      return NextResponse.json({ success: false, error: 'pregnancyId is required' }, { status: 400 });
    }
    const visit = dbService.createANCVisit(body, { id: 'LHW-001', name: 'Parveen Bibi', role: 'LHW' });
    return NextResponse.json({ success: true, data: visit }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
