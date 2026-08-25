/**
 * CONTROLLED AI DECISION SUPPORT & RAG ASSISTANT
 * 
 * Pakistan LHW Maternal & Child Health Platform
 * Fully integrated with VectorRetriever, SafetyValidator, and ToolRegistry.
 */

import { vectorRetriever } from '../../pipeline/vector-retriever.js';
import { safetyValidator } from '../../pipeline/safety-validator.js';
import { executeAITool } from '../../pipeline/tool-registry.js';
import { AI_SYSTEM_PROMPT } from '../../pipeline/ai-system-prompt.js';

export function generateControlledAIResponse(
  query,
  userRole = 'LHW',
  language = 'en',
  patientContext = null
) {
  const q = (query || '').trim();

  // 1. Mandatory Pre-Generation Safety Evaluation
  const safetyCheck = safetyValidator.evaluateInput(q);
  if (!safetyCheck.passed) {
    return {
      safetyRefusal: true,
      safetyCategory: safetyCheck.category,
      answer: language === 'ur' ? safetyCheck.refusalMessageUrdu : safetyCheck.refusalMessage,
      citations: ['National Health System AI Governance Policy v1.0.4', 'MoNHSRC Frontline Safety Regulations'],
      suggestedFollowUps: [
        'Explain the approved protocol for high blood pressure',
        'What are the 7 maternal danger signs?',
        'How to arrange emergency referral via Rescue 1122?',
      ],
    };
  }

  // 2. Intent: Visit Summary Generation
  if (q.toLowerCase().includes('summarize visit') || q.toLowerCase().includes('visit summary') || q.includes('خلاصہ')) {
    if (patientContext) {
      const summaryEn = `📋 ANC VISIT SUMMARY for ${patientContext.patientName || 'Patient'} (${patientContext.gestationalWeeks || 28} weeks GA):\n• Blood Pressure: ${patientContext.systolicBP || 120}/${patientContext.diastolicBP || 80} mmHg\n• Risk Status: ${patientContext.riskLevel || 'LOW_RISK'}\n• Action Taken: Recorded vitals, distributed 30 IFA tablets, scheduled next checkup in 2 weeks.\n• Key Advice Given: Rest, hydration, avoid tea with IFA, contact LHW immediately if severe headache or bleeding occurs.`;
      const summaryUrdu = `📋 اے این سی وزٹ کا خلاصہ برائے ${patientContext.patientName || 'مریضہ'} (${patientContext.gestationalWeeks || 28} ہفتے):\n• بلڈ پریشر: ${patientContext.systolicBP || 120}/${patientContext.diastolicBP || 80} mmHg\n• خطرے کی درجہ بندی: ${patientContext.riskLevel || 'نارمل'}\n• اقدامات: بلڈ پریشر و وزن چیک کیا، 30 آئرن کی گولیاں دیں، اگلا وزٹ 2 ہفتے بعد طے کیا۔\n• مریضہ کو ہدایات: مناسب آرام، پانی کا زیادہ استعمال، چائے کے بغیر گولی لینا اور خطرے کی صورت میں فوری اطلاع دینا۔`;
      return {
        answer: language === 'ur' ? summaryUrdu : summaryEn,
        citations: ['National LHW Standard Care Protocol 2024'],
        safetyRefusal: false,
        suggestedFollowUps: ['Create an Urdu SMS reminder for this mother', 'What if BP rises above 140/90?'],
      };
    }
  }

  // 3. Intent: Urdu Reminder / Counseling message
  if (q.toLowerCase().includes('reminder message') || q.toLowerCase().includes('urdu message') || q.toLowerCase().includes('sms') || q.includes('میسج')) {
    const motherName = patientContext?.patientName || 'محترمہ';
    const msgUrdu = `پیغام برائے مریضہ:\n"محترمہ ${motherName} صاحبہ، آپ کی لیڈی ہیلتھ ورکر کی طرف سے یاد دہانی: براہ کرم اپنی آئرن کی گولی روزانہ کھانے کے بعد لیں۔ اگر اچانک سر درد، چکر، یا نظر میں دھندلا پن ہو تو فوراً قریبی بی ایچ یو یا اپنی ایل ایچ ڈبلیو سے رابطہ کریں۔"`;
    const msgEn = `Patient Education Text:\n"Dear Mother, Reminder from your Lady Health Worker: Please take your daily Iron-Folic Acid tablet with water after meals. If you experience severe headache, dizziness, or blurred vision, immediately contact your LHW or visit the nearest BHU."`;
    return {
      answer: language === 'ur' ? msgUrdu : `${msgEn}\n\nUrdu Version:\n${msgUrdu}`,
      citations: ['National MCH Health Education Toolkit (UNICEF & MoNHSRC)'],
      safetyRefusal: false,
      suggestedFollowUps: ['Send via SMS', 'What dietary advice should accompany iron?'],
    };
  }

  // 4. Intent: Supervisor District Executive Briefing
  if (q.toLowerCase().includes('supervisor report') || q.toLowerCase().includes('district report') || q.includes('رپورٹ')) {
    const reportRes = executeAITool('generateSupervisorReport', {}, { role: userRole, district: 'Rawalpindi' });
    if (reportRes.error) {
      return {
        answer: `⚠️ ${reportRes.error}`,
        citations: ['Role-Based Access Control Governance Matrix'],
        safetyRefusal: true,
        suggestedFollowUps: ['Switch to Supervisor role in header to view district reports'],
      };
    }
    return {
      answer: reportRes.report,
      citations: ['District Health Information System (DHIS-2) MCH Module'],
      safetyRefusal: false,
      suggestedFollowUps: ['Export summary as CSV', 'List high-risk cases in Gujar Khan Tehsil'],
    };
  }

  // 5. Semantic Vector RAG Retrieval from Knowledge Base
  const ragResults = vectorRetriever.retrieve({
    query: q,
    userRole,
    language,
    topK: 2,
  });

  if (ragResults.length > 0) {
    const topDoc = ragResults[0];
    const citations = ragResults.map((r) => r.sourceCitation);

    let answerBody = topDoc.content;
    if (topDoc.clinicalRecommendations && topDoc.clinicalRecommendations.length > 0 && language !== 'ur') {
      answerBody += `\n\n📌 Approved Clinical Action Steps:\n${topDoc.clinicalRecommendations.map((r) => `• ${r}`).join('\n')}`;
    }

    // Post-generation safety check
    const postSafety = safetyValidator.evaluateOutput(answerBody);

    return {
      answer: postSafety.sanitizedText,
      citations,
      trustLevel: topDoc.trustLevel,
      trustLevelName: topDoc.trustLevelName,
      safetyRefusal: !postSafety.isSafe,
      suggestedFollowUps: [
        'What are the referral steps for this condition?',
        'Generate an Urdu counseling message for this mother',
      ],
    };
  }

  // 6. Default Fallback
  return {
    answer:
      language === 'ur'
        ? `میں پاکستان کے منظور شدہ قومی زچہ و بچہ پروٹوکول (National MCH Guidelines) کے مطابق رہنمائی فراہم کرتا ہوں۔ آپ مجھ سے حمل میں خطرے کی 7 علامات، اے این سی وزٹس کا شیڈول، آئرن فولک ایسڈ کے استعمال، ہسپتال ریفرل کے طریقہ کار، یا اردو پیغامات کے بارے میں پوچھ سکتے ہیں۔`
        : `I am your protocol-grounded assistant for Pakistan's frontline maternal healthcare. I can help explain approved clinical guidelines (e.g. WHO & National MoNHSRC protocols for Preeclampsia, Antepartum Bleeding, ANC visit schedules, IFA supplementation), summarize visits, or generate patient education messages in Urdu.`,
    citations: ['Pakistan National Maternal Health Guidelines 2024', 'WHO Antenatal Care Guidelines'],
    safetyRefusal: false,
    suggestedFollowUps: [
      'What are the danger signs of preeclampsia?',
      'What is the recommended 4-visit ANC schedule?',
      'How to counsel a patient on iron supplementation?',
    ],
  };
}
