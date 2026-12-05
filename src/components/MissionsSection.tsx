import { CheckCircle2, Circle, Award, ArrowRight } from 'lucide-react';
import { OCEAN_MISSIONS } from '../data/missionsAndFacts';
import { MARINE_SPECIES } from '../data/marineSpecies';
import { DiscoveryStorageState, MissionObjective } from '../types/ocean';

interface MissionsSectionProps {
  storageState: DiscoveryStorageState;
  onJumpToSection: (sectionId: string) => void;
}

export function evaluateObjective(
  obj: MissionObjective,
  state: DiscoveryStorageState
): boolean {
  switch (obj.type) {
    case 'species_count':
      return state.inspectedSpeciesIds.length >= Number(obj.targetValue);
    case 'specific_species':
      return state.inspectedSpeciesIds.includes(String(obj.targetValue));
    case 'zone':
      return state.exploredZoneIds.includes(obj.targetValue as never);
    case 'location':
      return state.visitedLocationIds.includes(String(obj.targetValue));
    case 'deep_rare': {
      const rareInspected = state.inspectedSpeciesIds.filter((id) =>
        MARINE_SPECIES.find((s) => s.id === id && s.isDeepSeaRare)
      );
      return rareInspected.length >= Number(obj.targetValue);
    }
    case 'coral_species': {
      const coralInspected = state.inspectedSpeciesIds.filter((id) =>
        MARINE_SPECIES.find((s) => s.id === id && s.isCoralReef)
      );
      return coralInspected.length >= Number(obj.targetValue);
    }
    default:
      return false;
  }
}

export function MissionsSection({
  storageState,
  onJumpToSection,
}: MissionsSectionProps) {
  const completedCount = OCEAN_MISSIONS.filter((mission) =>
    mission.objectives.every((obj) => evaluateObjective(obj, storageState))
  ).length;

  return (
    <section id="missiyalar" className="bg-[#031522] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-widest uppercase text-[#48D6E8]">
              04 · Interaktiv tadqiqot topshiriqlari
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#EAF7FA] sm:text-5xl [text-wrap:balance]">
              Okean missiyalari
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#9BB4C0]">
              Zonalarga sho‘ng‘ing, jonzotlarni o‘rganing va xaritadagi nuqtalarni oching — har bir
              harakatingiz ekspeditsiya missiyalarini avtomatik olg‘a siljitadi.
            </p>
          </div>

          <div className="flex items-center gap-4 rounded-xl border border-white/10 bg-[#061F32] px-5 py-3.5">
            <Award className="h-5 w-5 text-[#48D6E8]" aria-hidden="true" />
            <div>
              <div className="text-xs text-[#9BB4C0]">Bajarilgan missiyalar</div>
              <div className="font-mono-num text-xl font-semibold text-[#EAF7FA]">
                {completedCount} / {OCEAN_MISSIONS.length}
              </div>
            </div>
          </div>
        </div>

        {/* Missions Grid */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {OCEAN_MISSIONS.map((mission) => {
            const objectiveStates = mission.objectives.map((obj) => ({
              obj,
              done: evaluateObjective(obj, storageState),
            }));
            const doneCount = objectiveStates.filter((o) => o.done).length;
            const totalCount = objectiveStates.length;
            const percent = Math.round((doneCount / totalCount) * 100);
            const isCompleted = doneCount === totalCount;

            const targetSection =
              mission.id === 'mission-deep-ocean'
                ? 'zonalar'
                : mission.id === 'mission-mariana' || mission.id === 'mission-coral-reefs'
                ? 'xarita'
                : 'hayot';

            return (
              <div
                key={mission.id}
                className={`flex flex-col justify-between rounded-2xl border p-6 transition-colors ${
                  isCompleted
                    ? 'border-[#48D6E8]/55 bg-[#061F32]'
                    : 'border-white/10 bg-[#061F32]/65'
                }`}
              >
                <div>
                  {/* Quiet metadata header */}
                  <div className="flex items-center justify-between text-xs text-[#9BB4C0]">
                    <span>Qiyinlik: {mission.difficulty}</span>
                    <span
                      className={`font-medium ${
                        isCompleted ? 'text-[#48D6E8]' : 'text-[#9BB4C0]'
                      }`}
                    >
                      {isCompleted ? 'Bajarildi' : 'Jarayonda'}
                    </span>
                  </div>

                  <h3 className="mt-2 font-display text-2xl font-semibold text-[#EAF7FA]">
                    {mission.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#9BB4C0]">
                    {mission.description}
                  </p>

                  {/* Progress Bar */}
                  <div className="mt-5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[#9BB4C0]">Bajarilish darajasi</span>
                      <span className="font-mono-num text-[#EAF7FA]">
                        {doneCount}/{totalCount} ({percent}%)
                      </span>
                    </div>
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#031522]">
                      <div
                        className="h-full bg-[#48D6E8] transition-all duration-500"
                        style={{ width: `${percent}%` }}
                      />
                    </div>
                  </div>

                  {/* Objectives Checklist */}
                  <ul className="mt-5 space-y-2.5 border-t border-white/10 pt-4 text-xs">
                    {objectiveStates.map(({ obj, done }) => (
                      <li
                        key={obj.id}
                        className={`flex items-start gap-2.5 ${
                          done ? 'text-[#EAF7FA]' : 'text-[#9BB4C0]'
                        }`}
                      >
                        {done ? (
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#48D6E8]" aria-hidden="true" />
                        ) : (
                          <Circle className="mt-0.5 h-4 w-4 shrink-0 text-[#9BB4C0]/50" aria-hidden="true" />
                        )}
                        <span>{obj.label}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Reward & Action Footer */}
                <div className="mt-6 border-t border-white/10 pt-4">
                  <div className="text-xs text-[#9BB4C0]">
                    Mukofot:{' '}
                    <span className={isCompleted ? 'font-semibold text-[#48D6E8]' : 'text-[#EAF7FA]'}>
                      {mission.rewardTitle}
                    </span>
                  </div>
                  {isCompleted ? (
                    <p className="mt-1 text-xs text-[#48D6E8]/90">{mission.rewardDetail}</p>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onJumpToSection(targetSection)}
                      className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#48D6E8] hover:underline cursor-pointer"
                    >
                      <span>Missiyani davom ettirish</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
