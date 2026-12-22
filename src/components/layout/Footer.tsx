"use client";
import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import NewsletterFooterForm from './NewsletterFooterForm';

type FooterProps = {
  supportPhone?: string;
  supportEmail?: string;
  footerBgColor?: string;
  footerTextColor?: string;
  footerHeadingColor?: string;
  footerAddress1?: string;
  footerAddress2?: string;
  footerLocationsTitle?: string;
  footerNewsletterTitle?: string;
  footerNewsletterText?: string;
  footerNewsletterPlaceholder?: string;
  footerCallUsText?: string;
  footerCopyright?: string;
  footerSocialFacebook?: string;
  footerSocialTwitter?: string;
  footerSocialInstagram?: string;
  footerSocialLinkedin?: string;
  footerColumns?: Array<{ title: string; links: Array<{ label: string; url: string }> }>;
  categories?: Array<{ id: string; name: string; slug: string | null }>;
  footerLogoImage?: string;
  footerDescription?: string;
  footerShowAddress?: boolean;
  footerShowEmail?: boolean;
  footerShowPhone?: boolean;
  footerPaymentAmex?: boolean;
  footerPaymentApplePay?: boolean;
  footerPaymentGooglePay?: boolean;
  footerPaymentMastercard?: boolean;
  footerPaymentVisa?: boolean;
  footerPaymentOpay?: boolean;
  contactSlug?: string;
};

const LEGAL_LINKS = [
  { label: 'AGB', url: '/agb' },
  { label: 'Über uns', url: '/ueber-uns' },
  { label: 'Impressum', url: '/impressum' },
  { label: 'Streitbeilegung', url: '/streitbeilegung' },
  { label: 'Widerrufsbelehrung', url: '/widerrufsbelehrung' },
  { label: 'Zahlungsarten', url: '/zahlungsarten' },
  { label: 'Rückgabe und Rückerstattung', url: '/rueckgabe-und-rueckerstattung' },
  { label: 'Versandpolitik', url: '/versandpolitik' },
  { label: 'Datenschutzerklärung', url: '/datenschutzerklaerung' },
  { label: 'Cookies Richtlinie', url: '/cookies-richtlinie' },
];

const CATEGORY_LINKS = [
  { label: 'Stromerzeuger', url: '/shop?category=stromerzeuger' },
  { label: 'Rasentraktoren', url: '/shop?category=rasentraktoren' },
  { label: 'Rasenmäher', url: '/shop?category=rasenmaeher' },
  { label: 'Benzin Mulchmäher', url: '/shop?category=benzin-mulchmaeher' },
  { label: 'Mähroboter', url: '/shop?category=maehroboter' },
  { label: 'Kettensäge & Rasentrimmer', url: '/shop?category=kettensaege-rasentrimmer' },
  { label: 'Zubehör', url: '/shop?category=zubehoer' },
  { label: 'Zubehör für Gartengeräte', url: '/shop?category=zubehoer-fuer-gartengeraete' },
  { label: 'Poolroboter', url: '/shop?category=poolroboter' },
  { label: 'Hochlader', url: '/shop?category=hochlader' },
];

export default function Footer({
  supportEmail = 'info@rasenmaherwerkzeuge.de',
  footerBgColor = '#0B131E',
  footerTextColor = '#ffffff',
  footerHeadingColor = '#ffffff',
  footerLogoImage = '/logo-werkzeuge-rasenmaher.png',
  contactSlug = 'contact',
}: FooterProps) {
  const [openSection, setOpenSection] = useState<string | null>(null);

  const toggleSection = (id: string) => {
    setOpenSection((prev) => (prev === id ? null : id));
  };

  const customerLinks = [
    { label: 'Shop', url: '/shop' },
    { label: 'Warenkorb', url: '/cart' },
    { label: 'Checkout', url: '/checkout' },
    { label: 'Mein Konto', url: '/account' },
    { label: 'Sendungsverfolgung', url: '/order-tracking' },
    { label: 'Garantie', url: '/garantie' },
    { label: 'HGF', url: '/hgf' },
    { label: 'Kontaktieren Sie uns', url: `/${contactSlug}` },
  ];

  const displayEmail =
    supportEmail && !supportEmail.includes('lenhaecarvao') && !supportEmail.includes('example.com')
      ? supportEmail
      : 'info@rasenmaherwerkzeuge.de';

  return (
    <footer
      className="font-sans pt-12 sm:pt-16 pb-28 lg:pb-10 relative border-t border-slate-800"
      style={{ backgroundColor: footerBgColor, color: footerTextColor }}
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 w-full">
        {/* Top 5-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-10 mb-12">
          {/* Column 1: Logo, About, Address & Email */}
          <div className="lg:col-span-1 space-y-4">
            <div className="flex items-center">
              <Image
                src={
                  footerLogoImage && footerLogoImage !== '/logo.png' && footerLogoImage !== '/logo.jpg'
                    ? footerLogoImage
                    : '/logo-werkzeuge-rasenmaher.png'
                }
                alt="WERKZEUGE RASENMAHER"
                width={220}
                height={54}
                className="max-h-12 w-auto object-contain"
              />
            </div>

            <p className="text-xs sm:text-sm text-stone-200 leading-relaxed">
              Hochwertige Produkte: Wir wählen unsere Lieferanten sorgfältig aus, um Ihnen zuverlässige und langlebige Geräte zu garantieren.
            </p>

            <p className="text-xs sm:text-sm text-stone-200 leading-relaxed">
              Kundendienst: Unser Team steht Ihnen jederzeit zur Verfügung, um Ihre Fragen zu beantworten und Sie bei der Auswahl des richtigen Produkts zu unterstützen.
            </p>

            <div className="space-y-1 text-xs sm:text-sm text-stone-200 pt-2">
              <p>Melchior-Huber-Str. 25</p>
              <p>85652 Pliening</p>
              <p className="font-bold text-white">Deutschland</p>
              <p className="pt-2">
                <span className="font-bold text-white">Email: </span>
                <a
                  href={`mailto:${displayEmail}`}
                  className="underline hover:text-[#F4A51C] transition"
                >
                  {displayEmail}
                </a>
              </p>
            </div>
          </div>

          {/* Column 2: Rechtliche Links */}
          <div className="lg:col-span-1 border-t border-slate-800 pt-4 md:border-none md:pt-0">
            <button
              type="button"
              onClick={() => toggleSection('legal')}
              className="w-full flex md:hidden items-center justify-between font-bold text-sm sm:text-base mb-2 cursor-pointer"
              style={{ color: footerHeadingColor }}
            >
              <span>Rechtliche Links</span>
              <svg
                className={`w-4 h-4 transition-transform ${openSection === 'legal' ? 'rotate-180' : ''}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            <h3 className="hidden md:block font-bold text-base mb-5" style={{ color: footerHeadingColor }}>
              Rechtliche Links
            </h3>
            <ul className={`space-y-2.5 text-xs sm:text-sm text-stone-200 ${openSection === 'legal' ? 'block pb-3' : 'hidden md:block'}`}>
              {LEGAL_LINKS.map((link) => (
                <li key={link.url}>
                  <Link href={link.url} className="hover:text-[#F4A51C] transition">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Kunde */}
          <div className="lg:col-span-1 border-t border-slate-800 pt-4 md:border-none md:pt-0">
            <button
              type="button"
              onClick={() => toggleSection('customer')}
              className="w-full flex md:hidden items-center justify-between font-bold text-sm sm:text-base mb-2 cursor-pointer"
              style={{ color: footerHeadingColor }}
            >
              <span>Kunde</span>
              <svg
                className={`w-4 h-4 transition-transform ${openSection === 'customer' ? 'rotate-180' : ''}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            <h3 className="hidden md:block font-bold text-base mb-5" style={{ color: footerHeadingColor }}>
              Kunde
            </h3>
            <ul className={`space-y-2.5 text-xs sm:text-sm text-stone-200 ${openSection === 'customer' ? 'block pb-3' : 'hidden md:block'}`}>
              {customerLinks.map((link) => (
                <li key={link.url}>
                  <Link href={link.url} className="hover:text-[#F4A51C] transition">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Kategorien */}
          <div className="lg:col-span-1 border-t border-slate-800 pt-4 md:border-none md:pt-0">
            <button
              type="button"
              onClick={() => toggleSection('categories')}
              className="w-full flex md:hidden items-center justify-between font-bold text-sm sm:text-base mb-2 cursor-pointer"
              style={{ color: footerHeadingColor }}
            >
              <span>Kategorien</span>
              <svg
                className={`w-4 h-4 transition-transform ${openSection === 'categories' ? 'rotate-180' : ''}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            <h3 className="hidden md:block font-bold text-base mb-5" style={{ color: footerHeadingColor }}>
              Kategorien
            </h3>
            <ul className={`space-y-2.5 text-xs sm:text-sm text-stone-200 ${openSection === 'categories' ? 'block pb-3' : 'hidden md:block'}`}>
              {CATEGORY_LINKS.map((link) => (
                <li key={link.url}>
                  <Link href={link.url} className="hover:text-[#F4A51C] transition">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 5: NEWSLETTER & Opening Hours */}
          <div className="lg:col-span-1 border-t border-slate-800 pt-6 md:border-none md:pt-0">
            <h3 className="font-bold text-sm sm:text-base mb-4 uppercase tracking-wide" style={{ color: footerHeadingColor }}>
              NEWSLETTER
            </h3>
            <p className="text-xs sm:text-sm mb-4 leading-relaxed text-stone-200">
              Schließen Sie sich über 280.000 Kunden an und erhalten Sie 20 € Rabatt auf Ihren ersten Einkauf, wenn Sie unseren Newsletter abonnieren!
            </p>
            <NewsletterFooterForm placeholder="Deine E-Mail-Adresse" />

            <div className="mt-5 space-y-1 text-xs sm:text-sm text-stone-200">
              <p>Montag bis Freitag: 9 Uhr - 23 Uhr</p>
              <p>Samstag: 10 Uhr - 22 Uhr</p>
              <p>Sonntag: 10 Uhr - 22 Uhr</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright, Legal Quick Links & Payment Badges */}
        <div className="border-t border-slate-800/80 pt-6 mt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-3 gap-y-1 text-xs sm:text-sm text-stone-400">
            <span>© {new Date().getFullYear()} Werkzeuge Rasenmäher. Alle Rechte vorbehalten.</span>
            <span className="text-stone-600">|</span>
            <Link href="/agb" className="hover:text-[#F4A51C] transition">AGB</Link>
            <span className="text-stone-600">|</span>
            <Link href="/datenschutzerklaerung" className="hover:text-[#F4A51C] transition">Datenschutzerklärung</Link>
            <span className="text-stone-600">|</span>
            <Link href="/sitemap.xml" className="hover:text-[#F4A51C] transition">Sitemap</Link>
          </div>

          {/* Payment Methods */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {/* Apple Pay */}
            <div className="bg-white px-2.5 py-1 rounded-md text-black font-semibold text-[11px] flex items-center gap-1 shadow-sm border border-stone-300">
              <svg className="w-3.5 h-3.5" viewBox="0 0 170 170" fill="currentColor">
                <path d="M150.37 130.25c-2.45 5.66-5.35 10.87-8.71 15.66-4.58 6.53-8.33 11.05-11.22 13.56-4.48 4.12-9.28 6.23-14.42 6.35-3.69 0-8.14-1.05-13.32-3.18-5.19-2.12-9.97-3.17-14.34-3.17-4.58 0-9.49 1.05-14.74 3.17-5.26 2.13-9.5 3.24-12.74 3.35-4.35.13-9.16-1.9-14.42-6.08-3.7-3.08-7.72-7.87-12.08-14.37-6.53-9.82-11.66-21.2-15.38-34.13-3.72-12.94-5.59-24.89-5.59-35.86 0-14.16 3.51-26.02 10.53-35.58 7.02-9.56 16.03-14.47 27.03-14.74 5.25 0 10.74 1.34 16.48 4.02 5.73 2.68 9.53 4.08 11.4 4.2 1.45 0 5.48-1.56 12.08-4.69 6.6-3.13 12.35-4.5 17.25-4.12 12.63.76 22.86 5.51 30.69 14.25-10.97 6.64-16.34 15.68-16.11 27.13.23 8.92 3.69 16.42 10.38 22.5 6.69 6.08 14.47 9.49 23.34 10.23-2.12 6.63-4.69 13.56-7.72 20.78zM119.22 31.84c0-7.37 2.66-14.37 7.98-21 5.32-6.63 11.83-10.45 19.53-11.45.22 1.12.33 2.24.33 3.35 0 7.26-2.8 14.33-8.38 21.2-5.59 6.87-12.18 10.74-19.78 11.61-.45-1.23-.68-2.47-.68-3.71z" />
              </svg>
              <span>Pay</span>
            </div>

            {/* Google Pay */}
            <div className="bg-white px-2.5 py-1 rounded-md text-stone-800 font-bold text-[11px] shadow-sm border border-stone-300">
              G Pay
            </div>

            {/* Mastercard */}
            <div className="bg-white px-2.5 py-1 rounded-md flex items-center gap-1 shadow-sm border border-stone-300">
              <span className="w-3.5 h-3.5 rounded-full bg-[#EB001B] inline-block -mr-2"></span>
              <span className="w-3.5 h-3.5 rounded-full bg-[#F79E1B]/90 inline-block"></span>
              <span className="text-[10px] font-bold text-stone-800 ml-1">mastercard</span>
            </div>

            {/* PayPal */}
            <div className="bg-white px-2.5 py-1 rounded-md font-black text-[11px] shadow-sm border border-stone-300">
              <span className="text-[#003087]">Pay</span>
              <span className="text-[#009CDE]">Pal</span>
            </div>

            {/* Visa */}
            <div className="bg-white px-2.5 py-1 rounded-md text-[#1A1F71] font-black text-[11px] shadow-sm border border-stone-300 tracking-wider">
              VISA
            </div>

            {/* Amex */}
            <div className="bg-[#006FCF] px-2.5 py-1 rounded-md text-white font-black text-[11px] shadow-sm tracking-wider">
              AMEX
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
