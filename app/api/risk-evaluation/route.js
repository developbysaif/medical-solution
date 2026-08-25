import { NextResponse } from 'next/server';
import { evaluateClinicalRisk } from '@/lib/rules-engine';

export async function POST(request) {
  try {
    const body = await request.json();
    const evaluation = evaluateClinicalRisk(body);
    return NextResponse.json({ success: true, data: evaluation });
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
