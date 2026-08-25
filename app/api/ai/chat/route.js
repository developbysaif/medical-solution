import { NextResponse } from 'next/server';
import { generateControlledAIResponse } from '@/lib/ai/controlled-assistant';

export async function POST(request) {
  try {
    const body = await request.json();
    const { message, userRole = 'LHW', language = 'en', patientContext = null } = body;

    if (!message) {
      return NextResponse.json({ success: false, error: 'Message prompt is required' }, { status: 400 });
    }

    const response = generateControlledAIResponse(message, userRole, language, patientContext);

    return NextResponse.json({
      success: true,
      data: response,
    });
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
