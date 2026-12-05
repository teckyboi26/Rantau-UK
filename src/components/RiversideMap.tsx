import { useState, useRef } from 'react';
import { motion } from 'motion/react';
import {
  MapPin,
  Clock,
  Layers,
  Plus,
  Minus,
  RotateCcw,
  Navigation,
} from 'lucide-react';
import { GENERATED_IMAGES } from '../data/rantauContent';

interface FestivalZone {
  id: string;
  label: string;
  subtitle: string;
  hours: string;
  detail: string;
  /** Exact visual anchor on the 16:9 London Riverside cartographic map (0-100%) */
  xPct: number;
  yPct: number;
  coordsLabel: string;
}

const FESTIVAL_ZONES: FestivalZone[] = [
  {
    id: 'jalan-makan',
    label: 'Jalan Makan',
    subtitle: '60 Malaysian Food & Craft Stalls',
    hours: '11:00–20:30 BST',
    detail:
      'Stalls representing all 13 states — nasi kandar, laksa Sarawak, satay Kajang, roti jala, kuih-muih and freshly shaved cendol.',
    xPct: 43,
    yPct: 44,
    coordsLabel: 'Central Avenue · Gate A',
  },
  {
    id: 'pentas-utama',
    label: 'Pentas Utama',
    subtitle: 'Main Cultural & Concert Stage',
    hours: '12:00–21:00 BST',
    detail:
      'Kompang & silat opening, sape music from Sarawak and Sabah, Chinese orchestra, bharatanatyam and Saturday evening headline band.',
    xPct: 33,
    yPct: 50,
    coordsLabel: 'West Meadow Lawn',
  },
  {
    id: 'kampung-kids',
    label: 'Kampung Kids',
    subtitle: 'Family Meadow & Wau Workshops',
    hours: '11:00–17:30 BST',
    detail:
      'Free wau-making tables, congkak tournaments, batik wax painting and Sunday midday kite-flying competition for under-12s.',
    xPct: 48,
    yPct: 65,
    coordsLabel: 'South Kite Field',
  },
  {
    id: 'rantau-talks',
    label: 'Rantau Talks Tent',
    subtitle: 'Careers, Founders & Homecoming',
    hours: '13:30–17:00 BST',
    detail:
      'Intimate Q&As with Malaysian professionals, UK alumni, startup founders and the Arrival Buddy volunteers.',
    xPct: 57,
    yPct: 36,
    coordsLabel: 'Lakeside Pavilion',
  },
  {
    id: 'pasar-malam',
    label: 'Pasar Malam',
    subtitle: 'Twilight String-Light Promenade',
    hours: '18:00–21:00 BST',
    detail:
      'As evening falls, festoon lights illuminate the riverside avenue for night snacks, acoustic sets and Sunday’s closing lantern walk.',
    xPct: 45,
    yPct: 24,
    coordsLabel: 'Thames Embankment Walk',
  },
];

export function RiversideMap() {
  const [activeId, setActiveId] = useState<string>('jalan-makan');
  const [mapStyle, setMapStyle] = useState<'street' | 'night'>('street');
  const [zoom, setZoom] = useState<number>(1.25);
  const [panOffset, setPanOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const dragStartRef = useRef<{ x: number; y: number; origX: number; origY: number } | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const activeZone =
    FESTIVAL_ZONES.find((z) => z.id === activeId) ?? FESTIVAL_ZONES[0];

  // Focus smoothly onto selected zone pin
  const focusZone = (zone: FestivalZone, targetZoom = 1.45) => {
    setActiveId(zone.id);
    setZoom(targetZoom);
    // Shift map so clicked pin moves comfortably toward center
    const shiftX = (50 - zone.xPct) * 3.2;
    const shiftY = (50 - zone.yPct) * 2.4;
    setPanOffset({ x: shiftX, y: shiftY });
  };

  const handleReset = () => {
    setZoom(1.1);
    setPanOffset({ x: 0, y: 0 });
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      origX: panOffset.x,
      origY: panOffset.y,
    };
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    const maxPan = 180 * zoom;
    setPanOffset({
      x: Math.max(-maxPan, Math.min(maxPan, dragStartRef.current.origX + dx)),
      y: Math.max(-maxPan, Math.min(maxPan, dragStartRef.current.origY + dy)),
    });
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartRef.current) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    dragStartRef.current = null;
    setIsDragging(false);
  };

  return (
    <div className="relative">
      {/* 10% weird accent shot at the back */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-3 rounded-2xl accent-backlight-dark"
      />
      <div className="relative rounded-xl border border-white/15 bg-[#121842] overflow-hidden">
        <div className="p-5 sm:p-6 border-b border-white/10 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-mono tracking-wider text-[#CCFF00]">
              Interactive Festival Site Map
            </p>
            <h4 className="font-serif text-xl text-white mt-1">
              Riverside Fields, London
            </h4>
          </div>

          <div className="flex items-center gap-2">
            <div
              className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#0B1033] border border-white/15"
              role="group"
              aria-label="Map layer style"
            >
              <Layers className="w-3.5 h-3.5 text-[#CCFF00] ml-2 mr-1" />
              <button
                type="button"
                onClick={() => setMapStyle('street')}
                className={`px-2.5 py-1 text-xs font-semibold rounded transition-colors cursor-pointer ${
                  mapStyle === 'street'
                    ? 'bg-[#CCFF00] text-[#0B1033]'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Street
              </button>
              <button
                type="button"
                onClick={() => setMapStyle('night')}
                className={`px-2.5 py-1 text-xs font-semibold rounded transition-colors cursor-pointer ${
                  mapStyle === 'night'
                    ? 'bg-[#CCFF00] text-[#0B1033]'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Night
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Interactive Pan & Zoom Zero-API Cartographic Map */}
          <div
            className={`lg:col-span-8 relative min-h-[380px] lg:min-h-[440px] overflow-hidden bg-[#0B1033] select-none ${
              isDragging ? 'cursor-grabbing' : 'cursor-grab'
            }`}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            role="region"
            aria-label="Interactive street and park map of Riverside Fields, London"
          >
            <motion.div
              animate={{
                scale: zoom,
                x: panOffset.x,
                y: panOffset.y,
              }}
              transition={
                isDragging
                  ? { duration: 0 }
                  : { type: 'spring', stiffness: 170, damping: 24 }
              }
              className="relative w-full h-full min-h-[380px] lg:min-h-[440px] origin-center will-change-transform"
            >
              <img
                src={GENERATED_IMAGES.mapLondonRiverside}
                alt="Top-down cartographic map of London riverside park meadows, footpaths, bridges, and the River Thames"
                referrerPolicy="no-referrer"
                draggable={false}
                className={`w-full h-full object-cover transition-[filter] duration-300 ${
                  mapStyle === 'night'
                    ? 'invert hue-rotate-180 brightness-[0.82] contrast-[1.18] saturate-[0.75]'
                    : 'contrast-[1.03]'
                }`}
              />

              {/* Subtle River Label */}
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute left-[46%] top-[12%] -translate-x-1/2 font-mono text-[10px] tracking-[0.25em] uppercase px-2 py-0.5 rounded ${
                  mapStyle === 'night'
                    ? 'text-[#CCFF00]/80 bg-[#0B1033]/70'
                    : 'text-[#0B1033]/75 bg-white/70'
                }`}
              >
                River Thames
              </span>

              {/* Clickable Interactive Festival Zone Pins */}
              {FESTIVAL_ZONES.map((zone) => {
                const isSelected = zone.id === activeZone.id;
                return (
                  <button
                    key={zone.id}
                    type="button"
                    onClick={() => focusZone(zone)}
                    aria-pressed={isSelected}
                    aria-label={`Focus on ${zone.label}`}
                    style={{
                      left: `${zone.xPct}%`,
                      top: `${zone.yPct}%`,
                    }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 z-10 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-[11px] font-bold whitespace-nowrap transition-all duration-150 cursor-pointer border-[1.5px] shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#CCFF00] ${
                      isSelected
                        ? 'bg-[#CCFF00] text-[#0B1033] border-[#0B1033] scale-110 z-20 ring-4 ring-[#CCFF00]/40'
                        : 'bg-[#0B1033] text-[#F5F6FA] border-[#CCFF00]/70 hover:bg-[#CCFF00] hover:text-[#0B1033] hover:border-[#0B1033]'
                    }`}
                  >
                    <span
                      className={`w-2 h-2 rounded-full shrink-0 ${
                        isSelected ? 'bg-[#0B1033]' : 'bg-[#CCFF00]'
                      }`}
                    />
                    <span>{zone.label}</span>
                  </button>
                );
              })}
            </motion.div>

            {/* Map Zoom & Reset Controls */}
            <div className="absolute top-3.5 left-3.5 z-30 flex flex-col gap-1.5">
              <button
                type="button"
                onClick={() => setZoom((z) => Math.min(2.1, Number((z + 0.25).toFixed(2))))}
                aria-label="Zoom in map"
                className="w-9 h-9 rounded-md bg-[#0B1033]/90 hover:bg-[#CCFF00] text-[#F5F6FA] hover:text-[#0B1033] border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.max(1, Number((z - 0.25).toFixed(2))))}
                aria-label="Zoom out map"
                className="w-9 h-9 rounded-md bg-[#0B1033]/90 hover:bg-[#CCFF00] text-[#F5F6FA] hover:text-[#0B1033] border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
              >
                <Minus className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleReset}
                aria-label="Reset map view"
                className="w-9 h-9 rounded-md bg-[#0B1033]/90 hover:bg-[#CCFF00] text-[#F5F6FA] hover:text-[#0B1033] border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Bottom Map Utility Hint */}
            <div className="absolute bottom-3 left-3 right-3 z-20 pointer-events-none flex items-center justify-between gap-2 text-[11px] font-mono">
              <span className="px-2.5 py-1 rounded bg-[#0B1033]/85 text-[#F5F6FA] border border-white/15 backdrop-blur-sm">
                Drag to pan · Zoom {Math.round(zoom * 100)}%
              </span>
              <span className="hidden sm:inline px-2.5 py-1 rounded bg-[#0B1033]/85 text-[#CCFF00] border border-white/15 backdrop-blur-sm">
                {activeZone.coordsLabel}
              </span>
            </div>
          </div>

          {/* Zone Inspector Panel */}
          <div className="lg:col-span-4 p-5 sm:p-6 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-white/10">
            <div>
              <div className="flex flex-wrap gap-1.5 mb-5">
                {FESTIVAL_ZONES.map((zone) => {
                  const active = zone.id === activeZone.id;
                  return (
                    <button
                      key={zone.id}
                      type="button"
                      onClick={() => focusZone(zone)}
                      className={`px-2.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                        active
                          ? 'bg-[#CCFF00] text-[#0B1033]'
                          : 'bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      {zone.label}
                    </button>
                  );
                })}
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs font-mono text-[#CCFF00]">
                  <Clock className="w-3.5 h-3.5 shrink-0" />
                  <span>{activeZone.hours}</span>
                </div>
                <h5 className="font-serif text-2xl text-white">{activeZone.label}</h5>
                <p className="text-sm font-medium text-slate-200">{activeZone.subtitle}</p>
                <p className="text-sm text-slate-300 leading-relaxed">{activeZone.detail}</p>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-white/10 text-xs text-slate-400 space-y-1.5">
              <div className="flex items-center gap-2 text-slate-200">
                <MapPin className="w-3.5 h-3.5 text-[#CCFF00] shrink-0" />
                <span>Riverside Fields, London (fictional venue)</span>
              </div>
              <p className="leading-relaxed">
                Select any pin or zone tab to zoom directly into the riverside grounds.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

interface ChapterHub {
  chapterName: string;
  city: string;
  /** Accurate positions on the 4:3 UK cartographic atlas image */
  xPct: number;
  yPct: number;
  associations: number;
}

export const UK_CHAPTER_HUBS: ChapterHub[] = [
  { chapterName: 'London & South East', city: 'London', xPct: 68, yPct: 83, associations: 11 },
  { chapterName: 'Midlands', city: 'Birmingham', xPct: 60, yPct: 72, associations: 7 },
  { chapterName: 'North West', city: 'Manchester', xPct: 58, yPct: 62, associations: 6 },
  { chapterName: 'Yorkshire & North East', city: 'Leeds', xPct: 62, yPct: 58, associations: 5 },
  { chapterName: 'Scotland', city: 'Glasgow', xPct: 51, yPct: 42, associations: 6 },
  { chapterName: 'Wales', city: 'Cardiff', xPct: 54, yPct: 80, associations: 3 },
  { chapterName: 'South West', city: 'Bristol', xPct: 58, yPct: 83, associations: 4 },
];

/**
 * Zero-API-key interactive cartographic atlas of the United Kingdom showing all
 * 7 Rantau UK regional chapters across England, Scotland, and Wales.
 */
export function UKChaptersRealMap({
  selectedChapterName,
  onSelectChapter,
}: {
  selectedChapterName: string;
  onSelectChapter: (chapterName: string) => void;
}) {
  const [zoom, setZoom] = useState<number>(1.08);
  const activeHub =
    UK_CHAPTER_HUBS.find((h) => h.chapterName === selectedChapterName) ??
    UK_CHAPTER_HUBS[0];

  // Subtle camera focus shift toward the selected UK chapter when zoomed in
  const focusShiftX = zoom > 1.1 ? (58 - activeHub.xPct) * 2.2 : 0;
  const focusShiftY = zoom > 1.1 ? (66 - activeHub.yPct) * 2.0 : 0;

  return (
    <div
      className="relative w-full h-[320px] sm:h-[360px] overflow-hidden bg-[#4B5F7A] select-none"
      role="region"
      aria-label="Interactive atlas map of Rantau UK's 7 regional chapters across Great Britain"
    >
      <motion.div
        animate={{
          scale: zoom,
          x: focusShiftX,
          y: focusShiftY,
        }}
        transition={{ type: 'spring', stiffness: 165, damping: 24 }}
        className="relative w-full h-full origin-center will-change-transform"
      >
        <img
          src={GENERATED_IMAGES.mapUkChapters}
          alt="Cartographic atlas map of the United Kingdom showing England, Scotland, Wales, and major road networks"
          referrerPolicy="no-referrer"
          draggable={false}
          className="w-full h-full object-cover"
        />

        {/* Interactive UK City Pins */}
        {UK_CHAPTER_HUBS.map((hub) => {
          const isSelected = hub.chapterName === selectedChapterName;
          return (
            <button
              key={hub.chapterName}
              type="button"
              onClick={() => {
                onSelectChapter(hub.chapterName);
                setZoom(1.38);
              }}
              aria-pressed={isSelected}
              aria-label={`Select ${hub.chapterName} (${hub.city})`}
              style={{
                left: `${hub.xPct}%`,
                top: `${hub.yPct}%`,
              }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 z-10 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-bold whitespace-nowrap transition-all duration-150 cursor-pointer border shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#CCFF00] ${
                isSelected
                  ? 'bg-[#CCFF00] text-[#0B1033] border-[#0B1033] scale-110 z-20 ring-4 ring-[#CCFF00]/45'
                  : 'bg-[#0B1033]/92 text-[#F5F6FA] border-[#CCFF00]/60 hover:bg-[#CCFF00] hover:text-[#0B1033] hover:border-[#0B1033]'
              }`}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                  isSelected ? 'bg-[#0B1033]' : 'bg-[#CCFF00]'
                }`}
              />
              <span>{hub.city}</span>
            </button>
          );
        })}
      </motion.div>

      {/* Compact Zoom / Reset Controls */}
      <div className="absolute top-3 left-3 z-20 flex flex-col gap-1">
        <button
          type="button"
          onClick={() => setZoom((z) => Math.min(1.8, Number((z + 0.25).toFixed(2))))}
          aria-label="Zoom in UK map"
          className="w-8 h-8 rounded bg-[#0B1033]/90 hover:bg-[#CCFF00] text-white hover:text-[#0B1033] border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={() => setZoom((z) => Math.max(1, Number((z - 0.25).toFixed(2))))}
          aria-label="Zoom out UK map"
          className="w-8 h-8 rounded bg-[#0B1033]/90 hover:bg-[#CCFF00] text-white hover:text-[#0B1033] border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
        >
          <Minus className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={() => setZoom(1.05)}
          aria-label="Reset UK map zoom"
          className="w-8 h-8 rounded bg-[#0B1033]/90 hover:bg-[#CCFF00] text-white hover:text-[#0B1033] border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3 h-3" />
        </button>
      </div>

      {/* Active Region Overlay Readout */}
      <div className="absolute bottom-3 left-3 z-20 pointer-events-none inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-[#0B1033]/90 text-[#F5F6FA] border border-white/15 text-xs font-mono">
        <Navigation className="w-3 h-3 text-[#CCFF00]" />
        <span>
          {activeHub.city} · {activeHub.associations} societies
        </span>
      </div>
    </div>
  );
}
