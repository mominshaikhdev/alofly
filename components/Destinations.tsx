'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useLanguage } from '@/lib/context/LanguageContext';
import { DESTINATIONS, COUNTRY_LIST, getFlagUrl } from '@/lib/data/destinations';

export default function Destinations() {
  const [activeTab, setActiveTab] = useState<'popular' | 'regional'>('popular');
  const [filterQuery, setFilterQuery] = useState('');
  const [user, setUser] = useState<{ name: string; walletBalance: number } | null>(null);
  const { t } = useLanguage();
  
  
  const [selectedDest, setSelectedDest] = useState<{ name: string; flag: string } | null>(null);
  const [selectedPlanSize, setSelectedPlanSize] = useState<number>(10); 
  const [checkoutError, setCheckoutError] = useState<string>('');
  const [purchaseSuccess, setPurchaseSuccess] = useState<boolean>(false);
  const [purchasing, setPurchasing] = useState<boolean>(false);
  const router = useRouter();

  
  const fetchSession = async () => {
    try {
      const res = await fetch('/api/auth/session');
      const data = await res.json();
      if (data.user) {
        setUser(data.user);
      }
    } catch (e) {
      setUser(null);
    }
  };

  useEffect(() => {
    fetchSession();
  }, []);

  
  useEffect(() => {
    const handleSearchEvent = (e: Event) => {
      const customEvent = e as CustomEvent<string>;
      setFilterQuery(customEvent.detail);
    };

    window.addEventListener('destinationSearch', handleSearchEvent);
    return () => {
      window.removeEventListener('destinationSearch', handleSearchEvent);
    };
  }, []);

  const filteredDestinations = DESTINATIONS.filter(
    (dest) =>
      dest.type === activeTab &&
      dest.name.toLowerCase().includes(filterQuery.toLowerCase())
  );

  const filteredCountryList = COUNTRY_LIST.filter((country) =>
    country.name.toLowerCase().includes(filterQuery.toLowerCase())
  );

  
  const getPriceForSize = (size: number) => {
    if (size === 5) return 5.89;
    if (size === 10) return 8.99;
    return 12.99;
  };

  const handleCheckout = async () => {
    if (!selectedDest) return;
    
    if (!user) {
      router.push('/login');
      return;
    }

    const price = getPriceForSize(selectedPlanSize);
    if (user.walletBalance < price) {
      setCheckoutError(t('insufficientBalance'));
      return;
    }

    setPurchasing(true);
    setCheckoutError('');
    
    try {
      const res = await fetch('/api/esims', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          country: selectedDest.name,
          flag: selectedDest.flag,
          dataLimit: selectedPlanSize,
          price,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to complete purchase');
      }

      setPurchaseSuccess(true);
      setPurchasing(false);
      
      fetchSession();
    } catch (e: any) {
      setCheckoutError(e.message || 'Checkout failed');
      setPurchasing(false);
    }
  };

  const closeCheckout = () => {
    setSelectedDest(null);
    setCheckoutError('');
    setPurchaseSuccess(false);
    setSelectedPlanSize(10);
  };

  return (
    <section id="destinations-section" className="py-20 bg-slate-50/50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {}
        <div className="flex flex-col items-center text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-neutral-dark mb-4 tracking-tight">
            {t('pickDestTitle')}{' '}
            <span className="text-brand-600">{t('pickDestTitleHighlight')}</span>
          </h2>
          <p className="text-base sm:text-lg text-neutral-medium max-w-xl">
            {t('pickDestSub')}
          </p>
        </div>

        {}
        <div className="flex justify-center gap-3 mb-10 select-none">
          <button
            onClick={() => {
              setActiveTab('popular');
              setFilterQuery('');
            }}
            className={`px-6 py-3 rounded-full text-sm font-bold transition-all duration-200 ${
              activeTab === 'popular'
                ? 'bg-brand-600 text-white shadow-lg shadow-brand-500/20'
                : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-300'
            }`}
          >
            {t('tabPopular')}
          </button>
          <button
            onClick={() => {
              setActiveTab('regional');
              setFilterQuery('');
            }}
            className={`px-6 py-3 rounded-full text-sm font-bold transition-all duration-200 ${
              activeTab === 'regional'
                ? 'bg-brand-600 text-white shadow-lg shadow-brand-500/20'
                : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-300'
            }`}
          >
            {t('tabRegional')}
          </button>
        </div>

        {}
        {filterQuery && (
          <div className="flex justify-center mb-8">
            <div className="inline-flex items-center gap-2 bg-brand-50 border border-brand-200 px-4 py-2 rounded-full text-sm font-bold text-brand-700">
              <span>
                {t('showingResultsFor').replace('{query}', filterQuery)}
              </span>
              <button onClick={() => setFilterQuery('')} className="hover:text-brand-900 transition-colors ml-1.5">
                ✕
              </button>
            </div>
          </div>
        )}

        {}
        {filteredDestinations.length === 0 && filteredCountryList.length === 0 ? (
          <div className="py-12 animate-slide-in">
            <NoResults message={t('noDestFound')} />
          </div>
        ) : (
          <>
            {}
            {filteredDestinations.length > 0 && (
              <div className="mb-14 animate-fade-in">
                <div className="flex justify-between items-end mb-6">
                  <h3 className="text-xl sm:text-2xl font-bold text-neutral-dark">
                    {activeTab === 'popular' ? t('tabPopular') : t('tabRegional')}
                  </h3>
                  <LinkHelper label={t('showAllDest')} />
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
                  {filteredDestinations.map((dest) => (
                    <div
                      key={dest.name}
                      onClick={() => setSelectedDest({ name: dest.name, flag: dest.flag })}
                      className="group relative h-48 sm:h-56 rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer"
                    >
                      {}
                      <div
                        className="absolute inset-0 bg-cover bg-center group-hover:scale-110 transition-transform duration-500"
                        style={{ backgroundImage: `url(${dest.image})` }}
                      />
                      {}
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/20 to-transparent" />

                      {}
                      <div className="absolute inset-0 p-4 sm:p-5 flex flex-col justify-between items-start text-white">
                        {}
                        <div className="w-8 sm:w-10 h-8 sm:h-10 bg-white border border-white/20 rounded-full flex items-center justify-center overflow-hidden backdrop-blur-xs select-none shadow-xs relative">
                          <Image src={getFlagUrl(dest.name)} alt={dest.name} fill className="object-cover" sizes="40px" />
                        </div>

                        <div className="w-full flex justify-between items-end">
                          <div className="text-left rtl:text-right">
                            <h4 className="text-base sm:text-lg font-bold leading-tight drop-shadow-md">
                              {dest.name}
                            </h4>
                            <p className="text-[11px] sm:text-xs font-semibold text-slate-200 mt-0.5">
                              {t('fromPrice')} ${dest.price}
                            </p>
                          </div>
                          
                          {}
                          <div className="w-8 h-8 rounded-full bg-white text-brand-600 flex items-center justify-center scale-0 group-hover:scale-100 transition-all duration-300 shadow-md">
                            <svg className="w-4 h-4 transform rtl:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
                            </svg>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {}
            {filteredCountryList.length > 0 && (
              <div className="animate-fade-in">
                <div className="flex justify-between items-end mb-6">
                  <h3 className="text-xl sm:text-2xl font-bold text-neutral-dark">
                    {t('showAllCountries')}
                  </h3>
                  <LinkHelper label={t('showAllCountries')} />
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-2 sm:gap-4">
                  {filteredCountryList.map((country) => (
                    <div
                      key={country.name}
                      onClick={() => setSelectedDest({ name: country.name, flag: country.flag })}
                      className="bg-white border border-slate-100 p-2.5 sm:p-4 rounded-xl sm:rounded-2xl flex justify-between items-center shadow-xs hover:shadow-md hover:border-brand-200 transition-all duration-200 cursor-pointer group min-w-0"
                    >
                      <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-grow">
                        <div className="w-7 h-7 rounded-full overflow-hidden flex-shrink-0 bg-slate-100 flex items-center justify-center border border-slate-100 shadow-3xs select-none relative">
                          <Image src={getFlagUrl(country.name)} alt={country.name} fill className="object-cover" sizes="28px" />
                        </div>
                        <div className="text-left rtl:text-right min-w-0 flex-grow">
                          <h4 className="text-xs sm:text-base font-bold text-slate-800 leading-tight truncate max-w-[85px] sm:max-w-none">
                            {country.name}
                          </h4>
                          <p className="text-[9px] sm:text-xs text-slate-400 font-semibold mt-0.5 whitespace-nowrap">
                            {t('fromPriceDay', { price: country.price })}
                          </p>
                        </div>
                      </div>
                      <svg className="hidden sm:block w-4 h-4 text-slate-400 group-hover:text-brand-500 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-all flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        )}

      </div>

      {}
      {selectedDest && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs select-none">
          <div className="bg-white rounded-3xl p-6 sm:p-8 w-full max-w-md shadow-2xl relative border border-slate-100 animate-slide-in">
            
            {}
            <button
              onClick={closeCheckout}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 text-lg font-bold"
            >
              ✕
            </button>

            {!purchaseSuccess ? (
              <>
                {}
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0 bg-slate-100 flex items-center justify-center border border-slate-100 shadow-sm select-none relative">
                    <Image src={getFlagUrl(selectedDest.name)} alt={selectedDest.name} fill className="object-cover" sizes="40px" />
                  </div>
                  <div className="text-left rtl:text-right">
                    <h3 className="text-lg sm:text-xl font-extrabold text-slate-850">
                      {t('configureEsim').replace('{country}', selectedDest.name)}
                    </h3>
                    <p className="text-xs text-slate-400 font-bold mt-0.5">
                      {t('selectDataCapacity')}
                    </p>
                  </div>
                </div>

                {checkoutError && (
                  <div className="bg-red-50 border border-red-150 text-red-600 px-4 py-2.5 rounded-2xl text-xs font-bold mb-5 flex items-center gap-2">
                    <span>⚠️</span>
                    <span>{checkoutError}</span>
                  </div>
                )}

                {}
                <div className="flex flex-col gap-3 mb-6">
                  {[5, 10, 20].map((size) => {
                    const price = getPriceForSize(size);
                    const isSelected = selectedPlanSize === size;
                    return (
                      <div
                        key={size}
                        onClick={() => setSelectedPlanSize(size)}
                        className={`p-3.5 border-2 rounded-2xl flex justify-between items-center cursor-pointer transition-all ${
                          isSelected ? 'border-brand-500 bg-brand-50/20' : 'border-slate-100 hover:border-slate-200'
                        }`}
                      >
                        <span className="text-sm font-bold text-slate-800">
                          {size} {t('gbPlan30Days')}
                        </span>
                        <span className="text-sm font-extrabold text-brand-600">${price.toFixed(2)}</span>
                      </div>
                    );
                  })}
                </div>

                {}
                <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 flex justify-between items-center text-xs font-bold mb-6 text-slate-500">
                  <span>{t('walletBalance')}:</span>
                  <span className={user ? 'text-slate-800 font-black' : 'text-slate-400'}>
                    {user ? `$${user.walletBalance.toFixed(2)}` : t('notSignedIn')}
                  </span>
                </div>

                {}
                {user ? (
                  <button
                    onClick={handleCheckout}
                    disabled={purchasing}
                    className="w-full py-4 bg-gradient-to-r from-brand-600 to-accent-purple text-white font-extrabold rounded-2xl shadow-lg shadow-brand-500/20 flex items-center justify-center gap-2 text-sm hover:scale-[1.01] transition-transform"
                  >
                    {purchasing ? (
                      <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <span>
                        {t('confirmPurchase').replace('{price}', getPriceForSize(selectedPlanSize).toFixed(2))}
                      </span>
                    )}
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      closeCheckout();
                      router.push('/login');
                    }}
                    className="w-full py-4 bg-brand-600 text-white font-extrabold rounded-2xl shadow-md text-sm hover:bg-brand-700 transition-colors flex items-center justify-center gap-2"
                  >
                    <span>🔑 {t('navSignIn')}</span>
                  </button>
                )}
              </>
            ) : (
              
              <div className="flex flex-col items-center gap-6 py-6 text-center">
                <div className="w-16 h-16 rounded-full bg-green-50 border border-green-100 text-green-500 flex items-center justify-center text-3xl shadow-inner animate-bounce">
                  🎉
                </div>
                <div>
                  <h3 className="text-xl font-extrabold text-slate-850 mb-2">
                    {t('purchaseSuccess')}
                  </h3>
                  <p className="text-xs text-slate-400 font-bold leading-relaxed max-w-xs">
                    {t('purchaseSuccessDesc').replace('{country}', selectedDest.name)}
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 w-full mt-2">
                  <button
                    onClick={closeCheckout}
                    className="flex-grow py-3 border border-slate-200 text-slate-600 font-bold rounded-xl text-xs hover:bg-slate-50 transition-colors"
                  >
                    {t('stayOnStore')}
                  </button>
                  <button
                    onClick={() => {
                      closeCheckout();
                      router.push('/dashboard/esims');
                    }}
                    className="flex-grow py-3 bg-brand-600 text-white font-bold rounded-xl text-xs shadow-md hover:bg-brand-700 transition-colors"
                  >
                    {t('navDashboard')}
                  </button>
                </div>
              </div>
            )}

          </div>
        </div>
      )}
    </section>
  );
}

function LinkHelper({ label }: { label: string }) {
  return (
    <a href="#" className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-brand-600 hover:text-brand-700 transition-colors">
      <span>{label}</span>
      <svg className="w-4 h-4 transform rtl:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
      </svg>
    </a>
  );
}

function NoResults({ message }: { message: string }) {
  return (
    <div className="w-full text-center py-12 bg-white rounded-3xl border border-slate-100 shadow-xs">
      <p className="text-slate-500 font-semibold">{message}</p>
    </div>
  );
}
