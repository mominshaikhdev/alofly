'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useLanguage } from '@/lib/context/LanguageContext';

const FAQ_ITEMS = [
  { q: 'supportQ1', a: 'supportA1' },
  { q: 'supportQ2', a: 'supportA2' },
  { q: 'supportQ3', a: 'supportA3' },
  { q: 'supportQ4', a: 'supportA4' },
  { q: 'supportQ5', a: 'supportA5' },
  { q: 'supportQ6', a: 'supportA6' },
];

export default function Support() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const { t } = useLanguage();

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      <main className="flex-grow">
        <section className="py-20 sm:py-28">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-800 mb-4">
                {t('navHelp')}
              </h1>
              <p className="text-lg text-slate-400 font-semibold max-w-2xl mx-auto">
                {t('supportSubtitle')}
              </p>
            </div>

            <div className="space-y-4 mb-16">
              {FAQ_ITEMS.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-xs"
                >
                  <button
                    onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                    className="w-full px-6 py-4 flex justify-between items-center text-left font-bold text-slate-800 hover:bg-slate-50 transition-colors"
                  >
                    <span className="text-sm">{t(item.q)}</span>
                    <svg
                      className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${openIndex === idx ? 'rotate-180' : ''}`}
                      fill="none" stroke="currentColor" viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  {openIndex === idx && (
                    <div className="px-6 pb-4 text-xs text-slate-500 leading-relaxed">
                      {t(item.a)}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="bg-gradient-to-br from-slate-50 to-white rounded-3xl p-8 sm:p-12 border border-slate-100 text-center">
              <h2 className="text-2xl font-bold text-slate-800 mb-2">{t('faqHelpTitle')}</h2>
              <p className="text-sm text-slate-500 mb-8 max-w-lg mx-auto">
                {t('faqHelpText')}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/contact"
                  className="px-8 py-3.5 bg-gradient-to-r from-brand-600 to-accent-purple text-white font-extrabold rounded-2xl shadow-lg shadow-brand-500/20 hover:scale-[1.01] transition-all text-sm"
                >
                  {t('faqHelpBtn')}
                </Link>
                <a
                  href="mailto:support@alofly.io"
                  className="px-8 py-3.5 border border-slate-200 text-slate-700 font-bold rounded-2xl hover:bg-slate-50 transition-colors text-sm"
                >
                  {t('emailSupport')}
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
