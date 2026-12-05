import { useState } from 'react';
import { Trash2, RotateCcw, Bookmark, MapPin, Award, Compass } from 'lucide-react';
import { MARINE_SPECIES } from '../data/marineSpecies';
import { OCEAN_LOCATIONS } from '../data/oceanLocations';
import { OCEAN_MISSIONS } from '../data/missionsAndFacts';
import { OCEAN_ZONES } from '../data/oceanZones';
import { DiscoveryStorageState, MarineSpecies } from '../types/ocean';
import { evaluateObjective } from './MissionsSection';
import { SpeciesMedia } from './SpeciesIllustration';

interface MyDiscoveriesProps {
  storageState: DiscoveryStorageState;
  onRemoveFavoriteSpecies: (id: string) => void;
  onRemoveSavedLocation: (id: string) => void;
  onSelectSpecies: (species: MarineSpecies) => void;
  onSelectLocationAndScroll: (locationId: string) => void;
  onResetCollection: () => void;
  onJumpToSection: (sectionId: string) => void;
}

export function MyDiscoveries({
  storageState,
  onRemoveFavoriteSpecies,
  onRemoveSavedLocation,
  onSelectSpecies,
  onSelectLocationAndScroll,
  onResetCollection,
  onJumpToSection,
}: MyDiscoveriesProps) {
  const [confirmReset, setConfirmReset] = useState(false);

  const savedSpecies = MARINE_SPECIES.filter((s) =>
    storageState.favoriteSpeciesIds.includes(s.id)
  );
  const savedLocations = OCEAN_LOCATIONS.filter((l) =>
    storageState.savedLocationIds.includes(l.id)
  );
  const completedMissions = OCEAN_MISSIONS.filter((mission) =>
    mission.objectives.every((obj) => evaluateObjective(obj, storageState))
  );
  const exploredZones = OCEAN_ZONES.filter((z) =>
    storageState.exploredZoneIds.includes(z.id)
  );

  return (
    <section id="kashfiyotlar" className="bg-[#061F32] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading + Reset Control */}
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-widest uppercase text-[#48D6E8]">
              05 · Shaxsiy tadqiqot jurnali
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#EAF7FA] sm:text-5xl [text-wrap:balance]">
              Mening kashfiyotlarim
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#9BB4C0]">
              Saqlangan dengiz jonzotlari, tanlangan okean hududlari va bajarilgan missiyalar
              brauzeringizda xavfsiz saqlanadi.
            </p>
          </div>

          <div className="flex items-center gap-3">
            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-white/15 bg-[#031522] px-4 py-2 text-xs font-medium text-[#9BB4C0] transition-colors hover:border-[#48D6E8]/50 hover:text-[#EAF7FA] cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>To‘plamni tozalash</span>
              </button>
            ) : (
              <div className="flex items-center gap-2 rounded-lg border border-white/20 bg-[#031522] p-1.5">
                <span className="px-2 text-xs text-[#EAF7FA]">Tozalansinmi?</span>
                <button
                  type="button"
                  onClick={() => {
                    onResetCollection();
                    setConfirmReset(false);
                  }}
                  className="rounded-md bg-[#48D6E8] px-3 py-1.5 text-xs font-semibold text-[#031522] cursor-pointer"
                >
                  Ha, tozalash
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="rounded-md px-3 py-1.5 text-xs text-[#9BB4C0] hover:text-[#EAF7FA] cursor-pointer"
                >
                  Bekor qilish
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Summary KPI Strip */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-white/10 bg-[#031522]/75 p-5">
            <div className="text-xs text-[#9BB4C0]">Saqlangan jonzotlar</div>
            <div className="mt-1 font-mono-num text-3xl font-semibold text-[#EAF7FA]">
              {savedSpecies.length}
            </div>
          </div>
          <div className="rounded-xl border border-white/10 bg-[#031522]/75 p-5">
            <div className="text-xs text-[#9BB4C0]">Saqlangan joylar</div>
            <div className="mt-1 font-mono-num text-3xl font-semibold text-[#EAF7FA]">
              {savedLocations.length}
            </div>
          </div>
          <div className="rounded-xl border border-white/10 bg-[#031522]/75 p-5">
            <div className="text-xs text-[#9BB4C0]">Bajarilgan missiyalar</div>
            <div className="mt-1 font-mono-num text-3xl font-semibold text-[#48D6E8]">
              {completedMissions.length}/{OCEAN_MISSIONS.length}
            </div>
          </div>
          <div className="rounded-xl border border-white/10 bg-[#031522]/75 p-5">
            <div className="text-xs text-[#9BB4C0]">O‘rganilgan zonalar</div>
            <div className="mt-1 font-mono-num text-3xl font-semibold text-[#EAF7FA]">
              {exploredZones.length}/{OCEAN_ZONES.length}
            </div>
          </div>
        </div>

        {/* Saved Species & Saved Locations Grid */}
        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Saved Marine Species */}
          <div className="lg:col-span-7">
            <div className="flex items-center justify-between">
              <h3 className="flex items-center gap-2 text-base font-semibold text-[#EAF7FA]">
                <Bookmark className="h-4 w-4 text-[#48D6E8]" aria-hidden="true" />
                <span>Sevimli dengiz jonzotlari</span>
              </h3>
              <button
                type="button"
                onClick={() => onJumpToSection('hayot')}
                className="text-xs text-[#48D6E8] hover:underline cursor-pointer"
              >
                Katalogga o‘tish
              </button>
            </div>

            {savedSpecies.length === 0 ? (
              <div className="mt-4 rounded-xl border border-dashed border-white/15 bg-[#031522]/45 p-8 text-center">
                <p className="text-sm text-[#EAF7FA]/85">Hali birorta jonzot saqlanmagan.</p>
                <p className="mt-1 text-xs text-[#9BB4C0]">
                  Dengiz hayoti bo‘limidan yoqtirgan jonzotlaringizni saqlang.
                </p>
              </div>
            ) : (
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {savedSpecies.map((sp) => (
                  <div
                    key={sp.id}
                    className="group flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#031522]/80 p-3"
                  >
                    <button
                      type="button"
                      onClick={() => onSelectSpecies(sp)}
                      className="flex min-w-0 flex-1 items-center gap-3 text-left cursor-pointer"
                    >
                      <div className="h-14 w-16 shrink-0 overflow-hidden rounded-lg">
                        <SpeciesMedia species={sp} aspectClass="h-full w-full" />
                      </div>
                      <div className="min-w-0">
                        <div className="truncate text-sm font-semibold text-[#EAF7FA] group-hover:text-[#48D6E8]">
                          {sp.name}
                        </div>
                        <div className="truncate text-xs italic text-[#9BB4C0]">
                          {sp.scientificName}
                        </div>
                        <div className="font-mono-num text-[11px] text-[#48D6E8]">
                          {sp.depthLabel}
                        </div>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => onRemoveFavoriteSpecies(sp.id)}
                      aria-label={`${sp.name}ni o‘chirish`}
                      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[#9BB4C0] transition-colors hover:bg-white/5 hover:text-[#EAF7FA] cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Saved Locations + Completed Missions */}
          <div className="space-y-8 lg:col-span-5">
            {/* Saved Ocean Locations */}
            <div>
              <div className="flex items-center justify-between">
                <h3 className="flex items-center gap-2 text-base font-semibold text-[#EAF7FA]">
                  <MapPin className="h-4 w-4 text-[#48D6E8]" aria-hidden="true" />
                  <span>Saqlangan okean hududlari</span>
                </h3>
                <button
                  type="button"
                  onClick={() => onJumpToSection('xarita')}
                  className="text-xs text-[#48D6E8] hover:underline cursor-pointer"
                >
                  Xaritani ochish
                </button>
              </div>

              {savedLocations.length === 0 ? (
                <div className="mt-4 rounded-xl border border-dashed border-white/15 bg-[#031522]/45 p-6 text-center">
                  <p className="text-sm text-[#EAF7FA]/85">Hali hududlar saqlanmagan.</p>
                </div>
              ) : (
                <div className="mt-4 space-y-3">
                  {savedLocations.map((loc) => (
                    <div
                      key={loc.id}
                      className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#031522]/80 p-3.5"
                    >
                      <button
                        type="button"
                        onClick={() => onSelectLocationAndScroll(loc.id)}
                        className="min-w-0 flex-1 text-left cursor-pointer"
                      >
                        <div className="truncate text-sm font-semibold text-[#EAF7FA] hover:text-[#48D6E8]">
                          {loc.name}
                        </div>
                        <div className="truncate text-xs text-[#9BB4C0]">
                          {loc.oceanOrSea} · <span className="font-mono-num">{loc.coordinates}</span>
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() => onRemoveSavedLocation(loc.id)}
                        aria-label={`${loc.name}ni o‘chirish`}
                        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[#9BB4C0] transition-colors hover:bg-white/5 hover:text-[#EAF7FA] cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Completed Missions & Explored Zones */}
            <div>
              <h3 className="flex items-center gap-2 text-base font-semibold text-[#EAF7FA]">
                <Award className="h-4 w-4 text-[#48D6E8]" aria-hidden="true" />
                <span>Yutuqlar va zonalar</span>
              </h3>

              <div className="mt-4 rounded-xl border border-white/10 bg-[#031522]/80 p-4 space-y-4">
                <div>
                  <div className="text-xs text-[#9BB4C0]">O‘rganilgan chuqurlik zonalari</div>
                  <div className="mt-1.5 flex flex-wrap gap-x-3 gap-y-1 text-xs text-[#EAF7FA]">
                    {exploredZones.map((z, idx) => (
                      <span key={z.id}>
                        {z.name}
                        {idx < exploredZones.length - 1 ? ' ·' : ''}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="border-t border-white/10 pt-3">
                  <div className="text-xs text-[#9BB4C0]">Yakunlangan missiya unvonlari</div>
                  {completedMissions.length === 0 ? (
                    <p className="mt-1 text-xs text-[#9BB4C0]/80">
                      Missiyalarni bajaring va unvonlarga ega bo‘ling.
                    </p>
                  ) : (
                    <ul className="mt-2 space-y-1.5">
                      {completedMissions.map((m) => (
                        <li key={m.id} className="flex items-center gap-2 text-xs text-[#48D6E8]">
                          <Compass className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>
                            {m.rewardTitle} ({m.title})
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
