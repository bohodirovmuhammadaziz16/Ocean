import { useEffect, useState } from 'react';

interface DiveLoaderProps {
  onComplete: () => void;
}

export function DiveLoader({ onComplete }: DiveLoaderProps) {
  const [progress, setProgress] = useState(0);
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      onComplete();
      return;
    }

    let rafId = 0;
    const start = performance.now();
    const duration = 950;

    const step = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(elapsed / duration, 1);
      setProgress(Math.round(ratio * 100));

      if (ratio < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setClosing(true);
        window.setTimeout(onComplete, 320);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#031522] px-6 transition-opacity duration-300 ${
        closing ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
      aria-label="Yuklanmoqda"
    >
      <div className="relative flex flex-col items-center text-center">
        <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-[#48D6E8]/35 bg-[#061F32]">
          <svg
            viewBox="0 0 40 40"
            className="h-8 w-8 text-[#48D6E8]"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <circle cx="20" cy="20" r="14" strokeOpacity="0.35" />
            <path d="M10 21 Q15 16 20 21 T30 21" strokeLinecap="round" />
            <path d="M12 26 Q16 22 20 26 T28 26" strokeOpacity="0.65" strokeLinecap="round" />
          </svg>
        </div>

        <p className="font-display text-3xl font-semibold tracking-wide text-[#EAF7FA]">
          DEEP WORLD
        </p>
        <p className="mt-2 text-sm text-[#9BB4C0]">
          Suv osti ekspeditsiyasiga tayyorgarlik
        </p>

        <div className="mt-6 h-1 w-56 overflow-hidden rounded-full bg-[#061F32]">
          <div
            className="h-full bg-[#48D6E8] transition-transform duration-100 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="mt-3 font-mono-num text-xs text-[#9BB4C0]">
          {progress}% · Chuqurlik 0 m
        </div>
      </div>
    </div>
  );
}
