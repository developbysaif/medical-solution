'use client';

import React, { useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { useLanguage } from '@/context/LanguageContext';
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';

export default function ContactPage() {
  const { isUrdu } = useLanguage();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs uppercase tracking-wider text-teal-700 font-bold">
            Get in Touch
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900">
            {isUrdu ? 'ہم سے رابطہ کریں' : 'Contact Health-Tech Advisory'}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Have questions about district pilots, technology architecture, or clinical protocol mapping? Our technical team is available to assist.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-5xl mx-auto">
          {/* Info Side */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
              <h3 className="text-lg font-bold text-slate-900">Direct Channels</h3>

              <div className="space-y-4 text-xs text-slate-600">
                <div className="flex items-start gap-3">
                  <MapPin size={18} className="text-teal-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-slate-800">GovTech Hub Islamabad</div>
                    <div>Sector G-5, Constitution Avenue, Islamabad, Pakistan</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail size={18} className="text-teal-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-slate-800">Email Inquiries</div>
                    <div>pilot@lhw-health.pk</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone size={18} className="text-teal-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-slate-800">Telephone</div>
                    <div>+92-51-9200000 (Mon-Fri 9:00 - 17:00 PKT)</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="lg:col-span-7">
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm">
              {submitted ? (
                <div className="text-center py-12 space-y-3">
                  <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                    <CheckCircle2 size={32} />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">Message Received</h3>
                  <p className="text-xs text-slate-500 max-w-sm mx-auto">
                    Thank you. Our health-tech team will review your inquiry and follow up within 24 business hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h3 className="text-lg font-bold text-slate-900">Send an Inquiry</h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                        Full Name
                      </label>
                      <input
                        required
                        type="text"
                        placeholder="Dr. Tariq Mahmood"
                        className="w-full px-3 py-2 border rounded-xl text-sm focus:ring-2 focus:ring-teal-600"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                        Email Address
                      </label>
                      <input
                        required
                        type="email"
                        placeholder="tariq@health.gov.pk"
                        className="w-full px-3 py-2 border rounded-xl text-sm focus:ring-2 focus:ring-teal-600"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Organization / Department
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="Punjab Health Department / UNICEF"
                      className="w-full px-3 py-2 border rounded-xl text-sm focus:ring-2 focus:ring-teal-600"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Message / Subject
                    </label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Briefly describe your inquiry or pilot interest..."
                      className="w-full px-3 py-2 border rounded-xl text-sm focus:ring-2 focus:ring-teal-600"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-teal-700 hover:bg-teal-800 text-white font-bold text-xs sm:text-sm rounded-xl shadow-md transition-colors flex items-center justify-center gap-2"
                  >
                    <Send size={15} />
                    <span>Send Message</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
