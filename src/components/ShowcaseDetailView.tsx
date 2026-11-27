import { useState } from 'react';
import {
  ArrowLeft,
  BookMarked,
  Check,
  Copy,
  Edit3,
  ExternalLink,
  FileText,
  Link2,
  Share2,
  Sparkles,
  Trash2,
  Wand2,
} from 'lucide-react';
import type { Language } from '../data/types';
import {
  buildShowcaseShareUrl,
  type ShowcaseCategory,
  type ShowcaseItem,
} from '../utils/showcaseValidation';

interface ShowcaseDetailViewProps {
  showcase: ShowcaseItem;
  lang: Language;
  isAdmin: boolean;
  onBack: () => void;
  onEdit?: (item: ShowcaseItem) => void;
  onDelete?: (item: ShowcaseItem) => void;
}

const CATEGORY_LABELS: Record<ShowcaseCategory, { bn: string; en: string; gradient: string }> = {
  'video-generation': {
    bn: 'AI ভিডিও জেনারেশন',
    en: 'AI Video Gen',
    gradient: 'from-[#0D1216] via-[#0F2A24] to-[#070A0D]',
  },
  'viral-reels': {
    bn: 'ভাইরাল রিলস ও শর্টস',
    en: 'Viral Reels & Shorts',
    gradient: 'from-[#064E3B] to-[#0D3B32]',
  },
  'cinematic-ad': {
    bn: 'কমার্শিয়াল ও অ্যাড',
    en: 'Cinematic Ads',
    gradient: 'from-[#1C140A] via-[#2B1D0B] to-[#0D0A07]',
  },
  'image-art': {
    bn: 'AI ইমেজ ও আর্ট',
    en: 'Image & Art',
    gradient: 'from-[#141A20] to-[#0A0E12]',
  },
  'audio-music': {
    bn: 'ভয়েস, মিউজিক ও SFX',
    en: 'Audio & Music',
    gradient: 'from-[#064E3B] to-[#0B2E26]',
  },
  'research-vault': {
    bn: 'রিসার্চ ভল্ট',
    en: 'Research Vault',
    gradient: 'from-[#0D1216] to-[#070A0D]',
  },
};

export function ShowcaseDetailView({
  showcase,
  lang,
  isAdmin,
  onBack,
  onEdit,
  onDelete,
}: ShowcaseDetailViewProps) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const shareUrl = buildShowcaseShareUrl(window.location.origin, showcase.id);
  const catMeta = CATEGORY_LABELS[showcase.category] ?? CATEGORY_LABELS['video-generation'];

  const copyText = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2200);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-7">
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white dark:bg-[#0D1216] border border-stone-200 dark:border-white/15 text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-200 hover:border-amber-500 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{lang === 'bn' ? 'সব প্রম্পট লাইব্রেরিতে ফিরুন' : 'Back to Prompt Library'}</span>
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => copyText('share-link', shareUrl)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs sm:text-sm font-extrabold shadow-sm transition-colors cursor-pointer"
          >
            {copiedKey === 'share-link' ? (
              <>
                <Check className="w-4 h-4" />
                <span>{lang === 'bn' ? 'শেয়ার লিংক কপি হয়েছে!' : 'Share Link Copied!'}</span>
              </>
            ) : (
              <>
                <Share2 className="w-4 h-4" />
                <span>{lang === 'bn' ? 'শেয়ার লিংক কপি' : 'Copy Direct Share Link'}</span>
              </>
            )}
          </button>

          {isAdmin && !showcase.isStarterDemo && onEdit && (
            <button
              type="button"
              onClick={() => onEdit(showcase)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-100 dark:bg-amber-500/20 text-amber-800 dark:text-amber-200 text-xs sm:text-sm font-bold hover:bg-amber-200 transition-colors cursor-pointer"
            >
              <Edit3 className="w-4 h-4" />
              <span>{lang === 'bn' ? 'এডিট' : 'Edit'}</span>
            </button>
          )}

          {isAdmin && !showcase.isStarterDemo && onDelete && (
            <>
              {!confirmDelete ? (
                <button
                  type="button"
                  onClick={() => setConfirmDelete(true)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-red-100 dark:bg-red-500/20 text-red-700 dark:text-red-300 text-xs sm:text-sm font-bold hover:bg-red-200 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                  <span>{lang === 'bn' ? 'মুছুন' : 'Delete'}</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => onDelete(showcase)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-red-600 text-white text-xs sm:text-sm font-bold cursor-pointer"
                >
                  <span>{lang === 'bn' ? 'নিশ্চিত মুছুন' : 'Confirm Delete'}</span>
                </button>
              )}
            </>
          )}
        </div>
      </div>

      {/* Main Showcase Header Card */}
      <div className="rounded-3xl bg-white dark:bg-[#0D1216] border border-stone-200 dark:border-white/10 shadow-xl overflow-hidden">
        <div className={`p-6 sm:p-8 bg-gradient-to-r ${catMeta.gradient} text-white space-y-3 border-b border-white/10`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-amber-500/20 border border-amber-400/30 text-amber-300 text-xs font-extrabold">
              <Sparkles className="w-3.5 h-3.5" />
              {lang === 'bn' ? catMeta.bn : catMeta.en}
            </span>
            <span className="text-xs font-mono bg-black/35 border border-white/10 px-3 py-1 rounded-lg flex items-center gap-1.5 text-slate-200">
              <Link2 className="w-3.5 h-3.5 text-amber-400" />
              /p/{showcase.id}
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold leading-tight">{showcase.title}</h1>
          <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-3xl">
            {showcase.summary}
          </p>
          <p className="text-xs font-bold text-amber-300 pt-1">
            {lang === 'bn' ? 'প্ল্যাটফর্ম:' : 'Studio:'} {showcase.authorName}
          </p>
        </div>

        {/* Prompt Workflow Overview Strip */}
        <div className="p-6 sm:p-8 space-y-6">
          <div className="p-5 rounded-2xl bg-[#F7F7F4] dark:bg-white/5 border border-dashed border-stone-300 dark:border-white/15 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-[#070A0D] border border-amber-400/40 text-amber-400 flex items-center justify-center shrink-0">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-extrabold text-slate-950 dark:text-white">
                  {lang === 'bn'
                    ? 'পূর্ণাঙ্গ প্রম্পট ওয়ার্কফ্লো ব্লুপ্রিন্ট'
                    : 'Complete Prompt Workflow Blueprint'}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {lang === 'bn'
                    ? 'নিচের প্রতিটি ধাপের প্রম্পট ১-ক্লিকে কপি করে সরাসরি ওই AI টুলে পেস্ট করুন।'
                    : 'Copy each prompt step below and open the paired AI tool directly.'}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => copyText('share-link-2', shareUrl)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white dark:bg-[#0D1216] border border-stone-200 dark:border-white/15 text-xs font-bold text-slate-700 dark:text-slate-200 hover:border-amber-500 cursor-pointer"
            >
              {copiedKey === 'share-link-2' ? (
                <>
                  <Check className="w-3.5 h-3.5 text-teal-500" />
                  <span>{lang === 'bn' ? 'কপি হয়েছে!' : 'Copied!'}</span>
                </>
              ) : (
                <>
                  <Link2 className="w-3.5 h-3.5 text-amber-500" />
                  <span>{lang === 'bn' ? 'ডিরেক্ট লিংক কপি' : 'Copy Direct Link'}</span>
                </>
              )}
            </button>
          </div>

          {/* Tools Used Bar */}
          <div className="space-y-2">
            <p className="text-xs font-extrabold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              {lang === 'bn' ? 'ব্যবহৃত AI টুলসমূহ' : 'AI Tools Used'}
            </p>
            <div className="flex flex-wrap gap-2">
              {showcase.toolsUsed.map((tool) => (
                <span
                  key={tool}
                  className="px-3 py-1.5 rounded-xl text-xs font-bold bg-amber-50 dark:bg-amber-500/15 text-amber-800 dark:text-amber-300 border border-amber-200/80 dark:border-amber-500/30"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* STEP-BY-STEP PROMPTS LIST */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <Wand2 className="w-5 h-5 text-amber-600 dark:text-amber-400" />
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-950 dark:text-white">
            {lang === 'bn'
              ? `ধাপে ধাপে রেডিমেড প্রম্পট (${showcase.prompts.length}টি ধাপ)`
              : `Step-by-Step Prompts (${showcase.prompts.length} Steps)`}
          </h2>
        </div>

        <div className="space-y-4">
          {showcase.prompts.map((step, idx) => {
            const copyId = `prompt-step-${idx}`;
            return (
              <article
                key={idx}
                className="rounded-3xl bg-white dark:bg-[#0D1216] border border-stone-200 dark:border-white/10 shadow-sm overflow-hidden"
              >
                <div className="px-5 py-4 bg-[#F7F7F4] dark:bg-white/5 border-b border-stone-200 dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <span className="text-xs font-extrabold text-amber-700 dark:text-amber-400 uppercase tracking-wide">
                      {step.stepLabel}
                    </span>
                    <p className="text-sm sm:text-base font-extrabold text-slate-950 dark:text-white mt-0.5">
                      {lang === 'bn' ? 'AI টুল: ' : 'AI Tool: '}
                      {step.toolName}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    {step.toolUrl && (
                      <a
                        href={step.toolUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-white dark:bg-[#0D1216] border border-stone-200 dark:border-white/15 text-slate-800 dark:text-slate-100 hover:border-amber-500 transition-colors"
                      >
                        <span>{lang === 'bn' ? 'টুল ওপেন করুন' : 'Open Tool'}</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => copyText(copyId, step.promptText)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-extrabold bg-teal-700 hover:bg-teal-600 text-white shadow-xs transition-colors cursor-pointer"
                    >
                      {copiedKey === copyId ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>{lang === 'bn' ? 'প্রম্পট কপি হয়েছে!' : 'Prompt Copied!'}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>{lang === 'bn' ? 'প্রম্পট কপি করুন' : 'Copy Prompt'}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div className="p-5 space-y-4">
                  <pre className="p-4 rounded-2xl bg-[#070A0D] text-slate-100 text-xs sm:text-sm font-mono whitespace-pre-wrap leading-relaxed overflow-x-auto border border-white/10">
                    {step.promptText}
                  </pre>

                  {step.usageGuide && (
                    <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200/80 dark:border-amber-500/25">
                      <p className="text-xs font-extrabold text-amber-800 dark:text-amber-300">
                        {lang === 'bn' ? 'কীভাবে ব্যবহার করবেন:' : 'How to Use This Prompt:'}
                      </p>
                      <p className="text-xs sm:text-sm text-amber-950/90 dark:text-amber-100/90 mt-1 leading-relaxed">
                        {step.usageGuide}
                      </p>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* STUDIO RESEARCH NOTES VAULT */}
      {showcase.researchNotes && (
        <section className="p-6 sm:p-7 rounded-3xl bg-teal-50/70 dark:bg-teal-950/30 border border-teal-200 dark:border-teal-500/30 space-y-2.5">
          <div className="flex items-center gap-2 text-teal-800 dark:text-teal-300">
            <BookMarked className="w-5 h-5" />
            <h2 className="text-base sm:text-lg font-extrabold">
              {lang === 'bn' ? 'স্টুডিও রিসার্চ নোটস ও প্রো টিপস' : 'Studio Research Notes & Tips'}
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed whitespace-pre-wrap">
            {showcase.researchNotes}
          </p>
        </section>
      )}
    </div>
  );
}
