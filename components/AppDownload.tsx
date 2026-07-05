'use client';

import React from 'react';
import { useLanguage } from '@/lib/context/LanguageContext';

export default function AppDownload() {
  const { t } = useLanguage();
  return (
    <section className="py-16 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {}
        <div className="relative rounded-[36px] bg-gradient-to-br from-brand-600 via-indigo-600 to-accent-purple p-6 sm:p-12 lg:p-16 text-white shadow-xl shadow-brand-500/20 overflow-hidden">
          {}
          <div className="absolute top-0 right-0 w-80 h-80 bg-white/10 rounded-full filter blur-3xl opacity-60" />
          <div className="absolute -bottom-10 left-10 w-64 h-64 bg-accent-pink/20 rounded-full filter blur-3xl opacity-50" />
 
          <div className="grid lg:grid-cols-12 gap-12 items-center relative z-10">
            
            {}
            <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left">
              <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold mb-4 tracking-tight leading-[1.15] text-center lg:text-left">
                {t('appDownloadTitle')} <br className="hidden sm:inline" />
                {t('appDownloadTitleCont')}
              </h2>
              <p className="text-[13px] sm:text-base text-brand-100 font-semibold mb-8 max-w-lg leading-relaxed text-center lg:text-left">
                {t('appDownloadDesc')}
              </p>

              {}
              <div 
                className="flex flex-col sm:flex-row items-center gap-6 sm:gap-8 w-full justify-center lg:justify-start"
                style={{ width: '100%' }}
              >
                
                {}
                <div 
                  className="flex flex-col gap-3 select-none items-center mx-auto"
                  style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px', marginLeft: 'auto', marginRight: 'auto' }}
                >
                  {}
                  <a 
                    href="#" 
                    className="flex items-center gap-3 px-3 py-2 bg-black border border-white/15 rounded-xl hover:bg-slate-900 transition-colors shadow-md w-44 flex-shrink-0 justify-center"
                    style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', width: '176px', flexShrink: 0 }}
                  >
                    <svg className="w-6 h-6 fill-current text-white flex-shrink-0" viewBox="0 0 24 24">
                      <path d="M18.71,19.5C17.88,20.74,17,21.95,15.66,22c-1.31,0-1.72-.8-3.22-.8s-2,.78-3.24.82c-1.34.05-2.28-1.26-3.12-2.48C4.38,17.06,3.1,12.05,4.82,9.06c.86-1.49,2.39-2.43,4.06-2.46,1.27,0,2.46.88,3.24.88s2.21-.1,3.71.65c.62.26,2.18.82,2.94,1.93a.08.08,0,0,1,0,.08A6.33,6.33,0,0,0,16.2,14.82a6.42,6.42,0,0,0,3.88,5.83A.12.12,0,0,1,18.71,19.5M15.91,6.17a6.22,6.22,0,0,0,1.44-4.22.09.09,0,0,0-.1-.1,6.09,6.09,0,0,0-4.32,2.23,6,6,0,0,0-1.47,4.14.09.09,0,0,0,.1.1A5.79,5.79,0,0,0,15.91,6.17Z" />
                    </svg>
                    <div 
                      className="text-center flex-shrink-0"
                      style={{ textAlign: 'center', flexShrink: 0 }}
                    >
                      <p className="text-[9px] uppercase tracking-wider text-slate-400 font-bold leading-tight">{t('downloadAppStore')}</p>
                      <p className="text-sm font-extrabold text-white mt-0.5 leading-tight">{t('appStore')}</p>
                    </div>
                  </a>
                  {}
                  <a 
                    href="#" 
                    className="flex items-center gap-3 px-3 py-2 bg-black border border-white/15 rounded-xl hover:bg-slate-900 transition-colors shadow-md w-44 flex-shrink-0 justify-center"
                    style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', width: '176px', flexShrink: 0 }}
                  >
                    <svg className="w-6 h-6 flex-shrink-0" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M3.25 2.5C3.08 2.5 3 2.58 3 2.75V21.25C3 21.42 3.08 21.5 3.25 21.5C3.32 21.5 3.39 21.47 3.44 21.42L12.5 12L3.44 2.58C3.39 2.53 3.32 2.5 3.25 2.5Z" fill="#00E5FF"/>
                      <path d="M16.5 8L12.5 12L16.5 16L20.56 13.67C21.15 13.33 21.5 12.69 21.5 12C21.5 11.31 21.15 10.67 20.56 10.33L16.5 8Z" fill="#FFC107"/>
                      <path d="M12.5 12L3.44 21.42C3.61 21.59 3.89 21.61 4.12 21.48L16.5 14.33L12.5 12Z" fill="#FF3D00"/>
                      <path d="M12.5 12L16.5 9.67L4.12 2.52C3.89 2.39 3.61 2.41 3.44 2.58L12.5 12Z" fill="#4CAF50"/>
                    </svg>
                    <div 
                      className="text-center flex-shrink-0"
                      style={{ textAlign: 'center', flexShrink: 0 }}
                    >
                      <p className="text-[9px] uppercase tracking-wider text-slate-400 font-bold leading-tight">{t('getGooglePlay')}</p>
                      <p className="text-sm font-extrabold text-white mt-0.5 leading-tight">{t('googlePlay')}</p>
                    </div>
                  </a>
                </div>
                
                {}
                <div 
                  className="bg-white/10 border border-white/10 p-3 rounded-2xl flex flex-col items-center gap-2 shadow-inner select-none backdrop-blur-xs max-w-[130px] mx-auto sm:mx-0"
                  style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', marginLeft: 'auto', marginRight: 'auto', maxWidth: '130px' }}
                >
                  <div className="bg-white p-2.5 rounded-xl">
                    {}
                    <svg width="80" height="80" viewBox="0 0 21 21" shapeRendering="crispEdges" xmlns="http://www.w3.org/2000/svg">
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
                      {}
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
                  </div>
                  <span className="text-[8px] font-bold text-brand-100 text-center leading-tight">
                    {t('scanToDownload')}
                  </span>
                </div>
              </div>
            </div>

            {}
            <div className="hidden lg:flex lg:col-span-5 justify-center items-center relative">
              
              {}
              <div className="w-[240px] h-[480px] bg-slate-950 rounded-[38px] p-2 border-3 border-slate-800 ring-1 ring-white/10 shadow-2xl flex flex-col justify-between overflow-hidden animate-float">
                {}
                <div className="absolute top-3 left-1/2 -translate-x-1/2 w-20 h-4 bg-black rounded-full z-20" />
                
                {}
                <div className="flex-grow w-full rounded-[28px] overflow-hidden bg-slate-900 text-slate-900 relative flex flex-col p-3.5 border border-white/5 select-none font-sans">
                  {}
                  <div className="h-4 w-full flex justify-between items-center text-[8px] font-bold text-white mb-2">
                    <span>{t('stepMockupTime')}</span>
                    <div className="flex items-center gap-0.5">
                      <span>{t('hero5gLabel')}</span>
                      <div className="w-3 h-1.5 border border-white/80 rounded-2xs p-0.5 flex items-center">
                        <div className="h-full w-full bg-white rounded-3xs" />
                      </div>
                    </div>
                  </div>

                  {}
                  <div className="flex justify-between items-center text-white mb-3">
                    <span className="text-xs font-black">{t('appMyEsims')}</span>
                    <span className="text-[8px] font-bold text-brand-400">{t('appSettings')}</span>
                  </div>

                  {}
                  <div className="flex bg-white/5 border border-white/5 p-0.5 rounded-lg mb-3 text-[8px] font-bold text-slate-400">
                    <span className="flex-grow py-1 text-center bg-white text-slate-900 rounded-md shadow-xs">
                      {t('appActive')}
                    </span>
                    <span className="flex-grow py-1 text-center text-slate-300">
                      {t('appQueued')}
                    </span>
                    <span className="flex-grow py-1 text-center text-slate-400">
                      {t('appExpired')}
                    </span>
                  </div>

                  {}
                  <div className="bg-white border border-slate-100 rounded-2xl p-3 flex flex-col gap-2.5 shadow-md flex-grow">
                    <div className="flex justify-between items-start">
                      <div className="flex items-center gap-2">
                        <span className="text-xl">🇧🇪</span>
                        <div>
                          <h4 className="text-[10px] font-bold text-slate-800 leading-tight">{t('appBelgiumEsim')}</h4>
                          <p className="text-[6px] text-slate-400 mt-0.5">ICCID: 8942108165243015024</p>
                        </div>
                      </div>
                    </div>
                    
                    {}
                    <div className="flex justify-between items-center py-1">
                      <div className="flex flex-col">
                        <span className="text-[16px] font-extrabold text-slate-850 leading-none">4.55 GB</span>
                        <span className="text-[7px] text-slate-400 font-semibold mt-1">{t('appOfGbLeft')}</span>
                      </div>
                      
                      {}
                      <div className="relative w-10 h-10 flex items-center justify-center">
                        {}
                        <svg className="w-full h-full transform -rotate-90">
                          <circle cx="20" cy="20" r="16" stroke="#f1f5f9" strokeWidth="3" fill="transparent" />
                          <circle cx="20" cy="20" r="16" stroke="#4f46e5" strokeWidth="3" fill="transparent" strokeDasharray="100" strokeDashoffset="45" />
                        </svg>
                        <span className="absolute text-[7px] font-bold text-slate-800">53%</span>
                      </div>
                    </div>

                    <div className="flex justify-between items-center text-[7px] text-slate-400 font-bold border-t border-slate-50 pt-2">
                      <span>{t('app9DaysLeft')}</span>
                      <span className="text-green-500 font-black">{t('appOnline')}</span>
                    </div>

                    {}
                    <div className="grid grid-cols-2 gap-1.5 pt-1">
                      <button className="py-1 text-center bg-slate-100 text-slate-700 font-bold rounded-lg text-[7px] hover:bg-slate-200">
                        {t('appSeeDetails')}
                      </button>
                      <button className="py-1 text-center bg-brand-600 text-white font-bold rounded-lg text-[7px] shadow-sm shadow-brand-500/10">
                        {t('appTopUpPlan')}
                      </button>
                    </div>
                  </div>

                  {}
                  <div className="bg-white/5 border border-white/5 rounded-xl p-2 mt-2.5 flex items-center gap-2 text-white">
                    <span className="text-sm">🇧🇩</span>
                    <span className="text-[8px] font-bold text-slate-300">{t('appBangladeshEsim')}</span>
                  </div>

                </div>
              </div>
              
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
