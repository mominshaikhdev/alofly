'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useLanguage } from '@/lib/context/LanguageContext';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);
  const pathname = usePathname();
  const { t, language, setLanguage } = useLanguage();
  const router = useRouter();

  useEffect(() => {
    const fetchSession = async () => {
      try {
        const res = await fetch('/api/auth/session');
        const data = await res.json();
        if (data.user) {
          setUser(data.user);
        }
      } catch (e) {}
    };
    fetchSession();
  }, []);

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      router.push('/');
      router.refresh();
    } catch (e) {
      console.error(e);
    }
  };

  const menuItems = [
    { name: t('dashOverview'), href: '/dashboard', icon: '📊' },
    { name: t('dashMyEsims'), href: '/dashboard/esims', icon: '📱' },
    { name: t('dashWallet'), href: '/dashboard/wallet', icon: '💳' },
    { name: t('profileSidebar'), href: '/dashboard/profile', icon: '👤' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row select-none">
      
      {}
      <header className="md:hidden w-full bg-white border-b border-slate-200 px-4 py-4 flex justify-between items-center z-30 sticky top-0">
        <Link href="/" className="flex items-center gap-1">
          <span className="text-xl font-extrabold tracking-tight text-brand-600 font-sans">
            Alo<span className="text-accent-purple">Fly</span>
          </span>
        </Link>
        
        <button
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="p-2 border border-slate-200 rounded-xl bg-slate-50 text-slate-700"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
          </svg>
        </button>
      </header>

      {}
      <aside className={`fixed inset-y-0 left-0 rtl:left-auto rtl:right-0 z-40 w-64 bg-white border-r rtl:border-r-0 rtl:border-l border-slate-200 transform transition-transform duration-300 md:translate-x-0 md:static flex flex-col justify-between ${
        isSidebarOpen 
          ? 'translate-x-0' 
          : '-translate-x-full rtl:translate-x-full rtl:md:translate-x-0'
      }`}>
        <div className="flex flex-col flex-1">
          {}
          <div className="h-20 flex items-center px-6 border-b border-slate-100 justify-between">
            <Link href="/" className="flex items-center gap-1">
              <span className="text-2xl font-extrabold tracking-tight text-brand-600 font-sans">
                Alo<span className="text-accent-purple">Fly</span>
              </span>
            </Link>
            
            <button
              onClick={() => setIsSidebarOpen(false)}
              className="md:hidden text-slate-400 hover:text-slate-600"
            >
              ✕
            </button>
          </div>

          {}
          <div className="p-6 border-b border-slate-100 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-brand-100 text-brand-700 font-extrabold flex items-center justify-center text-sm uppercase flex-shrink-0">
              {user?.name ? user.name[0] : '👤'}
            </div>
            <div className="overflow-hidden text-left rtl:text-right">
              <h4 className="text-sm font-bold text-slate-800 leading-tight truncate">{user?.name || 'AloFly'}</h4>
              <p className="text-xs text-slate-400 font-semibold truncate mt-0.5">{user?.email || ''}</p>
            </div>
          </div>

          {}
          <nav className="p-4 flex flex-col gap-1">
            {menuItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsSidebarOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all ${
                    isActive
                      ? 'bg-brand-50 text-brand-700'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-800'
                  }`}
                >
                  <span className="w-5 flex-shrink-0 flex justify-center text-base">{item.icon}</span>
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {}
        <div className="p-4 border-t border-slate-100 flex flex-col gap-1.5">
          {}
          <div
            onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')}
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-50 cursor-pointer select-none"
          >
            <span>🌐</span>
            <span>{language === 'en' ? 'AR' : 'EN'}</span>
          </div>

          <Link
            href="/"
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-50 hover:text-slate-800"
          >
            <span>🏠</span>
            <span>{t('dashBackToHome')}</span>
          </Link>
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold text-red-500 hover:bg-red-50 text-left rtl:text-right w-full"
          >
            <span>🚪</span>
            <span>{t('navSignOut')}</span>
          </button>
        </div>
      </aside>

      {}
      {isSidebarOpen && (
        <div
          onClick={() => setIsSidebarOpen(false)}
          className="fixed inset-0 z-30 bg-slate-900/40 backdrop-blur-xs md:hidden"
        />
      )}

      {}
      <main className="flex-grow p-4 sm:p-6 lg:p-8 overflow-y-auto">
        <div className="max-w-5xl mx-auto">
          {children}
        </div>
      </main>

    </div>
  );
}
