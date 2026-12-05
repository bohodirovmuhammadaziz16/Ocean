import { useState } from 'react';
import { Thermometer, Gauge, Sun, Compass, ArrowUpRight } from 'lucide-react';
import { OCEAN_ZONES } from '../data/oceanZones';
import { MARINE_SPECIES } from '../data/marineSpecies';
import { DepthZoneId, MarineSpecies, OceanZone } from '../types/ocean';
import { SpeciesMedia } from './SpeciesIllustration';

interface DepthNavigatorProps {
  activeZoneId: DepthZoneId;
  exploredZoneIds: DepthZoneId[];
  onSelectZone: (zoneId: DepthZoneId) => void;
  onExploreZoneCatalog: (zoneId: DepthZoneId) => void;
  onSelectSpecies: (species: MarineSpecies) => void;
}

export function DepthNavigator({
  activeZoneId,
  exploredZoneIds,
  onSelectZone,
  onExploreZoneCatalog,
  onSelectSpecies,
}: DepthNavigatorProps) {
  const activeZone: OceanZone =
    OCEAN_ZONES.find((z) => z.id === activeZoneId) || OCEAN_ZONES[0];

  const [customDepth, setCustomDepth] = useState<number>(activeZone.minDepth + 20);

  const handleZoneClick = (zone: OceanZone) => {
    onSelectZone(zone.id);
    setCustomDepth(Math.round((zone.minDepth + zone.maxDepth) / 2));
  };

  const handleDepthScrub = (depthValue: number) => {
    setCustomDepth(depthValue);
    const matched =
      OCEAN_ZONES.find((z) => depthValue >= z.minDepth && depthValue <= z.maxDepth) ||
      OCEAN_ZONES[OCEAN_ZONES.length - 1];
    if (matched.id !== activeZoneId) {
      onSelectZone(matched.id);
    }
  };

  const zoneSpecies = MARINE_SPECIES.filter((s) =>
    activeZone.featuredSpeciesIds.includes(s.id)
  ).slice(0, 4);

  const estimatedAtmospheres = (1 + customDepth / 10).toFixed(1);

  return (
    <section
      id="zonalar"
      className="relative py-20 sm:py-28 transition-colors duration-700"
      style={{
        background: `linear-gradient(180deg, #031522 0%, ${activeZone.gradientFrom} 35%, ${activeZone.gradientTo} 100%)`,
      }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-widest uppercase text-[#48D6E8]">
              01 · Interaktiv chuqurlik tizimi
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#EAF7FA] sm:text-5xl [text-wrap:balance]">
              Okean zonalari bo‘ylab sho‘ng‘ish
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#9BB4C0]">
              Quyosh nuri porlagan yuzadan tortib, 11 kilometrlik Hadal botiqlarigacha bo‘lgan besh
              asosiy okean qatlamini ketma-ket tadqiq qiling.
            </p>
          </div>

          {/* Animated Depth Meter */}
          <div className="flex items-center gap-6 rounded-xl border border-white/10 bg-[#031522]/75 px-5 py-4">
            <div>
              <div className="text-xs text-[#9BB4C0]">Tanlangan chuqurlik</div>
              <div className="mt-0.5 font-mono-num text-2xl font-semibold text-[#48D6E8] sm:text-3xl">
                {customDepth.toLocaleString('en-US')} m
              </div>
            </div>
            <div className="h-10 w-px bg-white/10" aria-hidden="true" />
            <div>
              <div className="text-xs text-[#9BB4C0]">Taxminiy bosim</div>
              <div className="mt-0.5 font-mono-num text-lg font-medium text-[#EAF7FA]">
                {estimatedAtmospheres} atm
              </div>
            </div>
          </div>
        </div>

        {/* Continuous Depth Scrubber */}
        <div className="mt-8 rounded-xl border border-white/10 bg-[#031522]/55 p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#9BB4C0]">
            <label htmlFor="depth-scrubber" className="font-medium text-[#EAF7FA]">
              Chuqurlik o‘lchagichni suring (0 m – 11,000 m)
            </label>
            <span className="font-mono-num">
              {activeZone.name} · {activeZone.depthRangeLabel}
            </span>
          </div>
          <input
            id="depth-scrubber"
            type="range"
            min={0}
            max={11000}
            step={50}
            value={customDepth}
            onChange={(e) => handleDepthScrub(Number(e.target.value))}
            className="mt-4 h-2 w-full cursor-pointer appearance-none rounded-full bg-[#0B4560] accent-[#48D6E8]"
          />
          <div className="mt-2 flex justify-between font-mono-num text-[11px] text-[#9BB4C0]">
            <span>0 m</span>
            <span>200 m</span>
            <span>1,000 m</span>
            <span>4,000 m</span>
            <span>6,000 m</span>
            <span>11,000 m</span>
          </div>
        </div>

        {/* Main Split: Vertical Depth Rail (Left) + Active Zone Details (Right) */}
        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Vertical Zone Navigator */}
          <div className="lg:col-span-4">
            <div className="relative flex flex-col gap-3">
              {OCEAN_ZONES.map((zone) => {
                const isSelected = zone.id === activeZone.id;
                const isExplored = exploredZoneIds.includes(zone.id);
                return (
                  <button
                    key={zone.id}
                    type="button"
                    onClick={() => handleZoneClick(zone)}
                    className={`group relative flex w-full items-start justify-between gap-4 rounded-xl border p-4 text-left transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#48D6E8] ${
                      isSelected
                        ? 'border-[#48D6E8]/70 bg-[#031522]/85'
                        : 'border-white/10 bg-[#031522]/40 hover:border-white/25 hover:bg-[#031522]/65'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2 text-xs text-[#9BB4C0]">
                        <span className="font-mono-num text-[#48D6E8]">0{zone.order}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono-num">{zone.depthRangeLabel}</span>
                      </div>
                      <div className="mt-1 text-base font-semibold text-[#EAF7FA]">
                        {zone.name}
                      </div>
                      <div className="mt-0.5 text-xs text-[#9BB4C0]">{zone.scientificName}</div>
                    </div>

                    <span
                      className={`shrink-0 text-xs font-medium ${
                        isSelected
                          ? 'text-[#48D6E8]'
                          : isExplored
                          ? 'text-[#EAF7FA]/75'
                          : 'text-[#9BB4C0]/60'
                      }`}
                    >
                      {isSelected ? 'Faol' : isExplored ? 'Ko‘rilgan' : 'Tanlash'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Zone Environment Panel */}
          <div className="lg:col-span-8">
            <div className="overflow-hidden rounded-2xl border border-white/12 bg-[#031522]/80">
              {/* Top Zone Photography Banner */}
              <div className="relative h-56 w-full overflow-hidden sm:h-72">
                {activeZone.heroImage && (
                  <img
                    src={activeZone.heroImage}
                    alt={`${activeZone.name} ko‘rinishi`}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-700"
                  />
                )}
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#031522] via-[#031522]/45 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#9BB4C0]">
                    <span className="text-[#48D6E8] font-medium">{activeZone.scientificName}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono-num">{activeZone.depthRangeLabel}</span>
                  </div>
                  <h3 className="mt-1.5 font-display text-3xl font-semibold text-[#EAF7FA] sm:text-4xl">
                    {activeZone.name}
                  </h3>
                </div>
              </div>

              {/* Zone Telemetry & Educational Content */}
              <div className="p-6 sm:p-8">
                <p className="text-base leading-relaxed text-[#EAF7FA]/90">
                  {activeZone.description}
                </p>

                {/* Metrics Grid */}
                <div className="mt-6 grid gap-4 border-y border-white/10 py-5 sm:grid-cols-3">
                  <div className="flex items-start gap-3">
                    <Thermometer className="mt-0.5 h-4 w-4 shrink-0 text-[#48D6E8]" aria-hidden="true" />
                    <div>
                      <div className="text-xs text-[#9BB4C0]">Harorat</div>
                      <div className="mt-0.5 text-sm font-medium text-[#EAF7FA]">
                        {activeZone.temperature}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Gauge className="mt-0.5 h-4 w-4 shrink-0 text-[#48D6E8]" aria-hidden="true" />
                    <div>
                      <div className="text-xs text-[#9BB4C0]">Gidrostatik bosim</div>
                      <div className="mt-0.5 font-mono-num text-sm font-medium text-[#EAF7FA]">
                        {activeZone.pressure}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Sun className="mt-0.5 h-4 w-4 shrink-0 text-[#48D6E8]" aria-hidden="true" />
                    <div>
                      <div className="text-xs text-[#9BB4C0]">Yorug‘lik darajasi</div>
                      <div className="mt-0.5 text-sm font-medium text-[#EAF7FA]">
                        {activeZone.lightLevel}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Scientific Facts */}
                <div className="mt-6">
                  <h4 className="text-xs font-semibold tracking-wider uppercase text-[#9BB4C0]">
                    Ilmiy ma’lumotlar
                  </h4>
                  <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#EAF7FA]/85">
                    {activeZone.facts.map((fact, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <span className="font-mono-num text-xs text-[#48D6E8] pt-1">
                          0{index + 1}
                        </span>
                        <span>{fact}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Representative Species in this Zone */}
                <div className="mt-8">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h4 className="text-xs font-semibold tracking-wider uppercase text-[#9BB4C0]">
                      Ushbu zonadagi jonzotlar
                    </h4>
                    <button
                      type="button"
                      onClick={() => onExploreZoneCatalog(activeZone.id)}
                      className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#48D6E8] px-4 py-2 text-xs font-semibold text-[#031522] transition-colors hover:bg-[#70e3f0] cursor-pointer"
                    >
                      <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Zonani katalogda ochish</span>
                    </button>
                  </div>

                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    {zoneSpecies.map((sp) => (
                      <button
                        key={sp.id}
                        type="button"
                        onClick={() => onSelectSpecies(sp)}
                        className="group flex items-center gap-4 rounded-xl border border-white/10 bg-[#061F32]/70 p-3 text-left transition-colors hover:border-[#48D6E8]/50 cursor-pointer"
                      >
                        <div className="h-16 w-20 shrink-0 overflow-hidden rounded-lg">
                          <SpeciesMedia species={sp} aspectClass="h-full w-full" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="truncate text-sm font-semibold text-[#EAF7FA] group-hover:text-[#48D6E8]">
                            {sp.name}
                          </div>
                          <div className="truncate text-xs italic text-[#9BB4C0]">
                            {sp.scientificName}
                          </div>
                          <div className="mt-1 font-mono-num text-[11px] text-[#9BB4C0]">
                            {sp.depthLabel}
                          </div>
                        </div>
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-[#9BB4C0] group-hover:text-[#48D6E8]" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
