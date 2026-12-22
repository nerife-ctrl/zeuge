import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Über uns | WERKZEUGE RASENMAHER',
  description:
    'WERKZEUGE RASENMAHER – Ihr Fachhändler für Rasenmäher, Mähroboter, Rasentraktoren, Stromerzeuger und Profi-Gartengeräte in Deutschland.',
};

const HIGHLIGHTS = [
  {
    title: 'Geprüfte Markenqualität',
    desc: 'Wir wählen unsere Hersteller und Lieferanten sorgfältig aus, um Ihnen zuverlässige, langlebige und leistungsstarke Geräte zu garantieren.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
  {
    title: 'Kompetente Fachberatung',
    desc: 'Unser Team unterstützt Sie persönlich bei der Auswahl des passenden Rasenmähers, Mähroboters oder Stromerzeugers – für Garten und Gewerbe.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
  },
  {
    title: 'Schneller & sicherer Versand',
    desc: 'Über unser zuverlässiges Logistik- und Speditionsnetz liefern wir Pakete und Großgeräte sicher und termingerecht in ganz Deutschland & Europa.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0zM13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1" />
      </svg>
    ),
  },
  {
    title: 'Nachhaltigkeit & Effizienz',
    desc: 'Moderne Akku-Systeme, effiziente Inverter-Generatoren und sparsame Motoren sorgen für hohe Leistung bei geringerem Energieverbrauch.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
];

const CORE_CATEGORIES = [
  { name: 'Rasenmäher', desc: 'Benzin-, Elektro- & Akku-Rasenmäher', href: '/product-category/rasenmaeher' },
  { name: 'Mähroboter', desc: 'Vollautomatische Rasenpflege', href: '/product-category/maehroboter' },
  { name: 'Rasentraktoren', desc: 'Leistungsstarke Aufsitzmäher', href: '/product-category/rasentraktoren' },
  { name: 'Stromerzeuger', desc: 'Inverter-, Diesel- & Notstromaggregate', href: '/product-category/stromerzeuger' },
  { name: 'Kettensägen & Trimmer', desc: 'Forst- & Grundstückspflege', href: '/product-category/kettensaege-rasentrimmer' },
  { name: 'Hochlader & Zubehör', desc: 'Transportlösungen & Ersatzteile', href: '/product-category/hochlader' },
];

export default function UeberUnsPage() {
  return (
    <div className="min-h-screen bg-stone-50 text-stone-900">
      {/* Hero */}
      <section className="bg-[#0B131E] text-white py-16 sm:py-20 px-4 sm:px-6 lg:px-8 border-b border-stone-800">
        <div className="max-w-5xl mx-auto">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#F4A51C]/15 border border-[#F4A51C]/30 text-[#F4A51C] text-xs font-extrabold uppercase tracking-wider mb-5">
            WERKZEUGE RASENMAHER
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight mb-5">
            Ihr Fachhändler für Rasenmäher, Stromerzeuger &amp; Gartentechnik.
          </h1>
          <p className="text-stone-300 text-base sm:text-lg max-w-3xl leading-relaxed">
            Ob Hobbygärtner, Grundstücksbesitzer oder Profi-Anwender: Bei WERKZEUGE RASENMAHER finden Sie ausgewählte Markenqualität, faire Preise und persönlichen Service aus einer Hand.
          </p>
        </div>
      </section>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-14">
        {/* Highlights Grid */}
        <section>
          <h2 className="text-2xl sm:text-3xl font-black text-stone-900 mb-6">
            Warum WERKZEUGE RASENMAHER?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {HIGHLIGHTS.map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-2xl border border-stone-200/90 p-6 shadow-xs hover:border-[#F4A51C]/60 transition"
              >
                <div className="w-11 h-11 rounded-xl bg-stone-900 text-[#F4A51C] flex items-center justify-center mb-4">
                  {item.icon}
                </div>
                <h3 className="font-bold text-lg text-stone-900 mb-2">{item.title}</h3>
                <p className="text-sm text-stone-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Core Product Range */}
        <section>
          <div className="flex items-end justify-between gap-4 mb-6">
            <h2 className="text-2xl sm:text-3xl font-black text-stone-900">Unser Sortiment</h2>
            <Link
              href="/shop"
              className="text-sm font-bold text-[#D98E0E] hover:text-[#F4A51C] transition shrink-0"
            >
              Alle Produkte →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {CORE_CATEGORIES.map((cat) => (
              <Link
                key={cat.href}
                href={cat.href}
                className="group bg-white rounded-2xl border border-stone-200/90 p-5 hover:border-[#F4A51C] hover:shadow-md transition"
              >
                <h3 className="font-bold text-base text-stone-900 group-hover:text-[#D98E0E] transition">
                  {cat.name}
                </h3>
                <p className="text-xs text-stone-500 mt-1">{cat.desc}</p>
              </Link>
            ))}
          </div>
        </section>

        {/* Contact & Location CTA */}
        <section className="bg-[#0B131E] text-white rounded-3xl p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border border-stone-800 shadow-xl">
          <div className="space-y-2">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#F4A51C]">
              Kontakt &amp; Standort
            </span>
            <h2 className="text-2xl font-black">Haben Sie Fragen zu einem Produkt?</h2>
            <p className="text-sm text-stone-300">
              Melchior-Huber-Str. 25 · 85652 Pliening · Deutschland
              <br />
              E-Mail:{' '}
              <a
                href="mailto:info@rasenmaherwerkzeuge.de"
                className="text-[#F4A51C] underline hover:text-amber-300"
              >
                info@rasenmaherwerkzeuge.de
              </a>
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/contact"
              className="px-6 py-3 rounded-xl bg-[#F4A51C] hover:bg-[#D98E0E] text-stone-950 font-bold text-sm transition"
            >
              Kontakt aufnehmen
            </Link>
            <Link
              href="/order-tracking"
              className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/15 font-semibold text-sm transition"
            >
              Sendungsverfolgung
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
