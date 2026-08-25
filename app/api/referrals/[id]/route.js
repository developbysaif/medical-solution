import { NextResponse } from 'next/server';
import { dbService } from '@/lib/server/db';

export async function PATCH(request, { params }) {
  try {
    const { id } = params;
    const body = await request.json();
    const { status, notes } = body;
    const updated = dbService.updateReferralStatus(id, status, notes, { id: 'CLIN-001', name: 'Dr. Tariq Mahmood', role: 'CLINICIAN' });
    return NextResponse.json({ success: true, data: updated });
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
