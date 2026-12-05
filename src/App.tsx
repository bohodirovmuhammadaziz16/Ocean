import { useCallback, useEffect, useState } from 'react';
import { DiveLoader } from './components/DiveLoader';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { DepthNavigator } from './components/DepthNavigator';
import { MarineLifeExplorer } from './components/MarineLifeExplorer';
import { UnderwaterMap } from './components/UnderwaterMap';
import { MissionsSection } from './components/MissionsSection';
import { MyDiscoveries } from './components/MyDiscoveries';
import { OceanFactsSection } from './components/OceanFactsSection';
import { SpeciesDetailModal } from './components/SpeciesDetailModal';
import { Footer } from './components/Footer';
import { OCEAN_ZONES } from './data/oceanZones';
import { DepthZoneId, DiscoveryStorageState, MarineSpecies } from './types/ocean';
import {
  clearDiscoveryState,
  loadDiscoveryState,
  saveDiscoveryState,
} from './utils/storage';

const SECTION_IDS = [
  'bosh-sahifa',
  'zonalar',
  'hayot',
  'xarita',
  'missiyalar',
  'kashfiyotlar',
  'haqida',
];

export default function App() {
  const [loaded, setLoaded] = useState(false);
  const [activeSection, setActiveSection] = useState('bosh-sahifa');
  const [activeZoneId, setActiveZoneId] = useState<DepthZoneId>('sunlit');
  const [catalogZoneFilter, setCatalogZoneFilter] = useState<DepthZoneId | 'all'>('all');
  const [selectedSpecies, setSelectedSpecies] = useState<MarineSpecies | null>(null);
  const [selectedLocationId, setSelectedLocationId] = useState<string>('mariana-trench');

  const [storageState, setStorageState] = useState<DiscoveryStorageState>(() =>
    loadDiscoveryState()
  );

  // Sync changes to LocalStorage
  useEffect(() => {
    saveDiscoveryState(storageState);
  }, [storageState]);

  // Track active section on scroll
  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(id);
          }
        },
        { rootMargin: '-35% 0px -50% 0px', threshold: 0.05 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, []);

  const scrollToSection = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSelectZone = useCallback((zoneId: DepthZoneId) => {
    setActiveZoneId(zoneId);
    setStorageState((prev) => {
      if (prev.exploredZoneIds.includes(zoneId)) return prev;
      return {
        ...prev,
        exploredZoneIds: [...prev.exploredZoneIds, zoneId],
      };
    });
  }, []);

  const handleExploreZoneCatalog = useCallback(
    (zoneId: DepthZoneId) => {
      handleSelectZone(zoneId);
      setCatalogZoneFilter(zoneId);
      scrollToSection('hayot');
    },
    [handleSelectZone, scrollToSection]
  );

  const handleSelectSpecies = useCallback((species: MarineSpecies) => {
    setSelectedSpecies(species);
    setStorageState((prev) => {
      if (prev.inspectedSpeciesIds.includes(species.id)) return prev;
      return {
        ...prev,
        inspectedSpeciesIds: [...prev.inspectedSpeciesIds, species.id],
      };
    });
  }, []);

  const handleToggleFavoriteSpecies = useCallback((speciesId: string) => {
    setStorageState((prev) => {
      const exists = prev.favoriteSpeciesIds.includes(speciesId);
      return {
        ...prev,
        favoriteSpeciesIds: exists
          ? prev.favoriteSpeciesIds.filter((id) => id !== speciesId)
          : [...prev.favoriteSpeciesIds, speciesId],
      };
    });
  }, []);

  const handleSelectLocation = useCallback((locationId: string) => {
    setSelectedLocationId(locationId);
    setStorageState((prev) => {
      if (prev.visitedLocationIds.includes(locationId)) return prev;
      return {
        ...prev,
        visitedLocationIds: [...prev.visitedLocationIds, locationId],
      };
    });
  }, []);

  const handleToggleSaveLocation = useCallback((locationId: string) => {
    setStorageState((prev) => {
      const exists = prev.savedLocationIds.includes(locationId);
      return {
        ...prev,
        savedLocationIds: exists
          ? prev.savedLocationIds.filter((id) => id !== locationId)
          : [...prev.savedLocationIds, locationId],
      };
    });
  }, []);

  const handleSelectLocationAndScroll = useCallback(
    (locationId: string) => {
      handleSelectLocation(locationId);
      scrollToSection('xarita');
    },
    [handleSelectLocation, scrollToSection]
  );

  const handleResetCollection = useCallback(() => {
    const fresh = clearDiscoveryState();
    setStorageState(fresh);
  }, []);

  const activeZone = OCEAN_ZONES.find((z) => z.id === activeZoneId) || OCEAN_ZONES[0];

  return (
    <div className="min-h-screen bg-[#031522] text-[#EAF7FA]">
      {!loaded && <DiveLoader onComplete={() => setLoaded(true)} />}

      <Navbar
        activeSection={activeSection}
        currentDepthMeters={activeZone.minDepth}
        onNavigate={scrollToSection}
        onDiveStart={() => scrollToSection('zonalar')}
      />

      <main>
        <HeroSection
          activeZoneId={activeZoneId}
          onDive={() => scrollToSection('zonalar')}
          onExploreWorld={() => scrollToSection('hayot')}
        />

        <DepthNavigator
          activeZoneId={activeZoneId}
          exploredZoneIds={storageState.exploredZoneIds}
          onSelectZone={handleSelectZone}
          onExploreZoneCatalog={handleExploreZoneCatalog}
          onSelectSpecies={handleSelectSpecies}
        />

        <MarineLifeExplorer
          selectedZoneFilter={catalogZoneFilter}
          onZoneFilterChange={setCatalogZoneFilter}
          favoriteIds={storageState.favoriteSpeciesIds}
          inspectedIds={storageState.inspectedSpeciesIds}
          onToggleFavorite={handleToggleFavoriteSpecies}
          onSelectSpecies={handleSelectSpecies}
        />

        <UnderwaterMap
          selectedLocationId={selectedLocationId}
          savedLocationIds={storageState.savedLocationIds}
          visitedLocationIds={storageState.visitedLocationIds}
          onSelectLocation={handleSelectLocation}
          onToggleSaveLocation={handleToggleSaveLocation}
        />

        <MissionsSection
          storageState={storageState}
          onJumpToSection={scrollToSection}
        />

        <MyDiscoveries
          storageState={storageState}
          onRemoveFavoriteSpecies={handleToggleFavoriteSpecies}
          onRemoveSavedLocation={handleToggleSaveLocation}
          onSelectSpecies={handleSelectSpecies}
          onSelectLocationAndScroll={handleSelectLocationAndScroll}
          onResetCollection={handleResetCollection}
          onJumpToSection={scrollToSection}
        />

        <OceanFactsSection />
      </main>

      <Footer onNavigate={scrollToSection} />

      <SpeciesDetailModal
        species={selectedSpecies}
        isFavorite={
          selectedSpecies
            ? storageState.favoriteSpeciesIds.includes(selectedSpecies.id)
            : false
        }
        isInspected={
          selectedSpecies
            ? storageState.inspectedSpeciesIds.includes(selectedSpecies.id)
            : false
        }
        onClose={() => setSelectedSpecies(null)}
        onToggleFavorite={handleToggleFavoriteSpecies}
      />
    </div>
  );
}
