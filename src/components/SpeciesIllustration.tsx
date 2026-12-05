import { useEffect, useState } from 'react';
import { MarineSpecies } from '../types/ocean';

interface SpeciesMediaProps {
  species: MarineSpecies;
  className?: string;
  aspectClass?: string;
}

export function SpeciesMedia({
  species,
  className = '',
  aspectClass = 'aspect-[4/3]',
}: SpeciesMediaProps) {
  const primarySrc = species.image || species.fallbackImage;
  const [src, setSrc] = useState(primarySrc);
  const [failedAll, setFailedAll] = useState(false);

  useEffect(() => {
    setSrc(species.image || species.fallbackImage);
    setFailedAll(false);
  }, [species]);

  if (!failedAll) {
    return (
      <div className={`relative overflow-hidden bg-[#061F32] ${aspectClass} ${className}`}>
        <img
          src={src}
          alt={`${species.name} (${species.scientificName})`}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => {
            if (src !== species.fallbackImage) {
              setSrc(species.fallbackImage);
            } else {
              setFailedAll(true);
            }
          }}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#031522]/85 via-transparent to-[#031522]/20" />
      </div>
    );
  }

  // Final resilient typographic fallback if both primary and fallback fail
  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden ${aspectClass} ${className}`}
      style={{
        background: `radial-gradient(circle at 50% 40%, ${species.plateTint} 0%, #031522 100%)`,
      }}
    >
      <div className="px-4 text-center">
        <div className="text-sm font-semibold text-[#EAF7FA]">{species.name}</div>
        <div className="mt-1 text-xs italic text-[#48D6E8]">{species.scientificName}</div>
        <div className="mt-1 font-mono-num text-[11px] text-[#9BB4C0]">{species.depthLabel}</div>
      </div>
    </div>
  );
}
