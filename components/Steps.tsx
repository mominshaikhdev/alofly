'use client';

import React from 'react';
import { useLanguage } from '@/lib/context/LanguageContext';

interface Step {
  num: string;
  title: string;
  description: string;
  phoneScreen: React.ReactNode;
}

export default function Steps() {
  const { t, language } = useLanguage();

  const steps: Step[] = [
    {
      num: '01',
      title: t('step1Title'),
      description: t('step1Text'),
      phoneScreen: (
        <div className="w-full h-full flex flex-col justify-between p-3.5 bg-slate-900 text-white relative">
          <div className="flex justify-between items-center text-[8px] opacity-60">
            <span>{t('stepChoosePlan')}</span>
            <span>{t('stepMockupTime')}</span>
          </div>
          <div className="flex flex-col gap-2 my-auto">
            <div className="bg-slate-950 p-2 border border-white/5 rounded-lg flex justify-between items-center">
              <div>
                <p className="text-[9px] font-bold">{t('stepJapanEsim')}</p>
                <p className="text-[7px] text-slate-400">5 GB • 15 {t('days')}</p>
              </div>
              <span className="text-[9px] text-brand-400 font-bold">{t('stepPrice1')}</span>
            </div>
            <div className="bg-brand-500/20 p-2 border border-brand-500/30 rounded-lg flex justify-between items-center">
              <div>
                <p className="text-[9px] font-bold">{t('stepJapanEsim')}</p>
                <p className="text-[7px] text-brand-300">10 GB • 30 {t('days')}</p>
              </div>
              <span className="text-[9px] text-brand-400 font-bold">{t('stepPrice2')}</span>
            </div>
            <div className="bg-slate-950 p-2 border border-white/5 rounded-lg flex justify-between items-center">
              <div>
                <p className="text-[9px] font-bold">{t('stepJapanEsim')}</p>
                <p className="text-[7px] text-slate-400">20 GB • 30 {t('days')}</p>
              </div>
              <span className="text-[9px] text-brand-400 font-bold">{t('stepPrice3')}</span>
            </div>
          </div>
          <button className="w-full py-1.5 bg-brand-500 text-white text-[8px] font-bold rounded-lg shadow-sm">
            {t('stepSelectPlan')}
          </button>
        </div>
      ),
    },
    {
      num: '02',
      title: t('step2Title'),
      description: t('step2Text'),
      phoneScreen: (
        <div className="w-full h-full flex flex-col justify-between p-3.5 bg-slate-900 text-white relative">
          <div className="flex justify-between items-center text-[8px] opacity-60">
            <span>{t('stepCheckout')}</span>
            <span>{t('stepMockupTime')}</span>
          </div>
          <div className="my-auto flex flex-col gap-2.5">
            <div className="flex justify-between items-center border-b border-white/10 pb-1.5">
              <span className="text-[8px] text-slate-400">{t('stepTotal')}</span>
              <span className="text-[10px] font-bold text-white">{t('stepCheckoutPrice')}</span>
            </div>
            <div className="flex flex-col gap-1.5">
              <span className="text-[7px] text-slate-400">{t('stepPaymentMethod')}</span>
              <div className="bg-slate-950 p-2 border border-white/5 rounded-lg flex justify-between items-center">
                <span className="text-[7px]">•••• •••• •••• 4242</span>
                <span className="text-[7px] text-brand-400">{t('visaLabel')}</span>
              </div>
            </div>
          </div>
          <button className="w-full py-2 bg-gradient-to-r from-brand-600 to-accent-purple text-white text-[8px] font-bold rounded-lg flex items-center justify-center gap-1.5 shadow-md shadow-brand-500/20">
            <svg className="w-2.5 h-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
            <span>{t('stepPaySecurely')}</span>
          </button>
        </div>
      ),
    },
    {
      num: '03',
      title: t('step3Title'),
      description: t('step3Text'),
      phoneScreen: (
        <div className="w-full h-full flex flex-col justify-between p-3.5 bg-slate-900 text-white relative">
          <div className="flex justify-between items-center text-[8px] opacity-60">
            <span>{t('stepInstallEsim')}</span>
            <span>{t('stepMockupTime')}</span>
          </div>
          
          <div className="my-auto flex flex-col items-center gap-2">
            <p className="text-[8px] text-center font-bold text-slate-200">{t('stepScanQR')}</p>
            <div className="w-18 h-18 bg-white p-1 rounded-lg flex items-center justify-center relative">
              <svg className="w-16 h-16 text-slate-900" viewBox="0 0 100 100">
                <path d="M10,10 H40 V40 H10 Z M20,20 V30 H30 V20 Z" fill="currentColor" />
                <path d="M60,10 H90 V40 H60 Z M70,20 V30 H80 V20 Z" fill="currentColor" />
                <path d="M10,60 H40 V90 H10 Z M20,70 V80 H30 V70 Z" fill="currentColor" />
                <path d="M60,60 H70 V70 H60 Z M80,60 H90 V80 H80 Z M70,70 H80 V90 H70 Z M80,80 H90 V90 H80 Z" fill="currentColor" />
              </svg>
            </div>
            <p className="text-[6px] text-center text-slate-400">{t('stepScanDesc')}</p>
          </div>

          <div className="text-center text-[6px] text-slate-500">
            {t('stepInstalling')}
          </div>
        </div>
      ),
    },
    {
      num: '04',
      title: t('step4Title'),
      description: t('step4Text'),
      phoneScreen: (
        <div className="w-full h-full flex flex-col justify-between p-3.5 bg-slate-900 text-white relative">
          <div className="flex justify-between items-center text-[8px] opacity-60">
            <span>{t('stepEsimStatus')}</span>
            <span>{t('stepMockupTime')}</span>
          </div>

          <div className="my-auto flex flex-col items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-brand-500/20 border border-brand-500/30 flex items-center justify-center text-brand-400">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <div className="text-center">
              <p className="text-[10px] font-bold text-white">{t('stepEsimConnected')}</p>
              <p className="text-[7px] text-slate-400 mt-0.5">{t('stepEsimConnectedDesc')}</p>
            </div>
          </div>

          <div className="bg-brand-500/10 border border-brand-500/20 rounded-lg p-1.5 flex justify-between text-[6px] text-brand-300">
            <span>{t('stepDataUsage')}</span>
            <span>{t('stepPctActive')}</span>
          </div>
        </div>
      ),
    },
  ];

  return (
    <section className="py-20 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {}
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-neutral-dark tracking-tight">
            {t('stepsTitleFull')}
          </h2>
        </div>

        {}
        <div className="w-full">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-10 sm:gap-6 relative w-full">

            {}
            <div className="hidden md:block absolute top-[108px] left-[13%] right-[13%] h-0.5 border-t-2 border-dashed border-slate-200 z-0 pointer-events-none" />

            {steps.map((step, idx) => (
              <div key={step.num} className="flex flex-col items-center text-center group relative z-10 min-w-0">

                {}
                <div className="flex flex-col items-center mb-3">
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-brand-600 text-white text-[10px] font-black shadow-md shadow-brand-500/30 mb-2">
                    {step.num}
                  </span>
                  <span className="text-xs font-extrabold text-slate-800 tracking-tight">
                    {step.title}
                  </span>
                </div>

                {}
                {(idx === 0 || idx === 2) && (
                  <div className="block md:hidden absolute left-[calc(50%+60px)] w-[calc(100%-120px)] top-[188px] h-0.5 border-t-2 border-dashed border-slate-200/50 z-0 pointer-events-none" />
                )}

                {}
                {idx === 1 && (
                  <div className="block md:hidden absolute right-[50%] w-[100%] top-[188px] h-[400px] border-r-2 border-b-2 border-dashed border-slate-200/50 z-0 pointer-events-none rounded-br-[32px]" />
                )}

                {}
                {idx < steps.length - 1 && (
                  <div className="hidden md:block absolute -right-3 top-[98px] z-20">
                    <svg className="w-6 h-6 text-brand-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"/>
                    </svg>
                  </div>
                )}

                {}
                <div className="relative w-[120px] h-[240px] flex-shrink-0 bg-slate-950 rounded-[32px] p-1.5 border-[3px] border-slate-800 shadow-xl shadow-slate-900/20 group-hover:shadow-brand-500/20 group-hover:-translate-y-1.5 transition-all duration-300">
                  {}
                  <div className="absolute top-2 left-1/2 -translate-x-1/2 w-12 h-2.5 bg-black rounded-full z-10" />
                  {}
                  <div className="w-full h-full rounded-[26px] overflow-hidden border border-white/5">
                    {step.phoneScreen}
                  </div>
                </div>

                {}
                <p className="text-[11px] text-slate-400 font-semibold leading-relaxed mt-4 px-1">
                  {step.description}
                </p>

              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
