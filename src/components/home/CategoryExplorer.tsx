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
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M13 10V3L4 14h7v7l9-11h-7z" />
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
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z" />
      </svg>
    ),
  },
  {
    name: 'Zubehör & Ersatzteile',
    href: '/product-category/zubehoer',
    desc: 'Messer, Akkus & Pflege',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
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
