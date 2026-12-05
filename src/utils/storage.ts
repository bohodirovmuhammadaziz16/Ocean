import { DepthZoneId, DiscoveryStorageState } from '../types/ocean';

const STORAGE_KEY = 'deep_world_discoveries_v1';

export const DEFAULT_DISCOVERY_STATE: DiscoveryStorageState = {
  favoriteSpeciesIds: [],
  inspectedSpeciesIds: [],
  savedLocationIds: [],
  visitedLocationIds: [],
  exploredZoneIds: ['sunlit'],
  completedMissionIds: [],
  manualChecklistIds: [],
};

export function loadDiscoveryState(): DiscoveryStorageState {
  if (typeof window === 'undefined') {
    return DEFAULT_DISCOVERY_STATE;
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return DEFAULT_DISCOVERY_STATE;
    }
    const parsed = JSON.parse(raw) as Partial<DiscoveryStorageState>;
    return {
      favoriteSpeciesIds: Array.isArray(parsed.favoriteSpeciesIds) ? parsed.favoriteSpeciesIds : [],
      inspectedSpeciesIds: Array.isArray(parsed.inspectedSpeciesIds) ? parsed.inspectedSpeciesIds : [],
      savedLocationIds: Array.isArray(parsed.savedLocationIds) ? parsed.savedLocationIds : [],
      visitedLocationIds: Array.isArray(parsed.visitedLocationIds) ? parsed.visitedLocationIds : [],
      exploredZoneIds:
        Array.isArray(parsed.exploredZoneIds) && parsed.exploredZoneIds.length > 0
          ? (parsed.exploredZoneIds as DepthZoneId[])
          : ['sunlit'],
      completedMissionIds: Array.isArray(parsed.completedMissionIds) ? parsed.completedMissionIds : [],
      manualChecklistIds: Array.isArray(parsed.manualChecklistIds) ? parsed.manualChecklistIds : [],
    };
  } catch {
    return DEFAULT_DISCOVERY_STATE;
  }
}

export function saveDiscoveryState(state: DiscoveryStorageState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function clearDiscoveryState(): DiscoveryStorageState {
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  }
  return { ...DEFAULT_DISCOVERY_STATE };
}
