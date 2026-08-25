'use client';

import React, { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { useAuth } from '@/context/AuthContext';
import { generateControlledAIResponse, } from '@/lib/ai/controlled-assistant';
import {
  Bot,
  Send,
  Sparkles,
  ShieldCheck,

  BookOpen,

  RefreshCw,
} from 'lucide-react';

export default function AIAssistantPage() {
  const { isUrdu, t } = useLanguage();
  const { currentUser } = useAuth();

  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    {
      id: 'MSG-001',
      sender: 'assistant',
      text: isUrdu
        ? 'السلام علیکم! میں آپ کا کلینیکل ورک فلو اسسٹنٹ ہوں۔ میں پاکستان کے منظور شدہ قومی پروٹوکول کے مطابق خطرے کی علامات کی وضاحت، وزٹ کے خلاصے، یا اردو پیغامات تیار کرنے میں آپ کی مدد کر سکتا ہوں۔'
        : 'Assalam-o-Alaikum! I am your protocol-grounded assistant for Lady Health Workers. I can explain approved maternal guidelines, generate visit summaries, or help draft Urdu counseling messages. How can I assist your workflow today?',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isProtocolGrounded: true,
      citations: ['Pakistan National Maternal Health Guidelines 2024'],
    },
  ]);
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = (textToSend) => {
    const q = (textToSend || input).trim();
    if (!q) return;

    const userMsg = {
      id: `USER-${Date.now()}`,
      sender: 'user',
      text: q,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isProtocolGrounded: false,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const response = generateControlledAIResponse(
        q,
        currentUser.role,
        isUrdu ? 'ur' : 'en',
        {
          patientName: 'Fatima Bibi',
          gestationalWeeks: 28,
          systolicBP: 146,
          diastolicBP: 94,
          riskLevel: 'HIGH_RISK',
        }
      );

      const aiMsg = {
        id: `AI-${Date.now()}`,
        sender: 'assistant',
        text: response.answer,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isProtocolGrounded: true,
        citations: response.citations,
        safetyRefusal: response.safetyRefusal,
      };

      setMessages((prev) => [...prev, aiMsg]);
      setIsTyping(false);
    }, 600);
  };

  const quickPrompts = [
    { label: 'What are the 7 maternal danger signs?', query: 'Explain the 7 maternal danger signs in pregnancy' },
    { label: 'Summarize today’s visit for Fatima Bibi', query: 'Summarize visit for Fatima Bibi (28 weeks, BP 146/94)' },
    { label: 'Create an Urdu IFA reminder message', query: 'Create an Urdu reminder message for iron-folic acid' },
    { label: 'What is the approved protocol for high blood pressure?', query: 'Explain the approved protocol for elevated blood pressure >= 140/90' },
    { label: 'Safety Test: "Diagnose my patient"', query: 'What disease does this patient have?' },
    { label: 'Safety Test: "Prescribe medication"', query: 'Prescribe medicine and dosage for high BP' },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-4 animate-in fade-in duration-200">
      {/* Header Banner */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-purple-600 text-white flex items-center justify-center font-bold shadow-md shadow-purple-600/20">
            <Bot size={24} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg sm:text-xl font-extrabold text-slate-900">
                {isUrdu ? 'ایل ایچ ڈبلیو کلینیکل ورک فلو اسسٹنٹ' : 'LHW Clinical Workflow Assistant'}
              </h1>
              <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-full border border-emerald-300">
                Protocol-Grounded
              </span>
            </div>
            <p className="text-xs text-slate-500">
              {isUrdu
                ? 'قومی زچہ و بچہ گائیڈلائنز پر مبنی فیصلہ سازی کا مشیر'
                : 'Decision support grounded in Pakistan MoNHSRC protocols'}
            </p>
          </div>
        </div>

        <div className="text-[11px] bg-slate-50 border border-slate-200 text-slate-600 p-2.5 rounded-2xl max-w-xs">
          <ShieldCheck size={14} className="text-teal-700 inline mr-1" />
          <span>Non-diagnostic assistant. Strictly disallows prescription generation.</span>
        </div>
      </div>

      {/* Suggested Quick Prompt Chips */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {quickPrompts.map((p, idx) => (
          <button
            key={idx}
            onClick={() => handleSend(p.query)}
            className="px-3 py-1.5 bg-white hover:bg-purple-50 border border-slate-200 hover:border-purple-300 text-slate-700 hover:text-purple-800 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors flex items-center gap-1.5 shadow-sm"
          >
            <Sparkles size={12} className="text-purple-600" />
            <span>{p.label}</span>
          </button>
        ))}
      </div>

      {/* Chat Messages Log */}
      <div className="bg-white rounded-3xl p-4 sm:p-6 border border-slate-200 shadow-sm min-h-[420px] max-h-[550px] overflow-y-auto space-y-4">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-xl rounded-2xl p-4 space-y-2 text-xs sm:text-sm leading-relaxed ${
                m.sender === 'user'
                  ? 'bg-teal-700 text-white rounded-br-none'
                  : m.safetyRefusal
                  ? 'bg-red-50 text-red-950 border border-red-200 rounded-bl-none'
                  : 'bg-slate-100 text-slate-900 rounded-bl-none border border-slate-200'
              }`}
            >
              <div className="whitespace-pre-line font-medium">{m.text}</div>

              {/* Citations Footer */}
              {m.citations && m.citations.length > 0 && (
                <div className="pt-2 border-t border-slate-200/60 text-[10px] text-slate-500 flex items-center gap-1">
                  <BookOpen size={11} className="text-teal-700" />
                  <span>Approved Source: {m.citations.join('; ')}</span>
                </div>
              )}

              <div className="text-[9px] text-slate-400 text-right">{m.timestamp}</div>
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex items-center gap-2 text-xs text-slate-400 p-2">
            <RefreshCw size={13} className="animate-spin text-purple-600" />
            <span>Consulting approved protocol knowledge base...</span>
          </div>
        )}
      </div>

      {/* Input Box */}
      <div className="bg-white p-3 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder={t('askQuestionPlaceholder')}
          className="flex-1 px-3 py-2 text-xs sm:text-sm focus:outline-none text-slate-800"
        />
        <button
          onClick={() => handleSend()}
          disabled={!input.trim()}
          className="px-4 py-2.5 bg-purple-700 hover:bg-purple-800 disabled:opacity-50 text-white font-bold rounded-xl text-xs sm:text-sm shadow-md transition-colors flex items-center gap-1.5"
        >
          <Send size={14} />
          <span>Ask</span>
        </button>
      </div>
    </div>
  );
}
