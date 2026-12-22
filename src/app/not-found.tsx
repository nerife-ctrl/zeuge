import Link from 'next/link';
import Image from 'next/image';
import { getCachedSettings } from '@/lib/cache';

export default async function NotFound() {
  const settings = await getCachedSettings();

  const isPortugueseDefault = (val?: string) =>
    !val || /Esta página não foi encontrada|Não foi possível encontrar|Voltar à Página/i.test(val);

  const title = !isPortugueseDefault(settings.NOT_FOUND_TITLE)
    ? settings.NOT_FOUND_TITLE
    : 'Hoppla! Diese Seite wurde nicht gefunden.';
  const text = !isPortugueseDefault(settings.NOT_FOUND_TEXT)
    ? settings.NOT_FOUND_TEXT
    : 'Die gesuchte Seite konnte leider nicht gefunden werden. Möglicherweise wurde sie verschoben oder gelöscht.';
  const cta = !isPortugueseDefault(settings.NOT_FOUND_CTA)
    ? settings.NOT_FOUND_CTA
    : 'Zurück zur Startseite';
  const bgImage = settings.NOT_FOUND_BG_IMAGE || '';
  const bgColor = settings.NOT_FOUND_BG_COLOR || '#0B131E';

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: bgColor }}>
      <main
        className="flex-grow flex items-center justify-center bg-cover bg-center relative px-4 py-16"
        style={{
          backgroundImage: bgImage ? `url('${bgImage}')` : 'none',
          backgroundColor: bgImage ? 'transparent' : bgColor,
        }}
      >
        {bgImage && <div className="absolute inset-0 bg-black/60 z-0" />}

        <div className="relative z-10 text-center max-w-2xl mx-auto">
          <div className="flex justify-center mb-8">
            <Image
              src="/logo-werkzeuge-rasenmaher.png"
              alt="WERKZEUGE RASENMAHER"
              width={220}
              height={54}
              className="h-12 w-auto object-contain"
              priority
            />
          </div>

          <h1 className="text-8xl sm:text-9xl font-black text-[#F4A51C] mb-4 drop-shadow-lg">
            404
          </h1>
          <h2 className="text-2xl sm:text-4xl font-bold text-white mb-5 drop-shadow-md">
            {title}
          </h2>
          <p className="text-base sm:text-lg text-stone-300 mb-8 max-w-lg mx-auto">
            {text}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/"
              className="inline-block bg-[#F4A51C] hover:bg-[#D98E0E] text-stone-950 font-bold py-3.5 px-8 rounded-full transition-transform transform hover:scale-105 shadow-lg"
            >
              {cta}
            </Link>
            <Link
              href="/shop"
              className="inline-block bg-white/10 hover:bg-white/20 text-white border border-white/20 font-semibold py-3.5 px-8 rounded-full transition"
            >
              Zum Shop
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
