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
}

interface TransactionLog {
  _id: string;
  amount: number;
  type: 'credit' | 'debit';
  status: 'completed' | 'pending';
  createdAt: string;
}

export default function DashboardOverview() {
  const [user, setUser] = useState<{ name: string; walletBalance: number } | null>(null);
  const [esims, setEsims] = useState<eSIM[]>([]);
  const [transactions, setTransactions] = useState<TransactionLog[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const { t, language } = useLanguage();

  const loadData = async () => {
    try {
      
      const sessionRes = await fetch('/api/auth/session');
      const sessionData = await sessionRes.json();
      if (!sessionData.user) {
        router.push('/login');
        return;
      }
      setUser(sessionData.user);

      
      const esimsRes = await fetch('/api/esims');
      const esimsData = await esimsRes.json();
      if (Array.isArray(esimsData)) {
        setEsims(esimsData);
      }

      
      const billingRes = await fetch('/api/orders');
      const billingData = await billingRes.json();
      if (Array.isArray(billingData.transactions)) {
        setTransactions(billingData.transactions);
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

  if (loading) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center">
        <span className="w-8 h-8 border-4 border-brand-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const currentDate = new Date().toLocaleDateString(language === 'ar' ? 'ar-SA' : 'en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const activeEsims = esims.filter((sim) => sim.status === 'active');
  const primarySim = activeEsims[0] || esims[0]; 

  return (
    <div className="flex flex-col gap-8">
      
      {}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-800 leading-tight">
            {t('welcomeBackUser', { name: user?.name || '' })}
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 font-bold mt-1">
            {currentDate}
          </p>
        </div>
        <Link
          href="/"
          className="px-5 py-2.5 bg-gradient-to-r from-brand-600 to-accent-purple text-white text-sm font-extrabold rounded-xl shadow-md shadow-brand-500/20 hover:scale-[1.01] transition-all"
        >
          {t('buyNewEsim')}
        </Link>
      </div>

      {}
      <div className="grid sm:grid-cols-3 gap-6">
        {}
        <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-xs flex flex-col justify-between h-36">
          <div className="flex justify-between items-start gap-2">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">{t('walletBalance')}</span>
            <span className="text-xl shrink-0">💳</span>
          </div>
          <div className="flex flex-wrap justify-between items-baseline gap-2 mt-4">
            <span className="text-2xl sm:text-3xl font-extrabold text-slate-800 shrink-0">${user?.walletBalance.toFixed(2)}</span>
            <Link href="/dashboard/wallet" className="text-xs font-extrabold text-brand-600 hover:text-brand-700 shrink-0">
              {t('addCredit')}
            </Link>
          </div>
        </div>

        {}
        <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-xs flex flex-col justify-between h-36">
          <div className="flex justify-between items-start gap-2">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">{t('activeEsims')}</span>
            <span className="text-xl shrink-0">📱</span>
          </div>
          <div className="flex flex-wrap justify-between items-baseline gap-2 mt-4">
            <span className="text-2xl sm:text-3xl font-extrabold text-slate-800 shrink-0">{activeEsims.length}</span>
            <Link href="/dashboard/esims" className="text-xs font-extrabold text-brand-600 hover:text-brand-700 shrink-0">
              {t('manageSims')}
            </Link>
          </div>
        </div>

        {}
        <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-xs flex flex-col justify-between h-36">
          <div className="flex justify-between items-start">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">{t('lastActivity')}</span>
            <span className="text-xl">🛒</span>
          </div>
          <div className="mt-4">
            {transactions.length > 0 ? (
              <>
                <h4 className="text-sm font-bold text-slate-800 leading-tight truncate">
                  {transactions[0].amount < 0 ? t('dataPackagePurchase') : t('walletDepositCredit')}
                </h4>
                <p className="text-[10px] text-slate-400 font-bold mt-1">
                  {new Date(transactions[0].createdAt).toLocaleDateString(language === 'ar' ? 'ar-SA' : 'en-US')} • {transactions[0].status === 'completed' ? t('completed') : t('pending')}
                </p>
              </>
            ) : (
              <p className="text-xs text-slate-400 font-bold">{t('noRecentActivities')}</p>
            )}
          </div>
        </div>
      </div>

      {}
      <div className="grid lg:grid-cols-12 gap-8 items-start">
        
        {}
        <div className="lg:col-span-7 bg-white border border-slate-100 rounded-3xl p-6 shadow-xs flex flex-col gap-6">
          {primarySim ? (
            <>
              <div className="flex justify-between items-center pb-4 border-b border-slate-100">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{primarySim.flag}</span>
                  <div>
                    <h3 className="text-base font-bold text-slate-800 leading-tight">{primarySim.country} {t('esimLabel')}</h3>
                    <p className="text-[10px] text-slate-400 font-bold mt-0.5">ICCID: {primarySim.iccid}</p>
                  </div>
                </div>
                <span className={`px-2.5 py-1 text-[10px] font-bold rounded-full select-none ${
                  primarySim.status === 'active' ? 'bg-green-50 text-green-600 border border-green-100' : 'bg-slate-50 text-slate-400 border border-slate-200'
                }`}>
                  {primarySim.status === 'active' ? t('online') : t('expired')}
                </span>
              </div>

              {}
              <div className="flex flex-col sm:flex-row justify-between items-center gap-6 py-2">
                <div className="flex flex-col gap-1 text-center sm:text-left">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">{t('dataRemaining')}</span>
                  <span className="text-3xl font-black text-slate-800">
                    {(primarySim.dataLimit - primarySim.dataUsed).toFixed(2)} GB
                  </span>
                  <span className="text-[10px] text-slate-400 font-bold">{t('ofTotal', { total: primarySim.dataLimit.toFixed(2) })}</span>
                </div>

                {}
                <div className="relative w-24 h-24 flex items-center justify-center select-none">
                  {}
                  {(() => {
                    const percentLeft = Math.max(0, Math.min(100, Math.round(((primarySim.dataLimit - primarySim.dataUsed) / primarySim.dataLimit) * 100)));
                    const dashoffset = 251 - (251 * percentLeft) / 100;
                    return (
                      <>
                        <svg className="w-full h-full transform -rotate-90">
                          <circle cx="48" cy="48" r="40" stroke="#f1f5f9" strokeWidth="6" fill="transparent" />
                          <circle cx="48" cy="48" r="40" stroke="#4f46e5" strokeWidth="6" fill="transparent" strokeDasharray="251" strokeDashoffset={dashoffset} />
                        </svg>
                        <div className="absolute flex flex-col items-center">
                          <span className="text-lg font-black text-slate-800">{percentLeft}%</span>
                          <span className="text-[8px] text-slate-400 font-bold uppercase tracking-wider">{t('leftLabel')}</span>
                        </div>
                      </>
                    );
                  })()}
                </div>
              </div>

              <div className="flex justify-between items-center text-xs font-bold text-slate-400 border-t border-slate-50 pt-4">
                <span>{primarySim.status === 'active' ? t('activeLine') : t('expiredProfile')}</span>
                <span>{t('expiresOn')}: {new Date(primarySim.expiryDate).toLocaleDateString(language === 'ar' ? 'ar-SA' : 'en-US', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
              </div>

              {}
              <div className="grid grid-cols-2 gap-4">
                <Link
                  href="/dashboard/esims"
                  className="py-3 text-center bg-slate-100 text-slate-700 font-bold rounded-2xl text-xs hover:bg-slate-200"
                >
                  {t('viewQR')}
                </Link>
                <Link
                  href="/dashboard/esims"
                  className="py-3 text-center bg-brand-600 text-white font-bold rounded-2xl text-xs shadow-md shadow-brand-500/10"
                >
                  {t('topUpData')}
                </Link>
              </div>
            </>
          ) : (
            <div className="py-12 flex flex-col items-center text-center gap-5">
              <span className="text-4xl">📱</span>
              <div>
                <h4 className="text-base font-bold text-slate-800 mb-1">{t('noEsimsFound')}</h4>
                <p className="text-xs text-slate-400 font-bold max-w-xs leading-relaxed">
                  {t('noEsimsDesc')}
                </p>
              </div>
              <Link
                href="/"
                className="px-6 py-2.5 bg-brand-600 text-white font-bold text-xs rounded-xl shadow-md shadow-brand-500/10 hover:bg-brand-700 transition-colors"
              >
                {t('goStore')}
              </Link>
            </div>
          )}
        </div>

        {}
        <div className="lg:col-span-5 bg-white border border-slate-100 rounded-3xl p-6 shadow-xs">
          <h3 className="text-lg font-bold text-slate-800 mb-6">{t('recentTransactions')}</h3>
          
          {transactions.length > 0 ? (
            <div className="flex flex-col gap-4">
              {transactions.map((tx) => (
                <div key={tx._id} className="flex justify-between items-center pb-3.5 border-b border-slate-50 last:border-0 last:pb-0">
                  <div className="overflow-hidden">
                    <h4 className="text-xs sm:text-sm font-bold text-slate-800 leading-tight truncate">
                      {tx.amount < 0 ? t('packageDebit') : t('walletDeposit')}
                    </h4>
                    <p className="text-[9px] text-slate-400 font-bold mt-0.5">
                      {new Date(tx.createdAt).toLocaleDateString(language === 'ar' ? 'ar-SA' : 'en-US', { day: 'numeric', month: 'short', year: 'numeric' })}
                    </p>
                  </div>
                  <div className="text-right flex-shrink-0 ml-4">
                    <span className={`text-xs sm:text-sm font-extrabold block ${
                      tx.type === 'credit' ? 'text-green-600' : 'text-slate-800'
                    }`}>
                      {tx.amount > 0 ? `+$${tx.amount.toFixed(2)}` : `-$${Math.abs(tx.amount).toFixed(2)}`}
                    </span>
                    <span className="text-[8px] font-black text-green-500 bg-green-50 px-2 py-0.5 rounded-full mt-1 inline-block">
                      {tx.status === 'completed' ? t('completed') : t('pending')}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-10 text-slate-400 font-semibold text-xs">
              {t('noTransactions')}
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
