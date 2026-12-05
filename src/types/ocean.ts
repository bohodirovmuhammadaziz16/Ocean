export type DepthZoneId =
  | 'sunlit'
  | 'twilight'
  | 'midnight'
  | 'abyssal'
  | 'hadal';

export type SpeciesCategory =
  | 'Sutemizuvchilar'
  | 'Baliqlar'
  | 'Boshoyoqlilar'
  | 'Cnidaria va qisqichbaqasimonlar'
  | 'Sudralib yuruvchilar';

export type SilhouetteType =
  | 'whale'
  | 'dolphin'
  | 'shark'
  | 'turtle'
  | 'jellyfish'
  | 'octopus'
  | 'squid'
  | 'manta'
  | 'seahorse'
  | 'reefFish'
  | 'eel'
  | 'swordfish'
  | 'anglerfish'
  | 'isopod'
  | 'nautilus'
  | 'coral';

export interface OceanZone {
  id: DepthZoneId;
  order: number;
  name: string;
  scientificName: string;
  depthRangeLabel: string;
  minDepth: number;
  maxDepth: number;
  temperature: string;
  pressure: string;
  lightLevel: string;
  description: string;
  facts: string[];
  gradientFrom: string;
  gradientTo: string;
  fogColorHex: number;
  rayOpacity: number;
  accentHex: string;
  heroImage?: string;
  featuredSpeciesIds: string[];
}

export interface MarineSpecies {
  id: string;
  name: string;
  scientificName: string;
  category: SpeciesCategory;
  zoneId: DepthZoneId;
  depthMin: number;
  depthMax: number;
  depthLabel: string;
  habitat: string;
  size: string;
  diet: string;
  conservationStatus: string;
  conservationCode: 'LC' | 'NT' | 'VU' | 'EN' | 'CR' | 'DD';
  summary: string;
  interestingFacts: string[];
  image?: string;
  fallbackImage: string;
  silhouette: SilhouetteType;
  plateTint: string;
  isDeepSeaRare?: boolean;
  isCoralReef?: boolean;
}

export interface OceanLocation {
  id: string;
  name: string;
  oceanOrSea: string;
  coordinates: string;
  lon: number;
  lat: number;
  depthInfo: string;
  maxDepthMeters: number;
  biodiversity: string;
  environmentalFacts: string[];
  description: string;
  image: string;
  fallbackImage: string;
  svgX: number;
  svgY: number;
  regionType: 'trench' | 'reef' | 'sea' | 'ocean';
}

export interface MissionObjective {
  id: string;
  label: string;
  type: 'species_count' | 'specific_species' | 'zone' | 'location' | 'deep_rare' | 'coral_species';
  targetValue: number | string;
}

export interface OceanMission {
  id: string;
  title: string;
  description: string;
  difficulty: 'Oson' | 'O‘rta' | 'Murakkab';
  rewardTitle: string;
  rewardDetail: string;
  objectives: MissionObjective[];
}

export interface OceanFact {
  id: string;
  category: string;
  title: string;
  fact: string;
  sourceNote: string;
}

export interface DiscoveryStorageState {
  favoriteSpeciesIds: string[];
  inspectedSpeciesIds: string[];
  savedLocationIds: string[];
  visitedLocationIds: string[];
  exploredZoneIds: DepthZoneId[];
  completedMissionIds: string[];
  manualChecklistIds: string[];
}
