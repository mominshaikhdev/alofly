'use client';

import React from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useLanguage } from '@/lib/context/LanguageContext';

export default function OurStory() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      <main className="flex-grow">
        <section className="py-20 sm:py-28">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-800 mb-4">
                {t('navOurStory')}
              </h1>
              <p className="text-lg text-slate-400 font-semibold max-w-2xl mx-auto">
                {t('ourStorySubtitle')}
              </p>
            </div>

            <div className="space-y-12">
              <div className="bg-slate-50 rounded-3xl p-8 sm:p-12 border border-slate-100">
                <h2 className="text-2xl font-bold text-slate-800 mb-4">{t('ourMission')}</h2>
                <p className="text-slate-500 leading-relaxed">
                  {t('ourMissionDesc')}
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-gradient-to-br from-brand-50 to-white rounded-3xl p-8 border border-brand-100">
                  <span className="text-3xl mb-4 block">🚀</span>
                  <h3 className="text-lg font-bold text-slate-800 mb-2">{t('foundedIn2024')}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">
                    {t('foundedIn2024Desc')}
                  </p>
                </div>
                <div className="bg-gradient-to-br from-accent-purple/5 to-white rounded-3xl p-8 border border-accent-purple/10">
                  <span className="text-3xl mb-4 block">🌍</span>
                  <h3 className="text-lg font-bold text-slate-800 mb-2">{t('globalCoverageCard')}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">
                    {t('globalCoverageCardDesc')}
                  </p>
                </div>
                <div className="bg-gradient-to-br from-accent-pink/5 to-white rounded-3xl p-8 border border-accent-pink/10">
                  <span className="text-3xl mb-4 block">👥</span>
                  <h3 className="text-lg font-bold text-slate-800 mb-2">{t('oneMillionTravelers')}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">
                    {t('oneMillionTravelersDesc')}
                  </p>
                </div>
                <div className="bg-gradient-to-br from-indigo-50 to-white rounded-3xl p-8 border border-indigo-100">
                  <span className="text-3xl mb-4 block">⭐</span>
                  <h3 className="text-lg font-bold text-slate-800 mb-2">{t('rating48Card')}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">
                    {t('rating48CardDesc')}
                  </p>
                </div>
              </div>

              <div className="bg-slate-50 rounded-3xl p-8 sm:p-12 border border-slate-100 text-center">
                <h2 className="text-2xl font-bold text-slate-800 mb-4">{t('readyToStayConnected')}</h2>
                <p className="text-slate-500 mb-6 max-w-md mx-auto">
                  {t('readyToStayConnectedDesc')}
                </p>
                <Link
                  href="/"
                  className="inline-flex px-8 py-3.5 bg-gradient-to-r from-brand-600 to-accent-purple text-white font-extrabold rounded-2xl shadow-lg shadow-brand-500/20 hover:scale-[1.01] transition-all"
                >
                  {t('explorePlans') || 'Explore Plans'}
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
