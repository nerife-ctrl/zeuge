'use client';

import React, { useEffect, useState, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import dynamic from 'next/dynamic';
import { useCartStore } from '@/store/cartStore';
import { useWishlistStore } from '@/store/wishlistStore';
import { getUserRole } from '@/actions/auth';
import CurrencySelector from '@/components/currency/CurrencySelector';
import SearchModal from '@/components/search/SearchModal';

const LoginModal = dynamic(() => import('@/components/auth/LoginModal'), { ssr: false });
const CartDrawer = dynamic(() => import('@/components/cart/CartDrawer'), { ssr: false });
const WishlistDrawer = dynamic(() => import('@/components/wishlist/WishlistDrawer'), { ssr: false });
const MobileBottomNav = dynamic(() => import('@/components/layout/MobileBottomNav'), { ssr: false });
const MobileSidebar = dynamic(() => import('@/components/layout/MobileSidebar'), { ssr: false });

const MAIN_NAV_ITEMS = [
  { label: 'STARTSEITE', href: '/' },
  { label: 'VERSAND', href: '/versand' },
  { label: 'IMPRESSUM', href: '/impressum' },
  { label: 'KONTAKT', href: '/contact' },
];

type HeaderProps = {
  announcement?: string;
  logoImage?: string;
  headerLogoHeight?: string;
  mobileLogoHeight?: string;
  menuLinks?: Array<{ label: string; url: string }>;
  topBarLinks?: Array<{ label: string; icon: string; url: string }>;
  loginText?: string;
  myAccountText?: string;
  adminDashboardText?: string;
  topBarBgColor?: string;
  topBarTextColor?: string;
  categories?: Array<{ id: string; name: string; slug: string | null; parentId?: string | null }>;
  searchBorderColor?: string;
  searchPlaceholder?: string;
  searchBtnText?: string;
  searchBtnBgColor?: string;
  searchBtnTextColor?: string;
  showNew?: boolean;
  showHot?: boolean;
  showSale?: boolean;
  mobileAboutTitle?: string;
  mobileAboutDesc?: string;
  mobileMenuLinks?: Array<{ label: string; url: string }>;
  mobileContactAddress?: string;
  mobileContactPhone?: string;
  mobileContactEmail?: string;
  mobileContactWebsite?: string;
  mobileHeaderBorderColor?: string;
  allCategoriesBgColor?: string;
  allCategoriesTextColor?: string;
  userRole?: 'ADMIN' | 'CUSTOMER' | null;
};

export default function Header({
  logoImage = '/logo-werkzeuge-rasenmaher.png',
  menuLinks = [],
  categories = [],
  mobileAboutTitle = 'WERKZEUGE RASENMAHER',
  mobileAboutDesc = 'Ihr Fachhändler für Rasenmäher, Mähroboter, Gartengeräte und Profi-Werkzeuge.',
  mobileMenuLinks = [],
  mobileContactAddress = '',
  mobileContactPhone = '',
  mobileContactEmail = '',
  mobileContactWebsite = '',
  userRole = null,
}: HeaderProps) {
  const pathname = usePathname();
  const isHome = pathname === '/';

  const [mounted, setMounted] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [actualUserRole, setActualUserRole] = useState<'ADMIN' | 'CUSTOMER' | null>(userRole);

  const cartStore = useCartStore();
  const wishlistStore = useWishlistStore();
  const cartItems = cartStore.getTotalItems();

  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const [isCategoryDropdownOpen, setIsCategoryDropdownOpen] = useState(false);

  const categoryDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
    getUserRole().then((role) => {
      setActualUserRole(role as 'ADMIN' | 'CUSTOMER' | null);
    });

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close category dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (categoryDropdownRef.current && !categoryDropdownRef.current.contains(event.target as Node)) {
        setIsCategoryDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Header position:
  // On Homepage: absolute top-0 over Hero (or fixed on scroll with subtle backdrop)
  // On Internal pages: sticky top-0
  const headerContainerClass = isHome
    ? isScrolled
      ? 'fixed top-0 left-0 right-0 z-50 bg-[#0B131E]/95 backdrop-blur-md shadow-2xl border-b border-white/10 transition-all duration-300 py-2.5 text-white'
      : 'absolute top-0 left-0 right-0 z-50 bg-transparent border-b border-transparent transition-all duration-300 py-4 sm:py-5 text-white'
    : 'sticky top-0 left-0 right-0 z-50 bg-[#0B131E] border-b border-stone-800 shadow-xl transition-all duration-300 py-3 text-white';

  return (
    <>
      <header className={headerContainerClass}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="flex items-center justify-between gap-4 md:gap-8">
            {/* 1. Left: Brand Logo (WERKZEUGE RASENMAHER) */}
            <div className="flex-shrink-0 flex items-center">
              <Link href="/" className="flex items-center group gap-3">
                <div className="relative h-11 sm:h-13 w-auto flex items-center">
                  <Image
                    src={logoImage || '/logo-werkzeuge-rasenmaher.png'}
                    alt="WERKZEUGE RASENMAHER"
                    width={220}
                    height={60}
                    className="h-10 sm:h-12 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                    priority
                  />
                </div>
              </Link>
            </div>

            {/* 2. Right: Capsule Navigation Bar (Matching Capture media_1795856459966_d8be87b8.png) */}
            <div className="flex items-center gap-3">
              {/* Main Pill Capsule Container */}
              <div className="rounded-full bg-[#182535]/80 hover:bg-[#182535]/95 border border-white/10 backdrop-blur-xl px-4 sm:px-6 py-2 sm:py-2.5 flex items-center gap-4 sm:gap-6 shadow-xl transition-all duration-300">
                {/* Desktop Nav Links (STARTSEITE, VERSAND, IMPRESSUM, KONTAKT) with mustard zoom effect */}
                <nav className="hidden md:flex items-center space-x-5 lg:space-x-7 text-xs sm:text-sm">
                  {MAIN_NAV_ITEMS.map((item) => {
                    const isActive = item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
                    return (
                      <Link
                        key={item.label}
                        href={item.href}
                        className={`inline-block py-1 tracking-wider uppercase transition-all duration-200 ease-out transform hover:scale-110 active:scale-95 hover:text-[#F59E0B] cursor-pointer select-none ${isActive
                            ? 'text-white font-bold drop-shadow-xs'
                            : 'text-stone-300 font-semibold hover:text-[#F59E0B]'
                          }`}
                      >
                        {item.label}
                      </Link>
                    );
                  })}
                </nav>

                {/* Vertical Divider on Desktop */}
                <div className="hidden md:block w-px h-5 bg-white/15" />

                {/* Action Icons inside the Capsule */}
                <div className="flex items-center space-x-2 sm:space-x-3">
                  {/* Category Grid Flyout Button (4 diamonds / squares matching capture) */}
                  <div className="relative" ref={categoryDropdownRef}>
                    <button
                      type="button"
                      onClick={() => setIsCategoryDropdownOpen(!isCategoryDropdownOpen)}
                      aria-label="Kategorien anzeigen"
                      className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#0F1B2A] hover:bg-[#1A2E44] border border-white/15 text-white flex items-center justify-center transition shadow-sm cursor-pointer select-none"
                      title="Kategorien"
                    >
                      <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="currentColor">
                        <rect x="3" y="3" width="7" height="7" rx="1.5" />
                        <rect x="14" y="3" width="7" height="7" rx="1.5" />
                        <rect x="3" y="14" width="7" height="7" rx="1.5" />
                        <rect x="14" y="14" width="7" height="7" rx="1.5" />
                      </svg>
                    </button>

                    {/* Category Mega-Menu Dropdown (3 Horizontal Columns) */}
                    {isCategoryDropdownOpen && (
                      <div className="absolute right-0 mt-3 w-[calc(100vw-2rem)] sm:w-[760px] bg-[#0B131E]/95 backdrop-blur-xl border border-white/15 rounded-2xl shadow-2xl p-5 z-50 text-white animate-in fade-in zoom-in-95 duration-150">
                        <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/10">
                          <span className="text-xs font-bold uppercase tracking-wider text-stone-300">
                            Kategorien entdecken
                          </span>
                          <Link
                            href="/shop"
                            onClick={() => setIsCategoryDropdownOpen(false)}
                            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 hover:bg-[#F4A51C] text-xs font-bold text-white hover:text-stone-950 transition"
                          >
                            <span>Alle Produkte</span>
                            <span>→</span>
                          </Link>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                          {/* Column 1: Rasen & Garten */}
                          <div className="space-y-1">
                            <div className="px-2.5 pb-1.5 text-[11px] uppercase font-extrabold tracking-wider text-[#F4A51C] border-b border-white/10 mb-1.5">
                              Rasen &amp; Garten
                            </div>
                            <Link
                              href="/product-category/rasenmaeher"
                              onClick={() => setIsCategoryDropdownOpen(false)}
                              className="flex items-center justify-between px-2.5 py-1.5 rounded-lg hover:bg-white/10 text-xs font-semibold text-stone-200 hover:text-[#F4A51C] transition"
                            >
                              <span>Rasenmäher</span>
                              <span className="text-[9px] bg-[#F4A51C]/20 text-[#F4A51C] px-1.5 py-0.5 rounded font-black">TOP</span>
                            </Link>
                            <Link
                              href="/product-category/maehroboter"
                              onClick={() => setIsCategoryDropdownOpen(false)}
                              className="flex items-center px-2.5 py-1.5 rounded-lg hover:bg-white/10 text-xs font-semibold text-stone-200 hover:text-[#F4A51C] transition"
                            >
                              <span>Mähroboter</span>
                            </Link>
                            <Link
                              href="/product-category/rasentraktoren"
                              onClick={() => setIsCategoryDropdownOpen(false)}
                              className="flex items-center px-2.5 py-1.5 rounded-lg hover:bg-white/10 text-xs font-semibold text-stone-200 hover:text-[#F4A51C] transition"
                            >
                              <span>Rasentraktoren</span>
                            </Link>
                            <Link
                              href="/product-category/akku-rasenmaeher"
                              onClick={() => setIsCategoryDropdownOpen(false)}
                              className="flex items-center px-2.5 py-1.5 rounded-lg hover:bg-white/10 text-xs font-semibold text-stone-200 hover:text-[#F4A51C] transition"
                            >
                              <span>Akku-Rasenmäher</span>
                            </Link>
                            <Link
                              href="/product-category/benzin-rasenmaeher"
                              onClick={() => setIsCategoryDropdownOpen(false)}
                              className="flex items-center px-2.5 py-1.5 rounded-lg hover:bg-white/10 text-xs font-semibold text-stone-200 hover:text-[#F4A51C] transition"
                            >
                              <span>Benzin-Rasenmäher</span>
                            </Link>
                          </div>

                          {/* Column 2: Strom & Energie */}
                          <div className="space-y-1">
                            <div className="px-2.5 pb-1.5 text-[11px] uppercase font-extrabold tracking-wider text-[#F4A51C] border-b border-white/10 mb-1.5">
                              Strom &amp; Energie
                            </div>
                            <Link
                              href="/product-category/stromerzeuger"
                              onClick={() => setIsCategoryDropdownOpen(false)}
                              className="flex items-center px-2.5 py-1.5 rounded-lg hover:bg-white/10 text-xs font-semibold text-stone-200 hover:text-[#F4A51C] transition"
                            >
                              <span>Stromerzeuger</span>
                            </Link>
                            <Link
                              href="/product-category/inverter-generator"
                              onClick={() => setIsCategoryDropdownOpen(false)}
                              className="flex items-center px-2.5 py-1.5 rounded-lg hover:bg-white/10 text-xs font-semibold text-stone-200 hover:text-[#F4A51C] transition"
                            >
                              <span>Inverter-Generator</span>
                            </Link>
                            <Link
                              href="/product-category/diesel-generator"
                              onClick={() => setIsCategoryDropdownOpen(false)}
                              className="flex items-center px-2.5 py-1.5 rounded-lg hover:bg-white/10 text-xs font-semibold text-stone-200 hover:text-[#F4A51C] transition"
                            >
                              <span>Diesel-Generator</span>
                            </Link>
                            <Link
                              href="/product-category/notstromaggregat"
                              onClick={() => setIsCategoryDropdownOpen(false)}
                              className="flex items-center px-2.5 py-1.5 rounded-lg hover:bg-white/10 text-xs font-semibold text-stone-200 hover:text-[#F4A51C] transition"
                            >
                              <span>Notstromaggregat</span>
                            </Link>
                          </div>

                          {/* Column 3: Forst, Pool & Transport */}
                          <div className="space-y-1">
                            <div className="px-2.5 pb-1.5 text-[11px] uppercase font-extrabold tracking-wider text-[#F4A51C] border-b border-white/10 mb-1.5 whitespace-nowrap">
                              Forst, Pool &amp; Transport
                            </div>
                            <Link
                              href="/product-category/kettensaege-rasentrimmer"
                              onClick={() => setIsCategoryDropdownOpen(false)}
                              className="flex items-center px-2.5 py-1.5 rounded-lg hover:bg-white/10 text-xs font-semibold text-stone-200 hover:text-[#F4A51C] transition"
                            >
                              <span>Kettensäge &amp; Rasentrimmer</span>
                            </Link>
                            <Link
                              href="/product-category/poolroboter"
                              onClick={() => setIsCategoryDropdownOpen(false)}
                              className="flex items-center px-2.5 py-1.5 rounded-lg hover:bg-white/10 text-xs font-semibold text-stone-200 hover:text-[#F4A51C] transition"
                            >
                              <span>Poolroboter</span>
                            </Link>
                            <Link
                              href="/product-category/schneefraesen"
                              onClick={() => setIsCategoryDropdownOpen(false)}
                              className="flex items-center px-2.5 py-1.5 rounded-lg hover:bg-white/10 text-xs font-semibold text-stone-200 hover:text-[#F4A51C] transition"
                            >
                              <span>Schneefräsen</span>
                            </Link>
                            <Link
                              href="/product-category/hochlader"
                              onClick={() => setIsCategoryDropdownOpen(false)}
                              className="flex items-center px-2.5 py-1.5 rounded-lg hover:bg-white/10 text-xs font-semibold text-stone-200 hover:text-[#F4A51C] transition"
                            >
                              <span>Hochlader</span>
                            </Link>
                            <Link
                              href="/product-category/zubehoer"
                              onClick={() => setIsCategoryDropdownOpen(false)}
                              className="flex items-center px-2.5 py-1.5 rounded-lg hover:bg-white/10 text-xs font-semibold text-stone-200 hover:text-[#F4A51C] transition"
                            >
                              <span>Zubehör</span>
                            </Link>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Order Tracking Icon (Sendungsverfolgung) */}
                  <Link
                    href="/order-tracking"
                    aria-label="Sendungsverfolgung"
                    title="Sendungsverfolgung"
                    className="w-8 h-8 sm:w-9 sm:h-9 rounded-full hover:bg-white/10 text-stone-300 hover:text-[#F4A51C] flex items-center justify-center transition cursor-pointer"
                  >
                    <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0zM13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1"
                      />
                    </svg>
                  </Link>

                  {/* Search Icon (Magnifying Glass - Triggers SearchModal) */}
                  <button
                    type="button"
                    onClick={() => setIsSearchModalOpen(true)}
                    aria-label="Recherche"
                    className="w-8 h-8 sm:w-9 sm:h-9 rounded-full hover:bg-white/10 text-stone-300 hover:text-white flex items-center justify-center transition cursor-pointer"
                    title="Recherche"
                  >
                    <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                      />
                    </svg>
                  </button>

                  {/* Shopping Bag Icon with Handles (Matching Capture 🛍️) */}
                  <button
                    type="button"
                    onClick={() => cartStore.setIsOpen(true)}
                    aria-label="Panier"
                    className="relative w-8 h-8 sm:w-9 sm:h-9 rounded-full hover:bg-white/10 text-stone-300 hover:text-white flex items-center justify-center transition cursor-pointer"
                    title="Panier"
                  >
                    <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.8}
                        d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                      />
                    </svg>
                    {mounted && cartItems > 0 && (
                      <span className="absolute -top-1 -right-1 bg-[#F59E0B] text-stone-950 text-[10px] font-black w-4 h-4 rounded-full flex items-center justify-center shadow-md animate-pulse">
                        {cartItems}
                      </span>
                    )}
                  </button>

                  {/* Multi-Currency Selector (EUR, DKK, HUF/Forint, SEK, CHF) */}
                  <div className="pl-1">
                    <CurrencySelector />
                  </div>
                </div>
              </div>

              {/* Mobile Hamburger Menu Button */}
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                aria-label="Menu"
                className="md:hidden w-10 h-10 rounded-full bg-[#182535]/80 border border-white/10 flex items-center justify-center text-white transition cursor-pointer"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Modern Search Modal matching capture media_1795856508092_f95bc268.jpg */}
      <SearchModal
        isOpen={isSearchModalOpen}
        onClose={() => setIsSearchModalOpen(false)}
      />

      {/* Global Modals & Drawers */}
      <LoginModal isOpen={isLoginModalOpen} onClose={() => setIsLoginModalOpen(false)} />
      <CartDrawer isOpen={cartStore.isOpen} onClose={() => cartStore.setIsOpen(false)} />
      <WishlistDrawer isOpen={wishlistStore.isOpen} onClose={() => wishlistStore.setIsOpen(false)} />

      <MobileBottomNav
        onSearchClick={() => setIsSearchModalOpen(true)}
        onLoginClick={() => setIsLoginModalOpen(true)}
        userRole={actualUserRole}
        onCartClick={() => cartStore.setIsOpen(true)}
      />

      <MobileSidebar
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        logoImage={logoImage}
        aboutTitle={mobileAboutTitle}
        aboutDesc={mobileAboutDesc}
        menuLinks={menuLinks && menuLinks.length > 0 ? menuLinks : mobileMenuLinks}
        contactAddress={mobileContactAddress}
        contactPhone={mobileContactPhone}
        contactEmail={mobileContactEmail}
        contactWebsite={mobileContactWebsite}
        categories={categories}
      />
    </>
  );
}
