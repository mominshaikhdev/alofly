'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/lib/context/LanguageContext';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [resetUrl, setResetUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const { t } = useLanguage();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccessMsg('');
    setResetUrl('');

    try {
      const res = await fetch('/api/auth/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to submit recovery request');
      }

      setSuccessMsg(t('recoverySuccess'));
      setResetUrl(data.resetUrl);
      setLoading(false);
    } catch (err: any) {
      setError(err.message || 'Something went wrong');
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-50 flex items-center justify-center p-4 relative overflow-hidden select-none">
      <div className="absolute -top-20 -left-20 w-80 h-80 bg-brand-200/40 rounded-full filter blur-3xl opacity-60" />
      <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-accent-purple/20 rounded-full filter blur-3xl opacity-60" />

      <div className="w-full max-w-md bg-white border border-slate-100 rounded-3xl p-8 shadow-xl shadow-slate-200/40 relative z-10">
        
        <div className="flex flex-col items-center mb-8">
          <Link href="/" className="flex items-center gap-1 mb-2">
            <span className="text-3xl font-extrabold tracking-tight text-brand-600 font-sans">
              Alo<span className="text-accent-purple">Fly</span>
            </span>
          </Link>
          <p className="text-sm text-slate-400 font-bold">{t('forgotSubtitle')}</p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-150 text-red-600 px-4 py-2.5 rounded-2xl text-xs font-bold mb-5 flex items-center gap-2">
            <span>⚠️</span>
            <span>{error}</span>
          </div>
        )}

        {successMsg && (
          <div className="bg-green-50 border border-green-150 text-green-700 p-4 rounded-2xl text-xs sm:text-sm font-bold mb-5 flex flex-col gap-2">
            <span>✅ {successMsg}</span>
            <span className="text-slate-500 font-semibold text-xs leading-relaxed">
              {t('forgotInstruction')}
            </span>
            <Link
              href={resetUrl}
              className="text-brand-600 underline font-extrabold hover:text-brand-700 break-all text-xs"
            >
              {t('configureNewPassword')}
            </Link>
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider pl-1">{t('emailLabel')}</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t('emailPlaceholder')}
              className="px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-slate-800 placeholder-slate-400 focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-200 transition-all font-semibold"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 mt-2 bg-gradient-to-r from-brand-600 to-accent-purple text-white font-extrabold rounded-2xl shadow-lg shadow-brand-500/20 hover:scale-[1.01] transition-all flex items-center justify-center gap-2"
          >
            {loading ? (
              <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <span>{t('verifyEmailBtn')}</span>
            )}
          </button>
        </form>

        <div className="mt-8 text-center text-xs font-bold text-slate-400">
          {t('rememberPassword')}{' '}
          <Link href="/login" className="text-brand-600 hover:text-brand-700">
            {t('signInLink')}
          </Link>
        </div>

      </div>
    </main>
  );
}
