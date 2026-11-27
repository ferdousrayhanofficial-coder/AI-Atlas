import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Bookmark, Search } from 'lucide-react';
import {
  AI_CAPABILITIES,
  AI_INDUSTRIES,
  AI_SPECIALIZED_FIELDS,
  DIVISION_META,
} from '../data';
import type { AtlasCategory, DivisionId, Language, LearningLevel } from '../data/types';
import { IconResolver } from './IconResolver';

interface DirectoryExplorerProps {
  lang: Language;
  activeTab: 'capabilities' | 'industries' | 'specialized';
  onChangeTab: (tab: 'capabilities' | 'industries' | 'specialized') => void;
  onOpenCategory: (cat: AtlasCategory) => void;
  bookmarkedIds: Set<string>;
  onToggleBookmark: (cat: AtlasCategory) => void;
}

const LEVELS: ('All' | LearningLevel)[] = ['All', 'Beginner', 'Intermediate', 'Advanced'];

const LEVEL_LABELS_BN: Record<'All' | LearningLevel, string> = {
  All: 'সব স্তর',
  Beginner: 'নতুনদের জন্য',
  Intermediate: 'মধ্যম স্তর',
  Advanced: 'অ্যাডভান্সড',
};

export function DirectoryExplorer({
  lang,
  activeTab,
  onChangeTab,
  onOpenCategory,
  bookmarkedIds,
  onToggleBookmark,
}: DirectoryExplorerProps) {
  const [query, setQuery] = useState('');
  const [levelFilter, setLevelFilter] = useState<'All' | LearningLevel>('All');

  const sourceList = useMemo(() => {
    if (activeTab === 'capabilities') return AI_CAPABILITIES;
    if (activeTab === 'industries') return AI_INDUSTRIES;
    return AI_SPECIALIZED_FIELDS;
  }, [activeTab]);

  const filteredList = useMemo(() => {
    const q = query.trim().toLowerCase();
    return sourceList.filter((cat) => {
      if (levelFilter !== 'All' && cat.learning_level !== levelFilter) return false;
      if (!q) return true;
      return (
        cat.title_bn.toLowerCase().includes(q) ||
        cat.title_en.toLowerCase().includes(q) ||
        cat.short_description.bn.toLowerCase().includes(q) ||
        cat.short_description.en.toLowerCase().includes(q) ||
        cat.tools.some((t) => t.toLowerCase().includes(q)) ||
        cat.subcategories.some(
          (s) => s.title_bn.toLowerCase().includes(q) || s.title_en.toLowerCase().includes(q)
        )
      );
    });
  }, [sourceList, query, levelFilter]);

  const tabs: { id: 'capabilities' | 'industries' | 'specialized'; count: number }[] = [
    { id: 'capabilities', count: AI_CAPABILITIES.length },
    { id: 'industries', count: AI_INDUSTRIES.length },
    { id: 'specialized', count: AI_SPECIALIZED_FIELDS.length },
  ];

  const activeMeta = DIVISION_META[activeTab as DivisionId];

  return (
    <section id="directory-explorer" className="py-10 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-semibold text-[#15803D] dark:text-emerald-400">
              {lang === 'bn'
                ? 'সম্পূর্ণ শ্রেণিবিন্যাস ডিরেক্টরি · সম্প্রসারণযোগ্য এডুকেশনাল ট্যাক্সোনমি'
                : 'Complete Atlas Directory · Extensible Educational Taxonomy'}
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#053B2C] dark:text-white mt-1">
              {lang === 'bn'
                ? 'সকল AI বিভাগ, শিল্প ও বিশেষায়িত ক্ষেত্র'
                : 'All AI Capabilities, Industries & Specialized Fields'}
            </h2>
          </div>

          <p className="text-xs text-emerald-950/65 dark:text-emerald-100/65 max-w-md">
            {lang === 'bn'
              ? 'যেকোনো কার্ডে ক্লিক করলে সম্পূর্ণ বিস্তারিত গাইড, উপবিভাগ, বাস্তব উদাহরণ, টুলস ও শেখার পথ খুলে যাবে।'
              : 'Select any card to open its full guide, subcategories, practical examples, tools, and learning path.'}
          </p>
        </div>

        {/* Division Switcher Tabs */}
        <div className="flex flex-wrap items-center gap-2 pb-4 border-b border-emerald-900/10 dark:border-emerald-500/20 mb-5">
          {tabs.map(({ id, count }) => {
            const meta = DIVISION_META[id];
            const isActive = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => {
                  onChangeTab(id);
                  setQuery('');
                  setLevelFilter('All');
                }}
                className={`px-4 py-2.5 rounded-xl text-sm font-semibold border transition-all inline-flex items-center gap-2 cursor-pointer ${
                  isActive
                    ? 'bg-[#053B2C] dark:bg-emerald-500 text-white dark:text-[#04241A] border-[#053B2C] dark:border-emerald-400 shadow-xs'
                    : 'bg-white dark:bg-[#091F18] text-[#064E3B] dark:text-emerald-100 border-emerald-900/12 dark:border-emerald-500/20 hover:border-[#16A34A]'
                }`}
              >
                <span>{lang === 'bn' ? meta.title_bn : meta.title_en}</span>
                <span
                  className={`font-mono tabular-nums text-xs ${
                    isActive ? 'opacity-85' : 'text-[#16A34A] dark:text-emerald-400'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Filter & Search Row */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-6">
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-emerald-700/60 dark:text-emerald-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label={lang === 'bn' ? 'বিভাগ ফিল্টার করুন' : 'Filter categories'}
              placeholder={
                lang === 'bn'
                  ? `${activeMeta.title_bn} খুঁজুন...`
                  : `Search ${activeMeta.title_en}...`
              }
              className="w-full pl-9 pr-3.5 py-2.5 rounded-xl text-sm bg-white dark:bg-[#091F18] border border-emerald-900/15 dark:border-emerald-500/25 text-[#053B2C] dark:text-emerald-50 placeholder:text-emerald-900/45 focus:outline-none focus:border-[#16A34A]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {LEVELS.map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => setLevelFilter(lvl)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                  levelFilter === lvl
                    ? 'bg-emerald-100 dark:bg-emerald-900/50 border-[#16A34A] text-[#053B2C] dark:text-emerald-200'
                    : 'bg-white dark:bg-[#091F18] border-emerald-900/12 dark:border-emerald-500/20 text-emerald-900/70 dark:text-emerald-200/70 hover:text-[#053B2C] dark:hover:text-white'
                }`}
              >
                {lang === 'bn' ? LEVEL_LABELS_BN[lvl] : lvl}
              </button>
            ))}
          </div>
        </div>

        {/* Cards Grid */}
        {filteredList.length === 0 ? (
          <div className="p-10 text-center rounded-2xl border border-emerald-900/12 dark:border-emerald-500/20 bg-white dark:bg-[#091F18]">
            <p className="text-sm text-emerald-900/70 dark:text-emerald-200/70">
              {lang === 'bn'
                ? 'এই ফিল্টারে কোনো বিভাগ পাওয়া যায়নি। অন্য শব্দ বা স্তর নির্বাচন করুন।'
                : 'No categories match your current filter. Try clearing the search or level filter.'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredList.map((cat, idx) => {
              const isSaved = bookmarkedIds.has(cat.id);
              return (
                <motion.article
                  key={cat.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.26,
                    delay: Math.min(idx * 0.025, 0.25),
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="group rounded-2xl bg-white dark:bg-[#091F18] border border-emerald-900/12 dark:border-emerald-500/20 hover:border-[#16A34A] hover:shadow-md transition-all p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-3">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 bg-emerald-100/80 dark:bg-emerald-900/50 text-[#065F46] dark:text-emerald-300">
                          <IconResolver name={cat.icon} className="w-4.5 h-4.5" />
                        </div>
                        <span className="font-mono tabular-nums text-[11px] font-semibold text-emerald-800/65 dark:text-emerald-300/70">
                          {String(idx + 1).padStart(2, '0')} · {cat.learning_level}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => onToggleBookmark(cat)}
                        aria-label={
                          isSaved
                            ? lang === 'bn'
                              ? 'বুকমার্ক সরান'
                              : 'Remove bookmark'
                            : lang === 'bn'
                            ? 'বুকমার্ক করুন'
                            : 'Bookmark topic'
                        }
                        className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
                          isSaved
                            ? 'border-[#16A34A] bg-emerald-50 dark:bg-emerald-900/40 text-[#16A34A]'
                            : 'border-transparent text-emerald-800/45 hover:text-[#16A34A] hover:bg-emerald-50 dark:hover:bg-emerald-900/30'
                        }`}
                      >
                        <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => onOpenCategory(cat)}
                      className="text-left w-full cursor-pointer"
                    >
                      <h3 className="text-base font-extrabold text-[#053B2C] dark:text-white group-hover:text-[#15803D] dark:group-hover:text-emerald-300 transition-colors">
                        {lang === 'bn' ? cat.title_bn : cat.title_en}
                      </h3>
                      <p className="text-xs text-emerald-900/60 dark:text-emerald-300/60 mt-0.5">
                        {lang === 'bn' ? cat.title_en : cat.title_bn}
                      </p>
                      <p className="text-xs sm:text-sm text-emerald-950/75 dark:text-emerald-100/75 mt-2.5 line-clamp-2 leading-relaxed">
                        {lang === 'bn' ? cat.short_description.bn : cat.short_description.en}
                      </p>
                    </button>
                  </div>

                  <div className="mt-4 pt-3 border-t border-emerald-900/10 dark:border-emerald-500/15 flex items-center justify-between gap-2 text-xs">
                    <span className="text-emerald-900/65 dark:text-emerald-200/65 truncate">
                      {cat.subcategories.length}{' '}
                      {lang === 'bn' ? 'উপবিভাগ' : 'subtopics'} · {cat.tools.slice(0, 2).join(', ')}
                    </span>
                    <button
                      type="button"
                      onClick={() => onOpenCategory(cat)}
                      className="shrink-0 inline-flex items-center gap-1 font-bold text-[#15803D] dark:text-emerald-400 hover:underline cursor-pointer"
                    >
                      <span>{lang === 'bn' ? 'বিস্তারিত' : 'Explore'}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
