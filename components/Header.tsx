'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { useLanguage } from '@/lib/context/LanguageContext';


const NAV_SECTIONS = [
  { id: 'hero',                  key: 'navStore'       },
  { id: 'how-it-works',          key: 'navHowItWorks'  },
  { id: 'about',                 key: 'navAboutUs'     },
  { id: 'blog-section',          key: 'navBlog'        },
  { id: 'faq-section',           key: 'navHelp'        },
];

export default function Header() {
  const [isOpen,       setIsOpen]       = useState(false);
  const [activeSection,setActiveSection]= useState<string>('');
  const [scrolled,     setScrolled]     = useState(false);
  const [user, setUser] = useState<{ name: string; walletBalance: number } | null>(null);
  const { language, setLanguage, t } = useLanguage();
  const router = useRouter();
  const pathname = usePathname();

  
  const fetchSession = async () => {
    try {
      const res  = await fetch('/api/auth/session');
      const data = await res.json();
      setUser(data.user ?? null);
    } catch { setUser(null); }
  };
  useEffect(() => { fetchSession(); }, []);

  
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  
  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    const sectionMap: Record<string, number> = {};

    NAV_SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          sectionMap[id] = entry.intersectionRatio;
          
          const best = Object.entries(sectionMap).sort((a, b) => b[1] - a[1])[0];
          if (best && best[1] > 0) setActiveSection(best[0]);
        },
        { threshold: [0, 0.25, 0.5, 0.75, 1], rootMargin: '-10% 0px -60% 0px' }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach(o => o.disconnect());
  }, []);
 
  
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      setUser(null);
      router.push('/');
      router.refresh();
    } catch (e) { console.error(e); }
  };

  const toggleLanguage = () => setLanguage(language === 'en' ? 'ar' : 'en');

  
  const NavLink = ({
    href, sectionId, label, mobile = false, onClick
  }: {
    href: string; sectionId?: string; label: string; mobile?: boolean; onClick?: () => void;
  }) => {
    const isActive = sectionId ? activeSection === sectionId : pathname === href;

    if (mobile) {
      return (
        <Link
          href={href}
          onClick={onClick}
          className={`flex items-center gap-3 text-lg font-bold transition-all duration-200 ${
            isActive
              ? 'text-brand-600'
              : 'text-slate-700 hover:text-brand-600'
          }`}
        >
          {}
          <span className={`w-1.5 h-5 rounded-full transition-all duration-300 flex-shrink-0 ${
            isActive ? 'bg-brand-600' : 'bg-transparent'
          }`} />
          {label}
        </Link>
      );
    }

    return (
      <Link
        href={href}
        onClick={onClick}
        className={`px-2 py-1 sm:px-3 sm:py-1.5 lg:px-4 lg:py-2 text-[10px] sm:text-xs lg:text-sm font-bold rounded-full transition-all duration-200 select-none ${
          isActive
            ? 'bg-brand-100 text-brand-600'
            : 'bg-transparent text-slate-600 hover:bg-slate-50 hover:text-brand-600'
        }`}
      >
        {label}
      </Link>
    );
  };

  return (
    <>
      <header className={`sticky top-0 z-50 w-full transition-all duration-300 ${
      scrolled
        ? 'bg-white/85 backdrop-blur-lg border-b border-slate-200/60 shadow-sm shadow-slate-900/5'
        : 'bg-white/70 backdrop-blur-md border-b border-slate-200/40'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-20 w-full gap-4">

          {}
          <div className="flex-shrink-0 flex items-center min-w-[120px] mr-4">
            <Link href="/" className="flex items-center gap-1 group">
              <span className="text-2xl sm:text-3xl font-extrabold tracking-tight text-brand-600 font-sans transition-opacity duration-200 group-hover:opacity-80">
                Alo<span className="text-accent-purple">Fly</span>
              </span>
            </Link>
          </div>

          {}
          <nav className="hidden md:flex items-center justify-center gap-1 sm:gap-2.5 lg:gap-7 flex-grow">
            <NavLink href="/"                    sectionId="hero"           label={t('navStore')}      />
            <NavLink href="/#how-it-works"        sectionId="how-it-works"   label={t('navHowItWorks')} />
            <NavLink href="/#about"               sectionId="about"          label={t('navAboutUs')}    />
            <NavLink href="/#blog-section"        sectionId="blog-section"   label={t('navBlog')}       />
            <NavLink href="/#faq-section"         sectionId="faq-section"    label={t('navHelp')}       />
            {user ? (
              <NavLink href="/dashboard" label={user.name} />
            ) : (
              <NavLink href="/login" label={t('navSignIn')} />
            )}
          </nav>

          {}
          <div className="hidden md:flex items-center justify-end gap-2.5 lg:gap-4 flex-shrink-0">

            {}
            <div
              onClick={toggleLanguage}
              className="relative flex items-center gap-1.5 cursor-pointer text-xs lg:text-sm font-bold text-slate-700 select-none border border-slate-200 px-3.5 py-1.5 rounded-full bg-white hover:bg-slate-50 hover:border-brand-200 transition-all duration-200"
            >
              <span className="text-base leading-none">{language === 'en' ? '🇺🇸' : '🇸🇦'}</span>
              <span>{language === 'en' ? 'EN' : 'AR'}</span>
              <svg className="w-3 h-3 text-slate-500" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </div>

            {}
            <Link
              href="/#destinations-section"
              className="hidden md:inline-flex items-center px-3.5 py-1.5 lg:px-4 lg:py-2 border border-slate-200 text-slate-700 font-bold text-xs lg:text-sm rounded-full bg-white hover:bg-slate-50 hover:border-brand-200 hover:text-brand-600 transition-all duration-200 select-none"
            >
              {t('navDestinations')}
            </Link>

            {}
            {user ? (
              <button
                onClick={handleLogout}
                className="px-4 py-2 bg-red-50 text-red-500 hover:bg-red-100 font-semibold text-xs lg:text-sm rounded-full transition-colors select-none"
              >
                {t('navSignOut')}
              </button>
            ) : (
              <button className="px-4 py-2 sm:px-5 sm:py-2 bg-gradient-to-r from-brand-600 to-accent-purple text-white font-semibold text-xs lg:text-sm rounded-full shadow-lg shadow-brand-500/20 hover:shadow-brand-500/40 hover:scale-105 hover:brightness-110 transition-all duration-200 flex items-center gap-1.5 select-none">
                <span>{t('navGetApp')}</span>
                <div className="flex items-center gap-1 border-l border-white/20 pl-2">
                  {}
                  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                    <path d="M18.71,19.5C17.88,20.74,17,21.95,15.66,22c-1.31,0-1.72-.8-3.22-.8s-2,.78-3.24.82c-1.34.05-2.28-1.26-3.12-2.48C4.38,17.06,3.1,12.05,4.82,9.06c.86-1.49,2.39-2.43,4.06-2.46,1.27,0,2.46.88,3.24.88s2.21-.1,3.71.65c.62.26,2.18.82,2.94,1.93a.08.08,0,0,1,0,.08A6.33,6.33,0,0,0,16.2,14.82a6.42,6.42,0,0,0,3.88,5.83A.12.12,0,0,1,18.71,19.5M15.91,6.17a6.22,6.22,0,0,0,1.44-4.22.09.09,0,0,0-.1-.1,6.09,6.09,0,0,0-4.32,2.23,6,6,0,0,0-1.47,4.14.09.09,0,0,0,.1.1A5.79,5.79,0,0,0,15.91,6.17Z" />
                  </svg>
                  {}
                  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M3.25 2.5C3.08 2.5 3 2.58 3 2.75V21.25C3 21.42 3.08 21.5 3.25 21.5C3.32 21.5 3.39 21.47 3.44 21.42L12.5 12L3.44 2.58C3.39 2.53 3.32 2.5 3.25 2.5Z"/>
                    <path d="M16.5 8L12.5 12L16.5 16L20.56 13.67C21.15 13.33 21.5 12.69 21.5 12C21.5 11.31 21.15 10.67 20.56 10.33L16.5 8Z"/>
                    <path d="M12.5 12L3.44 21.42C3.61 21.59 3.89 21.61 4.12 21.48L16.5 14.33L12.5 12Z"/>
                    <path d="M12.5 12L16.5 9.67L4.12 2.52C3.89 2.39 3.61 2.41 3.44 2.58L12.5 12Z"/>
                  </svg>
                </div>
              </button>
            )}
          </div>

          {}
          <div className="flex md:hidden items-center gap-3">
            <Link href={user ? '/dashboard' : '/login'} className="p-2 border border-slate-200 rounded-full hover:bg-slate-50 hover:border-brand-200 transition-all duration-200 text-slate-600 hover:text-brand-600">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </Link>
            <button
              onClick={() => setIsOpen(true)}
              className="w-10 h-10 rounded-full bg-brand-500 text-white flex items-center justify-center hover:bg-brand-600 transition-all duration-200 shadow-md shadow-brand-500/20"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 6h16M4 12h16m-7 6h7" />
              </svg>
            </button>
          </div>
 
        </div>
      </div>
    </header>
 
    {}
    <div
      className={`fixed inset-0 z-[100] bg-white p-6 md:hidden overflow-y-auto ${isOpen ? 'block' : 'hidden'}`}
      style={{ backgroundColor: '#ffffff', opacity: 1 }}
    >
      <div className="min-h-full flex flex-col justify-between">
        <div>
          {}
          <div className="flex justify-between items-center mb-8">
            <Link href="/" className="flex items-center gap-1" onClick={() => setIsOpen(false)}>
              <span className="text-2xl font-extrabold tracking-tight text-brand-600 font-sans">
                Alo<span className="text-accent-purple">Fly</span>
              </span>
            </Link>
            <div className="flex items-center gap-4">
              <div
                onClick={toggleLanguage}
                className="flex items-center gap-1.5 text-sm font-semibold text-neutral-dark cursor-pointer select-none border border-slate-200/60 px-3 py-1 rounded-full hover:bg-slate-50 transition-colors"
              >
                <span className="text-base leading-none">{language === 'en' ? '🇺🇸' : '🇸🇦'}</span>
                <span>{language === 'en' ? 'EN' : 'AR'}</span>
                <svg className="w-3 h-3 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="w-10 h-10 rounded-full bg-brand-500 text-white flex items-center justify-center hover:bg-brand-600 transition-colors shadow-md shadow-brand-500/20"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
 
          {}
          <nav className="flex flex-col gap-4 px-1">
            <NavLink href="/"                 sectionId="hero"         label={t('navStore')}       mobile onClick={() => setIsOpen(false)} />
            <NavLink href="/#how-it-works"     sectionId="how-it-works" label={t('navHowItWorks')}  mobile onClick={() => setIsOpen(false)} />
            <NavLink href="/#about"            sectionId="about"        label={t('navAboutUs')}     mobile onClick={() => setIsOpen(false)} />
            <NavLink href="/#blog-section"     sectionId="blog-section" label={t('navBlog')}        mobile onClick={() => setIsOpen(false)} />
            <NavLink href="/#faq-section"      sectionId="faq-section"  label={t('navHelp')}        mobile onClick={() => setIsOpen(false)} />
 
            {user ? (
              <NavLink href="/dashboard" label={`${t('navDashboard')} (${user.name})`} mobile onClick={() => setIsOpen(false)} />
            ) : (
              <NavLink href="/login" label={t('navSignIn')} mobile onClick={() => setIsOpen(false)} />
            )}
          </nav>
        </div>
 
        {}
        <div className="flex flex-col gap-3 mt-8 mb-2">
          <Link
            href="/#destinations-section"
            onClick={() => setIsOpen(false)}
            className="w-full py-3.5 text-center border border-brand-500 text-brand-600 font-bold rounded-xl hover:bg-brand-600 hover:text-white transition-all duration-200 text-base"
          >
            {t('navDestinations')}
          </Link>
          {user ? (
            <button
              onClick={() => { setIsOpen(false); handleLogout(); }}
              className="w-full py-3.5 text-center bg-red-50 text-red-500 font-bold rounded-xl hover:bg-red-100 transition-colors text-base"
            >
              {t('navSignOut')}
            </button>
          ) : (
            <button
              onClick={() => setIsOpen(false)}
              className="w-full py-3.5 bg-gradient-to-r from-brand-600 to-accent-purple text-white font-bold rounded-xl shadow-lg shadow-brand-500/20 hover:shadow-brand-500/40 hover:brightness-110 flex items-center justify-center gap-2 text-base transition-all duration-200"
            >
              <span>{t('navGetApp')}</span>
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M18.71,19.5C17.88,20.74,17,21.95,15.66,22c-1.31,0-1.72-.8-3.22-.8s-2,.78-3.24.82c-1.34.05-2.28-1.26-3.12-2.48C4.38,17.06,3.1,12.05,4.82,9.06c.86-1.49,2.39-2.43,4.06-2.46,1.27,0,2.46.88,3.24.88s2.21-.1,3.71.65c.62.26,2.18.82,2.94,1.93a.08.08,0,0,1,0,.08A6.33,6.33,0,0,0,16.2,14.82a6.42,6.42,0,0,0,3.88,5.83A.12.12,0,0,1,18.71,19.5M15.91,6.17a6.22,6.22,0,0,0,1.44-4.22.09.09,0,0,0-.1-.1,6.09,6.09,0,0,0-4.32,2.23,6,6,0,0,0-1.47,4.14.09.09,0,0,0,.1.1A5.79,5.79,0,0,0,15.91,6.17Z" />
              </svg>
            </button>
          )}
        </div>
      </div>
    </div>
    </>
  );
}
