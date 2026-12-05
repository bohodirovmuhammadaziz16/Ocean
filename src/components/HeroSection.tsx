import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDown, Compass } from 'lucide-react';
import { OceanCanvas } from '../three/OceanCanvas';
import { DepthZoneId } from '../types/ocean';
import { LOCAL_IMAGES } from '../assets/localImages';

interface HeroSectionProps {
  activeZoneId: DepthZoneId;
  onDive: () => void;
  onExploreWorld: () => void;
}

const BUBBLES = [
  { left: '8%', size: 6, duration: '14s', delay: '0s' },
  { left: '16%', size: 10, duration: '18s', delay: '3s' },
  { left: '27%', size: 5, duration: '12s', delay: '6s' },
  { left: '41%', size: 8, duration: '16s', delay: '1.5s' },
  { left: '58%', size: 6, duration: '15s', delay: '4s' },
  { left: '72%', size: 11, duration: '19s', delay: '2s' },
  { left: '84%', size: 7, duration: '13s', delay: '5s' },
  { left: '92%', size: 5, duration: '17s', delay: '7s' },
];

export function HeroSection({
  activeZoneId,
  onDive,
  onExploreWorld,
}: HeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !heroRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-reveal', {
        y: 26,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform',
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="bosh-sahifa"
      ref={heroRef}
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-[#031522] pt-16"
    >
      {/* Background photographic layer blended with 3D WebGL scene */}
      <img
        src={LOCAL_IMAGES.heroOceanAbyss}
        alt="Okean tubiga tushayotgan quyosh nurlari"
        referrerPolicy="no-referrer"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-35 mix-blend-lighten"
      />

      {/* Live 3D Three.js Underwater Environment */}
      <OceanCanvas
        activeZoneId={activeZoneId}
        className="absolute inset-0 h-full w-full opacity-90"
      />

      {/* Subtle volumetric light rays overlay */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div
          className="animate-ray-sway absolute -top-20 left-[12%] h-[115%] w-40 bg-gradient-to-b from-[#48D6E8]/20 via-[#48D6E8]/5 to-transparent blur-2xl"
        />
        <div
          className="animate-ray-sway absolute -top-24 left-[44%] h-[120%] w-64 bg-gradient-to-b from-[#EAF7FA]/18 via-[#48D6E8]/4 to-transparent blur-3xl"
          style={{ animationDelay: '-4s' }}
        />
        <div
          className="animate-ray-sway absolute -top-16 right-[16%] h-[110%] w-48 bg-gradient-to-b from-[#48D6E8]/15 via-transparent to-transparent blur-2xl"
          style={{ animationDelay: '-7s' }}
        />

        {/* Rising ambient bubbles */}
        {BUBBLES.map((b, idx) => (
          <span
            key={idx}
            className="animate-bubble-rise absolute -bottom-8 rounded-full border border-[#EAF7FA]/35 bg-[#48D6E8]/10"
            style={
              {
                left: b.left,
                width: `${b.size}px`,
                height: `${b.size}px`,
                '--bubble-duration': b.duration,
                '--bubble-delay': b.delay,
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      {/* Measured cinematic contrast scrim */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#031522]/65 via-[#031522]/25 to-[#031522]"
        aria-hidden="true"
      />

      {/* Main Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid items-end gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            {/* Clean unboxed editorial kicker */}
            <div className="hero-reveal mb-5 flex flex-wrap items-center gap-3 text-xs tracking-widest uppercase text-[#9BB4C0]">
              <span className="text-[#48D6E8] font-semibold">DEEP WORLD EKSPEDITSIYASI</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-num">0 — 11,000 METR</span>
              <span aria-hidden="true">·</span>
              <span>JAHON OKEANI ATLASI</span>
            </div>

            <h1 className="hero-reveal font-display text-5xl font-semibold leading-[1.06] tracking-tight text-[#EAF7FA] sm:text-6xl lg:text-7xl [text-wrap:balance]">
              Okean sirlarini kashf et
            </h1>

            <p className="hero-reveal mt-6 max-w-2xl text-base leading-relaxed text-[#EAF7FA]/85 sm:text-lg">
              Yer yuzidagi eng sirli va hali to‘liq o‘rganilmagan dunyoga sayohat boshlanmoqda.
            </p>

            <div className="hero-reveal mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onDive}
                className="inline-flex min-h-[44px] items-center gap-2.5 rounded-lg bg-[#48D6E8] px-6 py-3 text-sm font-semibold text-[#031522] transition-all duration-200 hover:bg-[#70e3f0] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EAF7FA]"
              >
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
                <span>Okeanga sho‘ng‘ish</span>
              </button>

              <button
                type="button"
                onClick={onExploreWorld}
                className="inline-flex min-h-[44px] items-center gap-2.5 rounded-lg border border-white/20 bg-[#061F32]/85 px-6 py-3 text-sm font-medium text-[#EAF7FA] transition-colors duration-200 hover:border-[#48D6E8]/60 hover:bg-[#0B4560]/60 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#48D6E8]"
              >
                <Compass className="h-4 w-4 text-[#48D6E8]" aria-hidden="true" />
                <span>Dunyoni o‘rganish</span>
              </button>
            </div>
          </div>

          {/* Right Depth & Expedition Reference Plate */}
          <div className="hero-reveal lg:col-span-4">
            <div className="rounded-xl border border-white/12 bg-[#061F32]/84 p-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-3 text-xs text-[#9BB4C0]">
                <span>Joriy chuqurlik nuqtasi</span>
                <span className="font-mono-num text-[#48D6E8]">Epipelagik yuza</span>
              </div>

              <div className="mt-4 flex items-baseline justify-between">
                <div>
                  <span className="font-mono-num text-4xl font-semibold text-[#EAF7FA]">0</span>
                  <span className="ml-1.5 font-mono-num text-sm text-[#9BB4C0]">metr</span>
                </div>
                <div className="text-right">
                  <div className="font-mono-num text-sm text-[#EAF7FA]">1.0 atm</div>
                  <div className="text-xs text-[#9BB4C0]">Yuza bosimi</div>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-3 gap-4 border-t border-white/10 pt-4 text-xs">
                <div>
                  <div className="font-mono-num text-base font-semibold text-[#EAF7FA]">5</div>
                  <div className="text-[#9BB4C0]">Okean zonasi</div>
                </div>
                <div>
                  <div className="font-mono-num text-base font-semibold text-[#EAF7FA]">33+</div>
                  <div className="text-[#9BB4C0]">Dengiz turlari</div>
                </div>
                <div>
                  <div className="font-mono-num text-base font-semibold text-[#EAF7FA]">8</div>
                  <div className="text-[#9BB4C0]">Asosiy nuqta</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
