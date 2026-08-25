import { NextResponse } from 'next/server';
import { dbService } from '@/lib/server/db';

export async function GET(request) {
  try {
    const pregnancies = dbService.getPregnancies();
    return NextResponse.json({ success: true, count: pregnancies.length, data: pregnancies });
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    if (!body.patientName || !body.lmpDate) {
      return NextResponse.json({ success: false, error: 'patientName and lmpDate are required' }, { status: 400 });
    }
    const prg = dbService.createPregnancy(body, { id: 'LHW-001', name: 'Parveen Bibi', role: 'LHW' });
    return NextResponse.json({ success: true, data: prg }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
