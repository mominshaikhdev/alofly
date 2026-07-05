'use client';

import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Destinations from '@/components/Destinations';
import Steps from '@/components/Steps';
import WhyChooseUs from '@/components/WhyChooseUs';
import Benefits from '@/components/Benefits';
import Reviews from '@/components/Reviews';
import Blog from '@/components/Blog';
import FAQ from '@/components/FAQ';
import AppDownload from '@/components/AppDownload';
import Footer from '@/components/Footer';
import { useLanguage } from '@/lib/context/LanguageContext';

export default function Home() {
  const { t } = useLanguage();
  return (
    <div className="flex flex-col min-h-screen">
      {}
      <Header />

      <main className="flex-grow">
        {}
        <section id="hero">
          <Hero />
        </section>

        {}
        <section className="py-10 bg-white border-y border-slate-100 select-none overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="text-[10px] sm:text-xs font-bold text-center text-slate-400 uppercase tracking-widest mb-6">
              {t('trustBarTitle')}
            </p>
            
            {}
            <div className="relative w-full overflow-hidden">
              {}
              <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
              <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />
              
              <div className="flex gap-16 items-center w-max animate-marquee py-2 opacity-35 filter grayscale hover:opacity-75 transition-opacity duration-300">
                {}
                <div className="flex gap-16 items-center shrink-0">
                  <span className="text-xl sm:text-2xl font-black tracking-tighter text-slate-800">lonely planet</span>
                  <span className="text-2xl sm:text-3xl font-black tracking-tight text-slate-800">Telefónica</span>
                  <span className="text-xl sm:text-2xl font-black text-slate-850">techradar</span>
                  <span className="text-2xl sm:text-3xl font-bold tracking-tighter text-slate-900">AT&T</span>
                  <span className="text-2xl sm:text-3xl font-black text-slate-950">T</span>
                </div>
                {}
                <div className="flex gap-16 items-center shrink-0">
                  <span className="text-xl sm:text-2xl font-black tracking-tighter text-slate-800">lonely planet</span>
                  <span className="text-2xl sm:text-3xl font-black tracking-tight text-slate-800">Telefónica</span>
                  <span className="text-xl sm:text-2xl font-black text-slate-850">techradar</span>
                  <span className="text-2xl sm:text-3xl font-bold tracking-tighter text-slate-900">AT&T</span>
                  <span className="text-2xl sm:text-3xl font-black text-slate-950">T</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {}
        <Destinations />

        {}
        <section id="how-it-works">
          <Steps />
        </section>

        {}
        <WhyChooseUs />

        {}
        <section id="about">
          <Benefits />
        </section>

        {}
        <Reviews />

        {}
        <section id="blog-section">
          <Blog />
        </section>

        {}
        <section id="faq-section">
          <FAQ />
        </section>

        {}
        <AppDownload />
      </main>

      {}
      <Footer />
    </div>
  );
}
