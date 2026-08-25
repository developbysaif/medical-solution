import { NextResponse } from 'next/server';
import { dbService } from '@/lib/server/db';

export async function GET(request) {
  try {
    const patients = dbService.getPatients();
    return NextResponse.json({ success: true, count: patients.length, data: patients });
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    if (!body.firstName && !body.name) {
      return NextResponse.json({ success: false, error: 'Patient name is required' }, { status: 400 });
    }
    const patient = dbService.createPatient(body, { id: 'LHW-001', name: 'Parveen Bibi', role: 'LHW' });
    return NextResponse.json({ success: true, data: patient }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
