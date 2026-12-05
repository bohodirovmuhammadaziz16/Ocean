import { useEffect } from 'react';
import { X, Bookmark, CheckCircle2, Ruler, MapPin, Utensils, ShieldCheck } from 'lucide-react';
import { MarineSpecies } from '../types/ocean';
import { OCEAN_ZONES } from '../data/oceanZones';
import { SpeciesMedia } from './SpeciesIllustration';

interface SpeciesDetailModalProps {
  species: MarineSpecies | null;
  isFavorite: boolean;
  isInspected: boolean;
  onClose: () => void;
  onToggleFavorite: (speciesId: string) => void;
}

export function SpeciesDetailModal({
  species,
  isFavorite,
  isInspected,
  onClose,
  onToggleFavorite,
}: SpeciesDetailModalProps) {
  useEffect(() => {
    if (!species) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [species, onClose]);

  if (!species) return null;

  const zone = OCEAN_ZONES.find((z) => z.id === species.zoneId);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#020A12]/88 p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="species-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-white/15 bg-[#061F32] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar inside modal */}
        <div className="sticky top-0 z-20 flex items-center justify-between border-b border-white/10 bg-[#061F32]/95 px-5 py-4 sm:px-8">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#9BB4C0]">
            <span>{species.category}</span>
            <span aria-hidden="true">·</span>
            <span>{zone?.name}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-num text-[#48D6E8]">{species.depthLabel}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-[#031522] text-[#EAF7FA] transition-colors hover:border-[#48D6E8] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#48D6E8]"
            aria-label="Oynani yopish"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Media + Title Split */}
        <div className="grid gap-6 p-5 sm:p-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-xl border border-white/10">
              <SpeciesMedia species={species} aspectClass="aspect-[4/3]" />
            </div>
            <div className="mt-3 flex items-center justify-between text-xs text-[#9BB4C0]">
              <span className="italic">{species.scientificName}</span>
              {isInspected && (
                <span className="inline-flex items-center gap-1.5 text-[#48D6E8]">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Dala jurnalida qayd etilgan</span>
                </span>
              )}
            </div>
          </div>

          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <h2
                id="species-modal-title"
                className="font-display text-3xl font-semibold text-[#EAF7FA] sm:text-4xl"
              >
                {species.name}
              </h2>
              <p className="mt-1 text-sm italic text-[#48D6E8]">{species.scientificName}</p>
              <p className="mt-4 text-sm leading-relaxed text-[#EAF7FA]/90 sm:text-base">
                {species.summary}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onToggleFavorite(species.id)}
                className={`inline-flex min-h-[44px] items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition-colors cursor-pointer ${
                  isFavorite
                    ? 'bg-[#48D6E8] text-[#031522]'
                    : 'border border-white/20 bg-[#031522] text-[#EAF7FA] hover:border-[#48D6E8]'
                }`}
              >
                <Bookmark className="h-4 w-4" aria-hidden="true" />
                <span>{isFavorite ? 'Kashfiyotlarda saqlangan' : 'Kashfiyotlarga saqlash'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Biological & Habitat Specifications */}
        <div className="border-t border-white/10 px-5 py-6 sm:px-8">
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#48D6E8]" aria-hidden="true" />
              <div>
                <div className="text-xs text-[#9BB4C0]">Yashash muhiti</div>
                <div className="mt-0.5 text-sm text-[#EAF7FA]">{species.habitat}</div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Ruler className="mt-0.5 h-4 w-4 shrink-0 text-[#48D6E8]" aria-hidden="true" />
              <div>
                <div className="text-xs text-[#9BB4C0]">O‘lchami</div>
                <div className="mt-0.5 text-sm text-[#EAF7FA]">{species.size}</div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Utensils className="mt-0.5 h-4 w-4 shrink-0 text-[#48D6E8]" aria-hidden="true" />
              <div>
                <div className="text-xs text-[#9BB4C0]">Oziqlanishi</div>
                <div className="mt-0.5 text-sm text-[#EAF7FA]">{species.diet}</div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#48D6E8]" aria-hidden="true" />
              <div>
                <div className="text-xs text-[#9BB4C0]">Muhofaza maqomi (IUCN)</div>
                <div className="mt-0.5 text-sm font-medium text-[#EAF7FA]">
                  {species.conservationStatus}
                </div>
              </div>
            </div>
          </div>

          {/* Interesting Facts */}
          <div className="mt-7 border-t border-white/10 pt-6">
            <h3 className="text-xs font-semibold tracking-wider uppercase text-[#9BB4C0]">
              Qiziqarli ilmiy faktlar
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#EAF7FA]/90">
              {species.interestingFacts.map((fact, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="font-mono-num text-xs text-[#48D6E8] pt-1">0{idx + 1}</span>
                  <span>{fact}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
