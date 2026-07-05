'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import { useLanguage } from '@/lib/context/LanguageContext';

interface Review {
  name: string;
  location: string;
  avatar: string;
  platform: 'google' | 'appstore' | 'trustpilot';
  text: string;
  country: string;
  date: string;
  rating: number;
}

const REVIEWS: Review[] = [
  {
    name: 'reviewName1',
    location: 'reviewLocation1',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&fit=crop&q=80',
    platform: 'google',
    text: 'reviewText1',
    country: 'reviewCountry1',
    date: 'reviewDate1',
    rating: 5,
  },
  {
    name: 'reviewName2',
    location: 'reviewLocation2',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&fit=crop&q=80',
    platform: 'appstore',
    text: 'reviewText2',
    country: 'reviewCountry2',
    date: 'reviewDate2',
    rating: 5,
  },
  {
    name: 'reviewName3',
    location: 'reviewLocation3',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&fit=crop&q=80',
    platform: 'trustpilot',
    text: 'reviewText3',
    country: 'reviewCountry3',
    date: 'reviewDate3',
    rating: 5,
  },
  {
    name: 'reviewName4',
    location: 'reviewLocation4',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&fit=crop&q=80',
    platform: 'google',
    text: 'reviewText4',
    country: 'reviewCountry4',
    date: 'reviewDate4',
    rating: 5,
  },
];

export default function Reviews() {
  const { t } = useLanguage();
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -340, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 340, behavior: 'smooth' });
    }
  };

  return (
    <section className="py-20 bg-slate-50/50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {}
        <div className="flex justify-between items-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-neutral-dark tracking-tight">
            {t('reviewsTitle')} <span className="text-brand-600">{t('reviewsTitleHighlight')}</span> {t('reviewsTitleEnd')}
          </h2>
          
          {}
          <div className="hidden sm:flex gap-2 select-none">
            <button
              onClick={scrollLeft}
              className="w-10 h-10 rounded-full border border-slate-200 bg-white text-slate-700 flex items-center justify-center hover:bg-slate-50 hover:border-slate-300 transition-colors active:scale-95 shadow-sm"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={scrollRight}
              className="w-10 h-10 rounded-full bg-brand-600 text-white flex items-center justify-center hover:bg-brand-700 transition-colors active:scale-95 shadow-md shadow-brand-500/20"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        {}
        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto no-scrollbar scroll-smooth pb-8"
          style={{ scrollSnapType: 'x mandatory' }}
        >
          {REVIEWS.map((review, idx) => (
            <div
              key={idx}
              className="flex-shrink-0 w-[300px] sm:w-[340px] bg-white border border-slate-100 rounded-3xl p-6 shadow-xs flex flex-col justify-between h-[230px] hover:shadow-md transition-all duration-300"
              style={{ scrollSnapAlign: 'start' }}
            >
              {}
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-3">
                  <Image
                    className="rounded-full object-cover ring-2 ring-brand-100"
                    src={review.avatar}
                    alt={review.name}
                    width={40}
                    height={40}
                  />
                  <div>
                    <h4 className="text-sm font-bold text-slate-800 leading-tight">
                      {t(review.name)}
                    </h4>
                    <p className="text-[10px] text-slate-400 font-semibold mt-0.5">
                      {t(review.location)}
                    </p>
                  </div>
                </div>
                
                {}
                <div className="w-6 h-6 rounded-full flex items-center justify-center shadow-xs">
                  {review.platform === 'google' && (
                    <svg className="w-4 h-4" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l3.66-2.85z" fill="#FABB05"/>
                      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.85c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                    </svg>
                  )}
                  {review.platform === 'appstore' && (
                    <span className="text-sm font-bold text-slate-800">🍎</span>
                  )}
                  {review.platform === 'trustpilot' && (
                    <span className="text-sm font-bold text-green-500">★</span>
                  )}
                </div>
              </div>

              {}
                <p className="text-xs sm:text-sm text-slate-600 font-semibold leading-relaxed my-4 line-clamp-3">
                  "{t(review.text)}"
                </p>

              {}
              <div className="flex justify-between items-center border-t border-slate-50 pt-3">
                <div>
                  <span className="text-[10px] font-bold text-slate-800">{t(review.country)}</span>
                  <span className="text-[9px] text-slate-400 font-semibold ml-2">{t(review.date)}</span>
                </div>
                
                {}
                <div className="flex gap-0.5">
                  {Array.from({ length: review.rating }).map((_, starIdx) => (
                    <svg key={starIdx} className="w-3.5 h-3.5 text-yellow-400 fill-current" viewBox="0 0 24 24">
                      <path d="M12,17.27L18.18,21L16.54,13.97L22,9.24L14.81,8.62L12,2L9.19,8.62L2,9.24L7.45,13.97L5.82,21L12,17.27Z" />
                    </svg>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {}
        <div className="mt-8 flex flex-row justify-center items-center gap-4 sm:gap-10 border-t border-slate-200/60 pt-8 text-[11px] sm:text-sm font-bold text-slate-600 select-none">
          <div className="flex items-center gap-1.5">
            <span className="text-yellow-400 text-sm sm:text-lg">★</span>
            <span>{t('rating4_8')}</span>
          </div>
          <div className="w-1.5 h-1.5 rounded-full bg-slate-300" />
          <div className="flex items-center gap-1.5">
            <svg className="w-4 h-4 text-brand-600 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            <span>{t('trustedBy')}</span>
          </div>
        </div>

      </div>
    </section>
  );
}
