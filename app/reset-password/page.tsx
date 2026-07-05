'use client';

import React, { useState, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useLanguage } from '@/lib/context/LanguageContext';

function ResetPasswordForm() {
  const searchParams = useSearchParams();
  const email = searchParams.get('email') || '';
  const token = searchParams.get('token') || '';
  const router = useRouter();

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const { t } = useLanguage();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (password !== confirmPassword) {
      setError(t('passwordsDoNotMatch'));
      setLoading(false);
      return;
    }

    try {
      const res = await fetch('/api/auth/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, token }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to reset password');
      }

      setSuccess(true);
      setLoading(false);
    } catch (err: any) {
      setError(err.message || 'Something went wrong');
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md bg-white border border-slate-100 rounded-3xl p-8 shadow-xl shadow-slate-200/40 relative z-10">
      
      <div className="flex flex-col items-center mb-8">
        <Link href="/" className="flex items-center gap-1 mb-2">
          <span className="text-3xl font-extrabold tracking-tight text-brand-600 font-sans">
            Alo<span className="text-accent-purple">Fly</span>
          </span>
        </Link>
        <p className="text-sm text-slate-400 font-bold">{t('resetSubtitle')}</p>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-150 text-red-600 px-4 py-2.5 rounded-2xl text-xs font-bold mb-5 flex items-center gap-2">
          <span>⚠️</span>
          <span>{error}</span>
        </div>
      )}

      {success ? (
        <div className="flex flex-col items-center gap-6 py-4 text-center">
          <div className="w-16 h-16 rounded-full bg-green-50 border border-green-100 text-green-500 flex items-center justify-center text-3xl shadow-inner">
            🎉
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-850 mb-1.5">{t('passwordUpdated')}</h3>
            <p className="text-xs text-slate-400 font-bold leading-relaxed max-w-xs">
              {t('passwordUpdatedDesc')}
            </p>
          </div>
          <Link
            href="/login"
            className="w-full py-3 bg-brand-600 text-white font-extrabold rounded-2xl text-xs shadow-md hover:bg-brand-700 transition-colors text-center"
          >
            {t('resetSignInBtn')}
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div className="flex flex-col gap-1 text-slate-500 font-bold text-xs pl-1">
            <span>{t('emailTarget')}</span>
            <span className="text-slate-800 font-extrabold">{email || 'unknown'}</span>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider pl-1">{t('newPasswordLabel')}</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={t('passwordPlaceholder')}
              className="px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-slate-800 placeholder-slate-400 focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-200 transition-all font-semibold"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider pl-1">{t('confirmPasswordLabel')}</label>
            <input
              type="password"
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder={t('passwordPlaceholder')}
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
              <span>{t('resetPasswordBtn')}</span>
            )}
          </button>
        </form>
      )}

      {!success && (
        <div className="mt-8 text-center text-xs font-bold text-slate-400">
          {t('backTo')}{' '}
          <Link href="/login" className="text-brand-600 hover:text-brand-700">
            {t('signInLink')}
          </Link>
        </div>
      )}
    </div>
  );
}

export default function ResetPassword() {
  return (
    <main className="min-h-screen bg-slate-50 flex items-center justify-center p-4 relative overflow-hidden select-none">
      <div className="absolute -top-20 -left-20 w-80 h-80 bg-brand-200/40 rounded-full filter blur-3xl opacity-60" />
      <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-accent-purple/20 rounded-full filter blur-3xl opacity-60" />

      <Suspense fallback={
        <div className="w-full max-w-md bg-white border border-slate-100 rounded-3xl p-8 shadow-xl flex justify-center py-20">
          <span className="w-8 h-8 border-4 border-brand-500 border-t-transparent rounded-full animate-spin" />
        </div>
      }>
        <ResetPasswordForm />
      </Suspense>
    </main>
  );
}
