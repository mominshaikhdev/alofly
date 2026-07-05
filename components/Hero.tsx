'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { useLanguage } from '@/lib/context/LanguageContext';
import { DESTINATIONS, COUNTRY_LIST, getFlagUrl } from '@/lib/data/destinations';

interface SearchItem {
  name: string;
  flag: string;
  price: string;
}

const allItems: SearchItem[] = [
  ...DESTINATIONS.map(d => ({ name: d.name, flag: d.flag, price: d.price })),
  ...COUNTRY_LIST.map(c => ({ name: c.name, flag: c.flag, price: c.price }))
];
const uniqueItems = Array.from(new Map(allItems.map(item => [item.name, item])).values());


const PINS = [
  { cx: 188, cy: 172, label: 'New York',  delay: '0s'   },
  { cx: 478, cy: 138, label: 'London',    delay: '0.4s' },
  { cx: 614, cy: 170, label: 'Dubai',     delay: '0.8s' },
  { cx: 722, cy: 155, label: 'Tokyo',     delay: '1.2s' },
  { cx: 720, cy: 248, label: 'Sydney',    delay: '1.6s' },
  { cx: 255, cy: 255, label: 'São Paulo', delay: '2.0s' },
];

const WORLD_MAP_GRID = [
  "0000000000000000000000000000000000000000",
  "0000011111000000111111111111111000000000",
  "0000111111100011111111111111111100000000",
  "0001111111110011111111111111111110000000",
  "0011111111110111111111111111111111000000",
  "0011111111100011111111111111111111100000",
  "0001111111000001111111111111111111100000",
  "0000111110000000111111111111111111000000",
  "0000111100000000011111111111111110000000",
  "0000011000000000011111111111111100000000",
  "0000011000000000001111111111111000000000",
  "0000111000000000000111111111110000000000",
  "0000111100000000000111111111000000000000",
  "0000111110000000000011111100000000000000",
  "0000111111000000000001111000000011100000",
  "0000011110000000000000110000000111110000",
  "0000011100000000000000010000000111110000",
  "0000001000000000000000000000000111100000",
  "0000000000000000000000000000000011000000",
  "0000000000000000000000000000000000000000"
];

const ROTATING_TEXTS = [
  {
    word: { en: 'SMS', ar: 'رسائل SMS' },
    icon: (
      <svg className="w-8 h-8 sm:w-10 sm:h-10 text-brand-600 fill-current inline-block align-middle mx-1.5" viewBox="0 0 24 24">
        <path d="M20 2H4c-1.1 0-1.99.9-1.99 2L2 22l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-2 12H6v-2h12v2zm0-3H6V9h12v2zm0-3H6V6h12v2z" />
      </svg>
    )
  },
  {
    word: { en: 'Messages', ar: 'الرسائل' },
    icon: (
      <svg className="w-8 h-8 sm:w-10 sm:h-10 text-brand-600 fill-current inline-block align-middle mx-1.5" viewBox="0 0 24 24">
        <path d="M21 6h-2v9H6v2c0 .55.45 1 1 1h11l4 4V7c0-.55-.45-1-1-1zm-4 6V3c0-.55-.45-1-1-1H3c-.55 0-1 .45-1 1v14l4-4h10c.55 0 1-.45 1-1z" />
      </svg>
    )
  },
  {
    word: { en: 'eSIM', ar: 'eSIM' },
    icon: (
      <svg className="w-8 h-8 sm:w-10 sm:h-10 text-brand-600 fill-current inline-block align-middle mx-1.5" viewBox="0 0 24 24">
        <path d="M16 2h-6L4 8v12c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-5 13H8v-3h3v3zm4 0h-3v-3h3v3zm0-4H8V8h7v3z" />
      </svg>
    )
  }
];

export default function Hero() {
  const [searchQuery, setSearchQuery] = useState('');
  const [suggestions, setSuggestions] = useState<SearchItem[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const { t, language } = useLanguage();

  const [textIndex, setTextIndex] = useState(0);
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsFading(true);
      setTimeout(() => {
        setTextIndex((prev) => (prev + 1) % ROTATING_TEXTS.length);
        setIsFading(false);
      }, 300);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  
  const R = 85;
  const cx = 100;
  const cy = 100;
  const rows = WORLD_MAP_GRID.length;
  const cols = WORLD_MAP_GRID[0].length;
  const globeDots: React.ReactNode[] = [];

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (WORLD_MAP_GRID[r][c] === '1') {
        const lon = ((c / cols) * 2 * Math.PI) - Math.PI + 0.35; 
        const lat = -(((r / rows) * Math.PI) - Math.PI / 2);

        const x3d = R * Math.cos(lat) * Math.sin(lon);
        const y3d = R * Math.sin(lat);
        const z3d = R * Math.cos(lat) * Math.cos(lon);

        if (z3d > 0) {
          const px = (cx + x3d).toFixed(4);
          const py = (cy - y3d).toFixed(4);
          const opacity = ((z3d / R) * 0.75 + 0.05).toFixed(4);
          const radius = ((z3d / R) * 1.5 + 0.4).toFixed(4);

          globeDots.push(
            <circle
              key={`dot-${r}-${c}`}
              cx={px}
              cy={py}
              r={radius}
              fill="currentColor"
              opacity={opacity}
            />
          );
        }
      }
    }
  }

  const handleSearchChange = (val: string) => {
    setSearchQuery(val);
    window.dispatchEvent(new CustomEvent('destinationSearch', { detail: val.trim() }));
    if (val.trim().length > 0) {
      setSuggestions(uniqueItems.filter(i => i.name.toLowerCase().includes(val.toLowerCase())));
      setShowSuggestions(true);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  };

  const handleSuggestionClick = (item: SearchItem) => {
    setSearchQuery(item.name);
    setShowSuggestions(false);
    window.dispatchEvent(new CustomEvent('destinationSearch', { detail: item.name }));
    document.getElementById('destinations-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleBlur = () => setTimeout(() => setShowSuggestions(false), 200);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowSuggestions(false);
    document.getElementById('destinations-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative bg-white overflow-hidden pb-0 pt-16 sm:pt-24 select-none">

      {}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-50 via-white to-white pointer-events-none" />
      {}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-brand-100/60 rounded-full filter blur-[120px] opacity-70 pointer-events-none" />
      <div className="absolute top-10 right-1/4 w-[400px] h-[400px] bg-accent-purple/10 rounded-full filter blur-[100px] opacity-60 pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {}
        <div className="flex flex-col items-center text-center gap-6">
          {}
          <div className="inline-flex items-center gap-1.5 bg-gradient-to-r from-[#f43f5e] to-[#e11d48] px-4 py-1.5 rounded-full shadow-md shadow-rose-500/10">
            <span className="text-sm">✨</span>
            <span className="text-xs font-extrabold text-white tracking-wide">{t('heroTrusted')}</span>
          </div>
 
          {}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-neutral-dark tracking-tight leading-tight sm:leading-none max-w-3xl flex flex-col sm:flex-row items-center justify-center gap-x-2 gap-y-1">
            <span>{t('heroTitle')}</span>
            <span className={`transition-all duration-300 inline-flex items-center justify-center ${isFading ? 'opacity-0 translate-y-2' : 'opacity-100 translate-y-0'}`}>
              {ROTATING_TEXTS[textIndex].icon}
              <span className="bg-gradient-to-r from-brand-600 to-accent-purple bg-clip-text text-transparent pb-1">
                {ROTATING_TEXTS[textIndex].word[language as 'en' | 'ar']}
              </span>
            </span>
          </h1>
 
          {}
          <p className="text-base sm:text-lg text-neutral-medium max-w-xl leading-relaxed">
            {t('heroSub')}
          </p>
 
          {}
          <form onSubmit={handleSearchSubmit} className="w-full max-w-lg relative">
            <div className="bg-white border border-slate-200/80 p-2 rounded-full shadow-lg shadow-slate-200/60 flex items-center gap-2 hover:border-brand-200 hover:shadow-brand-100/60 transition-all duration-300">
              <div className="flex items-center gap-3 pl-3.5 pr-2 flex-grow min-w-0">
                <svg className="w-5 h-5 text-slate-400 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                </svg>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  onBlur={handleBlur}
                  onFocus={() => { if (searchQuery.trim().length > 0) setShowSuggestions(true); }}
                  placeholder={t('heroSearchPlaceholder')}
                  className="w-full text-sm font-semibold text-neutral-dark placeholder-slate-400 focus:outline-none bg-transparent"
                />
              </div>
              <button
                type="submit"
                className="w-11 h-11 bg-brand-600 hover:bg-brand-700 text-white rounded-full flex items-center justify-center transition-all duration-200 active:scale-95 shadow-lg shadow-brand-500/30 shrink-0"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
            </div>

            {}
            {showSuggestions && suggestions.length > 0 && (
              <div className="absolute left-0 right-0 mt-2 bg-white border border-slate-100 rounded-2xl shadow-xl z-50 max-h-60 overflow-y-auto py-2 text-left">
                {suggestions.map((item) => (
                  <div
                    key={item.name}
                    onMouseDown={() => handleSuggestionClick(item)}
                    className="flex items-center justify-between px-4 py-2.5 hover:bg-slate-50 cursor-pointer transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-6 h-6 rounded-full overflow-hidden flex-shrink-0 bg-slate-100 border border-slate-100 relative">
                        <Image src={getFlagUrl(item.name)} alt={item.name} fill className="object-cover" sizes="24px" />
                      </div>
                      <span className="text-sm font-bold text-slate-800">{item.name}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-[11px] font-extrabold text-slate-400">{t('fromPriceWithValue', { price: item.price })}</span>
                      <svg className="w-3.5 h-3.5 text-brand-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </form>

        </div>
      </div>

      {}
      <div className="relative mt-12 w-full flex justify-center items-center overflow-hidden" style={{ height: '420px' }}>
        
        {}
        <div className="absolute w-[500px] h-[500px] pointer-events-none select-none opacity-80 flex items-center justify-center">
          <svg
            viewBox="0 0 200 200"
            className="w-full h-full text-brand-500/20"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <radialGradient id="globeGrad" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#eef2ff" stopOpacity="0.8"/>
                <stop offset="60%" stopColor="#c7d2fe" stopOpacity="0.3"/>
                <stop offset="100%" stopColor="white" stopOpacity="0"/>
              </radialGradient>
            </defs>
            <circle cx="100" cy="100" r="85" fill="url(#globeGrad)" />
            
            {}
            <ellipse cx="100" cy="100" rx="85" ry="15" stroke="currentColor" strokeWidth="0.5" fill="none" opacity="0.4" />
            <ellipse cx="100" cy="100" rx="80" ry="30" stroke="currentColor" strokeWidth="0.5" fill="none" opacity="0.4" />
            <ellipse cx="100" cy="100" rx="70" ry="45" stroke="currentColor" strokeWidth="0.5" fill="none" opacity="0.4" />
            <ellipse cx="100" cy="100" rx="55" ry="60" stroke="currentColor" strokeWidth="0.5" fill="none" opacity="0.4" />
            <ellipse cx="100" cy="100" rx="35" ry="75" stroke="currentColor" strokeWidth="0.5" fill="none" opacity="0.4" />
            
            {}
            <ellipse cx="100" cy="100" rx="15" ry="85" stroke="currentColor" strokeWidth="0.5" fill="none" opacity="0.4" />
            <ellipse cx="100" cy="100" rx="30" ry="85" stroke="currentColor" strokeWidth="0.5" fill="none" opacity="0.4" />
            <ellipse cx="100" cy="100" rx="45" ry="80" stroke="currentColor" strokeWidth="0.5" fill="none" opacity="0.4" />
            <ellipse cx="100" cy="100" rx="60" ry="75" stroke="currentColor" strokeWidth="0.5" fill="none" opacity="0.4" />
            <ellipse cx="100" cy="100" rx="75" ry="65" stroke="currentColor" strokeWidth="0.5" fill="none" opacity="0.4" />
            
            {}
            <g className="text-brand-500">
              {globeDots}
            </g>
            
            <circle cx="100" cy="100" r="85" stroke="currentColor" strokeWidth="0.8" fill="none" opacity="0.6" />
          </svg>
        </div>
        
        {}
        <div className="absolute w-[380px] h-[380px] animate-[spin_60s_linear_infinite] opacity-40 pointer-events-none">
          <div className="absolute top-10 left-1/4 w-2 h-2 rounded-full bg-brand-500 shadow-[0_0_10px_#4f46e5]" />
          <div className="absolute bottom-12 right-1/4 w-1.5 h-1.5 rounded-full bg-accent-purple shadow-[0_0_8px_#a855f7]" />
          <div className="absolute top-1/2 right-10 w-2.5 h-2.5 rounded-full bg-brand-400 shadow-[0_0_12px_#6366f1]" />
          <div className="absolute bottom-1/3 left-8 w-1.5 h-1.5 rounded-full bg-accent-pink shadow-[0_0_8px_#ec4899]" />
        </div>

        {}
        <div className="relative w-[210px] h-[410px] bg-slate-950 rounded-[36px] p-2 border-[5px] border-slate-900 shadow-2xl shadow-indigo-500/10 z-10 flex flex-col justify-between overflow-hidden animate-[float_4s_ease-in-out_infinite]">
          {}
          <div className="absolute top-3 left-1/2 -translate-x-1/2 w-16 h-3 bg-black rounded-full z-20" />
          
          {}
          <div className="flex-grow w-full rounded-[26px] overflow-hidden bg-gradient-to-b from-[#1e1b4b] to-[#020617] text-white relative flex flex-col p-4 border border-white/5 select-none font-sans justify-between">
            {}
            <div className="h-4 w-full flex justify-between items-center text-[7px] font-bold text-white/60">
              <span>{t('stepMockupTime')}</span>
              <div className="flex items-center gap-0.5">
                <span>{t('hero5gLabel')}</span>
                <div className="w-2.5 h-1 border border-white/40 rounded-3xs p-0.5 flex items-center">
                  <div className="h-full w-full bg-white rounded-3xs" />
                </div>
              </div>
            </div>

            {}
            <div className="flex justify-center items-center mt-2">
              <span className="text-lg font-black tracking-tight text-white">
                Alo<span className="text-accent-purple">Fly</span>
              </span>
            </div>

            {}
            <div className="flex flex-col items-center justify-center my-auto gap-4">
              <svg className="w-16 h-16 text-indigo-400 animate-[pulse_2.5s_infinite]" viewBox="0 0 64 64" fill="none">
                <rect x="12" y="8" width="40" height="48" rx="8" fill="url(#chipGrad)" stroke="#818cf8" strokeWidth="2"/>
                <rect x="20" y="24" width="24" height="24" rx="4" fill="#fbbf24" stroke="#d97706" strokeWidth="1.5"/>
                <line x1="28" y1="24" x2="28" y2="48" stroke="#d97706" strokeWidth="1.5"/>
                <line x1="36" y1="24" x2="36" y2="48" stroke="#d97706" strokeWidth="1.5"/>
                <line x1="20" y1="32" x2="44" y2="32" stroke="#d97706" strokeWidth="1.5"/>
                <line x1="20" y1="40" x2="44" y2="40" stroke="#d97706" strokeWidth="1.5"/>
                <defs>
                  <linearGradient id="chipGrad" x1="12" y1="8" x2="52" y2="56" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#312e81"/>
                    <stop offset="1" stopColor="#1e1b4b"/>
                  </linearGradient>
                </defs>
              </svg>

              {}
              <div className="bg-white/10 border border-white/10 px-3.5 py-2 rounded-2xl flex flex-col items-center gap-1 backdrop-blur-md w-full max-w-[150px]">
                <div className="flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-[9px] font-black tracking-wide text-white uppercase">{t('heroConnectedTo5g')}</span>
                </div>
                <div className="w-10 h-0.5 bg-white/20 rounded-full overflow-hidden">
                  <div className="h-full bg-brand-400 w-4/5 rounded-full" />
                </div>
                <span className="text-[6px] text-slate-400 font-bold uppercase tracking-widest leading-none">{t('heroFastSecureWorldwide')}</span>
              </div>
            </div>

            {}
            <div className="text-center text-[7px] text-white/30 font-semibold mb-1">
              {t('heroGlobalNetworkEsim')}
            </div>
          </div>
        </div>

        {}
        <div className="absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-white to-transparent pointer-events-none" />
      </div>

    </section>
  );
}
