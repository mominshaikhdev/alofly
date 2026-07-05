'use client';

import React from 'react';
import { useLanguage } from '@/lib/context/LanguageContext';

interface BlogPost {
  titleKey: string;
  excerptKey: string;
  dateKey: string;
  image: string;
}

const POSTS: BlogPost[] = [
  {
    titleKey: 'blogPost1Title',
    excerptKey: 'blogPost1Excerpt',
    dateKey: 'blogDate1',
    image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=400&fit=crop&q=80',
  },
  {
    titleKey: 'blogPost2Title',
    excerptKey: 'blogPost2Excerpt',
    dateKey: 'blogDate2',
    image: 'https://images.unsplash.com/photo-1512428559087-560fa5ceab42?w=400&fit=crop&q=80',
  },
  {
    titleKey: 'blogPost3Title',
    excerptKey: 'blogPost3Excerpt',
    dateKey: 'blogDate3',
    image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=400&fit=crop&q=80',
  },
];

export default function Blog() {
  const { t } = useLanguage();
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {}
        <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-6 mb-12 text-center md:text-left">
          <div className="max-w-2xl">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-neutral-dark mb-4 tracking-tight leading-tight">
              {t('blogTitle')} <br className="sm:hidden" />
              <span className="text-brand-600">{t('blogTitleHighlight')}</span>
            </h2>
            <p className="hidden md:block text-sm sm:text-base text-neutral-medium leading-relaxed font-medium">
              {t('blogDesc')}
            </p>
          </div>
          
          <div className="hidden md:flex justify-center flex-shrink-0 select-none">
            <a href="#" className="px-6 py-3 border border-brand-500 text-brand-600 font-bold text-sm rounded-full hover:bg-brand-50 transition-colors">
              {t('blogBtn')}
            </a>
          </div>
        </div>

        {}
        <div className="grid md:grid-cols-3 gap-8">
          {POSTS.map((post) => (
            <div
              key={post.titleKey}
              className="group flex flex-col justify-between rounded-3xl border border-slate-100 overflow-hidden shadow-xs hover:shadow-lg hover:border-brand-100 transition-all duration-300 cursor-pointer"
            >
              {}
              <div className="relative h-48 overflow-hidden">
                <div
                  className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-500"
                  style={{ backgroundImage: `url(${post.image})` }}
                />
              </div>

              {}
              <div className="p-6 flex flex-col flex-grow justify-between">
                <div>
                  <span className="text-[10px] sm:text-xs font-bold text-slate-400">
                    {t(post.dateKey)}
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-slate-800 mt-2 mb-3 leading-snug group-hover:text-brand-600 transition-colors">
                    {t(post.titleKey)}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 font-semibold leading-relaxed line-clamp-3 mb-4">
                    {t(post.excerptKey)}
                  </p>
                </div>

                {}
                <div className="flex items-center gap-1.5 text-xs sm:text-sm font-bold text-brand-600 group-hover:text-brand-700 select-none border-t border-slate-50 pt-4">
                  <span>{t('readFullArticle')}</span>
                  <svg className="w-4 h-4 transform group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>

        {}
        <div className="flex justify-center mt-10 md:hidden select-none">
          <a href="#" className="w-full max-w-xs text-center px-6 py-3.5 border border-brand-500 text-brand-600 font-bold text-sm rounded-full hover:bg-brand-50 transition-colors">
            {t('blogBtn')}
          </a>
        </div>

      </div>
    </section>
  );
}
