'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useLanguage } from '@/lib/context/LanguageContext';

interface PlanOption {
  id: string;
  dataKey: string;
  validityKey: string;
  priceKey: string;
}

const flagUrl = (code: string) => `https://flagcdn.com/w40/${code}.png`;


function QRCode() {
  return (
    <svg width="96" height="96" viewBox="0 0 21 21" shapeRendering="crispEdges" xmlns="http://www.w3.org/2000/svg">
      <rect width="21" height="21" fill="white"/>
      {}
      <rect x="0" y="0" width="7" height="7" fill="#0f172a"/>
      <rect x="1" y="1" width="5" height="5" fill="white"/>
      <rect x="2" y="2" width="3" height="3" fill="#0f172a"/>
      {}
      <rect x="14" y="0" width="7" height="7" fill="#0f172a"/>
      <rect x="15" y="1" width="5" height="5" fill="white"/>
      <rect x="16" y="2" width="3" height="3" fill="#0f172a"/>
      {}
      <rect x="0" y="14" width="7" height="7" fill="#0f172a"/>
      <rect x="1" y="15" width="5" height="5" fill="white"/>
      <rect x="2" y="16" width="3" height="3" fill="#0f172a"/>
      {}
      <rect x="8" y="6" width="1" height="1" fill="#0f172a"/>
      <rect x="10" y="6" width="1" height="1" fill="#0f172a"/>
      <rect x="12" y="6" width="1" height="1" fill="#0f172a"/>
      <rect x="6" y="8" width="1" height="1" fill="#0f172a"/>
      <rect x="6" y="10" width="1" height="1" fill="#0f172a"/>
      <rect x="6" y="12" width="1" height="1" fill="#0f172a"/>
      {}
      <rect x="8" y="0" width="1" height="1" fill="#0f172a"/>
      <rect x="10" y="0" width="1" height="1" fill="#0f172a"/>
      <rect x="12" y="0" width="1" height="1" fill="#0f172a"/>
      <rect x="9" y="1" width="1" height="1" fill="#0f172a"/>
      <rect x="13" y="1" width="1" height="1" fill="#0f172a"/>
      <rect x="8" y="2" width="2" height="1" fill="#0f172a"/>
      <rect x="11" y="2" width="1" height="1" fill="#0f172a"/>
      <rect x="9" y="3" width="3" height="1" fill="#0f172a"/>
      <rect x="13" y="3" width="1" height="1" fill="#0f172a"/>
      <rect x="8" y="4" width="1" height="1" fill="#0f172a"/>
      <rect x="11" y="4" width="2" height="1" fill="#0f172a"/>
      <rect x="8" y="5" width="2" height="1" fill="#0f172a"/>
      <rect x="12" y="5" width="2" height="1" fill="#0f172a"/>
      <rect x="0" y="8" width="1" height="1" fill="#0f172a"/>
      <rect x="2" y="8" width="3" height="1" fill="#0f172a"/>
      <rect x="7" y="8" width="2" height="1" fill="#0f172a"/>
      <rect x="11" y="8" width="1" height="1" fill="#0f172a"/>
      <rect x="13" y="8" width="2" height="1" fill="#0f172a"/>
      <rect x="16" y="8" width="2" height="1" fill="#0f172a"/>
      <rect x="20" y="8" width="1" height="1" fill="#0f172a"/>
      <rect x="1" y="9" width="2" height="1" fill="#0f172a"/>
      <rect x="5" y="9" width="1" height="1" fill="#0f172a"/>
      <rect x="8" y="9" width="1" height="1" fill="#0f172a"/>
      <rect x="10" y="9" width="2" height="1" fill="#0f172a"/>
      <rect x="14" y="9" width="1" height="1" fill="#0f172a"/>
      <rect x="17" y="9" width="3" height="1" fill="#0f172a"/>
      <rect x="0" y="10" width="3" height="1" fill="#0f172a"/>
      <rect x="4" y="10" width="2" height="1" fill="#0f172a"/>
      <rect x="9" y="10" width="1" height="1" fill="#0f172a"/>
      <rect x="12" y="10" width="1" height="1" fill="#0f172a"/>
      <rect x="15" y="10" width="2" height="1" fill="#0f172a"/>
      <rect x="19" y="10" width="2" height="1" fill="#0f172a"/>
      <rect x="1" y="11" width="1" height="1" fill="#0f172a"/>
      <rect x="3" y="11" width="2" height="1" fill="#0f172a"/>
      <rect x="7" y="11" width="3" height="1" fill="#0f172a"/>
      <rect x="11" y="11" width="2" height="1" fill="#0f172a"/>
      <rect x="14" y="11" width="1" height="1" fill="#0f172a"/>
      <rect x="17" y="11" width="2" height="1" fill="#0f172a"/>
      <rect x="0" y="12" width="2" height="1" fill="#0f172a"/>
      <rect x="4" y="12" width="3" height="1" fill="#0f172a"/>
      <rect x="8" y="12" width="2" height="1" fill="#0f172a"/>
      <rect x="12" y="12" width="3" height="1" fill="#0f172a"/>
      <rect x="16" y="12" width="1" height="1" fill="#0f172a"/>
      <rect x="19" y="12" width="1" height="1" fill="#0f172a"/>
      <rect x="1" y="13" width="3" height="1" fill="#0f172a"/>
      <rect x="5" y="13" width="1" height="1" fill="#0f172a"/>
      <rect x="9" y="13" width="1" height="1" fill="#0f172a"/>
      <rect x="13" y="13" width="2" height="1" fill="#0f172a"/>
      <rect x="17" y="13" width="3" height="1" fill="#0f172a"/>
      <rect x="8" y="14" width="2" height="1" fill="#0f172a"/>
      <rect x="12" y="14" width="1" height="1" fill="#0f172a"/>
      <rect x="14" y="14" width="2" height="1" fill="#0f172a"/>
      <rect x="18" y="14" width="1" height="1" fill="#0f172a"/>
      <rect x="20" y="14" width="1" height="1" fill="#0f172a"/>
      <rect x="9" y="15" width="1" height="1" fill="#0f172a"/>
      <rect x="11" y="15" width="2" height="1" fill="#0f172a"/>
      <rect x="15" y="15" width="3" height="1" fill="#0f172a"/>
      <rect x="19" y="15" width="2" height="1" fill="#0f172a"/>
      <rect x="8" y="16" width="1" height="1" fill="#0f172a"/>
      <rect x="10" y="16" width="3" height="1" fill="#0f172a"/>
      <rect x="14" y="16" width="1" height="1" fill="#0f172a"/>
      <rect x="16" y="16" width="2" height="1" fill="#0f172a"/>
      <rect x="20" y="16" width="1" height="1" fill="#0f172a"/>
      <rect x="9" y="17" width="2" height="1" fill="#0f172a"/>
      <rect x="13" y="17" width="3" height="1" fill="#0f172a"/>
      <rect x="17" y="17" width="1" height="1" fill="#0f172a"/>
      <rect x="19" y="17" width="1" height="1" fill="#0f172a"/>
      <rect x="8" y="18" width="3" height="1" fill="#0f172a"/>
      <rect x="12" y="18" width="2" height="1" fill="#0f172a"/>
      <rect x="15" y="18" width="2" height="1" fill="#0f172a"/>
      <rect x="18" y="18" width="3" height="1" fill="#0f172a"/>
      <rect x="9" y="19" width="1" height="1" fill="#0f172a"/>
      <rect x="11" y="19" width="1" height="1" fill="#0f172a"/>
      <rect x="14" y="19" width="1" height="1" fill="#0f172a"/>
      <rect x="16" y="19" width="3" height="1" fill="#0f172a"/>
      <rect x="8" y="20" width="2" height="1" fill="#0f172a"/>
      <rect x="11" y="20" width="3" height="1" fill="#0f172a"/>
      <rect x="15" y="20" width="1" height="1" fill="#0f172a"/>
      <rect x="18" y="20" width="2" height="1" fill="#0f172a"/>
    </svg>
  );
}

export default function WhyChooseUs() {
  const [selectedPlan, setSelectedPlan] = useState<string>('10gb');
  const { t, language } = useLanguage();

  const plans: PlanOption[] = [
    { id: '5gb',  dataKey: 'plan5gb',  validityKey: 'validity30days', priceKey: 'price5gb' },
    { id: '10gb', dataKey: 'plan10gb', validityKey: 'validity30days', priceKey: 'price10gb' },
    { id: '20gb', dataKey: 'plan20gb', validityKey: 'validity30days', priceKey: 'price20gb' },
  ];

  const flagCircles = [
    { country: 'Spain',   code: 'es', top: '4px',   left: '30px',  right: 'auto'  },
    { country: 'Morocco', code: 'ma', top: '4px',   right: '30px', left: 'auto'   },
    { country: 'Tunisia', code: 'tn', top: '50%',   right: '-4px', left: 'auto',  transform: 'translateY(-50%)' },
    { country: 'Italy',   code: 'it', bottom: '4px',right: '30px', left: 'auto'   },
    { country: 'Turkey',  code: 'tr', bottom: '4px',left: '30px',  right: 'auto'  },
    { country: 'Oman',    code: 'om', top: '50%',   left: '-4px',  right: 'auto', transform: 'translateY(-50%)' },
  ];

  return (
    <section className="py-20 bg-slate-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {}
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-neutral-dark tracking-tight">
            {t('whyChooseTitle')} <span className="text-brand-600">{t('whyChooseTitleHighlight')}</span> {t('whyChooseTitleEnd')}
          </h2>
        </div>

        {}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {}
          <div className="bg-white border border-slate-100 rounded-3xl p-7 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col items-center text-center">
            <h3 className="text-lg font-bold text-slate-800 mb-2">{t('globalCoverage')}</h3>
            <p className="text-sm text-slate-500 font-semibold leading-relaxed mb-8 px-2">
              {t('globalCoverageDesc')}
            </p>

            {}
            <div className="relative w-44 h-44 flex items-center justify-center flex-shrink-0">
              {}
              <div className="w-16 h-16 rounded-full bg-brand-50 border-2 border-brand-100 overflow-hidden flex items-center justify-center shadow-inner relative">
                <Image src="https://flagcdn.com/w40/un.png" alt="Globe" fill className="object-contain opacity-60" sizes="64px" />
              </div>
              {}
              <div className="absolute inset-0 rounded-full border border-dashed border-brand-200 opacity-60" />

              {}
              {flagCircles.map((f, i) => (
                <div
                  key={f.country}
                  className="absolute w-11 h-11 rounded-full border-2 border-white shadow-md overflow-hidden bg-white"
                  style={{
                    top: f.top,
                    left: f.left,
                    right: f.right,
                    bottom: (f as any).bottom,
                    transform: (f as any).transform,
                    animationDelay: `${i * 0.4}s`,
                  }}
                  title={t(f.country)}
                >
                  <Image src={flagUrl(f.code)} alt={f.country} fill className="object-cover" sizes="44px" />
                </div>
              ))}
            </div>
          </div>

          {}
          <div className="bg-white border border-slate-100 rounded-3xl p-7 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col items-center text-center">
            <h3 className="text-lg font-bold text-slate-800 mb-2">{t('flexiblePlans')}</h3>
            <p className="text-sm text-slate-500 font-semibold leading-relaxed mb-6 px-2">
              {t('flexiblePlansDesc')}
            </p>

            {}
            <div className="w-full flex flex-col gap-2.5 select-none">
              {plans.map((plan) => {
                const active = selectedPlan === plan.id;
                return (
                  <div
                    key={plan.id}
                    onClick={() => setSelectedPlan(plan.id)}
                    className={`px-4 py-3 rounded-2xl border-2 flex justify-between items-center cursor-pointer transition-all duration-200 ${
                      active
                        ? 'border-brand-500 bg-brand-50/50'
                        : 'border-slate-100 hover:border-slate-200'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <div className={`w-4.5 h-4.5 rounded-full border-2 flex items-center justify-center transition-colors flex-shrink-0 ${
                        active ? 'border-brand-500 bg-brand-500' : 'border-slate-300'
                      }`}>
                        {active && (
                          <svg className="w-2.5 h-2.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3.5" d="M5 13l4 4L19 7"/>
                          </svg>
                        )}
                      </div>
                      <span className="text-sm font-bold text-slate-800 text-left">
                        {t(plan.dataKey)} <span className="text-slate-400 font-medium">• {t(plan.validityKey)}</span>
                      </span>
                    </div>
                    <span className={`text-sm font-extrabold ${active ? 'text-brand-600' : 'text-slate-500'}`}>
                      {t(plan.priceKey)}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {}
          <div className="bg-white border border-slate-100 rounded-3xl p-7 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col items-center text-center">
            <h3 className="text-lg font-bold text-slate-800 mb-2">{t('instantActivation')}</h3>
            <p className="text-sm text-slate-500 font-semibold leading-relaxed mb-6 px-2">
              {t('instantActivationDesc')}
            </p>

            {}
            <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 flex flex-col items-center gap-3 shadow-xs">
              <div className="bg-white border border-slate-100 rounded-xl p-2.5 shadow-xs relative overflow-hidden">
                {}
                <div className="absolute left-2.5 right-2.5 top-2.5 h-0.5 bg-brand-500/50 rounded-full animate-bounce z-10 pointer-events-none" />
                <QRCode />
              </div>
              <div className="flex flex-col items-center gap-1">
                  <span className="text-[10px] font-bold text-slate-500 tracking-wide">{t('scanToInstall')}</span>
                  <a href="#" className="inline-flex items-center gap-1 text-[9px] font-bold text-brand-600 hover:text-brand-700 transition-colors mt-0.5">
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M18.71,19.5C17.88,20.74,17,21.95,15.66,22c-1.31,0-1.72-.8-3.22-.8s-2,.78-3.24.82c-1.34.05-2.28-1.26-3.12-2.48C4.38,17.06,3.1,12.05,4.82,9.06c.86-1.49,2.39-2.43,4.06-2.46,1.27,0,2.46.88,3.24.88s2.21-.1,3.71.65c.62.26,2.18.82,2.94,1.93a.08.08,0,0,1,0,.08A6.33,6.33,0,0,0,16.2,14.82a6.42,6.42,0,0,0,3.88,5.83A.12.12,0,0,1,18.71,19.5ZM15.91,6.17a6.22,6.22,0,0,0,1.44-4.22.09.09,0,0,0-.1-.1,6.09,6.09,0,0,0-4.32,2.23,6,6,0,0,0-1.47,4.14.09.09,0,0,0,.1.1A5.79,5.79,0,0,0,15.91,6.17Z"/>
                    </svg>
                    {t('appleInstallLink')}
                  </a>
                </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
