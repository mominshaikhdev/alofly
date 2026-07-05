'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useLanguage } from '@/lib/context/LanguageContext';

interface Transaction {
  _id: string;
  amount: number;
  type: 'credit' | 'debit';
  status: 'completed' | 'pending';
  createdAt: string;
}

export default function Wallet() {
  const [balance, setBalance] = useState<number>(0.0);
  const [topUpAmount, setTopUpAmount] = useState<number>(20.0);
  const [selectedMethod, setSelectedMethod] = useState<string>('card');
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [depositing, setDepositing] = useState<boolean>(false);
  const [showAlert, setShowAlert] = useState<boolean>(false);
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
      setBalance(sessionData.user.walletBalance);

      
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

  const handleAddFunds = async (e: React.FormEvent) => {
    e.preventDefault();
    setDepositing(true);
    
    try {
      const res = await fetch('/api/wallet/topup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: topUpAmount,
          paymentMethod: selectedMethod,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to deposit funds');
      }

      setBalance(data.walletBalance);
      
      
      if (data.transaction) {
        setTransactions((prev) => [data.transaction, ...prev]);
      }

      setDepositing(false);
      setShowAlert(true);
      
      
      setTimeout(() => setShowAlert(false), 3000);
    } catch (err: any) {
      console.error(err);
      setDepositing(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center">
        <span className="w-8 h-8 border-4 border-brand-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-8">
      
      {}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-800 leading-tight">
          {t('walletPaymentsTitle')}
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 font-bold mt-1">
          {t('walletPaymentsSub')}
        </p>
      </div>

      {}
      {showAlert && (
        <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-2xl text-xs sm:text-sm font-bold flex items-center gap-2.5 animate-pulse-subtle">
          <span>✅</span>
          <span>{t('successDeposit', { balance: balance.toFixed(2) })}</span>
        </div>
      )}

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        
        {}
        <div className="lg:col-span-7 bg-white border border-slate-100 rounded-3xl p-6 shadow-xs flex flex-col gap-6">
          <h3 className="text-base font-bold text-slate-855 border-b border-slate-100 pb-4">
            {t('addFunds')}
          </h3>

          <form onSubmit={handleAddFunds} className="flex flex-col gap-5">
            {}
            <div className="flex flex-col gap-2.5">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider pl-1">
                {t('selectAmount')}
              </label>
              <div className="grid grid-cols-4 gap-3 select-none">
                {[10, 20, 50, 100].map((amt) => {
                  const isSelected = topUpAmount === amt;
                  return (
                    <div
                      key={amt}
                      onClick={() => setTopUpAmount(amt)}
                      className={`py-3 text-center border-2 rounded-2xl cursor-pointer font-extrabold text-sm sm:text-base transition-all ${
                        isSelected
                          ? 'border-brand-500 bg-brand-50/40 text-brand-700'
                          : 'border-slate-100 bg-slate-50/30 text-slate-600 hover:border-slate-200'
                      }`}
                    >
                      ${amt}
                    </div>
                  );
                })}
              </div>
            </div>

            {}
            <div className="flex flex-col gap-2.5">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider pl-1">
                {t('paymentMethod')}
              </label>
              <div className="flex flex-col gap-2.5 select-none">
                {}
                <div
                  onClick={() => setSelectedMethod('card')}
                  className={`p-3.5 border-2 rounded-2xl flex justify-between items-center cursor-pointer transition-all ${
                    selectedMethod === 'card' ? 'border-brand-500 bg-brand-50/40' : 'border-slate-100 bg-slate-50/30'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-lg">💳</span>
                    <span className="text-xs sm:text-sm font-bold text-slate-800">{t('creditCard')}</span>
                  </div>
                  <span className="text-[10px] font-bold text-slate-400">{t('visaDisplay')}</span>
                </div>
                
                {}
                <div
                  onClick={() => setSelectedMethod('paypal')}
                  className={`p-3.5 border-2 rounded-2xl flex justify-between items-center cursor-pointer transition-all ${
                    selectedMethod === 'paypal' ? 'border-brand-500 bg-brand-50/40' : 'border-slate-100 bg-slate-50/30'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-lg">🅿️</span>
                    <span className="text-xs sm:text-sm font-bold text-slate-800">{t('paypal')}</span>
                  </div>
                  <span className="text-[10px] font-bold text-slate-400">{t('paypalEmail')}</span>
                </div>
              </div>
            </div>

            {}
            <button
              type="submit"
              disabled={depositing}
              className="w-full py-4 mt-2 bg-gradient-to-r from-brand-600 to-accent-purple text-white font-extrabold rounded-2xl shadow-lg shadow-brand-500/20 hover:scale-[1.01] active:scale-100 transition-all flex items-center justify-center gap-2"
            >
              {depositing ? (
                <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <span>{t('paySubmitBtn', { amount: topUpAmount.toFixed(2) })}</span>
              )}
            </button>
          </form>
        </div>

        {}
        <div className="lg:col-span-5 flex flex-col gap-6">
          {}
          <div className="bg-gradient-to-br from-slate-900 to-slate-850 text-white rounded-3xl p-6 shadow-md border border-white/5 flex flex-col justify-between h-36">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">{t('currBalance')}</span>
            <div className="flex justify-between items-end mt-4">
              <span className="text-3xl font-black">${balance.toFixed(2)}</span>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{t('usd')}</span>
            </div>
          </div>

          {}
          <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-xs">
            <h3 className="text-base font-bold text-slate-800 mb-6">{t('transactionTitle')}</h3>

            <div className="flex flex-col gap-4 max-h-[300px] overflow-y-auto pr-1 no-scrollbar">
              {transactions.map((tx) => (
                <div key={tx._id} className="flex justify-between items-center pb-3.5 border-b border-slate-50 last:border-0 last:pb-0">
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-slate-800 leading-tight">
                      {tx.amount < 0 ? t('packageDebit') : t('walletDeposit')}
                    </h4>
                    <p className="text-[9px] text-slate-400 font-bold mt-0.5">
                      {new Date(tx.createdAt).toLocaleDateString(language === 'ar' ? 'ar-SA' : 'en-US', { day: 'numeric', month: 'short', year: 'numeric' })}
                    </p>
                  </div>
                  
                  <div className="text-right">
                    <span className={`text-xs sm:text-sm font-extrabold block ${
                      tx.type === 'credit' ? 'text-green-600' : 'text-slate-800'
                    }`}>
                      {tx.amount > 0 ? `+$${tx.amount.toFixed(2)}` : `-$${Math.abs(tx.amount).toFixed(2)}`}
                    </span>
                    <span className="text-[8px] font-black text-green-500 bg-green-50 px-2 py-0.5 rounded-full mt-1.5 inline-block">
                      {tx.status === 'completed' ? t('completed') : t('pending')}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
