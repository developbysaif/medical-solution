import { NextResponse } from 'next/server';
import { dbService } from '@/lib/server/db';

export async function GET(request) {
  try {
    const logs = dbService.getAuditLogs();
    return NextResponse.json({ success: true, count: logs.length, data: logs });
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
