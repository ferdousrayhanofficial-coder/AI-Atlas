import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowUpRight,
  Bookmark,
  Bot,
  Check,
  ChevronRight,
  Copy,
  Sparkles,
  Wrench,
  X,
} from 'lucide-react';
import { DIVISION_META, getCategoryById } from '../data';
import type { AtlasCategory, FeatureDetail, Language } from '../data/types';
import { IconResolver } from './IconResolver';

interface DetailDrawerProps {
  lang: Language;
  category: AtlasCategory | null;
  feature: FeatureDetail | null;
  onClose: () => void;
  onSelectCategory: (cat: AtlasCategory) => void;
  onSelectFeature: (feat: FeatureDetail, parent: AtlasCategory) => void;
  onBackToCategory: () => void;
  isBookmarked: boolean;
  onToggleBookmark: () => void;
  onAskAi: (topic: string) => void;
}

export function DetailDrawer({
  lang,
  category,
  feature,
  onClose,
  onSelectCategory,
  onSelectFeature,
  onBackToCategory,
  isBookmarked,
  onToggleBookmark,
  onAskAi,
}: DetailDrawerProps) {
  const [copied, setCopied] = useState(false);

  const isOpen = Boolean(category || feature);
  const parentCat =
    category || (feature ? getCategoryById(feature.parentCategoryId) : undefined);

  const handleCopy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex justify-end bg-[#04241A]/50 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={
            feature
              ? lang === 'bn'
                ? feature.title_bn
                : feature.title_en
              : parentCat
              ? lang === 'bn'
                ? parentCat.title_bn
                : parentCat.title_en
              : 'Topic details'
          }
          onClick={onClose}
        >
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 360, damping: 36 }}
            className="relative w-full max-w-3xl h-full bg-white dark:bg-[#071A14] border-l border-emerald-900/15 dark:border-emerald-500/25 shadow-2xl flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Sticky Bar */}
            <div className="px-5 py-3.5 border-b border-emerald-900/10 dark:border-emerald-500/20 flex items-center justify-between gap-3 bg-[#F5FBF7] dark:bg-[#092119]">
              <div className="flex items-center gap-2 min-w-0 text-xs text-emerald-900/70 dark:text-emerald-200/70">
                {feature && parentCat ? (
                  <button
                    type="button"
                    onClick={onBackToCategory}
                    className="inline-flex items-center gap-1 font-bold text-[#15803D] dark:text-emerald-400 hover:underline shrink-0 cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>{lang === 'bn' ? parentCat.title_bn : parentCat.title_en}</span>
                  </button>
                ) : parentCat ? (
                  <span className="font-bold text-[#15803D] dark:text-emerald-400 truncate">
                    {lang === 'bn'
                      ? DIVISION_META[parentCat.division].title_bn
                      : DIVISION_META[parentCat.division].title_en}
                  </span>
                ) : null}
                <ChevronRight className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate font-bold text-[#053B2C] dark:text-white">
                  {feature
                    ? lang === 'bn'
                      ? feature.title_bn
                      : feature.title_en
                    : parentCat
                    ? lang === 'bn'
                      ? parentCat.title_bn
                      : parentCat.title_en
                    : ''}
                </span>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={onToggleBookmark}
                  aria-label={isBookmarked ? 'Remove bookmark' : 'Save bookmark'}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                    isBookmarked
                      ? 'bg-emerald-100 dark:bg-emerald-900/50 border-[#16A34A] text-[#053B2C] dark:text-emerald-200'
                      : 'border-emerald-900/15 dark:border-emerald-500/25 text-[#064E3B] dark:text-emerald-200 hover:border-[#16A34A]'
                  }`}
                >
                  <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-current' : ''}`} />
                  <span className="hidden sm:inline">
                    {isBookmarked
                      ? lang === 'bn'
                        ? 'সংরক্ষিত'
                        : 'Saved'
                      : lang === 'bn'
                      ? 'সংরক্ষণ'
                      : 'Save'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    onAskAi(
                      feature
                        ? `${feature.title_bn} (${feature.title_en})`
                        : parentCat
                        ? `${parentCat.title_bn} (${parentCat.title_en})`
                        : 'AI Atlas'
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#065F46] hover:bg-[#15803D] text-white transition-colors cursor-pointer"
                >
                  <Bot className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">
                    {lang === 'bn' ? 'AI গাইড' : 'Ask AI'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label={lang === 'bn' ? 'বন্ধ করুন' : 'Close drawer'}
                  className="p-1.5 rounded-lg text-emerald-800/70 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/40 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto px-5 sm:px-7 py-6 space-y-6">
              {feature && parentCat ? (
                <>
                  <div>
                    <p className="text-xs font-mono font-semibold text-[#15803D] dark:text-emerald-400">
                      {feature.learning_level} · {lang === 'bn' ? 'ফিচার গাইড' : 'Feature Guide'}
                    </p>
                    <h2 className="text-2xl font-extrabold text-[#053B2C] dark:text-white mt-1">
                      {lang === 'bn' ? feature.title_bn : feature.title_en}
                    </h2>
                    <p className="text-xs text-emerald-900/60 dark:text-emerald-300/60 mt-0.5">
                      {lang === 'bn' ? feature.title_en : feature.title_bn}
                    </p>
                    <p className="text-sm text-emerald-950/80 dark:text-emerald-100/80 mt-3 leading-relaxed">
                      {lang === 'bn' ? feature.short_description.bn : feature.short_description.en}
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#F4FBF6] dark:bg-[#0B231B] border border-emerald-900/10 dark:border-emerald-500/20">
                    <h3 className="text-xs font-bold text-[#15803D] dark:text-emerald-400 mb-1.5">
                      {lang === 'bn' ? 'এটি কী কাজ করে' : 'What It Does'}
                    </h3>
                    <p className="text-sm text-[#053B2C] dark:text-emerald-100 leading-relaxed">
                      {lang === 'bn' ? feature.what_it_does.bn : feature.what_it_does.en}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-4 rounded-2xl bg-[#F4FBF6] dark:bg-[#0B231B] border border-emerald-900/10 dark:border-emerald-500/20">
                      <h3 className="text-xs font-bold text-[#053B2C] dark:text-white mb-2">
                        {lang === 'bn' ? 'কোথায় ব্যবহৃত হয়' : 'Key Uses'}
                      </h3>
                      <ul className="space-y-1.5 text-xs text-emerald-950/80 dark:text-emerald-100/80">
                        {feature.uses.map((u, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="text-[#16A34A]">•</span>
                            <span>{lang === 'bn' ? u.bn : u.en}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="p-4 rounded-2xl bg-[#F4FBF6] dark:bg-[#0B231B] border border-emerald-900/10 dark:border-emerald-500/20">
                      <h3 className="text-xs font-bold text-[#053B2C] dark:text-white mb-2">
                        {lang === 'bn' ? 'বাস্তব উদাহরণ' : 'Real-World Examples'}
                      </h3>
                      <ul className="space-y-1.5 text-xs text-emerald-950/80 dark:text-emerald-100/80">
                        {feature.examples.map((ex, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="text-[#059669]">•</span>
                            <span>{lang === 'bn' ? ex.bn : ex.en}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-[#053B2C] dark:text-white mb-2">
                      {lang === 'bn'
                        ? 'ধাপে ধাপে ব্যবহারের পদ্ধতি (Workflow)'
                        : 'Step-by-Step Workflow'}
                    </h3>
                    <ol className="space-y-2">
                      {feature.workflow_steps.map((ws, i) => (
                        <li
                          key={i}
                          className="p-3 rounded-xl bg-[#F4FBF6] dark:bg-[#0B231B] border border-emerald-900/10 dark:border-emerald-500/20 text-xs sm:text-sm text-[#053B2C] dark:text-emerald-100 flex items-start gap-2.5"
                        >
                          <span className="font-mono font-bold text-[#16A34A]">{i + 1}.</span>
                          <span>{lang === 'bn' ? ws.bn : ws.en}</span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  <div className="p-4 rounded-2xl atlas-deep-green-card text-white">
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-xs font-bold text-emerald-200 inline-flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>{lang === 'bn' ? 'নমুনা প্রম্পট' : 'Sample Prompt'}</span>
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          handleCopy(
                            lang === 'bn' ? feature.sample_prompt.bn : feature.sample_prompt.en
                          )
                        }
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-white/15 hover:bg-white/25 text-white cursor-pointer"
                      >
                        {copied ? (
                          <Check className="w-3 h-3 text-emerald-300" />
                        ) : (
                          <Copy className="w-3 h-3" />
                        )}
                        <span>
                          {copied
                            ? lang === 'bn'
                              ? 'কপি হয়েছে'
                              : 'Copied'
                            : lang === 'bn'
                            ? 'কপি করুন'
                            : 'Copy'}
                        </span>
                      </button>
                    </div>
                    <p className="text-xs font-mono text-emerald-50 leading-relaxed">
                      {lang === 'bn' ? feature.sample_prompt.bn : feature.sample_prompt.en}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-4 rounded-2xl bg-[#F4FBF6] dark:bg-[#0B231B] border border-emerald-900/10 dark:border-emerald-500/20">
                      <h3 className="text-xs font-bold text-[#15803D] dark:text-emerald-400 mb-1.5">
                        {lang === 'bn' ? 'সম্ভাব্য আউটপুট' : 'Expected Output'}
                      </h3>
                      <p className="text-xs text-emerald-950/80 dark:text-emerald-100/80 leading-relaxed">
                        {lang === 'bn' ? feature.expected_output.bn : feature.expected_output.en}
                      </p>
                    </div>

                    <div className="p-4 rounded-2xl bg-[#F4FBF6] dark:bg-[#0B231B] border border-emerald-900/10 dark:border-emerald-500/20">
                      <h3 className="text-xs font-bold text-[#053B2C] dark:text-white mb-1.5 inline-flex items-center gap-1.5">
                        <Wrench className="w-3.5 h-3.5 text-[#16A34A]" />
                        <span>{lang === 'bn' ? 'পরিচিত টুলস' : 'Known Tools'}</span>
                      </h3>
                      <p className="text-xs text-emerald-950/80 dark:text-emerald-100/80">
                        {feature.tools.join(' · ')}
                      </p>
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-500/30">
                    <h3 className="text-xs font-bold text-amber-700 dark:text-amber-300 inline-flex items-center gap-1.5 mb-1">
                      <AlertTriangle className="w-3.5 h-3.5" />
                      <span>
                        {lang === 'bn' ? 'সীমাবদ্ধতা ও সতর্কতা' : 'Limitations & Guardrails'}
                      </span>
                    </h3>
                    <p className="text-xs text-amber-950/80 dark:text-amber-100/80 leading-relaxed">
                      {lang === 'bn' ? feature.limitations.bn : feature.limitations.en}
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#F4FBF6] dark:bg-[#0B231B] border border-emerald-900/10 dark:border-emerald-500/20">
                    <h3 className="text-xs font-bold text-[#15803D] dark:text-emerald-400 mb-1">
                      {lang === 'bn' ? 'পরবর্তী শেখার পথ' : 'Next Learning Step'}
                    </h3>
                    <p className="text-xs sm:text-sm text-emerald-950/80 dark:text-emerald-100/80">
                      {lang === 'bn'
                        ? feature.learning_path_next.bn
                        : feature.learning_path_next.en}
                    </p>
                  </div>

                  {feature.related_topic_ids.length > 0 && (
                    <div>
                      <h3 className="text-xs font-bold text-emerald-900/65 dark:text-emerald-300/70 mb-2">
                        {lang === 'bn' ? 'সম্পর্কিত AI বিভাগ' : 'Related AI Topics'}
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {feature.related_topic_ids.map((id) => {
                          const rel = getCategoryById(id);
                          if (!rel) return null;
                          return (
                            <button
                              key={id}
                              type="button"
                              onClick={() => onSelectCategory(rel)}
                              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#F3FAF5] dark:bg-[#0B231B] text-[#053B2C] dark:text-emerald-100 hover:border-[#16A34A] border border-emerald-900/12 cursor-pointer"
                            >
                              <span>{lang === 'bn' ? rel.title_bn : rel.title_en}</span>
                              <ArrowUpRight className="w-3 h-3 text-[#16A34A]" />
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </>
              ) : parentCat ? (
                <>
                  <div className="flex items-start gap-3.5">
                    <div className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 bg-emerald-100/90 dark:bg-emerald-900/50 text-[#065F46] dark:text-emerald-300">
                      <IconResolver name={parentCat.icon} className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-xs font-mono font-semibold text-[#15803D] dark:text-emerald-400">
                        {parentCat.learning_level} · {lang === 'bn' ? 'আপডেট' : 'Updated'}{' '}
                        {parentCat.last_updated}
                      </p>
                      <h2 className="text-2xl font-extrabold text-[#053B2C] dark:text-white mt-0.5">
                        {lang === 'bn' ? parentCat.title_bn : parentCat.title_en}
                      </h2>
                      <p className="text-xs text-emerald-900/60 dark:text-emerald-300/60">
                        {lang === 'bn' ? parentCat.title_en : parentCat.title_bn}
                      </p>
                    </div>
                  </div>

                  <p className="text-sm text-emerald-950/80 dark:text-emerald-100/80 leading-relaxed">
                    {lang === 'bn' ? parentCat.full_description.bn : parentCat.full_description.en}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-4 rounded-2xl bg-[#F4FBF6] dark:bg-[#0B231B] border border-emerald-900/10 dark:border-emerald-500/20">
                      <h3 className="text-xs font-bold text-[#15803D] dark:text-emerald-400 mb-1.5">
                        {lang === 'bn' ? 'এটি কী?' : 'What It Is'}
                      </h3>
                      <p className="text-xs sm:text-sm text-emerald-950/80 dark:text-emerald-100/80 leading-relaxed">
                        {lang === 'bn' ? parentCat.what_it_is.bn : parentCat.what_it_is.en}
                      </p>
                    </div>
                    <div className="p-4 rounded-2xl bg-[#F4FBF6] dark:bg-[#0B231B] border border-emerald-900/10 dark:border-emerald-500/20">
                      <h3 className="text-xs font-bold text-[#059669] dark:text-emerald-400 mb-1.5">
                        {lang === 'bn' ? 'কীভাবে কাজ করে?' : 'How It Works'}
                      </h3>
                      <p className="text-xs sm:text-sm text-emerald-950/80 dark:text-emerald-100/80 leading-relaxed">
                        {lang === 'bn' ? parentCat.how_it_works.bn : parentCat.how_it_works.en}
                      </p>
                    </div>
                  </div>

                  {parentCat.human_assistance && (
                    <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-600/25">
                      <h3 className="text-xs font-bold text-[#065F46] dark:text-emerald-300 mb-1">
                        {lang === 'bn' ? 'মানুষের সাথে সহায়ক ভূমিকা' : 'Human-Assistive Role'}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#053B2C] dark:text-emerald-100 leading-relaxed">
                        {lang === 'bn'
                          ? parentCat.human_assistance.bn
                          : parentCat.human_assistance.en}
                      </p>
                    </div>
                  )}

                  {parentCat.sample_prompt && (
                    <div className="p-4 rounded-2xl atlas-deep-green-card text-white space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-emerald-200 inline-flex items-center gap-1.5">
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>{lang === 'bn' ? 'নমুনা প্রম্পট' : 'Sample Prompt'}</span>
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            handleCopy(
                              lang === 'bn'
                                ? parentCat.sample_prompt!.bn
                                : parentCat.sample_prompt!.en
                            )
                          }
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-white/15 hover:bg-white/25 text-white cursor-pointer"
                        >
                          {copied ? (
                            <Check className="w-3 h-3 text-emerald-300" />
                          ) : (
                            <Copy className="w-3 h-3" />
                          )}
                          <span>
                            {copied
                              ? lang === 'bn'
                                ? 'কপি হয়েছে'
                                : 'Copied'
                              : lang === 'bn'
                              ? 'কপি করুন'
                              : 'Copy'}
                          </span>
                        </button>
                      </div>
                      <p className="text-xs font-mono text-emerald-50 leading-relaxed">
                        {lang === 'bn' ? parentCat.sample_prompt.bn : parentCat.sample_prompt.en}
                      </p>
                      {parentCat.output_example && (
                        <p className="text-xs text-emerald-100/90 pt-2 border-t border-white/15">
                          <span className="text-emerald-300 font-semibold">
                            {lang === 'bn' ? 'আউটপুট উদাহরণ: ' : 'Output Example: '}
                          </span>
                          {lang === 'bn'
                            ? parentCat.output_example.bn
                            : parentCat.output_example.en}
                        </p>
                      )}
                    </div>
                  )}

                  <div>
                    <h3 className="text-sm font-bold text-[#053B2C] dark:text-white mb-2.5">
                      {lang === 'bn'
                        ? `মূল উপবিভাগ ও ফিচারসমূহ (${parentCat.subcategories.length}টি — ক্লিক করে বিস্তারিত জানুন)`
                        : `Subcategories & Features (${parentCat.subcategories.length} — Click to open detail)`}
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {parentCat.subcategories.map((sub, idx) => {
                        const matchedFeature = parentCat.features[idx];
                        return (
                          <button
                            key={sub.id}
                            type="button"
                            onClick={() => {
                              if (matchedFeature) onSelectFeature(matchedFeature, parentCat);
                            }}
                            disabled={!matchedFeature}
                            className="p-3.5 rounded-xl bg-[#F4FBF6] dark:bg-[#0B231B] border border-emerald-900/12 dark:border-emerald-500/20 hover:border-[#16A34A] text-left transition-all group disabled:cursor-default cursor-pointer"
                          >
                            <div className="flex items-start justify-between gap-2">
                              <p className="text-xs sm:text-sm font-bold text-[#053B2C] dark:text-white group-hover:text-[#15803D] dark:group-hover:text-emerald-300">
                                {lang === 'bn' ? sub.title_bn : sub.title_en}
                              </p>
                              {matchedFeature && (
                                <ArrowUpRight className="w-3.5 h-3.5 text-[#16A34A] shrink-0 mt-0.5" />
                              )}
                            </div>
                            <p className="text-xs text-emerald-900/65 dark:text-emerald-200/70 mt-1 leading-relaxed">
                              {lang === 'bn' ? sub.description.bn : sub.description.en}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-4 rounded-2xl bg-[#F4FBF6] dark:bg-[#0B231B] border border-emerald-900/10 dark:border-emerald-500/20">
                      <h3 className="text-xs font-bold text-[#053B2C] dark:text-white mb-2">
                        {lang === 'bn' ? 'কী কী কাজ করা যায়' : 'Core Use Cases'}
                      </h3>
                      <ul className="space-y-1.5 text-xs text-emerald-950/80 dark:text-emerald-100/80">
                        {parentCat.use_cases.map((u, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="text-[#16A34A]">•</span>
                            <span>{lang === 'bn' ? u.bn : u.en}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="p-4 rounded-2xl bg-[#F4FBF6] dark:bg-[#0B231B] border border-emerald-900/10 dark:border-emerald-500/20">
                      <h3 className="text-xs font-bold text-[#053B2C] dark:text-white mb-2">
                        {lang === 'bn' ? 'বাস্তব জীবনের উদাহরণ' : 'Real-World Examples'}
                      </h3>
                      <ul className="space-y-1.5 text-xs text-emerald-950/80 dark:text-emerald-100/80">
                        {parentCat.examples.map((ex, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="text-[#059669]">•</span>
                            <span>{lang === 'bn' ? ex.bn : ex.en}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#F4FBF6] dark:bg-[#0B231B] border border-emerald-900/10 dark:border-emerald-500/20 space-y-3">
                    <div>
                      <h3 className="text-xs font-bold text-[#15803D] dark:text-emerald-400 mb-1">
                        {lang === 'bn' ? 'হাতে-কলমে বাস্তব উদাহরণ' : 'Practical Example'}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#053B2C] dark:text-emerald-100 leading-relaxed">
                        {lang === 'bn'
                          ? parentCat.practical_example.bn
                          : parentCat.practical_example.en}
                      </p>
                    </div>
                    <div className="pt-2.5 border-t border-emerald-900/10 dark:border-emerald-500/20 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                      <div>
                        <span className="font-bold text-[#053B2C] dark:text-white block mb-1">
                          {lang === 'bn' ? 'পেশা ও শিল্পখাত' : 'Professions & Industries'}
                        </span>
                        <p className="text-emerald-950/75 dark:text-emerald-100/75">
                          {parentCat.industries_or_professions
                            .map((p) => (lang === 'bn' ? p.bn : p.en))
                            .join(' · ')}
                        </p>
                      </div>
                      <div>
                        <span className="font-bold text-[#053B2C] dark:text-white block mb-1">
                          {lang === 'bn' ? 'পরিচিত টুলস ও প্ল্যাটফর্ম' : 'Real Tools & Platforms'}
                        </span>
                        <p className="text-emerald-950/75 dark:text-emerald-100/75">
                          {parentCat.tools.join(' · ')}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-4 rounded-2xl bg-[#F4FBF6] dark:bg-[#0B231B] border border-emerald-900/10 dark:border-emerald-500/20">
                      <h3 className="text-xs font-bold text-[#15803D] dark:text-emerald-400 mb-2">
                        {lang === 'bn' ? 'নতুনদের জন্য শুরুর গাইড' : 'Beginner Guide'}
                      </h3>
                      <ol className="space-y-1.5 text-xs text-emerald-950/80 dark:text-emerald-100/80">
                        {parentCat.beginner_guide.map((b, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="font-mono font-bold text-[#16A34A]">{i + 1}.</span>
                            <span>{lang === 'bn' ? b.bn : b.en}</span>
                          </li>
                        ))}
                      </ol>
                    </div>

                    <div className="p-4 rounded-2xl bg-[#F4FBF6] dark:bg-[#0B231B] border border-emerald-900/10 dark:border-emerald-500/20">
                      <h3 className="text-xs font-bold text-[#065F46] dark:text-emerald-300 mb-2">
                        {lang === 'bn' ? 'অ্যাডভান্সড টপিকস' : 'Advanced Topics'}
                      </h3>
                      <ul className="space-y-1.5 text-xs text-emerald-950/80 dark:text-emerald-100/80">
                        {parentCat.advanced_topics.map((a, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="text-[#059669]">•</span>
                            <span>{lang === 'bn' ? a.bn : a.en}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-500/30">
                    <h3 className="text-xs font-bold text-amber-700 dark:text-amber-300 inline-flex items-center gap-1.5 mb-1.5">
                      <AlertTriangle className="w-3.5 h-3.5" />
                      <span>{lang === 'bn' ? 'সীমাবদ্ধতা ও ঝুঁকি' : 'Limitations & Risks'}</span>
                    </h3>
                    <ul className="space-y-1 text-xs text-amber-950/80 dark:text-amber-100/80">
                      {parentCat.limitations.map((lim, i) => (
                        <li key={i}>• {lang === 'bn' ? lim.bn : lim.en}</li>
                      ))}
                    </ul>
                  </div>

                  {parentCat.related_topics.length > 0 && (
                    <div>
                      <h3 className="text-xs font-bold text-emerald-900/65 dark:text-emerald-300/70 mb-2">
                        {lang === 'bn' ? 'সম্পর্কিত AI বিভাগসমূহ' : 'Related Topics'}
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {parentCat.related_topics.map((id) => {
                          const rel = getCategoryById(id);
                          if (!rel) return null;
                          return (
                            <button
                              key={id}
                              type="button"
                              onClick={() => onSelectCategory(rel)}
                              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#F3FAF5] dark:bg-[#0B231B] text-[#053B2C] dark:text-emerald-100 border border-emerald-900/12 hover:border-[#16A34A] transition-colors cursor-pointer"
                            >
                              <span>{lang === 'bn' ? rel.title_bn : rel.title_en}</span>
                              <ArrowUpRight className="w-3 h-3 text-[#16A34A]" />
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </>
              ) : null}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
