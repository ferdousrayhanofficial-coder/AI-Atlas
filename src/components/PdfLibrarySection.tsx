import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Copy,
  ExternalLink,
  FilePlus2,
  FileText,
  Lock,
  Newspaper,
  Pencil,
  Plus,
  Trash2,
  Unlock,
  X,
} from 'lucide-react';
import {
  FACEBOOK_PAGE_URL,
  PDF_GUIDES,
  PDF_UNLOCK_STORAGE_KEY,
  WEEKLY_AI_NEWS,
  YOUTUBE_CHANNEL_SUBSCRIBE_URL,
  buildAddPdfPrompt,
  buildPdfDeepLink,
} from '../data/studioExpansionData';
import type { Language } from '../data/types';
import type { LivePdfGuideItem } from '../utils/pdfGuideValidation';

interface PdfLibrarySectionProps {
  lang: Language;
  pdfGuides?: LivePdfGuideItem[];
  deepLinkPdfSlug: string | null;
  onConsumeDeepLink?: () => void;
  isAdmin?: boolean;
  onOpenAddPdf?: () => void;
  onEditPdf?: (guide: LivePdfGuideItem) => void;
  onDeletePdf?: (guide: LivePdfGuideItem) => void;
}

function readUnlockedFromStorage(): boolean {
  try {
    return window.localStorage.getItem(PDF_UNLOCK_STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

function persistUnlocked(): void {
  try {
    window.localStorage.setItem(PDF_UNLOCK_STORAGE_KEY, 'true');
  } catch {
    // Ignore storage quota / private mode failures gracefully
  }
}

async function copyToClipboardSafe(text: string): Promise<void> {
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
}

export function PdfLibrarySection({
  lang,
  pdfGuides,
  deepLinkPdfSlug,
  onConsumeDeepLink,
  isAdmin = false,
  onOpenAddPdf,
  onEditPdf,
  onDeletePdf,
}: PdfLibrarySectionProps) {
  const allGuides = useMemo<LivePdfGuideItem[]>(() => {
    if (pdfGuides && pdfGuides.length > 0) return pdfGuides;
    return PDF_GUIDES.map((g) => ({
      ...g,
      isPublished: true,
      isStarterGuide: true,
    }));
  }, [pdfGuides]);

  const [isUnlocked, setIsUnlocked] = useState<boolean>(() => readUnlockedFromStorage());
  const [gateGuide, setGateGuide] = useState<LivePdfGuideItem | null>(() => {
    if (!deepLinkPdfSlug || readUnlockedFromStorage()) return null;
    return allGuides.find((g) => g.slug === deepLinkPdfSlug) ?? null;
  });
  const [highlightedSlug, setHighlightedSlug] = useState<string | null>(null);
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);

  // Quiet bottom admin helper ("PDF যোগ করুন")
  const [addBoxOpen, setAddBoxOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newKeyword, setNewKeyword] = useState('');
  const [newDate, setNewDate] = useState('');
  const [newDriveUrl, setNewDriveUrl] = useState('');
  const [generatedPrompt, setGeneratedPrompt] = useState<string | null>(null);
  const [promptCopied, setPromptCopied] = useState(false);

  const scrollAndHighlightCard = (slug: string) => {
    setHighlightedSlug(slug);
    window.setTimeout(() => {
      const el = document.getElementById(`pdf-card-${slug}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 80);
  };

  // Handle ?pdf=<slug> deep link updates cleanly without blocking normal visits
  useEffect(() => {
    if (!deepLinkPdfSlug) return;
    const found = allGuides.find((g) => g.slug === deepLinkPdfSlug);
    if (!found) return;
    if (isUnlocked || isAdmin) {
      scrollAndHighlightCard(found.slug);
      onConsumeDeepLink?.();
    } else {
      setGateGuide(found);
    }
  }, [deepLinkPdfSlug, allGuides, isUnlocked, isAdmin, onConsumeDeepLink]);

  // Close follow-gate on Escape
  useEffect(() => {
    if (!gateGuide) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setGateGuide(null);
        onConsumeDeepLink?.();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [gateGuide, onConsumeDeepLink]);

  const handleConfirmFollowed = () => {
    const targetSlug = gateGuide?.slug ?? null;
    setIsUnlocked(true);
    persistUnlocked();
    setGateGuide(null);
    onConsumeDeepLink?.();
    if (targetSlug) {
      scrollAndHighlightCard(targetSlug);
    }
  };

  const handleCopyGuideLink = async (slug: string) => {
    const shareUrl = buildPdfDeepLink(slug, window.location.origin);
    await copyToClipboardSafe(shareUrl);
    setCopiedSlug(slug);
    window.setTimeout(() => {
      setCopiedSlug((prev) => (prev === slug ? null : prev));
    }, 2000);
  };

  const handleGenerateAddPrompt = (e: FormEvent) => {
    e.preventDefault();
    const prompt = buildAddPdfPrompt({
      title: newTitle,
      date: newDate,
      keyword: newKeyword,
      driveUrl: newDriveUrl,
    });
    setGeneratedPrompt(prompt);
    setPromptCopied(false);
  };

  const handleCopyGeneratedPrompt = async () => {
    if (!generatedPrompt) return;
    await copyToClipboardSafe(generatedPrompt);
    setPromptCopied(true);
    window.setTimeout(() => setPromptCopied(false), 2000);
  };

  return (
    <>
      {/* PDF LIBRARY SECTION (5 GUIDES + FOLLOW-GATE + COPY LINK + QUIET ADMIN HELPER) */}
      <section
        id="pdf-library"
        className="py-14 sm:py-16 bg-white dark:bg-[#0B1014] border-t border-stone-200 dark:border-white/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div className="max-w-3xl space-y-1.5">
              <p className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-teal-700 dark:text-teal-400">
                <FileText className="w-3.5 h-3.5" />
                <span>
                  {lang === 'bn'
                    ? `PDF লাইব্রেরি · ${allGuides.length}টি ফ্রি গাইড`
                    : `PDF Library · ${allGuides.length} Free Step-by-Step Guides`}
                </span>
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 dark:text-white leading-tight">
                {lang === 'bn'
                  ? 'স্টেপ-বাই-স্টেপ PDF গাইড লাইব্রেরি'
                  : 'Step-by-Step Free AI PDF Guide Library'}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                {lang === 'bn'
                  ? 'Rayhan AI Studio পেজটি ফলো করুন — ফলো করলেই সব PDF গাইড পাওয়া যাবে। কোনো লগইন লাগবে না।'
                  : 'Follow the Rayhan AI Studio page once to unlock instant Google Drive downloads for all practical PDF guides — zero login required.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              {isAdmin && onOpenAddPdf && (
                <button
                  type="button"
                  onClick={onOpenAddPdf}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-600 text-white text-xs sm:text-sm font-extrabold shadow-sm transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>{lang === 'bn' ? 'নতুন PDF গাইড যোগ করুন' : 'Add New PDF Guide'}</span>
                </button>
              )}

              <div className="text-xs font-bold text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
                {isUnlocked || isAdmin ? (
                  <>
                    <Unlock className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                    <span className="text-teal-700 dark:text-teal-300">
                      {lang === 'bn'
                        ? `সব ${allGuides.length}টি গাইড আনলক করা আছে`
                        : `All ${allGuides.length} Guides Unlocked`}
                    </span>
                  </>
                ) : (
                  <>
                    <Lock className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                    <span>
                      {lang === 'bn' ? 'ফলো করে ১ ক্লিকে আনলক করুন' : 'Follow once to unlock all'}
                    </span>
                  </>
                )}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {allGuides.map((guide, index) => {
              const isHighlighted = highlightedSlug === guide.slug;
              const isLinkCopied = copiedSlug === guide.slug;
              const canManage = isAdmin && !guide.isStarterGuide;
              return (
                <article
                  key={guide.slug}
                  id={`pdf-card-${guide.slug}`}
                  className={`rounded-2xl bg-[#F7F7F4] dark:bg-[#0D1216] border p-5 flex flex-col justify-between gap-4 transition-all ${
                    isHighlighted
                      ? 'border-amber-500 ring-2 ring-amber-500/70 shadow-lg'
                      : 'border-stone-200 dark:border-white/10 hover:border-amber-500/50'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <span className="font-mono font-bold tabular-nums text-amber-700 dark:text-amber-400 truncate">
                        {String(index + 1).padStart(2, '0')} · {guide.modelTag}
                      </span>
                      <div className="flex items-center gap-1.5 shrink-0">
                        {!guide.isPublished && (
                          <span className="px-1.5 py-0.5 rounded bg-amber-500 text-slate-950 text-[10px] font-extrabold">
                            DRAFT
                          </span>
                        )}
                        <span className="font-mono text-[11px] truncate max-w-[115px]">
                          কীওয়ার্ড: {guide.keyword}
                        </span>
                      </div>
                    </div>

                    <h3 className="text-base sm:text-lg font-extrabold text-slate-950 dark:text-white leading-snug">
                      {guide.title_bn}
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {guide.summary_bn}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-stone-200 dark:border-white/10 space-y-2">
                    <div className="flex flex-col sm:flex-row items-stretch gap-2">
                      {isUnlocked || isAdmin ? (
                        <a
                          href={guide.driveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-600 text-white text-xs sm:text-sm font-extrabold transition-colors"
                        >
                          <span>⬇️ PDF ডাউনলোড করুন</span>
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setGateGuide(guide)}
                          className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-slate-950 dark:bg-amber-500 text-white dark:text-slate-950 hover:opacity-90 text-xs sm:text-sm font-extrabold transition-opacity cursor-pointer"
                        >
                          <span>🔒 ফলো করে ডাউনলোড</span>
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => void handleCopyGuideLink(guide.slug)}
                        aria-label={`${guide.title_bn} লিঙ্ক কপি করুন`}
                        className={`inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border text-xs font-bold transition-colors cursor-pointer shrink-0 ${
                          isLinkCopied
                            ? 'bg-teal-50 dark:bg-teal-950/60 border-teal-500/50 text-teal-800 dark:text-teal-300'
                            : 'bg-white dark:bg-white/5 border-stone-300 dark:border-white/15 text-slate-700 dark:text-slate-200 hover:border-amber-500/60'
                        }`}
                      >
                        <span>{isLinkCopied ? 'কপি হয়েছে ✅' : '🔗 লিঙ্ক কপি করুন'}</span>
                      </button>
                    </div>

                    {canManage && (
                      <div className="flex items-center justify-end gap-2 pt-1">
                        {onEditPdf && (
                          <button
                            type="button"
                            onClick={() => onEditPdf(guide)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold bg-amber-500/15 text-amber-800 dark:text-amber-300 hover:bg-amber-500/25 cursor-pointer"
                          >
                            <Pencil className="w-3 h-3" />
                            <span>{lang === 'bn' ? 'এডিট' : 'Edit'}</span>
                          </button>
                        )}
                        {onDeletePdf && (
                          <button
                            type="button"
                            onClick={() => onDeletePdf(guide)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold bg-rose-500/10 text-rose-700 dark:text-rose-400 hover:bg-rose-500/20 cursor-pointer"
                          >
                            <Trash2 className="w-3 h-3" />
                            <span>{lang === 'bn' ? 'মুছুন' : 'Delete'}</span>
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          {/* QUIET ADMIN HELPER BOX AT VERY BOTTOM OF PDF LIBRARY (ADMIN ONLY) */}
          {isAdmin && (
          <div className="mt-10 pt-5 border-t border-stone-200/80 dark:border-white/10">
            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setAddBoxOpen((prev) => !prev)}
                aria-expanded={addBoxOpen}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 transition-colors cursor-pointer"
              >
                <FilePlus2 className="w-3.5 h-3.5" />
                <span>PDF যোগ করুন</span>
                {addBoxOpen ? (
                  <ChevronUp className="w-3.5 h-3.5" />
                ) : (
                  <ChevronDown className="w-3.5 h-3.5" />
                )}
              </button>
              <span className="text-[11px] text-slate-400 dark:text-slate-500">
                অ্যাডমিন প্রম্পট হেল্পার
              </span>
            </div>

            {addBoxOpen && (
              <div className="mt-4 p-4 sm:p-5 rounded-2xl bg-[#F7F7F4] dark:bg-[#0D1216] border border-stone-200 dark:border-white/10 space-y-4">
                <div className="space-y-1">
                  <h3 className="text-sm font-extrabold text-slate-800 dark:text-slate-200">
                    নতুন PDF যোগ করার রেডি প্রম্পট তৈরি করুন
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    নোট: এই ফর্মটি সরাসরি সাইটে সেভ করে না — তৈরি হওয়া লাইনটা কপি করে AI Studio-তে পেস্ট করলেই নতুন গাইড লাইব্রেরিতে যুক্ত হবে।
                  </p>
                </div>

                <form
                  onSubmit={handleGenerateAddPrompt}
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3"
                >
                  <div>
                    <label
                      htmlFor="add-pdf-title"
                      className="block text-[11px] font-bold text-slate-600 dark:text-slate-400 mb-1"
                    >
                      গাইডের শিরোনাম
                    </label>
                    <input
                      id="add-pdf-title"
                      type="text"
                      value={newTitle}
                      onChange={(e) => setNewTitle(e.target.value)}
                      placeholder="যেমন: ফ্রি AI ভিডিও গাইড"
                      className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#070A0D] border border-stone-300 dark:border-white/15 text-xs text-slate-900 dark:text-white focus:border-amber-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="add-pdf-keyword"
                      className="block text-[11px] font-bold text-slate-600 dark:text-slate-400 mb-1"
                    >
                      কীওয়ার্ড
                    </label>
                    <input
                      id="add-pdf-keyword"
                      type="text"
                      value={newKeyword}
                      onChange={(e) => setNewKeyword(e.target.value)}
                      placeholder="যেমন: FREEVIDEO"
                      className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#070A0D] border border-stone-300 dark:border-white/15 text-xs text-slate-900 dark:text-white focus:border-amber-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="add-pdf-date"
                      className="block text-[11px] font-bold text-slate-600 dark:text-slate-400 mb-1"
                    >
                      তারিখ
                    </label>
                    <input
                      id="add-pdf-date"
                      type="text"
                      value={newDate}
                      onChange={(e) => setNewDate(e.target.value)}
                      placeholder="যেমন: ২৯ নভেম্বর ২০২৬"
                      className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#070A0D] border border-stone-300 dark:border-white/15 text-xs text-slate-900 dark:text-white focus:border-amber-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="add-pdf-drive"
                      className="block text-[11px] font-bold text-slate-600 dark:text-slate-400 mb-1"
                    >
                      Google Drive লিঙ্ক
                    </label>
                    <input
                      id="add-pdf-drive"
                      type="url"
                      value={newDriveUrl}
                      onChange={(e) => setNewDriveUrl(e.target.value)}
                      placeholder="https://drive.google.com/file/d/..."
                      className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#070A0D] border border-stone-300 dark:border-white/15 text-xs text-slate-900 dark:text-white focus:border-amber-500 focus:outline-none"
                    />
                  </div>

                  <div className="sm:col-span-2 lg:col-span-4 flex items-center justify-end">
                    <button
                      type="submit"
                      className="px-4 py-2 rounded-xl bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 text-xs font-extrabold hover:opacity-90 transition-opacity cursor-pointer"
                    >
                      তৈরি করুন
                    </button>
                  </div>
                </form>

                {generatedPrompt && (
                  <div className="p-3.5 rounded-xl bg-white dark:bg-[#070A0D] border border-amber-500/35 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <p
                      data-testid="generated-add-pdf-prompt"
                      className="text-xs font-mono text-slate-800 dark:text-slate-100 break-words leading-relaxed"
                    >
                      {generatedPrompt}
                    </p>
                    <button
                      type="button"
                      onClick={() => void handleCopyGeneratedPrompt()}
                      className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg bg-teal-700 hover:bg-teal-600 text-white text-xs font-bold shrink-0 cursor-pointer"
                    >
                      {promptCopied ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>কপি হয়েছে ✅</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>কপি করুন</span>
                        </>
                      )}
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
          )}
        </div>
      </section>

      {/* WEEKLY AI NEWS SECTION (DIRECTLY BELOW PDF LIBRARY) */}
      <section
        id="weekly-ai-news"
        className="py-14 sm:py-16 bg-[#F7F7F4] dark:bg-[#070A0D] border-t border-stone-200 dark:border-white/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
          <div className="max-w-3xl space-y-2">
            <p className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-amber-700 dark:text-amber-400">
              <Newspaper className="w-3.5 h-3.5" />
              <span>{lang === 'bn' ? 'সাপ্তাহিক AI আপডেট' : 'Weekly AI News'}</span>
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 dark:text-white leading-tight">
              এই সপ্তাহের AI খবর
            </h2>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              প্রতি সপ্তাহে নতুন খবর এখানে যোগ হবে — AI বদলায় খুব দ্রুত, তাই পুরোনো তথ্যে ভরসা কোরো না।
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {WEEKLY_AI_NEWS.map((news) => (
              <article
                key={news.id}
                className="p-5 rounded-2xl bg-white dark:bg-[#0D1216] border border-stone-200 dark:border-white/10 flex items-start gap-3.5"
              >
                <div className="w-9 h-9 rounded-xl bg-amber-500 text-slate-950 font-extrabold text-sm font-mono tabular-nums flex items-center justify-center shrink-0">
                  {news.number_bn}
                </div>
                <div className="min-w-0 space-y-1">
                  <h3 className="text-sm sm:text-base font-extrabold text-slate-950 dark:text-white leading-snug">
                    {news.headline_bn}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {news.detail_bn}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <p className="text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-400 pt-1">
            এই খবরগুলো ২৭ নভেম্বর ২০২৬-এর — পরের সপ্তাহে আমি নতুন খবর দিয়ে এটা আপডেট করবো।
          </p>
        </div>
      </section>

      {/* FOLLOW-GATE MODAL */}
      {gateGuide && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="follow-gate-title"
          onClick={() => {
            setGateGuide(null);
            onConsumeDeepLink?.();
          }}
        >
          <div
            className="w-full max-w-lg rounded-3xl bg-white dark:bg-[#0D1216] border border-amber-500/40 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-5 sm:p-6 bg-[#070A0D] text-white border-b border-white/10 flex items-start justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs font-extrabold uppercase tracking-wider text-amber-400">
                  Rayhan AI Studio · PDF গাইড আনলক
                </p>
                <h3
                  id="follow-gate-title"
                  className="text-lg sm:text-xl font-extrabold text-white leading-snug"
                >
                  এই গাইডটি পেতে প্রথমে Rayhan AI Studio পেজটি ফলো করুন আর YouTube চ্যানেলটি সাবস্ক্রাইব করুন 🙏
                </h3>
              </div>
              <button
                type="button"
                onClick={() => {
                  setGateGuide(null);
                  onConsumeDeepLink?.();
                }}
                aria-label="বন্ধ করুন"
                className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 sm:p-6 space-y-5">
              <div className="p-4 rounded-2xl bg-[#F7F7F4] dark:bg-white/5 border border-stone-200 dark:border-white/10 space-y-1">
                <p className="text-xs font-bold text-teal-700 dark:text-teal-400">
                  নির্বাচিত গাইড ({gateGuide.modelTag})
                </p>
                <p className="text-sm sm:text-base font-extrabold text-slate-950 dark:text-white leading-snug">
                  {gateGuide.title_bn}
                </p>
              </div>

              <div className="space-y-3">
                <a
                  href={FACEBOOK_PAGE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-[#1877F2] hover:bg-[#166FE5] text-white font-extrabold text-sm sm:text-base shadow-md transition-colors"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="w-5 h-5 shrink-0 fill-current"
                  >
                    <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.41c0-3.025 1.792-4.697 4.533-4.697 1.312 0 2.686.236 2.686.236v2.971H15.83c-1.491 0-1.956.93-1.956 1.886v2.267h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z" />
                  </svg>
                  <span>FOLLOW — Rayhan AI Studio</span>
                  <ExternalLink className="w-4 h-4 shrink-0" />
                </a>

                <a
                  href={YOUTUBE_CHANNEL_SUBSCRIBE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-[#FF0000] hover:bg-[#DC0000] text-white font-extrabold text-sm sm:text-base shadow-md transition-colors"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="w-5 h-5 shrink-0 fill-current"
                  >
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                  <span>SUBSCRIBE — Rayhan AI Studio (YouTube)</span>
                  <ExternalLink className="w-4 h-4 shrink-0" />
                </a>

                <button
                  type="button"
                  onClick={handleConfirmFollowed}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-teal-700 hover:bg-teal-600 text-white font-extrabold text-sm sm:text-base transition-colors cursor-pointer"
                >
                  <CheckCircle2 className="w-4.5 h-4.5 shrink-0" />
                  <span>আমি ফলো করেছি ✅ — গাইডটি দেখুন</span>
                </button>
              </div>

              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                সৎ কথা: আপনি সত্যিই ফলো/সাবস্ক্রাইব করেছেন কি না তা ফেসবুক বা ইউটিউব ওয়েবসাইটকে জানায় না — তাই উপরের FOLLOW বোতামে গিয়ে ফলো করে আর SUBSCRIBE বোতামে গিয়ে সাবস্ক্রাইব করে &apos;আমি ফলো করেছি&apos; চাপলেই এখান থেকে PDF গাইডের Google Drive ডাউনলোড খুলে যাবে।
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
