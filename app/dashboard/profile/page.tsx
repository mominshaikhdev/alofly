'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useLanguage } from '@/lib/context/LanguageContext';

export default function Profile() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const { t, language } = useLanguage();
  const router = useRouter();

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const res = await fetch('/api/profile');
        if (res.status === 401) {
          router.push('/login');
          return;
        }
        const data = await res.json();
        setName(data.name);
        setEmail(data.email);
        setLoading(false);
      } catch {
        setLoading(false);
      }
    };
    loadProfile();
  }, [router]);

  const handleSave = async (formEvent: React.FormEvent) => {
    formEvent.preventDefault();
    setSaving(true);
    setError('');
    setSuccess('');

    try {
      const body: Record<string, string> = { name };
      if (currentPassword && newPassword) {
        body.currentPassword = currentPassword;
        body.newPassword = newPassword;
      }

      const res = await fetch('/api/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to update profile');
      }

      setSuccess(t('profileUpdated'));
      setCurrentPassword('');
      setNewPassword('');
      setSaving(false);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
      setSaving(false);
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
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-800 leading-tight">
          {t('profileTitle')}
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 font-bold mt-1">
          {t('profileSubtitle')}
        </p>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-150 text-red-600 px-4 py-2.5 rounded-2xl text-xs font-bold flex items-center gap-2">
          <span>⚠️</span>
          <span>{error}</span>
        </div>
      )}

      {success && (
        <div className="bg-green-50 border border-green-150 text-green-700 px-4 py-2.5 rounded-2xl text-xs font-bold flex items-center gap-2">
          <span>✅</span>
          <span>{success}</span>
        </div>
      )}

      <form onSubmit={handleSave} className="max-w-lg flex flex-col gap-6">
        <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-xs flex flex-col gap-5">
          <h3 className="text-base font-bold text-slate-800 border-b border-slate-100 pb-3">
            {t('accountInfo')}
          </h3>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider pl-1">
              {t('fullNameLabel')}
            </label>
            <input
              type="text" required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-slate-800 placeholder-slate-400 focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-200 transition-all font-semibold"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider pl-1">
              {t('emailLabel')}
            </label>
            <input
              type="email" disabled
              value={email}
              className="px-4 py-3 bg-slate-100 border border-slate-200 rounded-2xl text-slate-500 font-semibold cursor-not-allowed"
            />
            <p className="text-[10px] text-slate-400 font-semibold pl-1">
              {t('emailCannotChanged')}
            </p>
          </div>
        </div>

        <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-xs flex flex-col gap-5">
          <h3 className="text-base font-bold text-slate-800 border-b border-slate-100 pb-3">
            {t('changePassword')}
          </h3>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider pl-1">
              {t('currentPasswordLabel')}
            </label>
            <input
              type="password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              placeholder={t('passwordPlaceholder')}
              className="px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-slate-800 placeholder-slate-400 focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-200 transition-all font-semibold"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider pl-1">
              {t('newPasswordLabel')}
            </label>
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder={t('passwordPlaceholder')}
              className="px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-slate-800 placeholder-slate-400 focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-200 transition-all font-semibold"
            />
          </div>

          <p className="text-[10px] text-slate-400 font-semibold">
            {t('leaveBlank')}
          </p>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="w-full py-3.5 bg-gradient-to-r from-brand-600 to-accent-purple text-white font-extrabold rounded-2xl shadow-lg shadow-brand-500/20 hover:scale-[1.01] transition-all flex items-center justify-center gap-2"
        >
          {saving ? (
            <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
          ) : (
            <span>{t('saveChangesBtn')}</span>
          )}
        </button>
      </form>
    </div>
  );
}
