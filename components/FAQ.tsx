'use client';

import React, { useState } from 'react';
import { useLanguage } from '@/lib/context/LanguageContext';

interface FAQItem {
  qKey: string;
  aKey: string;
}

const FAQS: FAQItem[] = [
  { qKey: 'faqQ1', aKey: 'faqA1' },
  { qKey: 'faqQ2', aKey: 'faqA2' },
  { qKey: 'faqQ3', aKey: 'faqA3' },
  { qKey: 'faqQ4', aKey: 'faqA4' },
  { qKey: 'faqQ5', aKey: 'faqA5' },
  { qKey: 'faqQ6', aKey: 'faqA6' },
];

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const { t } = useLanguage();

  const toggleFAQ = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-slate-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {}
        <div className="flex flex-col md:grid md:grid-cols-2 gap-10 md:gap-12 items-start">

          {}
          <div className="order-1 md:order-none md:col-start-1 md:row-start-1 w-full text-center md:text-left">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-neutral-dark tracking-tight leading-tight mb-4">
              {t('faqSectionTitle')}{' '}
              <span className="block text-brand-600">{t('faqSectionTitleHighlight')}</span>
            </h2>
            <p className="text-sm sm:text-base text-neutral-medium leading-relaxed font-semibold">
              {t('faqSectionDesc')}
            </p>
          </div>

          {}
          <div className="order-2 md:order-none md:col-start-2 md:row-start-1 md:row-span-2 w-full flex flex-col gap-3 select-none">
            {FAQS.map((faq, idx) => {
              const isOpen = activeIndex === idx;
              return (
                <div
                  key={idx}
                  className={`bg-white rounded-2xl overflow-hidden transition-all duration-200 ${
                    isOpen
                      ? 'border border-brand-100 shadow-sm'
                      : 'border border-slate-100 shadow-xs hover:border-slate-200'
                  }`}
                >
                  <button
                    onClick={() => toggleFAQ(idx)}
                    className="w-full px-5 py-4 flex justify-between items-center text-left gap-4"
                  >
                    <span className={`text-sm font-bold leading-snug transition-colors ${
                      isOpen ? 'text-brand-600' : 'text-slate-800'
                    }`}>
                      {t(faq.qKey)}
                    </span>
                    <span className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 text-sm font-extrabold transition-all duration-200 ${
                      isOpen
                        ? 'bg-brand-600 text-white'
                        : 'bg-slate-100 text-slate-500'
                    }`}>
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>

                  {}
                  <div
                    className={`transition-all duration-300 ease-in-out overflow-hidden ${
                      isOpen ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <div className="px-5 pb-5 pt-1 border-t border-slate-50 text-xs sm:text-sm text-slate-500 font-semibold leading-relaxed">
                      {t(faq.aKey)}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {}
          <div className="order-3 md:order-none md:col-start-1 md:row-start-2 w-full bg-white border border-slate-100 p-6 rounded-3xl shadow-xs hover:shadow-md transition-shadow flex items-start gap-4">
            {}
            <div className="w-12 h-12 rounded-2xl bg-brand-50 border border-brand-100 flex items-center justify-center flex-shrink-0 text-brand-600 shadow-inner text-xl">
              💬
            </div>
            <div className="flex flex-col gap-3">
              <div>
                  <h3 className="text-sm sm:text-base font-bold text-slate-800 mb-1 leading-tight">
                    {t('faqCardTitle')}
                  </h3>
                  <p className="text-xs text-slate-500 font-semibold leading-relaxed">
                    {t('faqCardDesc')}
                  </p>
                </div>
                <a
                  href="#"
                  className="inline-flex items-center justify-center px-5 py-2.5 border border-brand-500 text-brand-600 font-bold text-xs rounded-xl hover:bg-brand-50 transition-colors select-none"
                >
                  {t('faqCardBtn')}
                </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
