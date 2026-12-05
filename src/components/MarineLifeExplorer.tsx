import { useMemo, useState } from 'react';
import { Search, Bookmark, ArrowUpDown, RotateCcw } from 'lucide-react';
import { MARINE_SPECIES } from '../data/marineSpecies';
import { OCEAN_ZONES } from '../data/oceanZones';
import { DepthZoneId, MarineSpecies, SpeciesCategory } from '../types/ocean';
import { SpeciesMedia } from './SpeciesIllustration';

interface MarineLifeExplorerProps {
  selectedZoneFilter: DepthZoneId | 'all';
  onZoneFilterChange: (zone: DepthZoneId | 'all') => void;
  favoriteIds: string[];
  inspectedIds: string[];
  onToggleFavorite: (speciesId: string) => void;
  onSelectSpecies: (species: MarineSpecies) => void;
}

const CATEGORIES: Array<SpeciesCategory | 'Barchasi'> = [
  'Barchasi',
  'Sutemizuvchilar',
  'Baliqlar',
  'Boshoyoqlilar',
  'Cnidaria va qisqichbaqasimonlar',
  'Sudralib yuruvchilar',
];

type SortMode = 'az' | 'za' | 'depth';

export function MarineLifeExplorer({
  selectedZoneFilter,
  onZoneFilterChange,
  favoriteIds,
  inspectedIds,
  onToggleFavorite,
  onSelectSpecies,
}: MarineLifeExplorerProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<SpeciesCategory | 'Barchasi'>('Barchasi');
  const [sortMode, setSortMode] = useState<SortMode>('az');
  const [showAll, setShowAll] = useState(false);

  const filteredSpecies = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = MARINE_SPECIES.filter((item) => {
      const matchesCategory =
        categoryFilter === 'Barchasi' || item.category === categoryFilter;
      const matchesZone =
        selectedZoneFilter === 'all' || item.zoneId === selectedZoneFilter;
      const matchesQuery =
        q.length === 0 ||
        item.name.toLowerCase().includes(q) ||
        item.scientificName.toLowerCase().includes(q) ||
        item.habitat.toLowerCase().includes(q);
      return matchesCategory && matchesZone && matchesQuery;
    });

    return [...list].sort((a, b) => {
      if (sortMode === 'az') return a.name.localeCompare(b.name, 'uz');
      if (sortMode === 'za') return b.name.localeCompare(a.name, 'uz');
      return a.depthMin - b.depthMin;
    });
  }, [searchQuery, categoryFilter, selectedZoneFilter, sortMode]);

  const visibleSpecies = showAll ? filteredSpecies : filteredSpecies.slice(0, 12);

  const handleResetFilters = () => {
    setSearchQuery('');
    setCategoryFilter('Barchasi');
    onZoneFilterChange('all');
    setSortMode('az');
  };

  return (
    <section id="hayot" className="bg-[#031522] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-widest uppercase text-[#48D6E8]">
              02 · Okean bioxilma-xilligi katalogi
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#EAF7FA] sm:text-5xl [text-wrap:balance]">
              Dengiz hayoti ensiklopediyasi
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#9BB4C0]">
              Yuzadan Hadal botiqlarigacha bo‘lgan {MARINE_SPECIES.length} ta noyob dengiz turi.
              Istalgan jonzotni bosib to‘liq ilmiy pasportini oching.
            </p>
          </div>

          <div className="flex items-center gap-6 text-xs text-[#9BB4C0]">
            <div>
              <div className="font-mono-num text-xl font-semibold text-[#EAF7FA]">
                {filteredSpecies.length}
              </div>
              <div>Topilgan turlar</div>
            </div>
            <div className="h-8 w-px bg-white/10" aria-hidden="true" />
            <div>
              <div className="font-mono-num text-xl font-semibold text-[#48D6E8]">
                {inspectedIds.length}/{MARINE_SPECIES.length}
              </div>
              <div>O‘rganilgan</div>
            </div>
          </div>
        </div>

        {/* Filter & Search Toolbar */}
        <div className="mt-8 space-y-4">
          <div className="grid gap-3 lg:grid-cols-12">
            {/* Search Input */}
            <div className="relative lg:col-span-5">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9BB4C0]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Jonzot nomi yoki ilmiy nomi bo‘yicha qidirish..."
                aria-label="Dengiz hayotini qidirish"
                className="h-11 w-full rounded-lg border border-white/15 bg-[#061F32] pl-10 pr-4 text-sm text-[#EAF7FA] placeholder:text-[#9BB4C0]/70 focus:border-[#48D6E8] focus:outline-none"
              />
            </div>

            {/* Zone Filter Select */}
            <div className="lg:col-span-4">
              <select
                value={selectedZoneFilter}
                onChange={(e) => onZoneFilterChange(e.target.value as DepthZoneId | 'all')}
                aria-label="Chuqurlik zonasi bo‘yicha saralash"
                className="h-11 w-full rounded-lg border border-white/15 bg-[#061F32] px-3.5 text-sm text-[#EAF7FA] focus:border-[#48D6E8] focus:outline-none cursor-pointer"
              >
                <option value="all">Barcha chuqurlik zonalari</option>
                {OCEAN_ZONES.map((z) => (
                  <option key={z.id} value={z.id}>
                    {z.name} ({z.depthRangeLabel})
                  </option>
                ))}
              </select>
            </div>

            {/* Sort Select */}
            <div className="relative lg:col-span-3">
              <ArrowUpDown
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9BB4C0]"
                aria-hidden="true"
              />
              <select
                value={sortMode}
                onChange={(e) => setSortMode(e.target.value as SortMode)}
                aria-label="Saralash tartibi"
                className="h-11 w-full rounded-lg border border-white/15 bg-[#061F32] pl-10 pr-3.5 text-sm text-[#EAF7FA] focus:border-[#48D6E8] focus:outline-none cursor-pointer"
              >
                <option value="az">Alifbo bo‘yicha (A–Z)</option>
                <option value="za">Alifbo bo‘yicha (Z–A)</option>
                <option value="depth">Chuqurlik bo‘yicha (yuzadan tubga)</option>
              </select>
            </div>
          </div>

          {/* Category Filter Buttons */}
          <div className="flex flex-wrap items-center gap-1.5 rounded-xl bg-[#061F32] p-1.5">
            {CATEGORIES.map((cat) => {
              const active = categoryFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategoryFilter(cat)}
                  className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#0B4560] text-[#EAF7FA]'
                      : 'text-[#9BB4C0] hover:text-[#EAF7FA]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Grid of Species Cards */}
        {filteredSpecies.length === 0 ? (
          <div className="mt-12 rounded-2xl border border-white/10 bg-[#061F32]/60 p-12 text-center">
            <p className="text-lg font-medium text-[#EAF7FA]">
              Qidiruv mezonlariga mos jonzot topilmadi
            </p>
            <p className="mt-2 text-sm text-[#9BB4C0]">
              Boshqa nom kiriting yoki barcha filtrlarni tiklang.
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="mt-5 inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#48D6E8] px-5 py-2 text-xs font-semibold text-[#031522] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Filtrlarni tozalash</span>
            </button>
          </div>
        ) : (
          <>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {visibleSpecies.map((species) => {
                const isFav = favoriteIds.includes(species.id);
                const isInspected = inspectedIds.includes(species.id);

                return (
                  <article
                    key={species.id}
                    className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#061F32]/75 transition-all duration-300 hover:border-[#48D6E8]/45"
                  >
                    <button
                      type="button"
                      onClick={() => onSelectSpecies(species)}
                      className="block w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#48D6E8]"
                    >
                      <SpeciesMedia species={species} aspectClass="aspect-[4/3]" />
                    </button>

                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        {/* Quiet unboxed metadata line */}
                        <div className="flex items-center justify-between gap-2 text-xs text-[#9BB4C0]">
                          <span className="truncate">
                            {species.category} · <span className="font-mono-num">{species.depthLabel}</span>
                          </span>
                          {isInspected && (
                            <span className="shrink-0 text-[#48D6E8]">O‘rganilgan</span>
                          )}
                        </div>

                        <button
                          type="button"
                          onClick={() => onSelectSpecies(species)}
                          className="mt-2 block w-full text-left cursor-pointer"
                        >
                          <h3 className="text-lg font-semibold text-[#EAF7FA] transition-colors group-hover:text-[#48D6E8]">
                            {species.name}
                          </h3>
                          <p className="text-xs italic text-[#9BB4C0]">
                            {species.scientificName}
                          </p>
                        </button>

                        <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-[#9BB4C0]">
                          {species.summary}
                        </p>
                      </div>

                      <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-3.5">
                        <button
                          type="button"
                          onClick={() => onSelectSpecies(species)}
                          className="text-xs font-semibold text-[#48D6E8] hover:underline cursor-pointer"
                        >
                          Batafsil o‘rganish
                        </button>

                        <button
                          type="button"
                          onClick={() => onToggleFavorite(species.id)}
                          aria-label={
                            isFav
                              ? `${species.name}ni saqlanganlardan o‘chirish`
                              : `${species.name}ni saqlash`
                          }
                          className={`inline-flex h-9 items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium transition-colors cursor-pointer ${
                            isFav
                              ? 'bg-[#48D6E8]/15 text-[#48D6E8]'
                              : 'text-[#9BB4C0] hover:bg-white/5 hover:text-[#EAF7FA]'
                          }`}
                        >
                          <Bookmark
                            className="h-3.5 w-3.5"
                            fill={isFav ? 'currentColor' : 'none'}
                            aria-hidden="true"
                          />
                          <span>{isFav ? 'Saqlangan' : 'Saqlash'}</span>
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {filteredSpecies.length > 12 && (
              <div className="mt-10 flex justify-center">
                <button
                  type="button"
                  onClick={() => setShowAll((prev) => !prev)}
                  className="min-h-[44px] rounded-lg border border-white/20 bg-[#061F32] px-6 py-2.5 text-sm font-medium text-[#EAF7FA] transition-colors hover:border-[#48D6E8] cursor-pointer"
                >
                  {showAll
                    ? 'Kamroq ko‘rsatish (12 ta)'
                    : `Barcha ${filteredSpecies.length} ta turni ko‘rsatish`}
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
