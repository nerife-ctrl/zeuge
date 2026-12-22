import React from 'react';
import Link from 'next/link';

interface CategoryExplorerProps {
  categories?: Array<{ id: string; name: string; slug: string | null }>;
}

const defaultCategories = [
  {
    name: 'Rasenmäher',
    href: '/product-category/rasenmaeher',
    desc: 'Benzin, Elektro & Akku',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M5 17a2 2 0 104 0 2 2 0 00-4 0zm10 0a2 2 0 104 0 2 2 0 00-4 0zM9 17h6M4 13h11l2-5h3M7 13l1-4h5" />
      </svg>
    ),
  },
  {
    name: 'Mähroboter',
    href: '/product-category/maehroboter',
    desc: 'Vollautomatisch & Smart',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M12 6V4m0 2a6 6 0 016 6v3a2 2 0 01-2 2H8a2 2 0 01-2-2v-3a6 6 0 016-6zm-4 11v2m8-2v2M9 11h.01M15 11h.01" />
      </svg>
    ),
  },
  {
    name: 'Stromerzeuger',
    href: '/product-category/stromerzeuger',
    desc: 'Inverter, Diesel & Notstrom',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <rect x="3" y="6" width="18" height="12" rx="2" strokeWidth="1.8" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M6 6V4h12v2M6 18v2M18 18v2M12.5 8.5L9.5 12h3l-1 3.5 3-3.5h-3l1-3.5z" />
      </svg>
    ),
  },
  {
    name: 'Rasentraktoren',
    href: '/product-category/rasentraktoren',
    desc: 'Aufsitz- & Frontmäher',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M7 17a3 3 0 100-6 3 3 0 000 6zm10 0a2 2 0 100-4 2 2 0 000 4zM10 15h5m-9-4V7h6l2 4h4v2" />
      </svg>
    ),
  },
  {
    name: 'Kettensäge & Trimmer',
    href: '/product-category/kettensaege-rasentrimmer',
    desc: 'Forst & Gartenpflege',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M3 14h6l1.5-5H5.5L3 14zm0 0v3h6v-3m1.5-2h9a2 2 0 010 4h-9m-4-7V7h3v2" />
      </svg>
    ),
  },
  {
    name: 'Hochlader',
    href: '/product-category/hochlader',
    desc: 'Anhänger & Transport',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M3 13h14V7H3v6zm14 0h3l1 3h-4m-9 3a2 2 0 100-4 2 2 0 000 4zm8 0a2 2 0 100-4 2 2 0 000 4z" />
      </svg>
    ),
  },
];

export default function CategoryExplorer({ categories }: CategoryExplorerProps) {
  return (
    <section className="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex items-end justify-between gap-3 mb-6 sm:mb-8">
        <div className="min-w-0">
          <span className="text-[#F4A51C] font-bold text-[11px] sm:text-xs uppercase tracking-wider block">
            Sortiment entdecken
          </span>
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-stone-900 tracking-tight leading-tight">
            Kategorien durchstöbern
          </h2>
        </div>
        <Link
          href="/shop"
          className="text-xs sm:text-sm font-bold text-[#F4A51C] hover:text-[#D98E0E] flex items-center gap-1 shrink-0 transition-colors group pb-0.5"
        >
          <span>Alle Produkte ansehen</span>
          <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
        </Link>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
        {defaultCategories.map((cat, idx) => (
          <Link
            key={idx}
            href={cat.href}
            className="group relative bg-white rounded-2xl border border-stone-200/90 p-4 sm:p-5 hover:border-[#F4A51C] hover:shadow-xl hover:-translate-y-1 transition-all duration-200 flex flex-col items-center text-center overflow-hidden"
          >
            <div className="w-16 h-16 sm:w-18 sm:h-18 rounded-2xl bg-stone-900 text-[#F4A51C] flex items-center justify-center mb-3 group-hover:bg-[#F4A51C] group-hover:text-stone-950 transition-colors duration-200 shadow-sm">
              {cat.icon}
            </div>

            <h3 className="font-bold text-stone-900 text-xs sm:text-sm group-hover:text-[#F4A51C] transition-colors line-clamp-1">
              {cat.name}
            </h3>
            <p className="text-[11px] text-stone-500 mt-0.5 line-clamp-1">{cat.desc}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
