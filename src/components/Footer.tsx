import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const [showTopBtn, setShowTopBtn] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowTopBtn(window.scrollY > 550);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <footer className="border-t border-white/10 bg-[#020C14] py-12 text-sm text-[#9BB4C0]">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
          <div>
            <div className="font-display text-xl font-semibold tracking-wider text-[#EAF7FA]">
              DEEP WORLD
            </div>
            <p className="mt-1.5 max-w-md text-xs leading-relaxed text-[#9BB4C0]">
              Yer okeanlarining chuqurlik zonalari, dengiz hayoti va suv osti geografiyasini
              o‘rganishga bag‘ishlangan interaktiv ilmiy-ma’rifiy loyiha.
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-6 gap-y-2 text-xs" aria-label="Pastki navigatsiya">
            <button
              type="button"
              onClick={() => onNavigate('bosh-sahifa')}
              className="hover:text-[#EAF7FA] cursor-pointer"
            >
              Bosh sahifa
            </button>
            <button
              type="button"
              onClick={() => onNavigate('zonalar')}
              className="hover:text-[#EAF7FA] cursor-pointer"
            >
              Okean zonalari
            </button>
            <button
              type="button"
              onClick={() => onNavigate('hayot')}
              className="hover:text-[#EAF7FA] cursor-pointer"
            >
              Dengiz hayoti
            </button>
            <button
              type="button"
              onClick={() => onNavigate('xarita')}
              className="hover:text-[#EAF7FA] cursor-pointer"
            >
              Xarita
            </button>
            <button
              type="button"
              onClick={() => onNavigate('missiyalar')}
              className="hover:text-[#EAF7FA] cursor-pointer"
            >
              Missiyalar
            </button>
            <button
              type="button"
              onClick={() => onNavigate('kashfiyotlar')}
              className="hover:text-[#EAF7FA] cursor-pointer"
            >
              Kashfiyotlar
            </button>
          </nav>

          <div className="text-xs text-[#9BB4C0]/80">
            © {new Date().getFullYear()} DEEP WORLD
          </div>
        </div>
      </footer>

      {/* Back to Top Button */}
      {showTopBtn && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Yuqoriga qaytish"
          className="fixed bottom-5 right-5 z-30 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#48D6E8]/45 bg-[#061F32] text-[#48D6E8] shadow-lg transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#0B4560] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#48D6E8]"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      )}
    </>
  );
}
