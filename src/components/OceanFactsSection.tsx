import { useEffect, useRef, useState } from 'react';
import { Shuffle, BookOpen } from 'lucide-react';
import {
  EDUCATION_TOPICS,
  OCEAN_FACTS,
  VERIFIED_OCEAN_STATS,
  VerifiedStat,
} from '../data/missionsAndFacts';

function AnimatedStatCard({ stat, shouldAnimate }: { stat: VerifiedStat; shouldAnimate: boolean }) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!shouldAnimate) return;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setDisplayValue(stat.value);
      return;
    }

    let rafId = 0;
    const start = performance.now();
    const duration = 1200;

    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplayValue(Math.round(stat.value * eased));
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [shouldAnimate, stat.value]);

  return (
    <div className="rounded-2xl border border-white/10 bg-[#061F32]/75 p-6">
      <div className="font-mono-num text-3xl font-semibold text-[#48D6E8] sm:text-4xl">
        {stat.prefix || ''}
        {displayValue.toLocaleString('en-US')}
        {stat.suffix}
      </div>
      <div className="mt-2 text-sm font-medium text-[#EAF7FA]">{stat.label}</div>
      <div className="mt-1.5 text-xs text-[#9BB4C0]">{stat.note}</div>
    </div>
  );
}

export function OceanFactsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [statsVisible, setStatsVisible] = useState(false);
  const [factIndex, setFactIndex] = useState(0);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStatsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleRandomFact = () => {
    setFactIndex((prev) => {
      if (OCEAN_FACTS.length <= 1) return 0;
      let next = Math.floor(Math.random() * OCEAN_FACTS.length);
      if (next === prev) {
        next = (prev + 1) % OCEAN_FACTS.length;
      }
      return next;
    });
  };

  const currentFact = OCEAN_FACTS[factIndex];

  return (
    <section id="haqida" ref={sectionRef} className="bg-[#031522] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="max-w-2xl border-b border-white/10 pb-8">
          <p className="text-xs font-medium tracking-widest uppercase text-[#48D6E8]">
            06 · Okeanologiya bilimlari
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-[#EAF7FA] sm:text-5xl [text-wrap:balance]">
            Okean haqida ilmiy faktlar
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#9BB4C0]">
            Jahon okeani ekotizimlari, chuqur suv texnologiyalari va global oqimlar haqidagi
            tasdiqlangan ilmiy ma’lumotlar.
          </p>
        </div>

        {/* Verified Statistics Counters */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {VERIFIED_OCEAN_STATS.map((stat) => (
            <AnimatedStatCard key={stat.id} stat={stat} shouldAnimate={statsVisible} />
          ))}
        </div>

        {/* Interactive Random Fact Showcase */}
        <div className="mt-12 rounded-2xl border border-[#48D6E8]/35 bg-[#061F32] p-6 sm:p-10">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-3xl">
              <div className="flex items-center gap-2 text-xs text-[#9BB4C0]">
                <span className="font-semibold text-[#48D6E8]">{currentFact.category}</span>
                <span aria-hidden="true">·</span>
                <span>{currentFact.sourceNote}</span>
              </div>
              <h3 className="mt-2 font-display text-2xl font-semibold text-[#EAF7FA] sm:text-3xl">
                {currentFact.title}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-[#EAF7FA]/90">
                {currentFact.fact}
              </p>
            </div>

            <div className="shrink-0">
              <button
                type="button"
                onClick={handleRandomFact}
                className="inline-flex min-h-[44px] items-center gap-2.5 rounded-lg bg-[#48D6E8] px-5 py-3 text-sm font-semibold text-[#031522] transition-colors hover:bg-[#70e3f0] whitespace-nowrap cursor-pointer"
              >
                <Shuffle className="h-4 w-4" aria-hidden="true" />
                <span>Tasodifiy fakt</span>
              </button>
            </div>
          </div>
        </div>

        {/* 6 Educational Topics */}
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {EDUCATION_TOPICS.map((topic) => (
            <article
              key={topic.id}
              className="rounded-2xl border border-white/10 bg-[#061F32]/65 p-6 transition-colors hover:border-[#48D6E8]/35"
            >
              <div className="flex items-center justify-between text-xs text-[#48D6E8]">
                <span className="font-medium">{topic.category}</span>
                <BookOpen className="h-4 w-4 text-[#9BB4C0]" aria-hidden="true" />
              </div>
              <h3 className="mt-3 text-lg font-semibold text-[#EAF7FA]">{topic.title}</h3>
              <p className="mt-1.5 text-xs font-medium text-[#9BB4C0]">{topic.summary}</p>
              <p className="mt-3 text-sm leading-relaxed text-[#EAF7FA]/85">{topic.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
