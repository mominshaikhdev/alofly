'use client';

import React, { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useLanguage } from '@/lib/context/LanguageContext';

export default function Contact() {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      <main className="flex-grow">
        <section className="py-20 sm:py-28">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-800 mb-4">
                {t('navGetInTouch')}
              </h1>
              <p className="text-lg text-slate-400 font-semibold max-w-2xl mx-auto">
                {t('contactSubtitle')}
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-12 items-start">
              <div>
                {sent ? (
                  <div className="bg-green-50 border border-green-100 rounded-3xl p-8 text-center">
                    <span className="text-4xl block mb-4">✅</span>
                    <h3 className="text-xl font-bold text-slate-800 mb-2">{t('messageSent')}</h3>
                    <p className="text-sm text-slate-500">
                      {t('messageSentDesc')}
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider pl-1">{t('nameLabel')}</label>
                        <input
                          type="text" required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder={t('namePlaceholder')}
                          className="px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-slate-800 placeholder-slate-400 focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-200 transition-all font-semibold"
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider pl-1">{t('emailLabel')}</label>
                        <input
                          type="email" required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder={t('emailPlaceholder')}
                          className="px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-slate-800 placeholder-slate-400 focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-200 transition-all font-semibold"
                        />
                      </div>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider pl-1">{t('subjectLabel')}</label>
                      <input
                        type="text" required
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        placeholder={t('subjectPlaceholder')}
                        className="px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-slate-800 placeholder-slate-400 focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-200 transition-all font-semibold"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider pl-1">{t('messageLabel')}</label>
                      <textarea
                        required
                        rows={5}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder={t('messagePlaceholder')}
                        className="px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-slate-800 placeholder-slate-400 focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-200 transition-all font-semibold resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3.5 bg-gradient-to-r from-brand-600 to-accent-purple text-white font-extrabold rounded-2xl shadow-lg shadow-brand-500/20 hover:scale-[1.01] transition-all"
                    >
                      {t('sendMessageBtn')}
                    </button>
                  </form>
                )}
              </div>

              <div className="flex flex-col gap-6">
                <div className="bg-slate-50 rounded-3xl p-6 border border-slate-100">
                  <h3 className="font-bold text-slate-800 mb-4">{t('contactInfo')}</h3>
                  <div className="space-y-4 text-sm text-slate-500">
                    <div className="flex items-center gap-3">
                      <span>📧</span>
                      <a href="mailto:contact@alofly.io" className="hover:text-brand-600 font-semibold">contact@alofly.io</a>
                    </div>
                    <div className="flex items-center gap-3">
                      <span>📞</span>
                      <a href="tel:+441534123456" className="hover:text-brand-600 font-semibold">+441534123456</a>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5">📍</span>
                      <span className="font-semibold leading-relaxed">Beacon Tower, 12 Harbour Street, St. Helier, Jersey, JE2 3QA</span>
                    </div>
                  </div>
                </div>

                <div className="bg-slate-50 rounded-3xl p-6 border border-slate-100">
                  <h3 className="font-bold text-slate-800 mb-4">{t('officeHours')}</h3>
                  <div className="space-y-2 text-sm text-slate-500 font-semibold">
                    <div className="flex justify-between">
                      <span>{t('mondayFriday')}</span>
                      <span>{t('mondayFridayHours')}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>{t('saturday')}</span>
                      <span>{t('saturdayHours')}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>{t('sunday')}</span>
                      <span>{t('closed')}</span>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-brand-50 to-white rounded-3xl p-6 border border-brand-100">
                  <h3 className="font-bold text-slate-800 mb-2">{t('emergencySupport')}</h3>
                  <p className="text-sm text-slate-500 mb-4">
                    {t('emergencySupportDesc')}
                  </p>
                  <a
                    href="tel:+441534123456"
                    className="inline-flex items-center gap-2 text-sm font-bold text-brand-600 hover:text-brand-700"
                  >
                    <span>📞</span>
                    <span>+441534123456</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
