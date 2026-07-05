'use client';

import React from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useLanguage } from '@/lib/context/LanguageContext';

const ARTICLES = [
  {
    date: 'Jun 28, 2026',
    title: 'AloFly Expands Coverage to 15 New Countries Across Africa',
    excerpt: 'Our latest network partnerships bring reliable high-speed eSIM connectivity to emerging travel destinations across the African continent.',
    category: 'Coverage',
  },
  {
    date: 'Jun 15, 2026',
    title: 'Introducing Regional Passes: Save Up to 40% on Multi-Country Trips',
    excerpt: 'Travelers can now purchase regional data passes covering Europe, Asia Pacific, Latin America, and North America at discounted bundle rates.',
    category: 'Product',
  },
  {
    date: 'May 30, 2026',
    title: 'How to Install and Activate Your eSIM Before Your Next Trip',
    excerpt: 'A complete step-by-step guide to scanning your QR code and configuring your eSIM profile on both iOS and Android devices.',
    category: 'Guide',
  },
  {
    date: 'May 12, 2026',
    title: 'AloFly App Redesign: Faster Checkout and Real-Time Data Usage',
    excerpt: 'Our latest app update introduces a streamlined checkout flow, live data consumption tracking, and an improved dark mode interface.',
    category: 'App Update',
  },
  {
    date: 'Apr 25, 2026',
    title: 'Top 10 Travel Destinations for Summer 2026',
    excerpt: 'From the beaches of Thailand to the streets of Tokyo, discover which destinations are trending this summer with AloFly travelers.',
    category: 'Travel',
  },
  {
    date: 'Apr 08, 2026',
    title: 'Understanding eSIM Technology: What Makes It Different',
    excerpt: 'Learn how embedded SIM technology works and why it is rapidly becoming the standard for global mobile connectivity.',
    category: 'Tech',
  },
];

export default function News() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      <main className="flex-grow">
        <section className="py-20 sm:py-28">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-800 mb-4">
                {t('navNews')}
              </h1>
              <p className="text-lg text-slate-400 font-semibold max-w-2xl mx-auto">
                {t('newsSubtitle')}
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {ARTICLES.map((article) => (
                <article
                  key={article.title}
                  className="bg-white border border-slate-100 rounded-3xl p-6 shadow-xs hover:shadow-md hover:border-brand-100 transition-all duration-200 flex flex-col"
                >
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-[10px] font-black text-brand-600 bg-brand-50 px-2.5 py-1 rounded-full uppercase tracking-wider">
                      {article.category}
                    </span>
                    <span className="text-[10px] text-slate-400 font-bold">{article.date}</span>
                  </div>
                  <h3 className="text-base font-bold text-slate-800 mb-2 leading-snug">
                    {article.title}
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed flex-grow">
                    {article.excerpt}
                  </p>
                  <Link
                    href="#"
                    className="mt-4 text-xs font-bold text-brand-600 hover:text-brand-700 inline-flex items-center gap-1"
                  >
                    {t('readMore')}
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
