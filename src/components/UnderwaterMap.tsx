import { useEffect, useMemo, useState } from 'react';
import { geoGraticule10, geoNaturalEarth1, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';
import type { Topology, GeometryCollection } from 'topojson-specification';
import countriesTopology from 'world-atlas/countries-110m.json';
import { Bookmark, MapPin, Waves, Compass, ZoomIn, ZoomOut, RotateCcw } from 'lucide-react';
import { OCEAN_LOCATIONS } from '../data/oceanLocations';
import { OceanLocation } from '../types/ocean';

interface UnderwaterMapProps {
  selectedLocationId: string;
  savedLocationIds: string[];
  visitedLocationIds: string[];
  onSelectLocation: (locationId: string) => void;
  onToggleSaveLocation: (locationId: string) => void;
}

type MapFilter = 'all' | 'ocean' | 'feature';

const CONTINENT_LABELS = [
  { name: 'Shimoliy Amerika', lon: -102, lat: 46 },
  { name: 'Janubiy Amerika', lon: -60, lat: -15 },
  { name: 'Yevropa', lon: 18, lat: 52 },
  { name: 'Afrika', lon: 21, lat: 6 },
  { name: 'Osiyo', lon: 92, lat: 46 },
  { name: 'Avstraliya', lon: 134, lat: -25 },
  { name: 'Antarktida', lon: 0, lat: -80 },
];

const OCEAN_BASIN_LABELS = [
  { name: 'TINCH OKEANI', lon: -145, lat: -6 },
  { name: 'TINCH OKEANI', lon: 158, lat: 24 },
  { name: 'ATLANTIKA OKEANI', lon: -38, lat: 22 },
  { name: 'HIND OKEANI', lon: 76, lat: -26 },
  { name: 'SHIMOLIY MUZ OKEANI', lon: 25, lat: 79 },
  { name: 'JANUBIY OKEAN', lon: -20, lat: -60 },
];

export function UnderwaterMap({
  selectedLocationId,
  savedLocationIds,
  visitedLocationIds,
  onSelectLocation,
  onToggleSaveLocation,
}: UnderwaterMapProps) {
  const [mapFilter, setMapFilter] = useState<MapFilter>('all');
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const activeLocation: OceanLocation =
    OCEAN_LOCATIONS.find((l) => l.id === selectedLocationId) || OCEAN_LOCATIONS[0];

  const [imgSrc, setImgSrc] = useState(activeLocation.image);

  useEffect(() => {
    setImgSrc(activeLocation.image);
  }, [activeLocation]);

  const isSaved = savedLocationIds.includes(activeLocation.id);

  // Build authentic Natural Earth SVG cartography
  const mapGeometry = useMemo(() => {
    const topo = countriesTopology as unknown as Topology<{
      countries: GeometryCollection;
      land: GeometryCollection;
    }>;

    const countriesGeo = feature(topo, topo.objects.countries);
    const projection = geoNaturalEarth1().fitExtent(
      [
        [14, 14],
        [986, 486],
      ],
      countriesGeo
    );
    const pathGenerator = geoPath(projection);
    const graticulePath = pathGenerator(geoGraticule10()) || '';
    const equatorPath =
      pathGenerator({
        type: 'LineString',
        coordinates: [
          [-180, 0],
          [180, 0],
        ],
      }) || '';

    const countryPaths = countriesGeo.features.map((feat, idx) => ({
      id: feat.id ?? idx,
      d: pathGenerator(feat) || '',
    }));

    const projectedContinents = CONTINENT_LABELS.map((c) => {
      const pt = projection([c.lon, c.lat]);
      return { ...c, x: pt?.[0] ?? 0, y: pt?.[1] ?? 0 };
    });

    const projectedOceans = OCEAN_BASIN_LABELS.map((o) => {
      const pt = projection([o.lon, o.lat]);
      return { ...o, x: pt?.[0] ?? 0, y: pt?.[1] ?? 0 };
    });

    const projectedLocations = OCEAN_LOCATIONS.map((loc) => {
      const pt = projection([loc.lon, loc.lat]);
      return {
        ...loc,
        projX: pt?.[0] ?? loc.svgX,
        projY: pt?.[1] ?? loc.svgY,
      };
    });

    return {
      graticulePath,
      equatorPath,
      countryPaths,
      projectedContinents,
      projectedOceans,
      projectedLocations,
    };
  }, []);

  const visibleLocations = useMemo(() => {
    if (mapFilter === 'all') return mapGeometry.projectedLocations;
    if (mapFilter === 'ocean') {
      return mapGeometry.projectedLocations.filter((l) => l.regionType === 'ocean');
    }
    return mapGeometry.projectedLocations.filter((l) => l.regionType !== 'ocean');
  }, [mapFilter, mapGeometry.projectedLocations]);

  const activeProjected =
    mapGeometry.projectedLocations.find((l) => l.id === activeLocation.id) ||
    mapGeometry.projectedLocations[0];

  // Calculate viewBox based on zoom centered around activeLocation when zoomed in
  const viewBox = useMemo(() => {
    if (zoomLevel <= 1) return '0 0 1000 500';
    const w = 1000 / zoomLevel;
    const h = 500 / zoomLevel;
    const cx = Math.max(w / 2, Math.min(1000 - w / 2, activeProjected.projX));
    const cy = Math.max(h / 2, Math.min(500 - h / 2, activeProjected.projY));
    return `${(cx - w / 2).toFixed(1)} ${(cy - h / 2).toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)}`;
  }, [zoomLevel, activeProjected]);

  return (
    <section id="xarita" className="bg-[#061F32] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-widest uppercase text-[#48D6E8]">
              03 · Global batimetrik atlas
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#EAF7FA] sm:text-5xl [text-wrap:balance]">
              Suv osti kashfiyot xaritasi
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#9BB4C0]">
              Haqiqiy geografik proyeksiyaga asoslangan interaktiv xarita orqali 5 ta okean va eng
              mashhur suv osti hududlarini yaqinlashtirib o‘rganing.
            </p>
          </div>

          <div className="font-mono-num text-xs text-[#9BB4C0]">
            Ko‘rilgan hududlar:{' '}
            <span className="text-[#48D6E8]">
              {visitedLocationIds.length}/{OCEAN_LOCATIONS.length}
            </span>
          </div>
        </div>

        {/* Filter + Quick Location Selector Toolbar */}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {OCEAN_LOCATIONS.map((loc) => {
              const active = loc.id === activeLocation.id;
              return (
                <button
                  key={loc.id}
                  type="button"
                  onClick={() => onSelectLocation(loc.id)}
                  className={`min-h-[38px] rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#48D6E8] text-[#031522] font-semibold'
                      : 'border border-white/10 bg-[#031522]/75 text-[#9BB4C0] hover:border-[#48D6E8]/40 hover:text-[#EAF7FA]'
                  }`}
                >
                  {loc.name}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-1 rounded-lg bg-[#031522] p-1 self-start shrink-0">
            {[
              { id: 'all', label: 'Barchasi' },
              { id: 'ocean', label: 'Okeanlar' },
              { id: 'feature', label: 'Botiq va riflar' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setMapFilter(tab.id as MapFilter)}
                className={`rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  mapFilter === tab.id
                    ? 'bg-[#0B4560] text-[#EAF7FA]'
                    : 'text-[#9BB4C0] hover:text-[#EAF7FA]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Map + Selected Location Inspector */}
        <div className="mt-6 grid gap-8 lg:grid-cols-12">
          {/* Interactive Natural Earth Bathymetric World Map */}
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-2xl border border-white/12 bg-[#031522] p-3 sm:p-5">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#9BB4C0]">
                <span>
                  Tanlangan: <strong className="text-[#EAF7FA]">{activeLocation.name}</strong>
                </span>
                <div className="flex items-center gap-2">
                  <span className="font-mono-num text-[#48D6E8]">{activeLocation.coordinates}</span>
                  <div className="flex items-center gap-1 rounded-md border border-white/10 bg-[#061F32] p-0.5">
                    <button
                      type="button"
                      onClick={() => setZoomLevel((z) => Math.min(2.4, +(z + 0.4).toFixed(1)))}
                      aria-label="Xaritani yaqinlashtirish"
                      className="inline-flex h-7 w-7 items-center justify-center rounded text-[#EAF7FA] hover:bg-[#0B4560] cursor-pointer"
                    >
                      <ZoomIn className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setZoomLevel((z) => Math.max(1, +(z - 0.4).toFixed(1)))}
                      aria-label="Xaritani uzoqlashtirish"
                      className="inline-flex h-7 w-7 items-center justify-center rounded text-[#EAF7FA] hover:bg-[#0B4560] cursor-pointer"
                    >
                      <ZoomOut className="h-3.5 w-3.5" />
                    </button>
                    {zoomLevel > 1 && (
                      <button
                        type="button"
                        onClick={() => setZoomLevel(1)}
                        aria-label="Xarita ko‘rinishini tiklash"
                        className="inline-flex h-7 w-7 items-center justify-center rounded text-[#48D6E8] hover:bg-[#0B4560] cursor-pointer"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              </div>

              <svg
                viewBox={viewBox}
                className="h-auto w-full rounded-xl bg-[#031320] transition-all duration-300"
                role="img"
                aria-label="Okeanlar va suv osti nuqtalari haqiqiy geografik xaritasi"
              >
                <defs>
                  <radialGradient id="bathymetry-bg" cx="50%" cy="48%" r="65%">
                    <stop offset="0%" stopColor="#093852" stopOpacity="0.6" />
                    <stop offset="100%" stopColor="#020D17" stopOpacity="1" />
                  </radialGradient>
                </defs>

                <rect width="1000" height="500" fill="url(#bathymetry-bg)" />

                {/* Lat/Lon Graticule Grid */}
                <path
                  d={mapGeometry.graticulePath}
                  fill="none"
                  stroke="#48D6E8"
                  strokeOpacity="0.11"
                  strokeWidth="0.55"
                />

                {/* Equator Highlight Line */}
                <path
                  d={mapGeometry.equatorPath}
                  fill="none"
                  stroke="#48D6E8"
                  strokeOpacity="0.28"
                  strokeWidth="0.9"
                  strokeDasharray="4 4"
                />

                {/* Real World Landmasses & Country Borders */}
                <g>
                  {mapGeometry.countryPaths.map((c) => (
                    <path
                      key={c.id}
                      d={c.d}
                      fill="#0D2C40"
                      stroke="#215B7C"
                      strokeWidth="0.55"
                    />
                  ))}
                </g>

                {/* Continent Name Labels */}
                <g className="pointer-events-none select-none">
                  {mapGeometry.projectedContinents.map((cont) => (
                    <text
                      key={cont.name}
                      x={cont.x}
                      y={cont.y}
                      textAnchor="middle"
                      fill="#9BB4C0"
                      fillOpacity="0.55"
                      fontSize="9.5"
                      fontWeight="500"
                    >
                      {cont.name}
                    </text>
                  ))}
                </g>

                {/* Ocean Basin Watermark Labels (Purposeful Geographic Labels) */}
                <g className="pointer-events-none select-none">
                  {mapGeometry.projectedOceans.map((oc, idx) => (
                    <text
                      key={`${oc.name}-${idx}`}
                      x={oc.x}
                      y={oc.y}
                      textAnchor="middle"
                      fill="#48D6E8"
                      fillOpacity="0.28"
                      fontSize="10"
                      letterSpacing="2"
                      fontWeight="600"
                    >
                      {oc.name}
                    </text>
                  ))}
                </g>

                {/* Interactive Underwater Location Pins */}
                {visibleLocations.map((loc) => {
                  const isActive = loc.id === activeLocation.id;
                  const isHovered = hoveredId === loc.id;
                  const isVisited = visitedLocationIds.includes(loc.id);
                  const scaleInv = 1 / Math.sqrt(zoomLevel);

                  return (
                    <g
                      key={loc.id}
                      transform={`translate(${loc.projX}, ${loc.projY}) scale(${scaleInv})`}
                      onClick={() => onSelectLocation(loc.id)}
                      onMouseEnter={() => setHoveredId(loc.id)}
                      onMouseLeave={() => setHoveredId(null)}
                      className="cursor-pointer"
                      role="button"
                      tabIndex={0}
                      aria-label={`${loc.name} (${loc.coordinates})`}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          onSelectLocation(loc.id);
                        }
                      }}
                    >
                      {/* Generous invisible hit area */}
                      <circle r="20" fill="transparent" />

                      {/* Selection rings */}
                      {isActive && (
                        <>
                          <circle
                            r="16"
                            fill="#48D6E8"
                            fillOpacity="0.14"
                            stroke="#48D6E8"
                            strokeWidth="1.3"
                          />
                          <circle
                            r="24"
                            fill="none"
                            stroke="#48D6E8"
                            strokeOpacity="0.35"
                            strokeWidth="0.9"
                            strokeDasharray="3 3"
                          />
                        </>
                      )}

                      {/* Pin shape: diamond for trenches, circle for oceans/seas/reefs */}
                      {loc.regionType === 'trench' ? (
                        <polygon
                          points="0,-9 9,0 0,9 -9,0"
                          fill={isActive ? '#48D6E8' : '#0B4560'}
                          stroke="#EAF7FA"
                          strokeWidth="1.6"
                        />
                      ) : (
                        <circle
                          r={isActive || isHovered ? 7.5 : 5.5}
                          fill={isActive ? '#48D6E8' : isVisited ? '#EAF7FA' : '#0B4560'}
                          stroke="#EAF7FA"
                          strokeWidth="1.6"
                        />
                      )}

                      {/* Label pill plate on SVG for high legibility */}
                      <g transform={`translate(0, ${loc.lat > 65 ? 21 : -14})`}>
                        <rect
                          x="-56"
                          y="-11"
                          width="112"
                          height="16"
                          rx="4"
                          fill="#031522"
                          fillOpacity={isActive || isHovered ? 0.92 : 0.72}
                          stroke={isActive ? '#48D6E8' : '#1E4A66'}
                          strokeWidth="0.7"
                        />
                        <text
                          y="0.5"
                          textAnchor="middle"
                          fill={isActive ? '#48D6E8' : '#EAF7FA'}
                          fontSize="9.2"
                          fontWeight={isActive ? '700' : '500'}
                          className="select-none"
                        >
                          {loc.name}
                        </text>
                      </g>
                    </g>
                  );
                })}
              </svg>

              {/* Map Legend */}
              <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-xs text-[#9BB4C0]">
                <div className="flex flex-wrap items-center gap-4">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#48D6E8]" />
                    <span>Tanlangan nuqta</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-block h-2.5 w-2.5 rotate-45 border border-[#EAF7FA] bg-[#0B4560]" />
                    <span>Chuqur botiq</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-block h-2.5 w-2.5 rounded-full border border-[#EAF7FA] bg-[#EAF7FA]" />
                    <span>O‘rganilgan hudud</span>
                  </span>
                </div>
                <span className="font-mono-num text-[11px]">
                  Ekvator · 0° · Masshtab {zoomLevel}x
                </span>
              </div>
            </div>
          </div>

          {/* Selected Location Details */}
          <div className="lg:col-span-5">
            <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-white/12 bg-[#031522]">
              <div className="relative h-56 w-full overflow-hidden bg-[#061F32]">
                <img
                  src={imgSrc}
                  alt={activeLocation.name}
                  referrerPolicy="no-referrer"
                  onError={() => {
                    if (imgSrc !== activeLocation.fallbackImage) {
                      setImgSrc(activeLocation.fallbackImage);
                    }
                  }}
                  className="h-full w-full object-cover"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#031522] via-[#031522]/35 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute bottom-4 left-5 right-5">
                  <div className="text-xs text-[#48D6E8]">{activeLocation.oceanOrSea}</div>
                  <h3 className="mt-0.5 font-display text-2xl font-semibold text-[#EAF7FA] sm:text-3xl">
                    {activeLocation.name}
                  </h3>
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                <div>
                  <p className="text-sm leading-relaxed text-[#EAF7FA]/90">
                    {activeLocation.description}
                  </p>

                  <div className="mt-5 space-y-3 border-y border-white/10 py-4 text-sm">
                    <div className="flex items-start gap-3">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#48D6E8]" aria-hidden="true" />
                      <div>
                        <span className="text-xs text-[#9BB4C0]">Koordinatalar: </span>
                        <span className="font-mono-num text-[#EAF7FA]">
                          {activeLocation.coordinates}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Waves className="mt-0.5 h-4 w-4 shrink-0 text-[#48D6E8]" aria-hidden="true" />
                      <div>
                        <span className="text-xs text-[#9BB4C0]">Chuqurlik: </span>
                        <span className="font-mono-num text-[#EAF7FA]">
                          {activeLocation.depthInfo}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Compass className="mt-0.5 h-4 w-4 shrink-0 text-[#48D6E8]" aria-hidden="true" />
                      <div>
                        <span className="text-xs text-[#9BB4C0]">Bioxilma-xillik: </span>
                        <span className="text-[#EAF7FA]/90">{activeLocation.biodiversity}</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4">
                    <div className="text-xs font-semibold tracking-wider uppercase text-[#9BB4C0]">
                      Ekologik va ilmiy faktlar
                    </div>
                    <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-[#9BB4C0]">
                      {activeLocation.environmentalFacts.map((f, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="font-mono-num text-[#48D6E8]">•</span>
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => onToggleSaveLocation(activeLocation.id)}
                    className={`flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition-colors cursor-pointer ${
                      isSaved
                        ? 'bg-[#48D6E8] text-[#031522]'
                        : 'border border-white/20 bg-[#061F32] text-[#EAF7FA] hover:border-[#48D6E8]'
                    }`}
                  >
                    <Bookmark className="h-4 w-4" aria-hidden="true" />
                    <span>{isSaved ? 'Kashfiyotlarga saqlangan' : 'Ushbu joyni saqlash'}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
