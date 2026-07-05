'use client';

import React from 'react';
import { useLanguage } from '@/lib/context/LanguageContext';

interface Benefit {
  titleKey: string;
  descKey: string;
  icon: React.ReactNode;
}

export default function Benefits() {
  const { t } = useLanguage();

  const benefits: Benefit[] = [
    {
      titleKey: 'benefitGlobalPlans',
      descKey: 'benefitGlobalPlansDesc',
      icon: (
        <svg className="w-6 h-6 text-brand-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9-9c1.657 0 3 4.03 3 9s-1.343 9-3 9m0-18c-1.657 0-3 4.03-3 9s1.343 9 3 9m-9-9a9 9 0 019-9" />
        </svg>
      ),
    },
    {
      titleKey: 'benefitUserFriendly',
      descKey: 'benefitUserFriendlyDesc',
      icon: (
        <svg className="w-6 h-6 text-brand-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
        </svg>
      ),
    },
    {
      titleKey: 'benefitNoRoaming',
      descKey: 'benefitNoRoamingDesc',
      icon: (
        <svg className="w-6 h-6 text-brand-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    {
      titleKey: 'benefitOneEsim',
      descKey: 'benefitOneEsimDesc',
      icon: (
        <svg className="w-6 h-6 text-brand-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2,6H3m18-6h-2m2,6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
    },
    {
      titleKey: 'benefitDataAlerts',
      descKey: 'benefitDataAlertsDesc',
      icon: (
        <svg className="w-6 h-6 text-brand-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
        </svg>
      ),
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          
          {}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-start text-center lg:text-left">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-neutral-dark tracking-tight mb-6 leading-tight">
              {t('benefitsTitle')} <br className="hidden sm:inline" />
              {t('benefitsTitleCont')} <span className="text-brand-600">{t('benefitsTitleHighlight')}</span>
            </h2>
            <p className="hidden md:block text-base text-neutral-medium leading-relaxed mb-8 max-w-lg">
              {t('benefitsDesc')}
            </p>
            <button className="hidden md:inline-flex px-6 py-3 bg-brand-600 text-white font-bold text-sm rounded-full shadow-lg shadow-brand-500/20 hover:shadow-brand-500/30 hover:bg-brand-700 transition-all duration-200">
              {t('benefitsBtn')}
            </button>
          </div>

          {}
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-6 w-full">
            {benefits.map((benefit, idx) => {
              const isLast = idx === benefits.length - 1;
              return (
                <div
                  key={benefit.titleKey}
                  className={`bg-slate-50 border border-slate-100/50 p-6 rounded-3xl flex flex-row items-start gap-4 shadow-2xs hover:shadow-md hover:scale-[1.01] transition-all duration-300 ${
                    isLast ? 'sm:col-span-2' : ''
                  }`}
                >
                  <div className="w-12 h-12 rounded-full border border-brand-200 bg-brand-50/50 flex items-center justify-center shadow-xs flex-shrink-0 text-brand-600">
                    {benefit.icon}
                  </div>
                  
                  <div className="text-left rtl:text-right">
                    <h3 className="text-base sm:text-lg font-bold text-slate-800 mb-2 leading-tight">
                      {t(benefit.titleKey)}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-500 font-semibold leading-relaxed">
                      {t(benefit.descKey)}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

        {}
        <div className="flex justify-center mt-8 md:hidden">
          <button className="px-6 py-3 bg-brand-600 text-white font-bold text-sm rounded-full shadow-lg shadow-brand-500/20 hover:shadow-brand-500/30 hover:bg-brand-700 transition-all duration-200">
            {t('benefitsBtn')}
          </button>
        </div>

      </div>
    </section>
  );
}
