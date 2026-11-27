import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  ExternalLink,
  Gift,
  LayoutGrid,
  Scale,
  Search,
} from 'lucide-react';
import {
  STUDIO_AI_TOOLS,
  STUDIO_CATEGORIES,
  filterStudioTools,
  getCategoryMeta,
  type StudioAiTool,
  type StudioCategoryId,
} from '../data/studioDirectory';
import {
  FREE_TOOLS_SHOWCASE,
  TOOL_COMPARISON_ROWS,
  type FreeAiToolItem,
} from '../data/studioExpansionData';
import type { Language } from '../data/types';
import type { DirectoryViewId } from '../utils/router';
import { CategoryIcon, ToolLogoBadge } from './ToolLogoBadge';

interface AiDirectoryPageProps {
  lang: Language;
  activeView: DirectoryViewId;
  onSelectView: (view: DirectoryViewId) => void;
  onOpenToolCourse: (tool: StudioAiTool) => void;
}

type PricingFilterValue = 'all' | 'free' | 'freemium' | 'paid' | 'pay-per-use';
type FreeSubFilter = 'all' | 'video' | 'image' | 'chat-audio' | 'editing';

function matchesFreeSubFilter(item: FreeAiToolItem, filter: FreeSubFilter): boolean {
  if (filter === 'all') return true;
  const hay = `${item.name} ${item.task_bn} ${item.task_en}`.toLowerCase();
  switch (filter) {
    case 'video':
      return hay.includes('ভিডিও') || hay.includes('video') || hay.includes('শর্ট') || hay.includes('ক্লিপ');
    case 'image':
      return hay.includes('ছবি') || hay.includes('image') || hay.includes('ডিজাইন') || hay.includes('design');
    case 'chat-audio':
      return (
        hay.includes('চ্যাট') ||
        hay.includes('স্ক্রিপ্ট') ||
        hay.includes('ভয়েস') ||
        hay.includes('মিউজিক') ||
        hay.includes('রিসার্চ') ||
        hay.includes('chat') ||
        hay.includes('voice') ||
        hay.includes('music')
      );
    case 'editing':
      return hay.includes('এডিট') || hay.includes('edit') || hay.includes('রিলস') || hay.includes('অ্যাভাটার');
  }
}

export function AiDirectoryPage({
  lang,
  activeView,
  onSelectView,
  onOpenToolCourse,
}: AiDirectoryPageProps) {
  const [query, setQuery] = useState('');
  const [pricingFilter, setPricingFilter] = useState<PricingFilterValue>('all');
  const [onlyWithGuide, setOnlyWithGuide] = useState(false);
  const [freeSubFilter, setFreeSubFilter] = useState<FreeSubFilter>('all');

  // Reset local filters cleanly whenever the user opens a different dedicated category page
  useEffect(() => {
    setQuery('');
    setPricingFilter('all');
    setOnlyWithGuide(false);
    setFreeSubFilter('all');
  }, [activeView]);

  const categoryCounts = useMemo(() => {
    const map = new Map<StudioCategoryId, number>();
    for (const t of STUDIO_AI_TOOLS) {
      map.set(t.category, (map.get(t.category) ?? 0) + 1);
    }
    return map;
  }, []);

  const isCategoryPage =
    activeView !== 'hub' && activeView !== 'free' && activeView !== 'compare';

  const activeCategoryMeta = isCategoryPage
    ? getCategoryMeta(activeView as StudioCategoryId)
    : null;

  const categoryBaseTools = useMemo(() => {
    if (!isCategoryPage) return [];
    return STUDIO_AI_TOOLS.filter((t) => t.category === activeView);
  }, [isCategoryPage, activeView]);

  const categoryPricingCounts = useMemo(() => {
    const counts: Record<PricingFilterValue, number> = {
      all: categoryBaseTools.length,
      free: 0,
      freemium: 0,
      paid: 0,
      'pay-per-use': 0,
    };
    for (const t of categoryBaseTools) {
      counts[t.pricing] += 1;
    }
    return counts;
  }, [categoryBaseTools]);

  const categoryGuideCount = useMemo(
    () => categoryBaseTools.filter((t) => Boolean(t.fullCourse)).length,
    [categoryBaseTools]
  );

  // Filtered tools for dedicated category page
  const filteredCategoryTools = useMemo(() => {
    if (!isCategoryPage) return [];
    return filterStudioTools(
      STUDIO_AI_TOOLS,
      activeView as StudioCategoryId,
      query,
      pricingFilter,
      onlyWithGuide
    );
  }, [isCategoryPage, activeView, query, pricingFilter, onlyWithGuide]);

  // Global search results when typing on the Hub (/tools)
  const hubSearchResults = useMemo(() => {
    if (activeView !== 'hub') return [];
    const q = query.trim();
    if (!q) return [];
    return filterStudioTools(STUDIO_AI_TOOLS, 'all', q, pricingFilter, onlyWithGuide);
  }, [activeView, query, pricingFilter, onlyWithGuide]);

  // Filtered free tools for /tools/free
  const filteredFreeTools = useMemo(() => {
    if (activeView !== 'free') return [];
    const q = query.trim().toLowerCase();
    return FREE_TOOLS_SHOWCASE.filter((item) => {
      if (!matchesFreeSubFilter(item, freeSubFilter)) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.task_bn.toLowerCase().includes(q) ||
        item.task_en.toLowerCase().includes(q) ||
        item.freeLimit_bn.toLowerCase().includes(q)
      );
    });
  }, [activeView, freeSubFilter, query]);

  const getToolPricingLabel = (tool: StudioAiTool): string => {
    if (lang === 'bn' && tool.pricingLabel_bn) return tool.pricingLabel_bn;
    switch (tool.pricing) {
      case 'free':
        return lang === 'bn' ? 'ফ্রি' : 'Free';
      case 'freemium':
        return lang === 'bn' ? 'ফ্রি+প্রিমিয়াম' : 'Freemium';
      case 'paid':
        return lang === 'bn' ? 'প্রিমিয়াম' : 'Premium';
      case 'pay-per-use':
        return lang === 'bn' ? 'পে-পার-ইউজ' : 'Pay-per-Use';
    }
  };

  const pricingDefs: { id: PricingFilterValue; bn: string; en: string }[] = [
    { id: 'all', bn: 'সবগুলো', en: 'All' },
    { id: 'free', bn: 'শুধু ফ্রি', en: 'Free Only' },
    { id: 'freemium', bn: 'ফ্রি+প্রিমিয়াম', en: 'Freemium' },
    { id: 'paid', bn: 'প্রিমিয়াম', en: 'Premium' },
    { id: 'pay-per-use', bn: 'পে-পার-ইউজ', en: 'Pay-per-Use' },
  ];

  const renderToolCard = (tool: StudioAiTool, showCategoryChip = false) => {
    const cat = getCategoryMeta(tool.category);
    const priceLabel = getToolPricingLabel(tool);

    return (
      <article
        key={tool.id}
        className="rounded-2xl bg-white dark:bg-[#0D1216] border border-stone-200 dark:border-white/10 hover:border-amber-500/50 hover:shadow-lg hover:-translate-y-0.5 transition-all p-5 flex flex-col justify-between gap-4"
      >
        <div className="space-y-3.5">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <ToolLogoBadge
                name={tool.name}
                domain={tool.domain}
                brandColor={tool.brandColor}
                size="md"
              />
              <div className="min-w-0">
                <h2 className="text-base font-extrabold text-slate-950 dark:text-white leading-snug line-clamp-2">
                  {tool.name}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-0.5">
                  {tool.maker} ·{' '}
                  <span
                    className={
                      tool.pricing === 'free'
                        ? 'font-extrabold text-teal-700 dark:text-teal-400'
                        : tool.pricing === 'pay-per-use'
                        ? 'font-extrabold text-amber-700 dark:text-amber-400'
                        : 'font-semibold text-slate-700 dark:text-slate-300'
                    }
                  >
                    {priceLabel}
                  </span>
                </p>
              </div>
            </div>

            {showCategoryChip && (
              <button
                type="button"
                onClick={() => onSelectView(tool.category)}
                className={`shrink-0 text-[11px] font-bold px-2.5 py-1 rounded-lg cursor-pointer hover:opacity-85 ${cat.softBgClass} ${cat.textClass}`}
              >
                {lang === 'bn' ? cat.title_bn : cat.title_en}
              </button>
            )}
          </div>

          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {lang === 'bn' ? tool.tagline.bn : tool.tagline.en}
          </p>

          <div className="p-3 rounded-xl bg-[#F7F7F4] dark:bg-white/5 border border-stone-200 dark:border-white/10">
            <p className="text-[11px] font-extrabold uppercase tracking-wide text-teal-700 dark:text-teal-400">
              {lang === 'bn' ? 'সেরা ফিচার / কিসের জন্য সেরা' : 'Best For'}
            </p>
            <p className="text-xs font-semibold text-slate-800 dark:text-slate-100 mt-0.5 leading-relaxed">
              {lang === 'bn' ? tool.bestFor.bn : tool.bestFor.en}
            </p>
            {tool.visitNote_bn && (
              <p className="text-[11px] font-medium text-amber-700 dark:text-amber-400 mt-1.5">
                {tool.visitNote_bn}
              </p>
            )}
          </div>
        </div>

        <div className="pt-3 border-t border-stone-200 dark:border-white/10 flex items-center gap-2.5">
          <a
            href={tool.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold bg-slate-950 dark:bg-amber-500 text-white dark:text-slate-950 hover:opacity-90 transition-opacity"
          >
            <span>{lang === 'bn' ? 'Visit ওয়েবসাইট' : 'Visit Site'}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
          {tool.fullCourse && (
            <button
              type="button"
              onClick={() => onOpenToolCourse(tool)}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-stone-100 dark:bg-white/5 border border-stone-200 dark:border-white/10 hover:border-amber-500/50 text-slate-900 dark:text-white transition-colors cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>{lang === 'bn' ? 'বিস্তারিত গাইড' : 'Full Guide'}</span>
            </button>
          )}
        </div>
      </article>
    );
  };

  // Compact single-row horizontal switcher bar used on every dedicated sub-page
  const renderHorizontalCategorySwitcher = () => (
    <div className="border-b border-stone-200 dark:border-white/10 bg-white dark:bg-[#0B1014]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center gap-2 overflow-x-auto">
        <button
          type="button"
          onClick={() => onSelectView('hub')}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border border-stone-200 dark:border-white/15 bg-[#F7F7F4] dark:bg-white/5 text-slate-700 dark:text-slate-200 hover:border-amber-500 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <LayoutGrid className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
          <span>{lang === 'bn' ? 'সব বিভাগ' : 'All Categories'}</span>
        </button>

        {STUDIO_CATEGORIES.map((cat) => {
          const isCurrent = activeView === cat.id;
          const count = categoryCounts.get(cat.id) ?? 0;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => onSelectView(cat.id)}
              aria-current={isCurrent ? 'page' : undefined}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isCurrent
                  ? 'bg-slate-950 dark:bg-amber-500 text-white dark:text-slate-950 border-slate-950 dark:border-amber-400'
                  : 'bg-white dark:bg-[#0D1216] text-slate-700 dark:text-slate-200 border-stone-200 dark:border-white/10 hover:border-amber-500/60'
              }`}
            >
              <span>{lang === 'bn' ? cat.title_bn : cat.title_en}</span>
              <span
                className={`font-mono text-[11px] tabular-nums ${
                  isCurrent ? 'opacity-80' : 'text-amber-700 dark:text-amber-400'
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => onSelectView('free')}
          aria-current={activeView === 'free' ? 'page' : undefined}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            activeView === 'free'
              ? 'bg-teal-700 text-white border-teal-600'
              : 'bg-white dark:bg-[#0D1216] text-teal-800 dark:text-teal-300 border-teal-500/30 hover:border-teal-500'
          }`}
        >
          <Gift className="w-3.5 h-3.5" />
          <span>{lang === 'bn' ? `সম্পূর্ণ ফ্রি (${FREE_TOOLS_SHOWCASE.length})` : `Free (${FREE_TOOLS_SHOWCASE.length})`}</span>
        </button>

        <button
          type="button"
          onClick={() => onSelectView('compare')}
          aria-current={activeView === 'compare' ? 'page' : undefined}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            activeView === 'compare'
              ? 'bg-amber-500 text-slate-950 border-amber-400'
              : 'bg-white dark:bg-[#0D1216] text-slate-700 dark:text-slate-200 border-stone-200 dark:border-white/10 hover:border-amber-500/60'
          }`}
        >
          <Scale className="w-3.5 h-3.5" />
          <span>{lang === 'bn' ? 'টুল তুলনা' : 'Compare'}</span>
        </button>
      </div>
    </div>
  );

  // ═══════════════════════════════════════════════════════════════════════════
  // VIEW 1: DEDICATED SINGLE-CATEGORY PAGE (/tools/<category>)
  // Shows ONLY models belonging to this exact category — ZERO clutter!
  // ═══════════════════════════════════════════════════════════════════════════
  if (isCategoryPage && activeCategoryMeta) {
    const visiblePriceFilters = pricingDefs.filter(
      (btn) => btn.id === 'all' || categoryPricingCounts[btn.id] > 0
    );

    return (
      <div className="min-h-[82vh] pb-16">
        {/* Focused Category Hero */}
        <section className="studio-brand-hero border-b border-white/10 py-9 sm:py-11 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-5">
            <button
              type="button"
              onClick={() => onSelectView('hub')}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-300 hover:text-amber-200 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{lang === 'bn' ? 'সব AI বিভাগে ফিরে যান' : 'Back to All AI Categories'}</span>
            </button>

            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <div
                className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${activeCategoryMeta.gradientClass} text-white flex items-center justify-center border border-white/15 shrink-0 shadow-lg`}
              >
                <CategoryIcon name={activeCategoryMeta.icon} className="w-7 h-7" />
              </div>
              <div className="space-y-1">
                <p className="text-xs font-extrabold uppercase tracking-wider text-amber-400">
                  {lang === 'bn'
                    ? `আলাদা AI বিভাগ · মোট ${categoryBaseTools.length}টি মডেল`
                    : `Dedicated Category · ${categoryBaseTools.length} Models`}
                </p>
                <h1 className="text-2xl sm:text-4xl font-extrabold text-white leading-tight">
                  {lang === 'bn' ? activeCategoryMeta.title_bn : activeCategoryMeta.title_en}
                </h1>
                <p className="text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
                  {lang === 'bn' ? activeCategoryMeta.subtitle_bn : activeCategoryMeta.subtitle_en}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 1-Row Quick Category Switcher */}
        {renderHorizontalCategorySwitcher()}

        {/* Immediate Working Filter Bar + Results Grid RIGHT BELOW */}
        <section
          id="category-tools-section"
          className="max-w-7xl mx-auto px-4 sm:px-6 pt-7 space-y-6"
        >
          {/* Clean, High-Contrast Filter Bar */}
          <div className="rounded-2xl bg-white dark:bg-[#0D1216] border border-stone-200 dark:border-white/10 p-4 space-y-3.5 shadow-xs">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
              <div className="flex-1 relative flex items-center bg-[#F7F7F4] dark:bg-[#070A0D] rounded-xl border border-stone-200 dark:border-white/15 focus-within:border-amber-500">
                <Search className="w-4 h-4 text-amber-600 dark:text-amber-400 ml-3.5 shrink-0" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={
                    lang === 'bn'
                      ? `${activeCategoryMeta.title_bn} বিভাগে মডেল খুঁজুন...`
                      : `Search within ${activeCategoryMeta.title_en}...`
                  }
                  aria-label="বিভাগের মধ্যে সার্চ করুন"
                  className="w-full px-3 py-2.5 bg-transparent text-sm text-slate-950 dark:text-white placeholder:text-slate-400 focus:outline-none"
                />
              </div>

              {categoryGuideCount > 0 && (
                <button
                  type="button"
                  onClick={() => setOnlyWithGuide((v) => !v)}
                  aria-pressed={onlyWithGuide}
                  className={`inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer shrink-0 ${
                    onlyWithGuide
                      ? 'bg-teal-700 text-white border-teal-600'
                      : 'bg-[#F7F7F4] dark:bg-[#070A0D] text-slate-700 dark:text-slate-200 border-stone-200 dark:border-white/15 hover:border-amber-500/60'
                  }`}
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>
                    {lang === 'bn'
                      ? `বিস্তারিত গাইড আছে (${categoryGuideCount})`
                      : `Has Guide (${categoryGuideCount})`}
                  </span>
                </button>
              )}
            </div>

            {visiblePriceFilters.length > 1 && (
              <div
                className="flex flex-wrap items-center gap-2"
                role="group"
                aria-label="দামের ফিল্টার"
              >
                <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                  {lang === 'bn' ? 'দাম অনুযায়ী:' : 'Pricing:'}
                </span>
                {visiblePriceFilters.map((btn) => {
                  const active = pricingFilter === btn.id;
                  const count = categoryPricingCounts[btn.id];
                  return (
                    <button
                      key={btn.id}
                      type="button"
                      onClick={() => setPricingFilter(btn.id)}
                      aria-pressed={active}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-xs'
                          : 'bg-[#F7F7F4] dark:bg-[#070A0D] text-slate-700 dark:text-slate-200 border-stone-200 dark:border-white/15 hover:border-amber-500/60'
                      }`}
                    >
                      {lang === 'bn' ? btn.bn : btn.en}{' '}
                      <span className="font-mono opacity-80">({count})</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Live Count Line */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p
              data-testid="category-result-count"
              className="text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-300 tabular-nums"
            >
              {lang === 'bn'
                ? `${activeCategoryMeta.title_bn}: ${filteredCategoryTools.length}টি AI মডেল দেখানো হচ্ছে`
                : `${activeCategoryMeta.title_en}: Showing ${filteredCategoryTools.length} AI models`}
            </p>

            {(pricingFilter !== 'all' || query.trim() !== '' || onlyWithGuide) && (
              <button
                type="button"
                onClick={() => {
                  setPricingFilter('all');
                  setQuery('');
                  setOnlyWithGuide(false);
                }}
                className="text-xs font-extrabold text-amber-700 dark:text-amber-400 hover:underline cursor-pointer"
              >
                {lang === 'bn' ? 'ফিল্টার রিসেট করুন' : 'Reset filters'}
              </button>
            )}
          </div>

          {/* Dedicated Category Model Cards */}
          {filteredCategoryTools.length === 0 ? (
            <div className="p-10 rounded-3xl bg-white dark:bg-[#0D1216] border border-stone-200 dark:border-white/10 text-center space-y-3">
              <p className="text-base font-extrabold text-slate-950 dark:text-white">
                {lang === 'bn'
                  ? 'এই ফিল্টারে কোনো মডেল পাওয়া যায়নি'
                  : 'No models matched this filter'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setPricingFilter('all');
                  setQuery('');
                  setOnlyWithGuide(false);
                }}
                className="px-4 py-2 rounded-xl bg-amber-500 text-slate-950 text-xs font-extrabold cursor-pointer"
              >
                {lang === 'bn' ? 'এই বিভাগের সব মডেল দেখুন' : 'Show All in Category'}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredCategoryTools.map((tool) => renderToolCard(tool, false))}
            </div>
          )}
        </section>
      </div>
    );
  }

  // ═══════════════════════════════════════════════════════════════════════════
  // VIEW 2: DEDICATED "সম্পূর্ণ ফ্রি AI টুলস (১৮টি)" PAGE (/tools/free)
  // Completely separated so it never hijacks category filters!
  // ═══════════════════════════════════════════════════════════════════════════
  if (activeView === 'free') {
    const freeTabs: { id: FreeSubFilter; bn: string; en: string }[] = [
      { id: 'all', bn: `সব ফ্রি টুল (${FREE_TOOLS_SHOWCASE.length})`, en: `All Free (${FREE_TOOLS_SHOWCASE.length})` },
      { id: 'video', bn: 'ভিডিও', en: 'Video' },
      { id: 'image', bn: 'ছবি ও ডিজাইন', en: 'Image & Design' },
      { id: 'chat-audio', bn: 'চ্যাট, ভয়েস ও রিসার্চ', en: 'Chat, Voice & Research' },
      { id: 'editing', bn: 'এডিটিং ও অ্যাভাটার', en: 'Editing & Avatar' },
    ];

    return (
      <div className="min-h-[82vh] pb-16">
        <section className="studio-brand-hero border-b border-white/10 py-9 sm:py-11 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-4">
            <button
              type="button"
              onClick={() => onSelectView('hub')}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-300 hover:text-amber-200 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{lang === 'bn' ? 'সব AI বিভাগে ফিরে যান' : 'Back to All AI Categories'}</span>
            </button>

            <div className="max-w-3xl space-y-2">
              <p className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-teal-400">
                <Gift className="w-3.5 h-3.5" />
                <span>{lang === 'bn' ? 'আলাদা ফ্রি টুলস পেজ · ১৮টি সেরা টুল' : 'Dedicated Free Tools Page · 18 Tools'}</span>
              </p>
              <h1 className="text-2xl sm:text-4xl font-extrabold text-white leading-tight">
                সম্পূর্ণ ফ্রি AI টুলস — টাকা ছাড়াই শুরু করো
              </h1>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                টাকা খরচ করার আগে ফ্রি দিয়েই শুরু করো — প্রতিটি টুলের দৈনিক ফ্রি লিমিট ও সরাসরি Visit লিংক নিচে দেওয়া আছে।
              </p>
            </div>
          </div>
        </section>

        {renderHorizontalCategorySwitcher()}

        <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-7 space-y-6">
          <div className="rounded-2xl bg-white dark:bg-[#0D1216] border border-stone-200 dark:border-white/10 p-4 space-y-3">
            <div className="relative flex items-center bg-[#F7F7F4] dark:bg-[#070A0D] rounded-xl border border-stone-200 dark:border-white/15 focus-within:border-amber-500">
              <Search className="w-4 h-4 text-amber-600 dark:text-amber-400 ml-3.5 shrink-0" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={lang === 'bn' ? 'ফ্রি AI টুল খুঁজুন (যেমন: Hailuo, Wan 2.2, Canva)...' : 'Search free AI tools...'}
                className="w-full px-3 py-2.5 bg-transparent text-sm text-slate-950 dark:text-white placeholder:text-slate-400 focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {freeTabs.map((tab) => {
                const active = freeSubFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFreeSubFilter(tab.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                      active
                        ? 'bg-teal-700 text-white border-teal-600'
                        : 'bg-[#F7F7F4] dark:bg-[#070A0D] text-slate-700 dark:text-slate-200 border-stone-200 dark:border-white/15 hover:border-amber-500/60'
                    }`}
                  >
                    {lang === 'bn' ? tab.bn : tab.en}
                  </button>
                );
              })}
            </div>
          </div>

          <p className="text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-300 tabular-nums">
            {lang === 'bn'
              ? `${filteredFreeTools.length}টি ফ্রি AI টুল দেখানো হচ্ছে`
              : `Showing ${filteredFreeTools.length} free AI tools`}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredFreeTools.map((item) => (
              <article
                key={item.id}
                className="p-5 rounded-2xl bg-white dark:bg-[#0D1216] border border-stone-200 dark:border-white/10 hover:border-amber-500/50 transition-all flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center gap-3 min-w-0">
                    <ToolLogoBadge
                      name={item.name}
                      domain={item.domain}
                      brandColor={item.brandColor}
                      size="md"
                    />
                    <div className="min-w-0">
                      <h2 className="text-base font-extrabold text-slate-950 dark:text-white leading-snug">
                        {item.name}
                      </h2>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {lang === 'bn' ? item.task_bn : item.task_en}
                      </p>
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm font-bold text-teal-800 dark:text-teal-300 leading-snug">
                    {lang === 'bn' ? item.freeLimit_bn : item.freeLimit_en}
                  </p>
                  {item.note_bn && (
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-snug">
                      {item.note_bn}
                    </p>
                  )}
                </div>

                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-950 dark:bg-amber-500 text-white dark:text-slate-950 hover:opacity-90 text-xs sm:text-sm font-extrabold transition-opacity"
                >
                  <span>Visit ওয়েবসাইট</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </article>
            ))}
          </div>
        </section>
      </div>
    );
  }

  // ═══════════════════════════════════════════════════════════════════════════
  // VIEW 3: DEDICATED "কোন কাজে কোন টুল সেরা" COMPARISON PAGE (/tools/compare)
  // ═══════════════════════════════════════════════════════════════════════════
  if (activeView === 'compare') {
    return (
      <div className="min-h-[82vh] pb-16">
        <section className="studio-brand-hero border-b border-white/10 py-9 sm:py-11 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-4">
            <button
              type="button"
              onClick={() => onSelectView('hub')}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-300 hover:text-amber-200 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{lang === 'bn' ? 'সব AI বিভাগে ফিরে যান' : 'Back to All AI Categories'}</span>
            </button>

            <div className="max-w-3xl space-y-2">
              <p className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-amber-400">
                <Scale className="w-3.5 h-3.5" />
                <span>{lang === 'bn' ? 'পাশাপাশি তুলনা · ১১টি প্রধান কাজ' : 'Side-by-Side Comparison · 11 Key Tasks'}</span>
              </p>
              <h1 className="text-2xl sm:text-4xl font-extrabold text-white leading-tight">
                কোন কাজে কোন টুল সেরা
              </h1>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                বিভ্রান্ত না হয়ে এক নজরে দেখে নাও প্রতিটি কাজের জন্য সবচেয়ে ভালো AI টুল কোনটি এবং ফ্রিতে কী পাওয়া যায়।
              </p>
            </div>
          </div>
        </section>

        {renderHorizontalCategorySwitcher()}

        <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 space-y-6">
          {/* Desktop Table */}
          <div className="hidden md:block overflow-x-auto rounded-2xl border border-stone-200 dark:border-white/10 bg-white dark:bg-[#0D1216]">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#070A0D] text-white text-xs font-extrabold uppercase tracking-wider">
                  <th className="py-3.5 px-4">কাজ</th>
                  <th className="py-3.5 px-4">সেরা টুল</th>
                  <th className="py-3.5 px-4">কেন সেরা</th>
                  <th className="py-3.5 px-4">ফ্রিতে কী পাওয়া যায়</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200 dark:divide-white/10 text-sm">
                {TOOL_COMPARISON_ROWS.map((row) => (
                  <tr
                    key={row.id}
                    className="hover:bg-[#F7F7F4] dark:hover:bg-white/5 transition-colors"
                  >
                    <td className="py-3.5 px-4 font-bold text-slate-950 dark:text-white">
                      {lang === 'bn' ? row.task_bn : row.task_en}
                    </td>
                    <td className="py-3.5 px-4">
                      <a
                        href={row.bestToolUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-extrabold text-amber-700 dark:text-amber-400 hover:underline whitespace-nowrap"
                      >
                        <span>{row.bestTool}</span>
                        <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                      </a>
                    </td>
                    <td className="py-3.5 px-4 text-slate-700 dark:text-slate-300">
                      {lang === 'bn' ? row.whyBest_bn : row.whyBest_en}
                    </td>
                    <td className="py-3.5 px-4 font-bold text-teal-700 dark:text-teal-400 whitespace-nowrap">
                      {lang === 'bn' ? row.freeTier_bn : row.freeTier_en}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile 360px Stacked Cards */}
          <div className="md:hidden space-y-3">
            {TOOL_COMPARISON_ROWS.map((row) => (
              <div
                key={row.id}
                className="p-4 rounded-2xl bg-white dark:bg-[#0D1216] border border-stone-200 dark:border-white/10 space-y-2"
              >
                <div className="flex items-start justify-between gap-2">
                  <h2 className="text-sm font-extrabold text-slate-950 dark:text-white leading-snug">
                    {lang === 'bn' ? row.task_bn : row.task_en}
                  </h2>
                  <a
                    href={row.bestToolUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-extrabold text-amber-700 dark:text-amber-400 shrink-0"
                  >
                    <span>{row.bestTool}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {lang === 'bn' ? row.whyBest_bn : row.whyBest_en}
                </p>
                <p className="text-xs font-extrabold text-teal-700 dark:text-teal-400">
                  {lang === 'bn' ? row.freeTier_bn : row.freeTier_en}
                </p>
              </div>
            ))}
          </div>

          <p className="text-sm font-bold text-slate-800 dark:text-amber-200 bg-white dark:bg-[#0D1216] border border-stone-200 dark:border-white/10 rounded-2xl p-4 leading-relaxed">
            নিশ্চিত না হলে দুটো টুলে একই প্রম্পট দিয়ে দেখো — যেটার আউটপুট ভালো, সেটাই তোমার টুল।
          </p>
        </section>
      </div>
    );
  }

  // ═══════════════════════════════════════════════════════════════════════════
  // VIEW 4: AI DIRECTORY CATEGORY HUB (/tools)
  // Clean 11 Category Portal Cards + Dedicated Free Tools & Comparison Portals
  // ═══════════════════════════════════════════════════════════════════════════
  const isSearchingHub = query.trim().length > 0;

  return (
    <div className="min-h-[82vh] pb-16">
      {/* Clean Obsidian Hub Header */}
      <section className="studio-brand-hero border-b border-white/10 py-10 sm:py-12 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
          <div className="max-w-3xl space-y-2">
            <p className="text-xs font-extrabold uppercase tracking-wider text-amber-400">
              {lang === 'bn'
                ? `AI ডিরেক্টরি · ${STUDIO_CATEGORIES.length}টি আলাদা বিভাগ · ${STUDIO_AI_TOOLS.length}+ AI মডেল`
                : `AI Directory · ${STUDIO_CATEGORIES.length} Dedicated Category Pages · ${STUDIO_AI_TOOLS.length}+ Models`}
            </p>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
              {lang === 'bn'
                ? 'কাজ অনুযায়ী আলাদা AI বিভাগ বেছে নিন'
                : 'Choose a Dedicated AI Category Page'}
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              {lang === 'bn'
                ? 'একসাথে সব মিশিয়ে না রেখে প্রতিটি কাজের জন্য আলাদা পেজ সাজানো আছে — যে বিভাগ দরকার সেটিতে ক্লিক করলেই শুধু সেই বিষয়ের সেরা AI মডেলগুলো দেখতে পারবেন।'
                : 'Every workflow has its own clean page — pick Video, Image, Chat, Coding, Audio, or any other category to see only the relevant AI models.'}
            </p>
          </div>

          {/* Instant Global Tool Search */}
          <div className="max-w-2xl relative flex items-center bg-[#0D1216] rounded-2xl border border-amber-400/35 focus-within:border-amber-400">
            <Search className="w-4.5 h-4.5 text-amber-400 ml-4 shrink-0" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                lang === 'bn'
                  ? 'যেকোনো AI টুলের নাম খুঁজুন (যেমন: Kling, Midjourney, Claude, Cursor, Vosu)...'
                  : 'Search any AI tool across all 11 categories...'
              }
              aria-label="সব AI টুল খুঁজুন"
              className="w-full px-3 py-3.5 bg-transparent text-sm text-white placeholder:text-slate-400 focus:outline-none"
            />
            {isSearchingHub && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="mr-3 text-xs font-bold text-amber-400 hover:text-amber-300 cursor-pointer shrink-0"
              >
                মুছুন
              </button>
            )}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 space-y-10">
        {isSearchingHub ? (
          <div className="space-y-5">
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm font-extrabold text-slate-900 dark:text-white">
                {lang === 'bn'
                  ? `“${query.trim()}” এর জন্য ${hubSearchResults.length}টি AI মডেল পাওয়া গেছে`
                  : `Found ${hubSearchResults.length} models for "${query.trim()}"`}
              </p>
              <button
                type="button"
                onClick={() => setQuery('')}
                className="text-xs font-bold text-amber-700 dark:text-amber-400 hover:underline cursor-pointer"
              >
                {lang === 'bn' ? 'সব বিভাগে ফিরুন' : 'Back to categories'}
              </button>
            </div>

            {hubSearchResults.length === 0 ? (
              <div className="p-10 rounded-3xl bg-white dark:bg-[#0D1216] border border-stone-200 dark:border-white/10 text-center space-y-2">
                <p className="text-base font-extrabold text-slate-950 dark:text-white">
                  কোনো টুল পাওয়া যায়নি
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  অন্য নামে চেষ্টা করুন বা নিচে থেকে পছন্দের বিভাগ বেছে নিন।
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {hubSearchResults.map((tool) => renderToolCard(tool, true))}
              </div>
            )}
          </div>
        ) : (
          <>
            {/* 11 DEDICATED CATEGORY PORTAL CARDS */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {STUDIO_CATEGORIES.map((cat) => {
                const toolsInCat = STUDIO_AI_TOOLS.filter((t) => t.category === cat.id);
                const topNames = toolsInCat.slice(0, 4).map((t) => t.name.split(' (')[0]);

                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => onSelectView(cat.id)}
                    className="group text-left rounded-2xl bg-white dark:bg-[#0D1216] border border-stone-200 dark:border-white/10 hover:border-amber-500/70 hover:shadow-lg hover:-translate-y-0.5 transition-all p-5 flex flex-col justify-between gap-4 cursor-pointer"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-3">
                        <div
                          className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${cat.gradientClass} text-white flex items-center justify-center border border-white/10 group-hover:scale-105 transition-transform`}
                        >
                          <CategoryIcon name={cat.icon} className="w-6 h-6" />
                        </div>
                        <span className="px-3 py-1 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-800 dark:text-amber-300 text-xs font-extrabold font-mono tabular-nums">
                          {lang === 'bn' ? `${toolsInCat.length}টি মডেল` : `${toolsInCat.length} Models`}
                        </span>
                      </div>

                      <div>
                        <h2 className="text-lg font-extrabold text-slate-950 dark:text-white leading-snug">
                          {lang === 'bn' ? cat.title_bn : cat.title_en}
                        </h2>
                        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1 leading-relaxed line-clamp-2">
                          {lang === 'bn' ? cat.subtitle_bn : cat.subtitle_en}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        {topNames.map((name) => (
                          <span
                            key={name}
                            className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-[#F7F7F4] dark:bg-white/5 border border-stone-200 dark:border-white/10 text-slate-700 dark:text-slate-200"
                          >
                            {name}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-3 border-t border-stone-200 dark:border-white/10 flex items-center justify-between text-xs font-extrabold text-teal-700 dark:text-teal-400">
                      <span>
                        {lang === 'bn'
                          ? `শুধু ${cat.title_bn} দেখুন`
                          : `Open ${cat.title_en} Page`}
                      </span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                    </div>
                  </button>
                );
              })}
            </div>

            {/* 2 SPECIAL DEDICATED PAGES: FREE TOOLS & COMPARISON TABLE */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 pt-2">
              <button
                type="button"
                onClick={() => onSelectView('free')}
                className="group text-left p-6 rounded-3xl bg-[#070A0D] border border-teal-500/35 hover:border-teal-400 text-white flex flex-col justify-between gap-4 transition-all cursor-pointer"
              >
                <div className="space-y-2">
                  <p className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-teal-400">
                    <Gift className="w-4 h-4" />
                    <span>{lang === 'bn' ? `আলাদা পেজ · ${FREE_TOOLS_SHOWCASE.length}টি ফ্রি টুল` : `Dedicated Page · ${FREE_TOOLS_SHOWCASE.length} Free Tools`}</span>
                  </p>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-white leading-snug">
                    সম্পূর্ণ ফ্রি AI টুলস — টাকা ছাড়াই শুরু করো
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    Hailuo, Kling 3.0, Wan 2.2, Vidu Q3, Google Flow, Canva-সহ ১৮টি সেরা ফ্রি টুল ও দৈনিক ফ্রি লিমিট এক জায়গায়।
                  </p>
                </div>
                <div className="inline-flex items-center gap-1.5 text-sm font-extrabold text-amber-400">
                  <span>ফ্রি টুলস পেজ খুলুন</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </button>

              <button
                type="button"
                onClick={() => onSelectView('compare')}
                className="group text-left p-6 rounded-3xl bg-white dark:bg-[#0D1216] border border-stone-200 dark:border-white/15 hover:border-amber-500/70 flex flex-col justify-between gap-4 transition-all cursor-pointer"
              >
                <div className="space-y-2">
                  <p className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-amber-700 dark:text-amber-400">
                    <Scale className="w-4 h-4" />
                    <span>{lang === 'bn' ? 'আলাদা তুলনা পেজ · ১১টি প্রধান কাজ' : 'Dedicated Comparison · 11 Key Tasks'}</span>
                  </p>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-slate-950 dark:text-white leading-snug">
                    কোন কাজে কোন টুল সেরা — পাশাপাশি তুলনা
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    সিনেমাটিক ভিডিও, ফেসলেস চ্যানেল, প্রোডাক্ট অ্যাড, ভয়েসওভার ও কোডিং—প্রতিটি কাজের সেরা টুল ও ফ্রি সুবিধা দেখুন।
                  </p>
                </div>
                <div className="inline-flex items-center gap-1.5 text-sm font-extrabold text-teal-700 dark:text-teal-400">
                  <span>তুলনা টেবিল খুলুন</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </button>
            </div>
          </>
        )}
      </section>
    </div>
  );
}
