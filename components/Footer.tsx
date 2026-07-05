'use client';

import React from 'react';
import Link from 'next/link';
import { useLanguage } from '@/lib/context/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="bg-white border-t border-slate-200/80 pt-16 pb-8 text-slate-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12 mb-12">
          
          {}
          <div className="lg:col-span-5 flex flex-col items-start gap-5">
            <Link href="/" className="flex items-center gap-1">
              <span className="text-2xl sm:text-3xl font-extrabold tracking-tight text-brand-600 font-sans">
                Alo<span className="text-accent-purple">Fly</span>
              </span>
            </Link>
            
            <p className="text-xs sm:text-sm text-slate-400 font-semibold leading-relaxed max-w-sm">
              {t('footerCompanyDesc')}
            </p>
            
            {}
            <div className="flex gap-4 text-slate-400 select-none">
              <a href="#" className="hover:text-brand-600 transition-colors">
                {}
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/>
                </svg>
              </a>
              <a href="#" className="hover:text-brand-600 transition-colors">
                {}
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
              <a href="#" className="hover:text-brand-600 transition-colors">
                {}
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M4.98 3.5c0 1.381-1.11 2.5-2.48 2.5s-2.48-1.119-2.48-2.5c0-1.38 1.11-2.5 2.48-2.5s2.48 1.12 2.48 2.5zm.02 4.5h-5v16h5v-16zm7.982 0h-4.968v16h4.969v-8.399c0-4.67 6.029-5.052 6.029 0v8.399h4.988v-10.131c0-7.88-8.922-7.593-11.018-3.714v-2.155z"/>
                </svg>
              </a>
              <a href="#" className="hover:text-brand-600 transition-colors">
                {}
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.259 5.631zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
            </div>
          </div>

          {}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <h4 className="text-sm sm:text-base font-extrabold text-slate-800 leading-none">
              {t('footerQuickLinks')}
            </h4>
            <nav className="flex flex-col gap-2.5 text-xs sm:text-sm font-semibold text-slate-500">
              <Link href="/our-story" className="hover:text-brand-600 transition-colors">{t('footerOurStory')}</Link>
              <Link href="/#destinations-section" className="hover:text-brand-600 transition-colors">{t('navDestinations')}</Link>
              <Link href="/news" className="hover:text-brand-600 transition-colors">{t('footerNews')}</Link>
              <Link href="/support" className="hover:text-brand-600 transition-colors">{t('footerSupport')}</Link>
              <Link href="/contact" className="hover:text-brand-600 transition-colors">{t('footerGetInTouch')}</Link>
            </nav>
          </div>

          {}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <h4 className="text-sm sm:text-base font-extrabold text-slate-800 leading-none">
              {t('footerResources')}
            </h4>
            <nav className="flex flex-col gap-2.5 text-xs sm:text-sm font-semibold text-slate-500">
              <Link href="#" className="hover:text-brand-600 transition-colors">{t('footerCompatibleDevices')}</Link>
              <Link href="#" className="hover:text-brand-600 transition-colors">{t('footerPilgrimagePlans')}</Link>
              <Link href="#" className="hover:text-brand-600 transition-colors">{t('footerDataProtection')}</Link>
              <Link href="#" className="hover:text-brand-600 transition-colors">{t('footerUserAgreement')}</Link>
            </nav>
          </div>

          {}
          <div className="lg:col-span-3 flex flex-col gap-4">
            <h4 className="text-sm sm:text-base font-extrabold text-slate-800 leading-none">
              {t('footerReachUs')}
            </h4>
            <div className="flex flex-col gap-3 text-xs sm:text-sm font-semibold text-slate-500">
              <a href="tel:+441534123456" className="hover:text-brand-600 transition-colors flex items-center gap-2">
                <span>📞</span>
                <span>+441534123456</span>
              </a>
              <a href="mailto:contact@alofly.io" className="hover:text-brand-600 transition-colors flex items-center gap-2">
                <span>✉️</span>
                <span>contact@alofly.io</span>
              </a>
              <div className="flex items-start gap-2">
                <span className="mt-0.5">📍</span>
                <span className="leading-relaxed">Beacon Tower, 12 Harbour Street, St. Helier, Jersey, JE2 3QA</span>
              </div>
            </div>
          </div>

        </div>

        {}
        <div className="border-t border-slate-200/60 pt-8 flex flex-col sm:flex-row justify-between items-center gap-6">
          <p className="text-xs sm:text-sm font-bold text-slate-400 text-center sm:text-left">
            {t('footerCopyright')}
          </p>
          
          {}
          <div className="flex items-center gap-2.5 select-none flex-wrap justify-center">

            {}
            <div className="h-9 px-3.5 bg-white border border-slate-200 rounded-lg shadow-xs hover:shadow-sm transition-shadow flex items-center justify-center">
              <svg height="20" viewBox="0 0 101 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12.337 2.524C11.02 1.016 8.617.5 5.559.5H.883A.909.909 0 000 1.3L.001 1.4v.008L2.168 15.57a.546.546 0 00.539.464h3.923l.986-6.256-.03.197a.909.909 0 01.898-.764h1.869c3.672 0 6.547-1.49 7.388-5.804.025-.128.046-.253.065-.375-.106-.056-.106-.056 0 0 .233-1.491-.002-2.506-.509-3.308z" fill="#003087"/>
                <path d="M12.846 5.832c-.019.122-.04.247-.065.375-.841 4.314-3.716 5.804-7.388 5.804H3.524a.909.909 0 00-.898.764l-.958 6.071-.271 1.724a.478.478 0 00.473.553h3.322c.397 0 .736-.289.798-.681l.033-.172.633-4.014.041-.22a.806.806 0 01.796-.681h.501c3.247 0 5.788-1.319 6.532-5.134.31-1.592.15-2.921-.652-3.855a3.195 3.195 0 00-.028-.534z" fill="#009cde"/>
                <path d="M11.993 5.518a6.65 6.65 0 00-.816-.138 10.357 10.357 0 00-1.647-.12H5.662a.805.805 0 00-.796.681L3.88 12.17l-.03.197a.909.909 0 01.898-.764h1.869c3.672 0 6.547-1.49 7.388-5.804.025-.128.046-.253.065-.375a4.472 4.472 0 00-.682-.228 6.07 6.07 0 00-.395-.078z" fill="#012169"/>
                <path d="M30.652 6.695h-3.31c-.23 0-.43.168-.467.397l-1.337 8.479-.008.048a.478.478 0 00.472.553h2.507c.16 0 .296-.116.32-.275l.38-2.406c.036-.229.236-.397.467-.397h1.046c2.174 0 3.43-1.052 3.757-3.134.148-.91.006-1.624-.42-2.123-.466-.549-1.291-.782-2.407-.782v.64zm.38 3.087c-.18 1.185-.936 1.185-1.694 1.185h-.43l.301-1.908c.018-.115.118-.198.234-.198h.198c.515 0 1 0 1.25.294.15.175.195.434.141.627zM40.504 9.744h-1.67a.236.236 0 00-.234.198l-.06.383-.096-.139c-.296-.43-.955-.573-1.614-.573-1.51 0-2.8 1.144-3.05 2.749-.13.8.054 1.565.504 2.097.413.489 1.003.692 1.706.692.956 0 1.487-.614 1.487-.614l-.061.383a.237.237 0 00.233.275h1.506c.23 0 .43-.168.467-.397l.904-5.726a.237.237 0 00-.233-.328v0zm-2.327 3.566c-.131.775-.748 1.294-1.532 1.294-.394 0-.71-.127-.913-.366-.2-.237-.277-.576-.212-.953.124-.769.75-1.305 1.522-1.305.386 0 .7.128.906.369.207.243.285.584.23.961v0zM48.55 9.744h-1.68a.395.395 0 00-.328.173l-1.893 2.787-.802-2.678a.397.397 0 00-.38-.282h-1.651a.237.237 0 00-.225.31l1.512 4.437-1.422 2.008a.237.237 0 00.193.375h1.678a.394.394 0 00.326-.17l4.562-6.587a.237.237 0 00-.19-.373z" fill="#003087"/>
                <path d="M53.834 6.695h-3.31c-.23 0-.43.168-.467.397l-1.337 8.479-.008.048a.478.478 0 00.472.553h2.392c.16 0 .297-.116.32-.275l.38-2.406c.036-.229.236-.397.467-.397h1.046c2.174 0 3.43-1.052 3.757-3.134.148-.91.006-1.624-.42-2.123-.466-.549-1.291-.782-2.407-.782l-.485.64zm.38 3.087c-.18 1.185-.936 1.185-1.694 1.185h-.43l.301-1.908c.018-.115.118-.198.234-.198h.198c.515 0 1 0 1.25.294.15.175.195.434.141.627zM63.686 9.744h-1.67a.236.236 0 00-.234.198l-.06.383-.096-.139c-.296-.43-.955-.573-1.614-.573-1.51 0-2.8 1.144-3.05 2.749-.13.8.054 1.565.504 2.097.413.489 1.003.692 1.706.692.956 0 1.487-.614 1.487-.614l-.061.383a.237.237 0 00.233.275h1.506c.23 0 .43-.168.467-.397l.904-5.726a.237.237 0 00-.233-.328v0zm-2.327 3.566c-.131.775-.748 1.294-1.532 1.294-.394 0-.71-.127-.913-.366-.2-.237-.277-.576-.212-.953.124-.769.75-1.305 1.522-1.305.386 0 .7.128.906.369.207.243.285.584.23.961v0zM65.697 6.915l-1.357 8.632a.237.237 0 00.233.275h1.44c.23 0 .43-.168.467-.397l1.338-8.479v-.008a.237.237 0 00-.234-.275h-1.654a.237.237 0 00-.233.252z" fill="#009cde"/>
              </svg>
            </div>

            {}
            <div className="h-9 px-3.5 bg-white border border-slate-200 rounded-lg shadow-xs hover:shadow-sm transition-shadow flex items-center justify-center">
              <svg height="14" viewBox="0 0 72 23" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M31.558.5l-5.233 22H20.66L25.895.5h5.663zm23.697 14.212L58.18 5.957l1.664 8.755H55.255zm6.33 7.788h5.24L61.755.5h-4.846a2.57 2.57 0 00-2.402 1.601L46.37 22.5h5.87l1.165-3.22h7.171l.674 3.22h5.535zM44.51 15.36c.023-5.7-7.881-6.015-7.83-8.563.016-.774.756-1.597 2.371-1.808.8-.103 3.007-.183 5.51 1.072l.982-4.577C44.29.828 42.614.5 40.541.5c-5.528 0-9.42 2.938-9.453 7.145-.034 3.114 2.778 4.851 4.9 5.887 2.18 1.062 2.91 1.743 2.9 2.693-.015 1.453-1.737 2.096-3.346 2.122-2.81.044-4.443-.761-5.743-1.365l-1.013 4.74C30.15 22.163 31.87 22.5 33.73 22.5c5.872 0 9.712-2.904 9.78-7.14zM22.756.5L13.914 22.5H7.99L3.64 4.615C3.38 3.577 3.153 3.186 2.352 2.74 1.04 2.016.007 1.572 0 1.572L.153.5h9.52c1.207 0 2.292.805 2.568 2.198l2.348 12.47L20.407.5h5.872L22.756.5z" fill="#1A1F71"/>
              </svg>
            </div>

            {}
            <div className="h-9 px-3.5 bg-white border border-slate-200 rounded-lg shadow-xs hover:shadow-sm transition-shadow flex items-center justify-center">
              <svg height="18" viewBox="0 0 50 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M23.597 10.184v5.647h-1.791V1.969h4.746a4.283 4.283 0 013.065 1.252 4.11 4.11 0 011.282 3.063 4.107 4.107 0 01-1.282 3.063 4.256 4.256 0 01-3.065 1.243l-2.955.594zm0-6.57v4.924h2.985a2.4 2.4 0 001.8-.743 2.467 2.467 0 00.74-1.722 2.44 2.44 0 00-.74-1.712 2.386 2.386 0 00-1.8-.748H23.597zm11.07 2.37c1.321 0 2.363.355 3.125 1.065.762.71 1.143 1.682 1.143 2.916v5.866h-1.712v-1.32h-.078c-.74 1.085-1.728 1.628-2.963 1.628-.997 0-1.84-.297-2.53-.88a2.855 2.855 0 01-1.04-2.241c0-.947.357-1.7 1.072-2.256.715-.556 1.668-.829 2.858-.829 1.018 0 1.856.188 2.516.553v-.388c0-.582-.23-1.076-.693-1.48a2.386 2.386 0 00-1.604-.607c-.927 0-1.659.393-2.194 1.18l-1.574-1c.86-1.25 2.135-1.876 3.674-1.876v.669zM31.9 13.19c0 .45.193.834.58 1.15.385.316.847.474 1.386.474.75 0 1.426-.278 2.028-.835.601-.556.902-1.21.902-1.961-.567-.451-1.358-.677-2.371-.677-.738 0-1.353.18-1.845.54-.492.358-.68.79-.68 1.31zm13.11-7.225L40.432 17.6h-1.84l1.703-3.677-3.02-7.958h1.937l2.18 6.076h.03l2.12-6.076h1.468z" fill="#3C4043"/>
                <path d="M16.547 9.005c0-.548-.049-1.073-.14-1.578H8.457v2.984h4.546a3.888 3.888 0 01-1.686 2.548v2.11h2.731c1.598-1.474 2.52-3.645 2.52-6.064z" fill="#4285F4"/>
                <path d="M8.457 17.18c2.277 0 4.187-.754 5.583-2.04l-2.73-2.11c-.754.505-1.719.803-2.853.803-2.195 0-4.054-1.483-4.718-3.474H.924v2.18a8.42 8.42 0 007.533 4.64z" fill="#34A853"/>
                <path d="M3.739 10.358a5.066 5.066 0 010-3.219V4.96H.924a8.41 8.41 0 000 7.578l2.815-2.18z" fill="#FABB05"/>
                <path d="M8.457 3.664a4.573 4.573 0 013.232 1.264l2.41-2.41A8.11 8.11 0 008.457 0a8.42 8.42 0 00-7.533 4.64l2.815 2.18c.664-1.991 2.523-3.156 4.718-3.156z" fill="#E94235"/>
              </svg>
            </div>

            {}
            <div className="h-9 px-3.5 bg-white border border-slate-200 rounded-lg shadow-xs hover:shadow-sm transition-shadow flex items-center justify-center">
              <svg height="20" viewBox="0 0 50 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9.337 3.565c.526-.642.88-1.517.79-2.407-.765.038-1.692.51-2.238 1.151-.49.566-.924 1.48-.807 2.347.85.066 1.718-.433 2.255-1.091zM10.116 4.791c-1.245-.072-2.306.707-2.899.707-.593 0-1.498-.669-2.482-.65-1.279.018-2.462.743-3.116 1.895-1.338 2.303-.35 5.718.949 7.596.632.926 1.394 1.95 2.396 1.914.948-.036 1.319-.614 2.472-.614 1.153 0 1.487.614 2.49.596 1.039-.018 1.69-.926 2.323-1.852.724-1.058 1.02-2.08 1.039-2.134-.018-.018-1.988-.763-2.007-3.028-.019-1.895 1.543-2.8 1.617-2.854-.89-1.311-2.257-1.458-2.782-1.476zM20.576 3.125c2.69 0 4.558 1.852 4.558 4.554 0 2.71-1.904 4.571-4.622 4.571h-2.97v4.734h-2.155V3.125h5.189zm-3.034 7.353h2.461c1.87 0 2.934-1.008 2.934-2.79 0-1.782-1.064-2.782-2.925-2.782h-2.47v5.572zM25.636 13.655c0-1.808 1.387-2.917 3.847-3.063l2.833-.172v-.797c0-1.152-.778-1.817-2.073-1.817-1.23 0-1.988.565-2.172 1.422h-1.969c.11-1.817 1.663-3.156 4.207-3.156 2.47 0 4.023 1.302 4.023 3.352v7.06h-1.987v-1.686h-.046c-.584 1.132-1.86 1.844-3.18 1.844-1.97 0-3.483-1.22-3.483-2.987zm6.68-.915v-.815l-2.545.163c-1.267.082-1.987.63-1.987 1.494 0 .88.748 1.457 1.886 1.457 1.479 0 2.646-.98 2.646-2.299zM34.914 20v-1.7c.158.036.52.054.698.054.998 0 1.571-.424 1.905-1.512l.202-.651-3.867-10.71h2.253l2.7 8.696h.036l2.7-8.696h2.19l-4.011 11.243c-.916 2.58-1.969 3.407-4.187 3.407-.178 0-.466-.036-.62-.131z" fill="#0D0D0D"/>
              </svg>
            </div>

          </div>
        </div>

      </div>
    </footer>
  );
}
