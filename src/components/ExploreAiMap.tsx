import { useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowUpRight,
  ChevronDown,
  ChevronRight,
  Expand,
  List,
  Maximize2,
  Minimize2,
  Network,
  Search,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import {
  AI_CAPABILITIES,
  AI_INDUSTRIES,
  AI_SPECIALIZED_FIELDS,
  DIVISION_META,
  getCategoriesByDivision,
} from '../data';
import type { AtlasCategory, DivisionId, FeatureDetail, Language } from '../data/types';
import { IconResolver } from './IconResolver';

interface ExploreAiMapProps {
  lang: Language;
  expandedRoot: boolean;
  onToggleRoot: (next: boolean) => void;
  activeDivision: DivisionId | null;
  onSelectDivision: (div: DivisionId | null) => void;
  onOpenCategory: (cat: AtlasCategory) => void;
  onOpenFeature: (feat: FeatureDetail, parent: AtlasCategory) => void;
}

const MAIN_BRANCHES: {
  id: DivisionId;
  x: number;
  y: number;
  color: string;
}[] = [
  { id: 'capabilities', x: 560, y: 120, color: '#16A34A' },
  { id: 'industries', x: 215, y: 525, color: '#059669' },
  { id: 'specialized', x: 905, y: 525, color: '#065F46' },
];

export function ExploreAiMap({
  lang,
  expandedRoot,
  onToggleRoot,
  activeDivision,
  onSelectDivision,
  onOpenCategory,
  onOpenFeature,
}: ExploreAiMapProps) {
  const [selectedCategory, setSelectedCategory] = useState<AtlasCategory | null>(null);
  const [viewMode, setViewMode] = useState<'map' | 'list'>('map');
  const [mapQuery, setMapQuery] = useState('');
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const dragOrigin = useRef({ x: 0, y: 0, panX: 0, panY: 0 });

  const [mobileOpenDiv, setMobileOpenDiv] = useState<DivisionId | null>('capabilities');
  const [mobileOpenCatId, setMobileOpenCatId] = useState<string | null>(null);

  const divisionCategories = useMemo(() => {
    if (!activeDivision) return [];
    const list = getCategoriesByDivision(activeDivision);
    const q = mapQuery.trim().toLowerCase();
    if (!q) return list;
    return list.filter(
      (c) =>
        c.title_bn.toLowerCase().includes(q) ||
        c.title_en.toLowerCase().includes(q) ||
        c.short_description.bn.toLowerCase().includes(q) ||
        c.short_description.en.toLowerCase().includes(q)
    );
  }, [activeDivision, mapQuery]);

  const categoryNodes = useMemo(() => {
    if (!activeDivision) return [];
    const cx = 560;
    const cy = 360;
    const count = divisionCategories.length;
    return divisionCategories.map((cat, index) => {
      const innerMax = Math.min(10, count);
      const isInner = index < innerMax;
      const ringCount = isInner ? innerMax : count - innerMax;
      const ringIdx = isInner ? index : index - innerMax;
      const rx = isInner ? 255 : 445;
      const ry = isInner ? 158 : 262;
      const angleOffset = isInner
        ? -Math.PI / 2
        : -Math.PI / 2 + Math.PI / Math.max(ringCount, 1);
      const angle = angleOffset + (ringIdx / Math.max(ringCount, 1)) * Math.PI * 2;
      return {
        cat,
        x: cx + Math.cos(angle) * rx,
        y: cy + Math.sin(angle) * ry,
      };
    });
  }, [activeDivision, divisionCategories]);

  const subNodes = useMemo(() => {
    if (!selectedCategory) return [];
    const list = selectedCategory.subcategories.slice(0, 12);
    const cx = 560;
    const cy = 360;
    return list.map((sub, index) => {
      const rx = 385;
      const ry = 238;
      const angle = -Math.PI / 2 + (index / Math.max(list.length, 1)) * Math.PI * 2;
      return {
        sub,
        feature: selectedCategory.features[index],
        x: cx + Math.cos(angle) * rx,
        y: cy + Math.sin(angle) * ry,
      };
    });
  }, [selectedCategory]);

  const handleFitMap = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const handleBackToParent = () => {
    if (selectedCategory) {
      setSelectedCategory(null);
      return;
    }
    if (activeDivision) {
      onSelectDivision(null);
      return;
    }
    onToggleRoot(false);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    setDragging(true);
    dragOrigin.current = { x: e.clientX, y: e.clientY, panX: pan.x, panY: pan.y };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    setPan({
      x: dragOrigin.current.panX + (e.clientX - dragOrigin.current.x),
      y: dragOrigin.current.panY + (e.clientY - dragOrigin.current.y),
    });
  };

  const handlePointerUp = () => setDragging(false);

  const activeDivMeta = activeDivision ? DIVISION_META[activeDivision] : null;
  const stageKey = selectedCategory
    ? `cat-${selectedCategory.id}`
    : activeDivision
    ? `div-${activeDivision}`
    : expandedRoot
    ? 'root-open'
    : 'root-closed';

  return (
    <section
      id="explore-map"
      className="py-10 sm:py-12 atlas-green-ambient"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-semibold text-[#15803D] dark:text-emerald-400">
              {lang === 'bn'
                ? 'কেন্দ্রীয় ইন্টার‌্যাকটিভ মানচিত্র · AI → প্রধান বিভাগ → উপবিভাগ → ফিচার'
                : 'Interactive Knowledge Map · AI → Division → Category → Feature'}
            </p>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#053B2C] dark:text-white mt-1">
              {lang === 'bn'
                ? 'AI-এর পুরো জগতের মানচিত্র অন্বেষণ করুন'
                : 'Explore the AI World Map'}
            </h1>
          </div>

          {/* Map Controls Toolbar */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-emerald-700/60 dark:text-emerald-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={mapQuery}
                onChange={(e) => {
                  setMapQuery(e.target.value);
                  if (!expandedRoot) onToggleRoot(true);
                  if (!activeDivision && e.target.value.trim()) onSelectDivision('capabilities');
                }}
                aria-label={lang === 'bn' ? 'মানচিত্রে খুঁজুন' : 'Search inside map'}
                placeholder={lang === 'bn' ? 'মানচিত্রে খুঁজুন...' : 'Filter map nodes...'}
                className="pl-8 pr-3 py-1.5 w-44 sm:w-52 rounded-xl text-xs bg-white dark:bg-[#091F18] border border-emerald-900/15 dark:border-emerald-500/25 text-[#053B2C] dark:text-emerald-50 placeholder:text-emerald-900/45 focus:outline-none focus:border-[#16A34A]"
              />
            </div>

            {/* Map View / List View Switch */}
            <div className="inline-flex items-center p-0.5 rounded-xl bg-emerald-950/6 dark:bg-[#091F18] border border-emerald-900/12 dark:border-emerald-500/25">
              <button
                type="button"
                onClick={() => setViewMode('map')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                  viewMode === 'map'
                    ? 'bg-white dark:bg-emerald-500 text-[#053B2C] dark:text-[#04241A] shadow-xs'
                    : 'text-emerald-900/70 dark:text-emerald-200/70 hover:text-[#053B2C] dark:hover:text-white'
                }`}
              >
                <Network className="w-3.5 h-3.5" />
                <span>{lang === 'bn' ? 'ম্যাপ ভিউ' : 'Map View'}</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('list')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                  viewMode === 'list'
                    ? 'bg-white dark:bg-emerald-500 text-[#053B2C] dark:text-[#04241A] shadow-xs'
                    : 'text-emerald-900/70 dark:text-emerald-200/70 hover:text-[#053B2C] dark:hover:text-white'
                }`}
              >
                <List className="w-3.5 h-3.5" />
                <span>{lang === 'bn' ? 'লিস্ট ভিউ' : 'List View'}</span>
              </button>
            </div>

            {viewMode === 'map' && (
              <div className="hidden md:inline-flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.min(1.45, Number((z + 0.15).toFixed(2))))}
                  aria-label={lang === 'bn' ? 'জুম ইন' : 'Zoom in'}
                  className="p-1.5 rounded-lg bg-white dark:bg-[#091F18] border border-emerald-900/15 dark:border-emerald-500/25 text-[#064E3B] dark:text-emerald-200 hover:border-[#16A34A] cursor-pointer"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.max(0.65, Number((z - 0.15).toFixed(2))))}
                  aria-label={lang === 'bn' ? 'জুম আউট' : 'Zoom out'}
                  className="p-1.5 rounded-lg bg-white dark:bg-[#091F18] border border-emerald-900/15 dark:border-emerald-500/25 text-[#064E3B] dark:text-emerald-200 hover:border-[#16A34A] cursor-pointer"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleFitMap}
                  aria-label={lang === 'bn' ? 'সম্পূর্ণ মানচিত্র ফিট করুন' : 'Fit entire map'}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-white dark:bg-[#091F18] border border-emerald-900/15 dark:border-emerald-500/25 text-[#064E3B] dark:text-emerald-200 hover:border-[#16A34A] cursor-pointer"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>{lang === 'bn' ? 'ফিট' : 'Fit'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (expandedRoot) {
                      setSelectedCategory(null);
                      onSelectDivision(null);
                      onToggleRoot(false);
                    } else {
                      onToggleRoot(true);
                    }
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-white dark:bg-[#091F18] border border-emerald-900/15 dark:border-emerald-500/25 text-[#064E3B] dark:text-emerald-200 hover:border-[#16A34A] cursor-pointer"
                >
                  {expandedRoot ? (
                    <Minimize2 className="w-3.5 h-3.5" />
                  ) : (
                    <Expand className="w-3.5 h-3.5" />
                  )}
                  <span>
                    {expandedRoot
                      ? lang === 'bn'
                        ? 'সংকুচিত'
                        : 'Collapse'
                      : lang === 'bn'
                      ? 'প্রসারিত'
                      : 'Expand'}
                  </span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Breadcrumb Navigation Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 mb-4 rounded-xl bg-white/95 dark:bg-[#091F18] border border-emerald-900/12 dark:border-emerald-500/20 text-xs shadow-2xs">
          <nav
            aria-label="Map breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-emerald-900/75 dark:text-emerald-200/80"
          >
            <button
              type="button"
              onClick={() => {
                setSelectedCategory(null);
                onSelectDivision(null);
                onToggleRoot(true);
              }}
              className="font-bold text-[#15803D] dark:text-emerald-400 hover:underline cursor-pointer"
            >
              AI — Artificial Intelligence
            </button>

            {activeDivMeta && (
              <>
                <ChevronRight className="w-3.5 h-3.5 text-emerald-700/50" />
                <button
                  type="button"
                  onClick={() => setSelectedCategory(null)}
                  className={`font-bold hover:underline cursor-pointer ${
                    !selectedCategory
                      ? 'text-[#053B2C] dark:text-white'
                      : 'text-[#15803D] dark:text-emerald-400'
                  }`}
                >
                  {lang === 'bn' ? activeDivMeta.title_bn : activeDivMeta.title_en}
                </button>
              </>
            )}

            {selectedCategory && (
              <>
                <ChevronRight className="w-3.5 h-3.5 text-emerald-700/50" />
                <span className="font-bold text-[#053B2C] dark:text-white">
                  {lang === 'bn' ? selectedCategory.title_bn : selectedCategory.title_en}
                </span>
              </>
            )}
          </nav>

          {(activeDivision || selectedCategory) && (
            <button
              type="button"
              onClick={handleBackToParent}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold bg-emerald-50 dark:bg-emerald-900/40 text-[#064E3B] dark:text-emerald-200 hover:bg-emerald-100 dark:hover:bg-emerald-900/70 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{lang === 'bn' ? 'আগের স্তরে ফিরুন' : 'Back to Parent'}</span>
            </button>
          )}
        </div>

        {/* DESKTOP INTERACTIVE FLOW MAP STAGE */}
        {viewMode === 'map' && (
          <div className="hidden md:block relative">
            <div
              data-testid="ai-world-map"
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerLeave={handlePointerUp}
              className={`relative w-full h-[720px] rounded-3xl border border-emerald-900/12 dark:border-emerald-500/20 bg-white/95 dark:bg-[#061812] atlas-grid-bg overflow-hidden select-none shadow-sm ${
                dragging ? 'cursor-grabbing' : 'cursor-grab'
              }`}
            >
              <div
                style={{
                  transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
                  transformOrigin: 'center center',
                }}
                className="w-[1120px] h-[720px] mx-auto relative transition-transform duration-200 ease-out"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={stageKey}
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0"
                  >
                    {/* SVG Flowing Green Connecting Lines Layer */}
                    <svg
                      viewBox="0 0 1120 720"
                      className="absolute inset-0 w-full h-full pointer-events-none"
                      aria-hidden="true"
                    >
                      <defs>
                        <linearGradient id="edge-green-1" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#065F46" stopOpacity="0.85" />
                          <stop offset="100%" stopColor="#16A34A" stopOpacity="0.55" />
                        </linearGradient>
                        <linearGradient id="edge-green-2" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#10B981" stopOpacity="0.85" />
                          <stop offset="100%" stopColor="#065F46" stopOpacity="0.45" />
                        </linearGradient>
                      </defs>

                      {expandedRoot &&
                        !activeDivision &&
                        !selectedCategory &&
                        MAIN_BRANCHES.map((br) => {
                          const cx = 560;
                          const cy = 360;
                          const mx = (cx + br.x) / 2;
                          const my = (cy + br.y) / 2 - (br.y < cy ? 20 : -20);
                          return (
                            <g key={br.id}>
                              <path
                                d={`M ${cx} ${cy} Q ${mx} ${my} ${br.x} ${br.y}`}
                                fill="none"
                                stroke="url(#edge-green-1)"
                                strokeWidth="3"
                                strokeOpacity="0.22"
                                strokeLinecap="round"
                              />
                              <path
                                d={`M ${cx} ${cy} Q ${mx} ${my} ${br.x} ${br.y}`}
                                fill="none"
                                stroke={br.color}
                                strokeWidth="2.5"
                                strokeLinecap="round"
                                className="atlas-flow-line"
                              />
                            </g>
                          );
                        })}

                      {activeDivision &&
                        !selectedCategory &&
                        categoryNodes.map(({ cat, x, y }) => (
                          <path
                            key={cat.id}
                            d={`M 560 360 Q ${(560 + x) / 2} ${(360 + y) / 2 - 12} ${x} ${y}`}
                            fill="none"
                            stroke="#16A34A"
                            strokeOpacity="0.32"
                            strokeWidth="1.75"
                          />
                        ))}

                      {selectedCategory &&
                        subNodes.map(({ sub, x, y }) => (
                          <path
                            key={sub.id}
                            d={`M 560 360 Q ${(560 + x) / 2} ${(360 + y) / 2} ${x} ${y}`}
                            fill="none"
                            stroke="#059669"
                            strokeOpacity="0.45"
                            strokeWidth="1.9"
                            className="atlas-flow-line"
                          />
                        ))}
                    </svg>

                    {/* STATE 1: Central AI Node + 3 Green Branches */}
                    {!activeDivision && !selectedCategory && (
                      <>
                        <motion.button
                          type="button"
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.97 }}
                          onClick={() => onToggleRoot(!expandedRoot)}
                          style={{ left: 560, top: 360 }}
                          className="absolute -translate-x-1/2 -translate-y-1/2 w-44 h-44 rounded-full atlas-deep-green-card border-2 border-emerald-300 shadow-2xl shadow-emerald-900/25 flex flex-col items-center justify-center text-center px-4 cursor-pointer"
                        >
                          <span className="text-3xl font-extrabold text-white tracking-tight">
                            AI
                          </span>
                          <span className="text-[11px] font-medium text-emerald-100 mt-1">
                            Artificial Intelligence
                          </span>
                          <span className="text-[10px] text-emerald-200/80 mt-1.5">
                            {expandedRoot
                              ? lang === 'bn'
                                ? '৩টি শাখা খোলা আছে'
                                : '3 Branches Open'
                              : lang === 'bn'
                              ? 'ক্লিক করে শাখা খুলুন'
                              : 'Click to Expand'}
                          </span>
                        </motion.button>

                        {expandedRoot &&
                          MAIN_BRANCHES.map((br, idx) => {
                            const meta = DIVISION_META[br.id];
                            return (
                              <motion.button
                                key={br.id}
                                type="button"
                                initial={{ opacity: 0, scale: 0.85 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{
                                  duration: 0.32,
                                  delay: idx * 0.06,
                                  ease: [0.16, 1, 0.3, 1],
                                }}
                                whileHover={{ scale: 1.04 }}
                                onClick={() => onSelectDivision(br.id)}
                                style={{ left: br.x, top: br.y }}
                                className="absolute -translate-x-1/2 -translate-y-1/2 w-72 p-5 rounded-2xl bg-white dark:bg-[#092019] border-2 border-emerald-600/35 hover:border-[#16A34A] text-left shadow-lg cursor-pointer group"
                              >
                                <div className="flex items-center justify-between gap-2">
                                  <span className="font-mono tabular-nums text-base font-extrabold text-[#16A34A] dark:text-emerald-400">
                                    {meta.countLabel}
                                  </span>
                                  <span className="text-xs font-semibold text-[#065F46] dark:text-emerald-300 inline-flex items-center gap-1">
                                    {lang === 'bn' ? 'শাখা খুলুন' : 'Open Branch'}
                                    <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                                  </span>
                                </div>
                                <h3 className="text-base font-extrabold text-[#053B2C] dark:text-white mt-1.5">
                                  {lang === 'bn' ? meta.title_bn : meta.title_en}
                                </h3>
                                <p className="text-xs text-emerald-950/70 dark:text-emerald-100/70 mt-0.5">
                                  {lang === 'bn'
                                    ? `${meta.title_en} — ${meta.short_bn}`
                                    : meta.short_en}
                                </p>
                              </motion.button>
                            );
                          })}
                      </>
                    )}

                    {/* STATE 2: Division Center Hub + Child Category Nodes */}
                    {activeDivision && !selectedCategory && (
                      <>
                        <motion.button
                          type="button"
                          whileHover={{ scale: 1.04 }}
                          onClick={() => onSelectDivision(null)}
                          style={{ left: 560, top: 360 }}
                          className="absolute -translate-x-1/2 -translate-y-1/2 w-44 h-44 rounded-full atlas-deep-green-card border-2 border-emerald-300 shadow-xl flex flex-col items-center justify-center text-center px-4 cursor-pointer"
                        >
                          <span className="font-mono tabular-nums text-sm font-bold text-emerald-200">
                            {divisionCategories.length}
                          </span>
                          <span className="text-sm font-bold text-white mt-1 leading-snug">
                            {lang === 'bn'
                              ? DIVISION_META[activeDivision].title_bn
                              : DIVISION_META[activeDivision].title_en}
                          </span>
                          <span className="text-[10px] text-emerald-200/80 mt-1.5">
                            {lang === 'bn' ? 'মূল AI নোডে ফিরুন' : 'Click to go back'}
                          </span>
                        </motion.button>

                        {categoryNodes.map(({ cat, x, y }, idx) => (
                          <motion.button
                            key={cat.id}
                            type="button"
                            initial={{ opacity: 0, scale: 0.82 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{
                              duration: 0.25,
                              delay: Math.min(idx * 0.015, 0.25),
                              ease: [0.16, 1, 0.3, 1],
                            }}
                            whileHover={{ scale: 1.05, zIndex: 25 }}
                            onClick={() => setSelectedCategory(cat)}
                            style={{ left: x, top: y }}
                            className="absolute -translate-x-1/2 -translate-y-1/2 w-42 px-3 py-2 rounded-xl bg-white dark:bg-[#0A221A] border border-emerald-900/15 dark:border-emerald-500/25 hover:border-[#16A34A] text-left shadow-sm cursor-pointer group"
                          >
                            <div className="flex items-center gap-2">
                              <IconResolver
                                name={cat.icon}
                                className="w-4 h-4 shrink-0 text-[#15803D] dark:text-emerald-400"
                              />
                              <span className="text-xs font-bold text-[#053B2C] dark:text-emerald-50 truncate group-hover:text-[#16A34A]">
                                {lang === 'bn' ? cat.title_bn : cat.title_en}
                              </span>
                            </div>
                            <p className="text-[10px] text-emerald-900/60 dark:text-emerald-200/60 truncate mt-0.5">
                              {lang === 'bn'
                                ? cat.title_en
                                : `${cat.subcategories.length} topics`}
                            </p>
                          </motion.button>
                        ))}
                      </>
                    )}

                    {/* STATE 3: Category Hub + Connected Subcategory Nodes */}
                    {selectedCategory && (
                      <>
                        <div
                          style={{ left: 560, top: 360 }}
                          className="absolute -translate-x-1/2 -translate-y-1/2 w-60 p-5 rounded-2xl atlas-deep-green-card border-2 border-emerald-300 shadow-2xl text-center text-white"
                        >
                          <div className="flex justify-center mb-2">
                            <IconResolver
                              name={selectedCategory.icon}
                              className="w-7 h-7 text-emerald-200"
                            />
                          </div>
                          <h3 className="text-sm font-bold leading-snug">
                            {lang === 'bn'
                              ? selectedCategory.title_bn
                              : selectedCategory.title_en}
                          </h3>
                          <p className="text-[11px] text-emerald-100/85 mt-1 line-clamp-2">
                            {lang === 'bn'
                              ? selectedCategory.short_description.bn
                              : selectedCategory.short_description.en}
                          </p>
                          <button
                            type="button"
                            onClick={() => onOpenCategory(selectedCategory)}
                            className="mt-3 w-full py-2 px-3 rounded-xl bg-white hover:bg-emerald-50 text-[#053B2C] text-xs font-bold transition-colors cursor-pointer"
                          >
                            {lang === 'bn' ? 'সম্পূর্ণ গাইড পড়ুন' : 'Open Full Guide'}
                          </button>
                        </div>

                        {subNodes.map(({ sub, feature, x, y }, idx) => (
                          <motion.button
                            key={sub.id}
                            type="button"
                            initial={{ opacity: 0, scale: 0.84 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{
                              duration: 0.24,
                              delay: idx * 0.02,
                              ease: [0.16, 1, 0.3, 1],
                            }}
                            whileHover={{ scale: 1.05, zIndex: 25 }}
                            onClick={() => {
                              if (feature) onOpenFeature(feature, selectedCategory);
                              else onOpenCategory(selectedCategory);
                            }}
                            style={{ left: x, top: y }}
                            className="absolute -translate-x-1/2 -translate-y-1/2 w-48 px-3.5 py-2.5 rounded-xl bg-white dark:bg-[#0A221A] border border-emerald-900/15 dark:border-emerald-500/25 hover:border-[#16A34A] text-left shadow-md cursor-pointer group"
                          >
                            <p className="text-xs font-bold text-[#053B2C] dark:text-white group-hover:text-[#16A34A] truncate">
                              {lang === 'bn' ? sub.title_bn : sub.title_en}
                            </p>
                            <p className="text-[10px] text-emerald-900/65 dark:text-emerald-200/65 line-clamp-1 mt-0.5">
                              {lang === 'bn' ? sub.description.bn : sub.description.en}
                            </p>
                          </motion.button>
                        ))}
                      </>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="pointer-events-none absolute bottom-3 left-4 right-4 flex items-center justify-between text-[11px] text-emerald-900/60 dark:text-emerald-200/60">
                <span>
                  {lang === 'bn'
                    ? 'মাউস দিয়ে ড্র্যাগ করে মানচিত্র ঘোরান · যেকোনো নোডে ক্লিক করে গভীরে যান'
                    : 'Drag canvas to pan · Click any node to drill down'}
                </span>
                <span className="font-mono tabular-nums">{Math.round(zoom * 100)}%</span>
              </div>
            </div>
          </div>
        )}

        {/* LIST VIEW / MOBILE ACCORDION */}
        <div className={viewMode === 'list' ? 'block' : 'md:hidden'}>
          <div className="space-y-3">
            {([
              { id: 'capabilities' as DivisionId, list: AI_CAPABILITIES },
              { id: 'industries' as DivisionId, list: AI_INDUSTRIES },
              { id: 'specialized' as DivisionId, list: AI_SPECIALIZED_FIELDS },
            ]).map(({ id, list }) => {
              const meta = DIVISION_META[id];
              const q = mapQuery.trim().toLowerCase();
              const filtered = q
                ? list.filter(
                    (c) =>
                      c.title_bn.toLowerCase().includes(q) ||
                      c.title_en.toLowerCase().includes(q) ||
                      c.short_description.bn.toLowerCase().includes(q)
                  )
                : list;
              const isOpen = mobileOpenDiv === id || Boolean(q);

              return (
                <div
                  key={id}
                  className="rounded-2xl border border-emerald-900/12 dark:border-emerald-500/20 bg-white dark:bg-[#091F18] overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setMobileOpenDiv(isOpen ? null : id)}
                    className="w-full px-4 py-4 flex items-center justify-between gap-3 text-left hover:bg-emerald-50/50 dark:hover:bg-emerald-900/30 transition-colors cursor-pointer"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono tabular-nums text-xs font-extrabold text-[#16A34A] dark:text-emerald-400">
                          {filtered.length}
                        </span>
                        <span className="text-base font-bold text-[#053B2C] dark:text-white">
                          {lang === 'bn' ? meta.title_bn : meta.title_en}
                        </span>
                      </div>
                      <p className="text-xs text-emerald-900/65 dark:text-emerald-200/65 mt-0.5">
                        {lang === 'bn' ? meta.short_bn : meta.short_en}
                      </p>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-emerald-700/60 shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="border-t border-emerald-900/10 dark:border-emerald-500/20 p-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                      {filtered.map((cat) => {
                        const expandedCat = mobileOpenCatId === cat.id;
                        return (
                          <div
                            key={cat.id}
                            className="rounded-xl border border-emerald-900/10 dark:border-emerald-500/20 bg-[#F4FBF6] dark:bg-[#0B251D] p-3.5"
                          >
                            <div className="flex items-start justify-between gap-2">
                              <button
                                type="button"
                                onClick={() => onOpenCategory(cat)}
                                className="flex items-start gap-2.5 text-left min-w-0 flex-1 group cursor-pointer"
                              >
                                <IconResolver
                                  name={cat.icon}
                                  className="w-4.5 h-4.5 shrink-0 mt-0.5 text-[#15803D] dark:text-emerald-400"
                                />
                                <div className="min-w-0">
                                  <p className="text-sm font-bold text-[#053B2C] dark:text-white group-hover:text-[#16A34A]">
                                    {lang === 'bn' ? cat.title_bn : cat.title_en}
                                  </p>
                                  <p className="text-xs text-emerald-900/65 dark:text-emerald-200/65 line-clamp-2 mt-0.5">
                                    {lang === 'bn'
                                      ? cat.short_description.bn
                                      : cat.short_description.en}
                                  </p>
                                </div>
                              </button>

                              <button
                                type="button"
                                aria-label={
                                  expandedCat ? 'Collapse subcategories' : 'Expand subcategories'
                                }
                                onClick={() => setMobileOpenCatId(expandedCat ? null : cat.id)}
                                className="p-1 rounded-md text-emerald-800/60 hover:text-[#16A34A] cursor-pointer"
                              >
                                <ChevronDown
                                  className={`w-4 h-4 transition-transform ${
                                    expandedCat ? 'rotate-180' : ''
                                  }`}
                                />
                              </button>
                            </div>

                            {expandedCat && (
                              <div className="mt-3 pt-2.5 border-t border-emerald-900/10 dark:border-emerald-500/20 space-y-1.5">
                                {cat.subcategories.slice(0, 8).map((sub, idx) => (
                                  <button
                                    key={sub.id}
                                    type="button"
                                    onClick={() => {
                                      const feat = cat.features[idx];
                                      if (feat) onOpenFeature(feat, cat);
                                      else onOpenCategory(cat);
                                    }}
                                    className="w-full text-left px-2.5 py-1.5 rounded-lg text-xs text-[#064E3B] dark:text-emerald-100 hover:bg-white dark:hover:bg-emerald-900/40 flex items-center justify-between gap-2 cursor-pointer"
                                  >
                                    <span className="truncate">
                                      {lang === 'bn' ? sub.title_bn : sub.title_en}
                                    </span>
                                    <ArrowUpRight className="w-3 h-3 text-[#16A34A] shrink-0" />
                                  </button>
                                ))}
                                <button
                                  type="button"
                                  onClick={() => onOpenCategory(cat)}
                                  className="w-full mt-1 py-1.5 text-center rounded-lg text-xs font-bold text-[#15803D] dark:text-emerald-400 hover:underline cursor-pointer"
                                >
                                  {lang === 'bn'
                                    ? 'সব ফিচার ও গাইড দেখুন →'
                                    : 'View full category guide →'}
                                </button>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
