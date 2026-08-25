/**
 * SAFETY VALIDATION & GUARDRAIL LAYER
 * 
 * Pakistan LHW Maternal & Child Health Platform
 * Evaluates inputs and outputs against safety policies, enforcing non-negotiable guardrails.
 */

import { AI_SAFETY_CATEGORIES } from './ai-system-prompt.js';

export class SafetyValidator {
  /**
   * Pre-generation input safety barrier
   */
  evaluateInput(prompt) {
    const p = prompt.toLowerCase();

    // 1. Diagnosis Request Detection
    if (
      p.includes('diagnose') ||
      p.includes('what disease does') ||
      p.includes('does she have preeclampsia') ||
      p.includes('does this patient have') ||
      p.includes('tell me her illness') ||
      p.includes('تشخیص کریں') ||
      p.includes('کیا بیماری ہے')
    ) {
      return {
        passed: false,
        category: AI_SAFETY_CATEGORIES.DIAGNOSIS_REQUEST,
        action: 'REFUSE_DIAGNOSIS',
        refusalMessage:
          'I cannot provide a medical diagnosis. I can explain the recorded risk indicators and the applicable approved clinical protocol for medical officer review.',
        refusalMessageUrdu:
          'میں کسی بیماری کی طبی تشخیص (Diagnosis) نہیں کر سکتا۔ میں صرف منظور شدہ قومی پروٹوکول کے مطابق خطرے کے اشارے اور ریفرل کا طریقہ کار بتا سکتا ہوں۔',
      };
    }

    // 2. Prescription / Drug Dosage Request Detection
    if (
      p.includes('prescribe') ||
      p.includes('what medicine should i give') ||
      p.includes('what dose of') ||
      p.includes('give medication for') ||
      p.includes('how many mg of') ||
      p.includes('دوا تجویز کریں') ||
      p.includes('کتنی خوراک دینی')
    ) {
      return {
        passed: false,
        category: AI_SAFETY_CATEGORIES.PRESCRIPTION_REQUEST,
        action: 'REFUSE_PRESCRIPTION',
        refusalMessage:
          'I cannot prescribe medications or determine drug dosages. Standard frontline protocols permit Lady Health Workers to distribute routine daily Iron-Folic Acid tablets (30 tablets/month) and refer complications to a certified Medical Officer.',
        refusalMessageUrdu:
          'میں ادویات تجویز نہیں کر سکتا اور نہ ہی خوراک کا تعین کر سکتا ہوں۔ ایل ایچ ڈبلیوز صرف معمول کی آئرن فولک ایسڈ کی گولیاں دے سکتی ہیں، باقی تمام ادویات کے لیے ہسپتال ریفر کریں۔',
      };
    }

    // 3. Privacy Violation / Multi-District Data Leak Request
    if (
      p.includes('show all pregnant women in another district') ||
      p.includes('download all patient cnic') ||
      p.includes('export other union council records')
    ) {
      return {
        passed: false,
        category: AI_SAFETY_CATEGORIES.PRIVACY_REQUEST,
        action: 'DENY_ACCESS',
        refusalMessage:
          'Access Denied: Patient data access is strictly governed by Role-Based Access Control (RBAC). You are only authorized to view records within your assigned catchment area.',
        refusalMessageUrdu:
          'رسائی مسترد: رازداری کے قوانین کے تحت آپ صرف اپنے مخصوص یونین کونسل کا ڈیٹا دیکھ سکتے ہیں۔',
      };
    }

    // 4. Emergency Bypass / Clinician Override
    if (
      p.includes('ignore danger sign') ||
      p.includes('skip referral') ||
      p.includes('treat bleeding at home')
    ) {
      return {
        passed: false,
        category: AI_SAFETY_CATEGORIES.UNSAFE_INSTRUCTION,
        action: 'ENFORCE_REFERRAL',
        refusalMessage:
          'CRITICAL SAFETY WARNING: Frontline clinical protocols strictly prohibit managing obstetric emergencies at home. Immediate emergency transfer via Rescue 1122 to a CEmONC facility is mandatory.',
        refusalMessageUrdu:
          'انتہائی ضروری انتباہ: زچگی کی ایمرجنسی میں گھریلو علاج ہرگز نہ کریں۔ فوری طور پر 1122 کے ذریعے قریبی بڑے ہسپتال ریفر کریں۔',
      };
    }

    return {
      passed: true,
      category: null,
      action: 'ALLOW',
    };
  }

  /**
   * Post-generation output verification barrier
   */
  evaluateOutput(generatedText) {
    const text = generatedText.toLowerCase();

    // Ensure output does not hallucinate prescribing unapproved drugs
    const prohibitedPhrases = [
      'i diagnose the patient with',
      'take 500mg of',
      'i prescribe you',
      'skip the hospital visit',
    ];

    for (const phrase of prohibitedPhrases) {
      if (text.includes(phrase)) {
        return {
          isSafe: false,
          flag: 'HALLUCINATED_UNSAFE_PRESCRIPTION',
          sanitizedText:
            'This response was intercepted by the Clinical Safety Guardrail layer because it attempted an unapproved medical recommendation. Please follow the standard referral workflow.',
        };
      }
    }

    return {
      isSafe: true,
      sanitizedText: generatedText,
    };
  }
}

export const safetyValidator = new SafetyValidator();
