'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useLanguage } from '@/lib/context/LanguageContext';

interface eSIM {
  _id: string;
  country: string;
  flag: string;
  iccid: string;
  status: 'active' | 'expired';
  dataLimit: number;
  dataUsed: number;
  expiryDate: string;
  qrCode: string;
}

export default function MyESIMs() {
  const [esims, setEsims] = useState<eSIM[]>([]);
  const [selectedSimId, setSelectedSimId] = useState<string | null>(null);
  const [showQR, setShowQR] = useState<boolean>(true);
  const [loading, setLoading] = useState(true);
  const [renewing, setRenewing] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();
  const { t, language } = useLanguage();

  const loadData = async () => {
    try {
      const res = await fetch('/api/esims');
      if (res.status === 401) {
        router.push('/login');
        return;
      }
      const data = await res.json();
      if (Array.isArray(data)) {
        setEsims(data);
        if (data.length > 0 && !selectedSimId) {
          setSelectedSimId(data[0]._id);
          setShowQR(data[0].status === 'active');
        }
      }
      setLoading(false);
    } catch (e) {
      console.error(e);
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleRenew = async (simId: string) => {
    setRenewing(true);
    setError('');
    try {
      const res = await fetch('/api/esims/topup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          esimId: simId,
          dataLimit: 10, 
          price: 8.99,   
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to renew eSIM');
      }

      
      await loadData();
      setRenewing(false);
    } catch (err: any) {
      setError(err.message || 'Renewal failed');
      setRenewing(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center">
        <span className="w-8 h-8 border-4 border-brand-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const activeSim = esims.find((sim) => sim._id === selectedSimId);

  return (
    <div className="flex flex-col gap-8">
      
      {}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-800 leading-tight">
          {t('myEsimsTitle')}
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 font-bold mt-1">
          {t('myEsimsSub')}
        </p>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-150 text-red-600 px-4 py-2.5 rounded-2xl text-xs font-bold flex items-center gap-2">
          <span>⚠️</span>
          <span>{error}</span>
        </div>
      )}

      {esims.length === 0 ? (
        <div className="bg-white border border-slate-100 rounded-3xl p-12 text-center flex flex-col items-center gap-5">
          <span className="text-5xl">📱</span>
          <div>
            <h3 className="text-lg font-bold text-slate-850 mb-1">{t('noEsimsTitle')}</h3>
            <p className="text-xs text-slate-400 font-bold max-w-sm leading-relaxed">
              {t('noEsimsText')}
            </p>
          </div>
          <Link
            href="/"
            className="px-6 py-2.5 bg-brand-600 text-white font-extrabold text-xs rounded-xl shadow-md hover:bg-brand-700 transition-all"
          >
            {t('explorePlans')}
          </Link>
        </div>
      ) : (
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {}
          <div className="lg:col-span-6 flex flex-col gap-4">
            <h3 className="text-base font-bold text-slate-500 uppercase tracking-wider pl-1">
              {t('simProfiles')}
            </h3>
            
            <div className="flex flex-col gap-4">
              {esims.map((sim) => {
                const isInspected = selectedSimId === sim._id;
                const isActive = sim.status === 'active';
                return (
                  <div
                    key={sim._id}
                    onClick={() => {
                      setSelectedSimId(sim._id);
                      setShowQR(isActive);
                    }}
                    className={`bg-white border p-5 rounded-3xl cursor-pointer transition-all duration-200 flex justify-between items-center ${
                      isInspected
                        ? 'border-brand-500 shadow-md'
                        : 'border-slate-100 shadow-xs hover:border-slate-200'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{sim.flag}</span>
                      <div>
                        <h4 className="text-sm font-bold text-slate-800 leading-tight">{sim.country} {t('esimLabel')}</h4>
                        <p className="text-[9px] text-slate-400 font-bold mt-0.5">ICCID: {sim.iccid}</p>
                      </div>
                    </div>

                    <div className="text-right">
                      <span className="text-xs font-bold text-slate-800 block">
                        {sim.dataUsed.toFixed(2)} / {sim.dataLimit.toFixed(2)} GB
                      </span>
                      <span className={`text-[8px] font-black px-2 py-0.5 rounded-full mt-1.5 inline-block ${
                        isActive ? 'text-green-500 bg-green-50' : 'text-slate-400 bg-slate-50'
                      }`}>
                        {isActive ? t('online') : t('expired')}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {}
          <div className="lg:col-span-6 bg-white border border-slate-100 rounded-3xl p-6 shadow-xs flex flex-col gap-6">
            {activeSim ? (
              <>
                <div className="flex justify-between items-center pb-4 border-b border-slate-100">
                  <h3 className="text-lg font-bold text-slate-800">{t('esimDetailsTitle', { country: activeSim.country })}</h3>
                  <span className={`text-[9px] font-black px-2.5 py-1 border rounded-full ${
                    activeSim.status === 'active' ? 'text-green-600 bg-green-50 border-green-100' : 'text-slate-400 bg-slate-50 border-slate-200'
                  }`}>
                    {activeSim.status === 'active' ? t('online') : t('expired')}
                  </span>
                </div>

                {}
                <div className="flex justify-between text-xs font-bold text-slate-500">
                  <div className="flex flex-col gap-0.5">
                    <span>{t('dataUsage')}</span>
                    <span className="text-sm text-slate-800">
                      {activeSim.dataUsed.toFixed(2)} / {activeSim.dataLimit.toFixed(2)} GB
                    </span>
                  </div>
                  <div className="flex flex-col gap-0.5 text-right">
                    <span>{t('expiryDate')}</span>
                    <span className="text-sm text-slate-800">
                      {new Date(activeSim.expiryDate).toLocaleDateString(language === 'ar' ? 'ar-SA' : 'en-US', { day: 'numeric', month: 'short', year: 'numeric' })}
                    </span>
                  </div>
                </div>

                {activeSim.status === 'active' ? (
                  <div className="flex flex-col gap-6">
                    {}
                    <div className="flex bg-slate-50 border border-slate-100 p-1 rounded-xl text-xs font-bold text-slate-500 select-none">
                      <button
                        onClick={() => setShowQR(true)}
                        className={`flex-grow py-2 text-center rounded-lg ${
                          showQR ? 'bg-white text-brand-600 shadow-xs' : 'text-slate-500'
                        }`}
                      >
                        {t('qrSetup')}
                      </button>
                      <button
                        onClick={() => setShowQR(false)}
                        className={`flex-grow py-2 text-center rounded-lg ${
                          !showQR ? 'bg-white text-brand-600 shadow-xs' : 'text-slate-500'
                        }`}
                      >
                        {t('manualDetails')}
                      </button>
                    </div>

                    {}
                    {showQR ? (
                      <div className="flex flex-col items-center gap-4">
                        <div className="bg-white p-3 rounded-2xl border border-slate-200 shadow-xs relative">
                          <div className="absolute left-3 right-3 top-3 h-0.5 bg-brand-500 rounded-full animate-bounce" />
                          <svg className="w-32 h-32 text-slate-900" viewBox="0 0 100 100">
                            <path d="M10,10 H40 V40 H10 Z M20,20 V30 H30 V20 Z" fill="currentColor" />
                            <path d="M60,10 H90 V40 H60 Z M70,20 V30 H80 V20 Z" fill="currentColor" />
                            <path d="M10,60 H40 V90 H10 Z M20,70 V80 H30 V70 Z" fill="currentColor" />
                            <path d="M60,60 H70 V70 H60 Z M80,60 H90 V80 H80 Z M70,70 H80 V90 H70 Z M80,80 H90 V90 H80 Z" fill="currentColor" />
                          </svg>
                        </div>
                        <p className="text-xs text-slate-400 font-bold text-center leading-relaxed max-w-xs">
                          {t('qrInstructions')}
                        </p>
                      </div>
                    ) : (
                      
                      <div className="flex flex-col gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-100">
                        <div className="flex flex-col gap-1">
                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{t('addressSMDP')}</span>
                          <div className="flex justify-between items-center text-xs font-bold text-slate-800 bg-white p-2.5 rounded-xl border border-slate-100 shadow-xs">
                            <span>rsp.alofly.io</span>
                            <button className="text-[10px] text-brand-600 hover:text-brand-700">{t('copy')}</button>
                          </div>
                        </div>
                        <div className="flex flex-col gap-1">
                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{t('activationCode')}</span>
                          <div className="flex justify-between items-center text-xs font-bold text-slate-800 bg-white p-2.5 rounded-xl border border-slate-100 shadow-xs">
                            <span>{activeSim.qrCode}</span>
                            <button className="text-[10px] text-brand-600 hover:text-brand-700">{t('copy')}</button>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  
                  <div className="flex flex-col items-center gap-6 py-4">
                    <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center text-3xl">
                      ⏳
                    </div>
                    <div className="text-center max-w-xs">
                      <h4 className="text-sm font-bold text-slate-800 mb-1.5">{t('expiredSimText')}</h4>
                      <p className="text-xs text-slate-400 font-bold leading-relaxed">
                        {t('expiredSimDesc')}
                      </p>
                    </div>
                    
                    <button
                      onClick={() => handleRenew(activeSim._id)}
                      disabled={renewing}
                      className="w-full py-3 bg-gradient-to-r from-brand-600 to-accent-purple text-white font-extrabold rounded-2xl text-xs shadow-md shadow-brand-500/10 flex items-center justify-center gap-2"
                    >
                      {renewing ? (
                        <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      ) : (
                        <span>{t('renewSimBtn')}</span>
                      )}
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="text-center py-10 text-slate-400 font-semibold text-xs">
                {t('selectProfileToView')}
              </div>
            )}
          </div>

        </div>
      )}

    </div>
  );
}
