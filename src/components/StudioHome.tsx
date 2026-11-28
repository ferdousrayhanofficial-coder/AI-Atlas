import { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  ExternalLink,
  FileText,
  FolderHeart,
  Network,
  Newspaper,
  Plus,
  Search,
  Sparkles,
  Wand2,
} from 'lucide-react';
import { AI_NEWS_FEED } from '../data/aiNewsData';
import {
  STUDIO_AI_TOOLS,
  STUDIO_CATEGORIES,
  getCategoryMeta,
  type StudioAiTool,
  type StudioCategoryId,
} from '../data/studioDirectory';
import { AI_VIDEO_PIPELINE_STEPS } from '../data/videoCourseData';
import type { Language } from '../data/types';
import type { AppPageId } from '../utils/router';
import type { ShowcaseItem } from '../utils/showcaseValidation';
import type { LivePdfGuideItem } from '../utils/pdfGuideValidation';
import { FACEBOOK_PAGE_URL } from '../data/studioExpansionData';
import { PdfLibrarySection } from './PdfLibrarySection';
import { ToolLogoBadge, CategoryIcon } from './ToolLogoBadge';
import { TutorialRequestSection } from './TutorialRequestSection';

interface StudioHomeProps {
  lang: Language;
  onNavigatePage: (page: AppPageId, showcaseId?: string | null) => void;
  onSelectCategoryInDirectory: (catId: StudioCategoryId) => void;
  onOpenToolCourse: (tool: StudioAiTool) => void;
  showcases: ShowcaseItem[];
  pdfGuides: LivePdfGuideItem[];
  deepLinkPdfSlug: string | null;
  onConsumeDeepLink: () => void;
  onJumpToPdfGuide: (slug: string) => void;
  isAdmin?: boolean;
  onOpenAddPdf?: () => void;
  onEditPdf?: (guide: LivePdfGuideItem) => void;
  onDeletePdf?: (guide: LivePdfGuideItem) => void;
  onOpenAddPrompt?: () => void;
}

export function StudioHome({
  lang,
  onNavigatePage,
  onSelectCategoryInDirectory,
  onOpenToolCourse,
  showcases,
  pdfGuides,
  deepLinkPdfSlug,
  onConsumeDeepLink,
  onJumpToPdfGuide,
  isAdmin = false,
  onOpenAddPdf,
  onEditPdf,
  onDeletePdf,
  onOpenAddPrompt,
}: StudioHomeProps) {
  const [heroQuery, setHeroQuery] = useState('');

  const quickSearchMatches = useMemo(() => {
    const q = heroQuery.trim().toLowerCase();
    if (!q) return [];
    return STUDIO_AI_TOOLS.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.maker.toLowerCase().includes(q) ||
        t.tagline.bn.toLowerCase().includes(q) ||
        t.tagline.en.toLowerCase().includes(q) ||
        t.bestFor.bn.toLowerCase().includes(q)
    ).slice(0, 6);
  }, [heroQuery]);

  const flagshipTools = useMemo(
    () => STUDIO_AI_TOOLS.filter((t) => Boolean(t.fullCourse)).slice(0, 8),
    []
  );

  const categoryCounts = useMemo(() => {
    const counts = new Map<StudioCategoryId, number>();
    STUDIO_AI_TOOLS.forEach((t) => {
      counts.set(t.category, (counts.get(t.category) ?? 0) + 1);
    });
    return counts;
  }, []);

  const featuredShowcases = showcases.slice(0, 3);

  return (
    <div className="space-y-0">
      {/* 1. BRAND-ANCHORED OBSIDIAN, GOLD & DEEP TEAL HERO */}
      <section className="relative overflow-hidden studio-brand-hero border-b border-white/10 py-12 sm:py-16 lg:py-20 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-5">
            <div className="flex justify-center">
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl overflow-hidden bg-[#070A0D] ring-2 ring-amber-400/70 shadow-2xl shadow-amber-500/20">
                <img
                  src="/assets/aistudio/Rayhan_AI_Studio_Emblem_321561a4.png"
                  alt="Rayhan AI Studio Emblem"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight leading-[1.15] text-white">
              <span className="block text-xs sm:text-sm font-bold uppercase tracking-[0.22em] text-amber-300/95 mb-2.5">
                {lang === 'bn'
                  ? 'Rayhan AI Studio · অফিশিয়াল ওয়েবসাইট'
                  : 'Rayhan AI Studio · Official Website'}
              </span>
              {lang === 'bn' ? (
                <>
                  সব সেরা{' '}
                  <span className="text-amber-400">AI টুলস, PDF গাইড</span> ও রেডিমেড প্রম্পট
                </>
              ) : (
                <>
                  Essential{' '}
                  <span className="text-amber-400">AI Tools, PDF Guides</span> &amp; Prompt
                  Library
                </>
              )}
            </h1>

            <p className="text-sm sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
              {lang === 'bn'
                ? 'কোন AI কোন কাজের জন্য—সরাসরি Visit লিংক, স্টেপ-বাই-স্টেপ লেখা PDF গাইড সিরিজ এবং ১-ক্লিক কপি প্রম্পট।'
                : 'Find the right AI tool for every workflow with direct Visit links, written step-by-step PDF guide series, and copy-ready prompts.'}
            </p>

            {/* Clear Follow-to-Unlock Callout Line */}
            <div className="max-w-2xl mx-auto px-4 py-2.5 rounded-2xl bg-teal-950/60 border border-teal-500/35 text-xs sm:text-sm text-teal-100 flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
              <span className="font-semibold">
                Rayhan AI Studio পেজটি ফলো করুন — ফলো করলেই সব PDF গাইড পাওয়া যাবে।
              </span>
              <a
                href={FACEBOOK_PAGE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-extrabold text-amber-400 hover:underline"
              >
                <span>ফলো করুন</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <p className="text-xs sm:text-sm font-bold text-amber-300/95 tracking-wide">
              {lang === 'bn'
                ? '৭৬+ AI টুলস · ২টি PDF গাইড সিরিজ · ১০টি প্রম্পট ব্লুপ্রিন্ট · ৫টি ফ্রি PDF গাইড'
                : `${STUDIO_AI_TOOLS.length}+ AI Tools · 2 PDF Guide Series · ${showcases.length} Prompt Blueprints · 5 Free PDF Guides`}
            </p>

            {/* Instant Search Bar */}
            <div className="max-w-2xl mx-auto relative">
              <div className="relative flex items-center bg-[#0D1216] rounded-2xl border border-amber-400/35 shadow-lg shadow-black/40 focus-within:border-amber-400 transition-colors">
                <Search className="w-5 h-5 text-amber-400 ml-4 shrink-0" />
                <input
                  type="search"
                  value={heroQuery}
                  onChange={(e) => setHeroQuery(e.target.value)}
                  placeholder={
                    lang === 'bn'
                      ? 'AI টুল খুঁজুন... যেমন: Google Flow, Higgsfield, Claude, Suno, ইমেজ, ভিডিও'
                      : 'Search AI tools... e.g. Google Flow, Higgsfield, Claude, Suno, Video'
                  }
                  aria-label={lang === 'bn' ? 'AI টুল খুঁজুন' : 'Search AI tools'}
                  className="w-full px-3.5 py-3.5 sm:py-4 bg-transparent text-sm sm:text-base text-white placeholder:text-slate-400 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => onNavigatePage('tools')}
                  className="mr-2 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs sm:text-sm font-extrabold shrink-0 cursor-pointer transition-colors"
                >
                  {lang === 'bn' ? 'সব টুলস' : 'All Tools'}
                </button>
              </div>

              {/* Live Instant Results Dropdown */}
              {quickSearchMatches.length > 0 && (
                <div className="absolute left-0 right-0 mt-2 rounded-2xl bg-[#0D1216] border border-white/15 shadow-2xl overflow-hidden z-30 text-left">
                  <div className="divide-y divide-white/10">
                    {quickSearchMatches.map((tool) => {
                      const cat = getCategoryMeta(tool.category);
                      return (
                        <div
                          key={tool.id}
                          className="p-3.5 flex items-center justify-between gap-3 hover:bg-white/5 transition-colors"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <ToolLogoBadge
                              name={tool.name}
                              domain={tool.domain}
                              brandColor={tool.brandColor}
                              size="sm"
                            />
                            <div className="min-w-0">
                              <p className="text-sm font-bold text-white truncate">{tool.name}</p>
                              <p className="text-xs text-slate-400 truncate">
                                <span className="text-amber-400 font-semibold">
                                  {lang === 'bn' ? cat.title_bn : cat.title_en}
                                </span>{' '}
                                · {lang === 'bn' ? tool.bestFor.bn : tool.bestFor.en}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-1.5 shrink-0">
                            {tool.fullCourse && (
                              <button
                                type="button"
                                onClick={() => {
                                  setHeroQuery('');
                                  onOpenToolCourse(tool);
                                }}
                                className="px-2.5 py-1.5 rounded-lg text-xs font-bold bg-teal-900/50 text-teal-300 border border-teal-500/30 hover:bg-teal-900 cursor-pointer"
                              >
                                {lang === 'bn' ? 'গাইড' : 'Guide'}
                              </button>
                            )}
                            <a
                              href={tool.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold bg-amber-500 text-slate-950 hover:bg-amber-400"
                            >
                              <span>Visit</span>
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Clean Primary & Secondary Studio Actions */}
            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onNavigatePage('tools')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-sm shadow-lg shadow-amber-500/20 transition-colors cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                <span>
                  {lang === 'bn'
                    ? 'সব ৭৬+ AI টুলস দেখুন'
                    : `Explore ${STUDIO_AI_TOOLS.length}+ AI Tools`}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigatePage('video-studio')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-[#0D1A18] border border-teal-500/40 hover:border-teal-400 text-teal-200 font-bold text-sm transition-colors cursor-pointer"
              >
                <FileText className="w-4 h-4 text-teal-400" />
                <span>{lang === 'bn' ? '৮ ধাপের PDF গাইড সিরিজ' : '8-Step PDF Guide Series'}</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigatePage('library')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-white/5 border border-white/15 hover:border-amber-400/50 text-white font-bold text-sm transition-colors cursor-pointer"
              >
                <FolderHeart className="w-4 h-4 text-amber-400" />
                <span>{lang === 'bn' ? 'প্রম্পট লাইব্রেরি' : 'Prompt Library'}</span>
              </button>
            </div>
          </div>

          {/* 11 CORE AI CATEGORY TILES */}
          <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
            {STUDIO_CATEGORIES.map((cat) => {
              const count = categoryCounts.get(cat.id) ?? 0;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => onSelectCategoryInDirectory(cat.id)}
                  className="group text-left p-4 rounded-2xl bg-[#0D1216]/90 border border-white/10 hover:border-amber-400/50 hover:-translate-y-0.5 transition-all cursor-pointer relative overflow-hidden"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className={`w-10 h-10 rounded-xl bg-gradient-to-br ${cat.gradientClass} text-white flex items-center justify-center border border-white/10 group-hover:scale-105 transition-transform`}
                    >
                      <CategoryIcon name={cat.icon} className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-extrabold font-mono tabular-nums text-amber-400">
                      {count}
                    </span>
                  </div>
                  <h2 className="mt-3 text-sm font-extrabold text-white leading-snug">
                    {lang === 'bn' ? cat.title_bn : cat.title_en}
                  </h2>
                  <p className="mt-1 text-[11px] text-slate-400 line-clamp-2 leading-relaxed">
                    {lang === 'bn' ? cat.subtitle_bn : cat.subtitle_en}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 1B. TOP "AI খবর" FEED SECTION (NEWEST ON TOP, DATA-DRIVEN FROM src/data/aiNewsData.ts) */}
      <section
        id="ai-news-feed"
        className="py-12 sm:py-14 bg-white dark:bg-[#0B1014] border-b border-stone-200 dark:border-white/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div className="space-y-1">
              <p className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-amber-700 dark:text-amber-400">
                <Newspaper className="w-3.5 h-3.5" />
                <span>{lang === 'bn' ? 'সর্বশেষ আপডেট · নতুন খবর সবার উপরে' : 'Latest AI Updates'}</span>
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 dark:text-white leading-tight">
                AI খবর
              </h2>
            </div>
            <a
              href="#pdf-library"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-teal-700 dark:text-teal-400 hover:underline self-start sm:self-auto"
            >
              <span>সব PDF গাইড দেখুন</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
            {AI_NEWS_FEED.map((item) => (
              <article
                key={item.id}
                className="rounded-2xl bg-[#F7F7F4] dark:bg-[#0D1216] border border-stone-200 dark:border-white/10 hover:border-amber-500/50 transition-colors p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-700 dark:text-teal-400">
                    <Calendar className="w-3.5 h-3.5 shrink-0" />
                    <span>{item.date_bn}</span>
                  </div>
                  <h3 className="text-base font-extrabold text-slate-950 dark:text-white leading-snug">
                    {item.title_bn}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3">
                    {item.summary_bn}
                  </p>
                </div>

                {item.pdfSlug && (
                  <div className="pt-3 border-t border-stone-200 dark:border-white/10">
                    <button
                      type="button"
                      onClick={() => onJumpToPdfGuide(item.pdfSlug!)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-950 dark:bg-amber-500 text-white dark:text-slate-950 hover:opacity-90 text-xs font-extrabold transition-opacity cursor-pointer"
                    >
                      <FileText className="w-3.5 h-3.5 shrink-0" />
                      <span>বিস্তারিত PDF গাইড</span>
                      <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                    </button>
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 2. FLAGSHIP AI TOOLS WITH GUIDES & DIRECT VISIT */}
      <section className="py-14 sm:py-16 bg-[#F7F7F4] dark:bg-[#070A0D]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-teal-700 dark:text-teal-400">
                {lang === 'bn'
                  ? 'সেরা AI টুলস · সরাসরি Visit ও গাইড'
                  : 'Flagship AI Tools · Direct Visit & Guides'}
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 dark:text-white mt-1">
                {lang === 'bn'
                  ? 'যে AI টুলগুলো ব্যবহার করে কাজের গতি বাড়াবেন'
                  : 'Master the Highest-Impact AI Tools'}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigatePage('tools')}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-amber-700 dark:text-amber-400 hover:underline cursor-pointer self-start sm:self-auto"
            >
              <span>{lang === 'bn' ? 'সব AI টুলস দেখুন' : 'View All AI Tools'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {flagshipTools.map((tool) => {
              const cat = getCategoryMeta(tool.category);
              return (
                <article
                  key={tool.id}
                  className="group rounded-2xl bg-white dark:bg-[#0D1216] border border-stone-200 dark:border-white/10 hover:border-amber-500/50 hover:shadow-lg hover:-translate-y-0.5 transition-all p-5 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <ToolLogoBadge
                        name={tool.name}
                        domain={tool.domain}
                        brandColor={tool.brandColor}
                        size="md"
                      />
                      <span
                        className={`text-[11px] font-bold px-2.5 py-1 rounded-lg ${cat.softBgClass} ${cat.textClass}`}
                      >
                        {lang === 'bn' ? cat.title_bn : cat.title_en}
                      </span>
                    </div>
                    <div>
                      <h3 className="text-base font-extrabold text-slate-950 dark:text-white leading-snug">
                        {tool.name}
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                        {tool.maker}
                      </p>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3">
                      {lang === 'bn' ? tool.tagline.bn : tool.tagline.en}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-stone-200 dark:border-white/10 flex items-center gap-2">
                    <a
                      href={tool.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-extrabold bg-slate-950 dark:bg-amber-500 text-white dark:text-slate-950 hover:opacity-90 transition-opacity"
                    >
                      <span>Visit</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                    {tool.fullCourse && (
                      <button
                        type="button"
                        onClick={() => onOpenToolCourse(tool)}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-stone-100 dark:bg-white/5 border border-stone-200 dark:border-white/10 text-slate-800 dark:text-slate-100 hover:border-amber-500/50 transition-colors cursor-pointer"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>{lang === 'bn' ? 'গাইড' : 'Guide'}</span>
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. COMPLETE 8-STEP PDF GUIDE SERIES SPOTLIGHT */}
      <section className="py-14 sm:py-16 bg-white dark:bg-[#0B1014] border-y border-stone-200 dark:border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-xs font-extrabold uppercase tracking-wider text-amber-700 dark:text-amber-400 inline-flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5" />
                <span>
                  {lang === 'bn' ? '৮ ধাপের PDF গাইড সিরিজ' : '8-Step AI PDF Guide Series'}
                </span>
              </p>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-950 dark:text-white leading-tight">
                {lang === 'bn'
                  ? 'আইডিয়া থেকে সম্পূর্ণ AI প্রজেক্ট — ৮ ধাপের লেখা ও PDF গাইড'
                  : 'From Idea to Final AI Project — 8-Step Written Guide Series'}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                {lang === 'bn'
                  ? 'ChatGPT আইডিয়া → NotebookLM রিসার্চ → Claude স্ক্রিপ্ট → ElevenLabs ভয়েস → Imagen/Midjourney ফ্রেম → Google Flow (ফ্রি Omni 1.2 Flash) ও Higgsfield → Claude MCP + Suno সাউন্ড → Premiere/CapCut এডিটিং।'
                  : 'ChatGPT Ideation → NotebookLM Research → Claude Scripts → ElevenLabs Voice → Keyframes → Google Flow & Higgsfield → Claude MCP + Suno Audio → Premiere/CapCut Editing.'}
              </p>
              <button
                type="button"
                onClick={() => onNavigatePage('video-studio')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-sm shadow-sm transition-colors cursor-pointer"
              >
                <BookOpen className="w-4.5 h-4.5" />
                <span>{lang === 'bn' ? 'PDF গাইড সিরিজ পড়ুন' : 'Read PDF Guide Series'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {AI_VIDEO_PIPELINE_STEPS.map((step) => (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => onNavigatePage('video-studio')}
                  className="text-left p-4 rounded-2xl bg-[#F7F7F4] dark:bg-[#0D1216] border border-stone-200 dark:border-white/10 hover:border-amber-500/50 transition-all flex items-start gap-3.5 cursor-pointer"
                >
                  <div
                    className={`w-9 h-9 rounded-xl bg-gradient-to-br ${step.gradientClass} text-white font-extrabold text-sm font-mono tabular-nums flex items-center justify-center shrink-0`}
                  >
                    {step.stepNumber}
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold uppercase tracking-wide text-teal-700 dark:text-teal-400">
                      {lang === 'bn' ? step.phase_bn : step.phase_en}
                    </p>
                    <p className="text-sm font-extrabold text-slate-950 dark:text-white mt-0.5 truncate">
                      {step.primaryTool.name}
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-1 mt-0.5">
                      {lang === 'bn' ? step.primaryTool.badge_bn : step.primaryTool.badge_en}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. PROMPT LIBRARY & RESEARCH VAULT PREVIEW */}
      <section className="py-14 sm:py-16 bg-[#F7F7F4] dark:bg-[#070A0D]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-teal-700 dark:text-teal-400">
                {lang === 'bn'
                  ? 'প্রম্পট লাইব্রেরি ও রিসার্চ ভল্ট'
                  : 'Prompt Library & Research Vault'}
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 dark:text-white mt-1">
                {lang === 'bn'
                  ? 'AI ওয়ার্কফ্লো এবং ১-ক্লিক কপি প্রম্পট'
                  : 'AI Workflows & 1-Click Copy Prompts'}
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-3 self-start sm:self-auto">
              {isAdmin && onOpenAddPrompt && (
                <button
                  type="button"
                  onClick={onOpenAddPrompt}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>{lang === 'bn' ? 'প্রম্পট যোগ করুন' : 'Add Prompt'}</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => onNavigatePage('library')}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-amber-700 dark:text-amber-400 hover:underline cursor-pointer"
              >
                <span>{lang === 'bn' ? 'সব প্রম্পট দেখুন' : 'Open Prompt Library'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {featuredShowcases.map((item, idx) => {
              const cardHeaders = [
                'from-[#0D1216] via-[#131C21] to-[#070A0D]',
                'from-[#064E3B] via-[#0B3B31] to-[#071A16]',
                'from-[#1C140A] via-[#2B1D0B] to-[#0D0A07]',
              ];
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigatePage('library', item.id)}
                  className="group text-left rounded-2xl bg-white dark:bg-[#0D1216] border border-stone-200 dark:border-white/10 hover:border-amber-500/50 hover:shadow-lg hover:-translate-y-0.5 transition-all overflow-hidden flex flex-col cursor-pointer"
                >
                  <div
                    className={`h-32 bg-gradient-to-br ${cardHeaders[idx % cardHeaders.length]} p-5 flex flex-col justify-between text-white relative border-b border-white/10`}
                  >
                    {item.thumbnailUrl && (
                      <img
                        src={item.thumbnailUrl}
                        alt={item.title}
                        className="absolute inset-0 w-full h-full object-cover opacity-35 group-hover:scale-105 transition-transform duration-300"
                      />
                    )}
                    <div className="relative z-10 flex items-center justify-between">
                      <span className="px-2.5 py-1 rounded-lg bg-amber-500/20 border border-amber-400/30 text-amber-300 text-[11px] font-bold">
                        {item.prompts.length} {lang === 'bn' ? 'টি ধাপ' : 'Steps'}
                      </span>
                      <Wand2 className="w-5 h-5 text-amber-400" />
                    </div>
                    <p className="relative z-10 text-xs font-mono text-slate-300 truncate">
                      /p/{item.id}
                    </p>
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                    <div>
                      <h3 className="text-base font-extrabold text-slate-950 dark:text-white leading-snug line-clamp-2">
                        {item.title}
                      </h3>
                      <p className="text-xs text-slate-600 dark:text-slate-300 mt-1.5 line-clamp-2 leading-relaxed">
                        {item.summary}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-1.5 pt-2 border-t border-stone-200 dark:border-white/10">
                      {item.toolsUsed.slice(0, 3).map((t) => (
                        <span
                          key={t}
                          className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-stone-100 dark:bg-white/5 border border-stone-200 dark:border-white/10 text-slate-700 dark:text-slate-200"
                        >
                          {t}
                        </span>
                      ))}
                      {item.toolsUsed.length > 3 && (
                        <span className="text-[11px] font-bold text-slate-500">
                          +{item.toolsUsed.length - 3}
                        </span>
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Interactive AI Map Callout Strip */}
          <div className="mt-10 p-6 sm:p-8 rounded-3xl bg-[#070A0D] border border-amber-500/25 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 shadow-xl">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-400">
                <Network className="w-4 h-4" />
                <span>{lang === 'bn' ? 'ইন্টারেক্টিভ AI মানচিত্র' : 'Interactive AI Map'}</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-white">
                {lang === 'bn'
                  ? 'কৃত্রিম বুদ্ধিমত্তার ৬২+ বিভাগের ইন্টারেক্টিভ মানচিত্র, শব্দকোষ ও রোডম্যাপ দেখুন'
                  : 'Explore the 62+ Category Visual AI Map, Glossary & Roadmap'}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => onNavigatePage('map')}
              className="px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-sm transition-colors shrink-0 inline-flex items-center gap-2 cursor-pointer"
            >
              <span>{lang === 'bn' ? 'AI মানচিত্র খুলুন' : 'Open AI Map'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 5. PDF LIBRARY (LIVE FIRESTORE + STARTER GUIDES + ADMIN ADD/EDIT/DELETE) & WEEKLY AI NEWS */}
      <PdfLibrarySection
        lang={lang}
        pdfGuides={pdfGuides}
        deepLinkPdfSlug={deepLinkPdfSlug}
        onConsumeDeepLink={onConsumeDeepLink}
        isAdmin={isAdmin}
        onOpenAddPdf={onOpenAddPdf}
        onEditPdf={onEditPdf}
        onDeletePdf={onDeletePdf}
      />

      {/* 6. STANDALONE "টিউটোরিয়াল চাই?" REQUEST BOX (SUCCESS STORIES REMOVED) */}
      <TutorialRequestSection lang={lang} />
    </div>
  );
}
