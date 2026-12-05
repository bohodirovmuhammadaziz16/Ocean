import { useEffect, useState } from 'react';
import { Menu, X, Compass } from 'lucide-react';

interface NavbarProps {
  activeSection: string;
  currentDepthMeters: number;
  onNavigate: (sectionId: string) => void;
  onDiveStart: () => void;
}

const NAV_ITEMS = [
  { id: 'bosh-sahifa', label: 'Bosh sahifa' },
  { id: 'zonalar', label: 'Okean zonalari' },
  { id: 'hayot', label: 'Dengiz hayoti' },
  { id: 'xarita', label: 'Xarita' },
  { id: 'missiyalar', label: 'Missiyalar' },
  { id: 'kashfiyotlar', label: 'Kashfiyotlar' },
  { id: 'haqida', label: 'Okean haqida' },
];

export function Navbar({
  activeSection,
  currentDepthMeters,
  onNavigate,
  onDiveStart,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleItemClick = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        scrolled
          ? 'border-b border-white/10 bg-[#031522]/92'
          : 'bg-gradient-to-b from-[#031522]/85 to-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand Zone */}
        <a
          href="#bosh-sahifa"
          onClick={(e) => {
            e.preventDefault();
            handleItemClick('bosh-sahifa');
          }}
          className="font-display text-xl font-semibold tracking-wider text-[#EAF7FA] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#48D6E8]"
        >
          DEEP WORLD
        </a>

        {/* Navigation Links */}
        <nav className="hidden lg:flex items-center gap-6" aria-label="Asosiy navigatsiya">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleItemClick(item.id);
                }}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#48D6E8] ${
                  isActive ? 'text-[#48D6E8]' : 'text-[#EAF7FA]/85 hover:text-[#EAF7FA]'
                }`}
              >
                {item.label}
                <span
                  className={`absolute inset-x-0 -bottom-0.5 h-0.5 bg-[#48D6E8] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Primary Action + Mobile Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <span className="hidden sm:inline-block font-mono-num text-xs text-[#9BB4C0] whitespace-nowrap shrink-0">
            {currentDepthMeters.toLocaleString('en-US')} m
          </span>

          <button
            type="button"
            onClick={onDiveStart}
            className="hidden sm:inline-flex items-center gap-2 rounded-lg bg-[#48D6E8] px-4 py-2 text-xs font-semibold text-[#031522] transition-colors duration-200 hover:bg-[#6ee1ef] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EAF7FA]"
          >
            <Compass className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Sho‘ng‘ish</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-[#061F32]/90 text-[#EAF7FA] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#48D6E8]"
            aria-label={mobileOpen ? 'Menyuni yopish' : 'Menyuni ochish'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-white/10 bg-[#031522]/98 px-4 py-4">
          <nav className="flex flex-col gap-1" aria-label="Mobil navigatsiya">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleItemClick(item.id);
                  }}
                  className={`flex min-h-[44px] items-center justify-between rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#0B4560]/60 text-[#48D6E8]'
                      : 'text-[#EAF7FA]/90 hover:bg-[#061F32]'
                  }`}
                >
                  <span>{item.label}</span>
                </a>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onDiveStart();
              }}
              className="mt-2 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#48D6E8] px-4 py-2.5 text-sm font-semibold text-[#031522] cursor-pointer"
            >
              <Compass className="h-4 w-4" aria-hidden="true" />
              <span>Okeanga sho‘ng‘ish</span>
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
