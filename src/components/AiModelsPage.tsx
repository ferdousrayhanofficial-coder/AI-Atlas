import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertCircle,
  Bot,
  Check,
  CheckCircle2,
  Compass,
  ExternalLink,
  GraduationCap,
  Scale,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import {
  AI_MODELS_CATALOG,
  AI_MODEL_CATEGORIES,
  STUDENT_GOAL_PRESETS,
  filterAiModels,
  getModelById,
  toggleCompareModelIds,
  type AiModelEntry,
  type ModelCategoryId,
} from '../data/aiModels';
import type { Language } from '../data/types';
import { IconResolver } from './IconResolver';

interface AiModelsPageProps {
  lang: Language;
  initialCategory?: ModelCategoryId;
  onAskAiAbout: (topic: string) => void;
}

const BANGLA_RATING_LABELS = {
  excellent: { bn: 'অসাধারণ বাংলা', en: 'Excellent Bangla' },
  good: { bn: 'ভালো বাংলা', en: 'Good Bangla' },
  basic: { bn: 'ইংরেজিতে সেরা', en: 'Best in English' },
};

const PRICING_LABELS = {
  free: { bn: 'সম্পূর্ণ ফ্রি', en: 'Free' },
  freemium: { bn: 'ফ্রি + পেইড', en: 'Freemium' },
  paid: { bn: 'পেইড', en: 'Paid' },
};

export function AiModelsPage({ lang, initialCategory = 'chat', onAskAiAbout }: AiModelsPageProps) {
  const [activeCategory, setActiveCategory] = useState<ModelCategoryId | 'all'>(initialCategory);
  const [selectedGoalId, setSelectedGoalId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [pricingFilter, setPricingFilter] = useState<'all' | 'free' | 'freemium' | 'paid'>('all');
  const [compareIds, setCompareIds] = useState<string[]>([
    'model-chatgpt',
    'model-gemini',
    'model-claude',
  ]);
  const [showComparePanel, setShowComparePanel] = useState(false);

  const activeCategoryMeta = useMemo(
    () => AI_MODEL_CATEGORIES.find((c) => c.id === activeCategory),
    [activeCategory]
  );

  const selectedGoal = useMemo(
    () => STUDENT_GOAL_PRESETS.find((g) => g.id === selectedGoalId) || null,
    [selectedGoalId]
  );

  const filteredModels = useMemo(() => {
    if (selectedGoal) {
      const recModels = selectedGoal.recommendedModelIds
        .map((id) => getModelById(id))
        .filter((m): m is AiModelEntry => Boolean(m));
      const others = filterAiModels(AI_MODELS_CATALOG, 'all', searchQuery, pricingFilter).filter(
        (m) =>
          m.idealForGoals.includes(selectedGoal.id) &&
          !selectedGoal.recommendedModelIds.includes(m.id)
      );
      return [...recModels, ...others];
    }
    return filterAiModels(AI_MODELS_CATALOG, activeCategory, searchQuery, pricingFilter);
  }, [selectedGoal, activeCategory, searchQuery, pricingFilter]);

  const comparedModels = useMemo(
    () =>
      compareIds
        .map((id) => getModelById(id))
        .filter((m): m is AiModelEntry => Boolean(m)),
    [compareIds]
  );

  const handleToggleCompare = (id: string) => {
    setCompareIds((prev) => toggleCompareModelIds(prev, id, 3));
  };

  const handlePresetCompare = (ids: string[]) => {
    setCompareIds(ids);
    setShowComparePanel(true);
  };

  return (
    <div className="min-h-[82vh] pb-20">
      {/* Page Hero Header */}
      <section className="atlas-green-ambient atlas-grid-bg border-b border-emerald-900/10 dark:border-emerald-500/15 py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl space-y-3">
              <p className="text-xs sm:text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                {lang === 'bn'
                  ? 'AI মডেল তুলনা ও নির্দেশিকা · ChatGPT বনাম Gemini বনাম Claude ও আরও অনেক'
                  : 'AI Model Directory & Head-to-Head Comparison · Pick the Right Tool'}
              </p>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#053B2C] dark:text-white leading-[1.15]">
                {lang === 'bn'
                  ? 'কোন AI কী কাজ করে এবং কোনটা কোন দিক থেকে সেরা?'
                  : 'Which AI Does What — And Which One Excels Where?'}
              </h1>
              <p className="text-sm sm:text-base text-emerald-950/75 dark:text-emerald-100/75 leading-relaxed">
                {lang === 'bn'
                  ? 'ChatGPT, Gemini আর Claude—সবাই চ্যাট করে; Midjourney, Imagen আর Ideogram—সবাই ছবি বানায়। কিন্তু কোনটা আপনার কাজের জন্য সবচেয়ে ভালো? সহজ বাংলায় তুলনা করে বেছে নিন।'
                  : 'ChatGPT, Gemini, and Claude all chat—Midjourney, Imagen, and Ideogram all draw. Discover each model’s real superpower so you always pick the best tool for your task.'}
              </p>
            </div>

            {/* Quick Head-to-Head Presets */}
            <div className="flex flex-wrap gap-2 shrink-0">
              <button
                type="button"
                onClick={() =>
                  handlePresetCompare(['model-chatgpt', 'model-gemini', 'model-claude'])
                }
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-[#065F46] hover:bg-[#047857] text-white shadow-sm transition-colors cursor-pointer whitespace-nowrap"
              >
                <Scale className="w-4 h-4" />
                <span>
                  {lang === 'bn'
                    ? 'ChatGPT vs Gemini vs Claude'
                    : 'Compare ChatGPT vs Gemini vs Claude'}
                </span>
              </button>
              <button
                type="button"
                onClick={() =>
                  handlePresetCompare(['model-midjourney', 'model-imagen', 'model-ideogram'])
                }
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-white dark:bg-[#0B231B] border border-emerald-700/25 dark:border-emerald-400/25 text-[#064E3B] dark:text-emerald-200 hover:border-emerald-600 transition-colors cursor-pointer whitespace-nowrap"
              >
                <Scale className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>
                  {lang === 'bn' ? 'সেরা ইমেজ AI তুলনা' : 'Compare Image AIs'}
                </span>
              </button>
            </div>
          </div>

          {/* Student Goal Quick-Finder */}
          <div className="mt-8 p-5 rounded-2xl bg-white/90 dark:bg-[#081F18]/90 border border-emerald-900/10 dark:border-emerald-500/20 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-[#053B2C] dark:text-emerald-100">
                <Compass className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>
                  {lang === 'bn'
                    ? 'শিক্ষার্থীদের দ্রুত বাছাই: আপনি আজ কী কাজ করতে চান?'
                    : 'Quick Goal Finder: What do you want to do today?'}
                </span>
              </div>
              {selectedGoal && (
                <button
                  type="button"
                  onClick={() => setSelectedGoalId(null)}
                  className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline cursor-pointer"
                >
                  {lang === 'bn' ? 'সব ক্যাটাগরিতে ফিরুন' : 'Reset goal filter'}
                </button>
              )}
            </div>

            <div className="flex flex-wrap gap-2">
              {STUDENT_GOAL_PRESETS.map((goal) => {
                const active = selectedGoalId === goal.id;
                return (
                  <button
                    key={goal.id}
                    type="button"
                    onClick={() => setSelectedGoalId(active ? null : goal.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium border transition-all cursor-pointer ${
                      active
                        ? 'bg-[#065F46] text-white border-[#065F46] shadow-xs'
                        : 'bg-[#F3FAF5] dark:bg-[#0D2920] text-[#064E3B] dark:text-emerald-100 border-emerald-800/15 dark:border-emerald-500/20 hover:border-emerald-600/60'
                    }`}
                  >
                    {lang === 'bn' ? goal.label_bn : goal.label_en}
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              {selectedGoal && (
                <motion.div
                  key={selectedGoal.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  className="mt-4 p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-600/25 text-xs sm:text-sm text-[#064E3B] dark:text-emerald-100 leading-relaxed"
                >
                  <strong className="text-emerald-800 dark:text-emerald-300">
                    {lang === 'bn' ? 'সেরা পরামর্শ: ' : 'Recommended Stack: '}
                  </strong>
                  {lang === 'bn' ? selectedGoal.advice.bn : selectedGoal.advice.en}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-8">
        {/* Category Tabs + Search + Pricing Filter */}
        {!selectedGoal && (
          <div className="space-y-4 mb-8">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setActiveCategory('all')}
                className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border transition-all cursor-pointer whitespace-nowrap ${
                  activeCategory === 'all'
                    ? 'bg-[#053B2C] dark:bg-emerald-500 text-white dark:text-[#04241A] border-[#053B2C] dark:border-emerald-400 shadow-xs'
                    : 'bg-white dark:bg-[#0A2019] text-[#064E3B] dark:text-emerald-100 border-emerald-900/15 dark:border-emerald-500/20 hover:border-emerald-600/60'
                }`}
              >
                {lang === 'bn'
                  ? `সব মডেল (${AI_MODELS_CATALOG.length})`
                  : `All Models (${AI_MODELS_CATALOG.length})`}
              </button>
              {AI_MODEL_CATEGORIES.map((cat) => {
                const active = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCategory(cat.id)}
                    className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border transition-all cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-[#053B2C] dark:bg-emerald-500 text-white dark:text-[#04241A] border-[#053B2C] dark:border-emerald-400 shadow-xs'
                        : 'bg-white dark:bg-[#0A2019] text-[#064E3B] dark:text-emerald-100 border-emerald-900/15 dark:border-emerald-500/20 hover:border-emerald-600/60'
                    }`}
                  >
                    <IconResolver name={cat.icon} className="w-4 h-4 shrink-0" />
                    <span>{lang === 'bn' ? cat.title_bn : cat.title_en}</span>
                  </button>
                );
              })}
            </div>

            {/* Category Quick Insight Banner */}
            {activeCategoryMeta && (
              <motion.div
                key={activeCategoryMeta.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22 }}
                className="p-4 sm:p-5 rounded-2xl atlas-deep-green-card text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <p className="text-xs font-medium text-emerald-200">
                    {lang === 'bn' ? activeCategoryMeta.subtitle_bn : activeCategoryMeta.subtitle_en}
                  </p>
                  <p className="text-sm sm:text-base font-semibold leading-relaxed">
                    {lang === 'bn'
                      ? activeCategoryMeta.quickSummary_bn
                      : activeCategoryMeta.quickSummary_en}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onAskAiAbout(
                      lang === 'bn'
                        ? `${activeCategoryMeta.title_bn} এর জন্য কোন AI মডেল সবচেয়ে ভালো?`
                        : `Which AI model is best for ${activeCategoryMeta.title_en}?`
                    )
                  }
                  className="shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-white text-[#053B2C] hover:bg-emerald-50 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Bot className="w-4 h-4" />
                  <span>{lang === 'bn' ? 'AI গাইডকে জিজ্ঞেস করুন' : 'Ask AI Guide'}</span>
                </button>
              </motion.div>
            )}
          </div>
        )}

        {/* Filter & Compare Toolbar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-6">
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-emerald-700/60 dark:text-emerald-400/70 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label={lang === 'bn' ? 'মডেল খুঁজুন' : 'Search AI models'}
                placeholder={
                  lang === 'bn'
                    ? 'মডেল খুঁজুন (যেমন: Gemini, Midjourney, PDF)...'
                    : 'Search models (e.g., Gemini, Midjourney, PDF)...'
                }
                className="w-full pl-9 pr-3.5 py-2.5 rounded-xl text-sm bg-white dark:bg-[#0A2019] border border-emerald-900/15 dark:border-emerald-500/25 text-[#07261C] dark:text-emerald-50 placeholder:text-emerald-900/40 dark:placeholder:text-emerald-200/40 focus:outline-none focus:border-emerald-600"
              />
            </div>

            <div className="inline-flex items-center p-1 rounded-xl bg-emerald-950/5 dark:bg-[#0A2019] border border-emerald-900/10 dark:border-emerald-500/20">
              {(['all', 'free', 'freemium', 'paid'] as const).map((tier) => (
                <button
                  key={tier}
                  type="button"
                  onClick={() => setPricingFilter(tier)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    pricingFilter === tier
                      ? 'bg-white dark:bg-emerald-500 text-[#053B2C] dark:text-[#04241A] shadow-xs'
                      : 'text-emerald-900/70 dark:text-emerald-200/70 hover:text-[#053B2C] dark:hover:text-white'
                  }`}
                >
                  {tier === 'all'
                    ? lang === 'bn'
                      ? 'সব'
                      : 'All'
                    : lang === 'bn'
                    ? PRICING_LABELS[tier].bn
                    : PRICING_LABELS[tier].en}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowComparePanel((v) => !v)}
            data-testid="toggle-compare-panel-btn"
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border transition-all cursor-pointer whitespace-nowrap ${
              showComparePanel
                ? 'bg-[#16A34A] text-white border-[#16A34A]'
                : 'bg-white dark:bg-[#0A2019] text-[#053B2C] dark:text-emerald-100 border-emerald-700/30 hover:border-emerald-600'
            }`}
          >
            <Scale className="w-4 h-4" />
            <span>
              {lang === 'bn'
                ? `পাশাপাশি তুলনা (${comparedModels.length}/3)`
                : `Side-by-Side Compare (${comparedModels.length}/3)`}
            </span>
          </button>
        </div>

        {/* Interactive Side-by-Side Comparison Matrix */}
        <AnimatePresence>
          {showComparePanel && (
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.99 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.99 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              data-testid="model-comparison-table"
              className="mb-8 rounded-2xl bg-white dark:bg-[#081F18] border border-emerald-700/25 dark:border-emerald-500/30 shadow-lg overflow-hidden"
            >
              <div className="px-5 py-4 bg-emerald-50/90 dark:bg-[#0D2B22] border-b border-emerald-900/10 dark:border-emerald-500/20 flex items-center justify-between gap-3">
                <div>
                  <h2 className="text-base font-bold text-[#053B2C] dark:text-white">
                    {lang === 'bn'
                      ? 'পাশাপাশি মডেল তুলনা (নিচের যেকোনো কার্ড থেকে সর্বোচ্চ ৩টি বাছুন)'
                      : 'Head-to-Head Model Comparison (Select up to 3 models below)'}
                  </h2>
                  <p className="text-xs text-emerald-900/70 dark:text-emerald-200/70 mt-0.5">
                    {lang === 'bn'
                      ? 'কোন মডেল কোন কাজে এগিয়ে, বাংলা সাপোর্ট কেমন এবং শিক্ষার্থীদের টিপস এক নজরে দেখুন।'
                      : 'Compare core strengths, Bangla quality, pricing tier, and student tips at a glance.'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowComparePanel(false)}
                  aria-label={lang === 'bn' ? 'তুলনা বন্ধ করুন' : 'Close comparison'}
                  className="p-1.5 rounded-lg text-emerald-800 dark:text-emerald-200 hover:bg-emerald-900/10 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {comparedModels.length === 0 ? (
                <div className="p-8 text-center text-sm text-emerald-900/70 dark:text-emerald-200/70">
                  {lang === 'bn'
                    ? 'তুলনা দেখার জন্য নিচের মডেল কার্ডগুলো থেকে “তুলনায় যোগ করুন” বাটনে ক্লিক করুন।'
                    : 'Click “Compare” on any model card below to inspect them side by side.'}
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse min-w-[680px]">
                    <thead>
                      <tr className="border-b border-emerald-900/10 dark:border-emerald-500/20">
                        <th className="p-4 text-xs font-semibold text-emerald-900/60 dark:text-emerald-300/70 w-44">
                          {lang === 'bn' ? 'তুলনার বিষয়' : 'Criteria'}
                        </th>
                        {comparedModels.map((m) => (
                          <th key={m.id} className="p-4 align-top">
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <p className="text-base font-extrabold text-[#053B2C] dark:text-white">
                                  {m.name}
                                </p>
                                <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                                  {m.maker}
                                </p>
                              </div>
                              <button
                                type="button"
                                onClick={() => handleToggleCompare(m.id)}
                                aria-label={`Remove ${m.name} from comparison`}
                                className="p-1 rounded-md text-emerald-900/45 hover:text-rose-600 cursor-pointer"
                              >
                                <X className="w-4 h-4" />
                              </button>
                            </div>
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-emerald-900/10 dark:divide-emerald-500/15 text-xs sm:text-sm">
                      <tr>
                        <td className="p-4 font-semibold text-[#053B2C] dark:text-emerald-200">
                          {lang === 'bn' ? 'সবচেয়ে ভালো কিসে?' : 'Best For'}
                        </td>
                        {comparedModels.map((m) => (
                          <td
                            key={m.id}
                            className="p-4 font-semibold text-emerald-800 dark:text-emerald-300"
                          >
                            {lang === 'bn' ? m.bestForBadge_bn : m.bestForBadge_en}
                          </td>
                        ))}
                      </tr>
                      <tr>
                        <td className="p-4 font-semibold text-[#053B2C] dark:text-emerald-200">
                          {lang === 'bn' ? 'কখন বেছে নেবেন?' : 'When to Pick'}
                        </td>
                        {comparedModels.map((m) => (
                          <td
                            key={m.id}
                            className="p-4 text-emerald-950/80 dark:text-emerald-100/80 leading-relaxed"
                          >
                            {lang === 'bn' ? m.whyChoose.bn : m.whyChoose.en}
                          </td>
                        ))}
                      </tr>
                      <tr>
                        <td className="p-4 font-semibold text-[#053B2C] dark:text-emerald-200">
                          {lang === 'bn' ? 'বাংলা ভাষার মান' : 'Bangla Support'}
                        </td>
                        {comparedModels.map((m) => (
                          <td
                            key={m.id}
                            className="p-4 text-emerald-950/80 dark:text-emerald-100/80"
                          >
                            <span className="font-semibold text-emerald-700 dark:text-emerald-400 block">
                              {lang === 'bn'
                                ? BANGLA_RATING_LABELS[m.banglaSupport].bn
                                : BANGLA_RATING_LABELS[m.banglaSupport].en}
                            </span>
                            <span className="text-xs opacity-80">
                              {lang === 'bn' ? m.banglaNote.bn : m.banglaNote.en}
                            </span>
                          </td>
                        ))}
                      </tr>
                      <tr>
                        <td className="p-4 font-semibold text-[#053B2C] dark:text-emerald-200">
                          {lang === 'bn' ? 'ফ্রি না পেইড?' : 'Pricing'}
                        </td>
                        {comparedModels.map((m) => (
                          <td
                            key={m.id}
                            className="p-4 text-emerald-950/80 dark:text-emerald-100/80"
                          >
                            <span className="font-semibold block">
                              {lang === 'bn'
                                ? PRICING_LABELS[m.pricingTier].bn
                                : PRICING_LABELS[m.pricingTier].en}
                            </span>
                            <span className="text-xs opacity-80">
                              {lang === 'bn' ? m.pricingNote.bn : m.pricingNote.en}
                            </span>
                          </td>
                        ))}
                      </tr>
                      <tr>
                        <td className="p-4 font-semibold text-[#053B2C] dark:text-emerald-200">
                          {lang === 'bn' ? 'সতর্কতা' : 'Watch-Out'}
                        </td>
                        {comparedModels.map((m) => (
                          <td
                            key={m.id}
                            className="p-4 text-emerald-950/75 dark:text-emerald-100/75 leading-relaxed"
                          >
                            {lang === 'bn' ? m.watchOut.bn : m.watchOut.en}
                          </td>
                        ))}
                      </tr>
                      <tr>
                        <td className="p-4 font-semibold text-[#053B2C] dark:text-emerald-200">
                          {lang === 'bn' ? 'শিক্ষার্থীদের টিপস' : 'Student Tip'}
                        </td>
                        {comparedModels.map((m) => (
                          <td
                            key={m.id}
                            className="p-4 text-emerald-900 dark:text-emerald-200 bg-emerald-50/40 dark:bg-emerald-950/30 leading-relaxed"
                          >
                            {lang === 'bn' ? m.studentTip.bn : m.studentTip.en}
                          </td>
                        ))}
                      </tr>
                    </tbody>
                  </table>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Models Grid */}
        {filteredModels.length === 0 ? (
          <div className="p-12 text-center rounded-2xl bg-white dark:bg-[#0A2019] border border-emerald-900/10 dark:border-emerald-500/20">
            <p className="text-sm font-medium text-emerald-900/75 dark:text-emerald-100/75">
              {lang === 'bn'
                ? 'এই ফিল্টারে কোনো AI মডেল পাওয়া যায়নি। সার্চ বা ফিল্টার পরিবর্তন করে দেখুন।'
                : 'No AI models match your current filter. Try clearing the search or pricing filter.'}
            </p>
          </div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {filteredModels.map((model, idx) => {
              const isCompared = compareIds.includes(model.id);
              const isTopPick =
                selectedGoal && selectedGoal.recommendedModelIds[0] === model.id;
              return (
                <motion.article
                  key={model.id}
                  layout
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.28,
                    delay: Math.min(idx * 0.04, 0.24),
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`rounded-2xl bg-white dark:bg-[#091F18] border p-5 sm:p-6 flex flex-col justify-between transition-all hover:shadow-md ${
                    isCompared
                      ? 'border-[#16A34A] ring-1 ring-[#16A34A]/30'
                      : 'border-emerald-900/12 dark:border-emerald-500/20 hover:border-emerald-600/50'
                  }`}
                >
                  <div className="space-y-4">
                    {/* Top Metadata Line (Zero-Pill discipline) */}
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                          {model.maker} ·{' '}
                          {lang === 'bn'
                            ? PRICING_LABELS[model.pricingTier].bn
                            : PRICING_LABELS[model.pricingTier].en}
                          {isTopPick && (
                            <span className="text-[#053B2C] dark:text-emerald-300 font-bold">
                              {' '}
                              · {lang === 'bn' ? '#১ সেরা পছন্দ' : '#1 Top Pick'}
                            </span>
                          )}
                        </p>
                        <h3 className="text-xl font-extrabold text-[#053B2C] dark:text-white mt-0.5">
                          {model.name}
                        </h3>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          handleToggleCompare(model.id);
                          if (!isCompared) setShowComparePanel(true);
                        }}
                        className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer shrink-0 ${
                          isCompared
                            ? 'bg-[#16A34A] text-white border-[#16A34A]'
                            : 'bg-[#F3FAF5] dark:bg-[#0D2920] text-[#064E3B] dark:text-emerald-200 border-emerald-800/15 hover:border-emerald-600'
                        }`}
                      >
                        {isCompared ? (
                          <Check className="w-3.5 h-3.5" />
                        ) : (
                          <Scale className="w-3.5 h-3.5" />
                        )}
                        <span>
                          {isCompared
                            ? lang === 'bn'
                              ? 'তুলনায় আছে'
                              : 'Comparing'
                            : lang === 'bn'
                            ? 'তুলনা করুন'
                            : 'Compare'}
                        </span>
                      </button>
                    </div>

                    {/* Best For Highlight */}
                    <div className="p-3 rounded-xl bg-emerald-50/90 dark:bg-emerald-950/60 border border-emerald-700/15">
                      <p className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                        {lang === 'bn' ? 'কোন দিক থেকে সবচেয়ে ভালো:' : 'Excels Most At:'}
                      </p>
                      <p className="text-sm font-bold text-[#053B2C] dark:text-emerald-100 mt-0.5">
                        {lang === 'bn' ? model.bestForBadge_bn : model.bestForBadge_en}
                      </p>
                    </div>

                    <p className="text-xs sm:text-sm text-emerald-950/80 dark:text-emerald-100/80 leading-relaxed">
                      {lang === 'bn' ? model.tagline.bn : model.tagline.en}
                    </p>

                    {/* Key Strengths */}
                    <div>
                      <p className="text-xs font-bold text-[#053B2C] dark:text-emerald-200 mb-1.5">
                        {lang === 'bn' ? 'মূল শক্তি:' : 'Key Strengths:'}
                      </p>
                      <ul className="space-y-1.5">
                        {model.strengths.map((st, i) => (
                          <li
                            key={i}
                            className="text-xs text-emerald-950/80 dark:text-emerald-100/80 flex items-start gap-2"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#16A34A] shrink-0 mt-0.5" />
                            <span>{lang === 'bn' ? st.bn : st.en}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Watch Out */}
                    <div className="text-xs text-emerald-950/70 dark:text-emerald-200/75 flex items-start gap-2 pt-2 border-t border-emerald-900/10 dark:border-emerald-500/15">
                      <AlertCircle className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-[#053B2C] dark:text-emerald-100">
                          {lang === 'bn' ? 'খেয়াল রাখুন: ' : 'Note: '}
                        </strong>
                        {lang === 'bn' ? model.watchOut.bn : model.watchOut.en}
                      </span>
                    </div>

                    {/* Student Tip */}
                    <div className="p-3 rounded-xl bg-[#F4FBF6] dark:bg-[#0D2820] text-xs text-[#064E3B] dark:text-emerald-200 flex items-start gap-2">
                      <GraduationCap className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                      <span>
                        <strong>{lang === 'bn' ? 'শিক্ষার্থীদের টিপস: ' : 'Student Tip: '}</strong>
                        {lang === 'bn' ? model.studentTip.bn : model.studentTip.en}
                      </span>
                    </div>
                  </div>

                  {/* Card Footer */}
                  <div className="mt-5 pt-3.5 border-t border-emerald-900/10 dark:border-emerald-500/15 flex items-center justify-between gap-2 text-xs">
                    <span className="text-emerald-900/65 dark:text-emerald-300/70 font-medium">
                      {lang === 'bn'
                        ? BANGLA_RATING_LABELS[model.banglaSupport].bn
                        : BANGLA_RATING_LABELS[model.banglaSupport].en}
                    </span>

                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          onAskAiAbout(
                            lang === 'bn'
                              ? `${model.name} দিয়ে কীভাবে সবচেয়ে ভালো কাজ করব?`
                              : `How do I get the best results with ${model.name}?`
                          )
                        }
                        className="inline-flex items-center gap-1 font-semibold text-emerald-700 dark:text-emerald-400 hover:underline cursor-pointer"
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>{lang === 'bn' ? 'টিপস নিন' : 'Ask AI'}</span>
                      </button>

                      <a
                        href={model.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-semibold text-[#053B2C] dark:text-emerald-200 hover:text-[#16A34A] transition-colors"
                      >
                        <span>{lang === 'bn' ? 'ওয়েবসাইট' : 'Visit'}</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </motion.div>
        )}
      </div>
    </div>
  );
}
