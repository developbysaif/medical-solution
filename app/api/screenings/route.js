import { NextResponse } from 'next/server';
import { dbService } from '@/lib/server/db';
import { evaluateClinicalRisk } from '@/lib/rules-engine';

export async function POST(request) {
  try {
    const body = await request.json();
    const result = dbService.createScreening(body, { id: 'LHW-001', name: 'Parveen Bibi', role: 'LHW' });
    return NextResponse.json({ success: true, data: result }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
