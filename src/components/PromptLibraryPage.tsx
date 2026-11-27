import { useMemo, useState } from 'react';
import type { User } from 'firebase/auth';
import { deleteDoc, doc } from 'firebase/firestore';
import {
  Check,
  Copy,
  Flame,
  FolderHeart,
  Link2,
  LogIn,
  LogOut,
  MessageSquareQuote,
  Plus,
  Search,
  ShieldCheck,
  Sparkles,
  Wand2,
} from 'lucide-react';
import { db, handleFirestoreError, OperationType } from '../firebase';
import {
  CAPTION_TEMPLATES,
  VIRAL_HOOK_CATEGORIES,
} from '../data/studioExpansionData';
import type { Language } from '../data/types';
import {
  buildShowcaseShareUrl,
  type ShowcaseItem,
} from '../utils/showcaseValidation';
import { AdminUploadModal } from './AdminUploadModal';
import { ShowcaseDetailView } from './ShowcaseDetailView';

interface PromptLibraryPageProps {
  lang: Language;
  showcases: ShowcaseItem[];
  loading: boolean;
  activeShowcaseId: string | null;
  onSelectShowcase: (id: string | null) => void;
  user: User | null;
  isAdmin: boolean;
  authBusy: boolean;
  onAdminSignIn: () => void;
  onSignOut: () => void;
}

type PromptLibraryFilter =
  | 'all'
  | 'video'
  | 'product-ad'
  | 'faceless'
  | 'news'
  | 'motivational';

const FILTER_TABS: { id: PromptLibraryFilter; bn: string; en: string }[] = [
  { id: 'all', bn: 'সবগুলো', en: 'All' },
  { id: 'video', bn: 'ভিডিও', en: 'Video' },
  { id: 'product-ad', bn: 'প্রোডাক্ট অ্যাড', en: 'Product Ads' },
  { id: 'faceless', bn: 'ফেসলেস', en: 'Faceless' },
  { id: 'news', bn: 'নিউজ', en: 'News' },
  { id: 'motivational', bn: 'মোটিভেশনাল', en: 'Motivational' },
];

function matchesLibraryFilter(item: ShowcaseItem, filter: PromptLibraryFilter): boolean {
  if (filter === 'all') return true;
  const hay = `${item.id} ${item.title} ${item.summary} ${item.category}`.toLowerCase();
  switch (filter) {
    case 'video':
      return (
        item.category === 'video-generation' ||
        hay.includes('ট্রান্সফরমেশন') ||
        hay.includes('সিনেমা') ||
        hay.includes('মিম')
      );
    case 'product-ad':
      return item.category === 'cinematic-ad' || hay.includes('প্রোডাক্ট অ্যাড');
    case 'faceless':
      return (
        item.category === 'viral-reels' ||
        hay.includes('ফেসলেস') ||
        hay.includes('রিলস')
      );
    case 'news':
      return (
        item.category === 'research-vault' ||
        hay.includes('নিউজ') ||
        hay.includes('news')
      );
    case 'motivational':
      return (
        hay.includes('ইসলামিক') ||
        hay.includes('মোটিভেশনাল') ||
        hay.includes('motivational')
      );
  }
}

export function PromptLibraryPage({
  lang,
  showcases,
  loading,
  activeShowcaseId,
  onSelectShowcase,
  user,
  isAdmin,
  authBusy,
  onAdminSignIn,
  onSignOut,
}: PromptLibraryPageProps) {
  const [categoryFilter, setCategoryFilter] = useState<PromptLibraryFilter>('all');
  const [query, setQuery] = useState('');
  const [uploadModalOpen, setUploadModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<ShowcaseItem | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [activeHookCatId, setActiveHookCatId] = useState<string>(
    VIRAL_HOOK_CATEGORIES[0].id
  );

  const activeShowcase = useMemo(
    () => (activeShowcaseId ? showcases.find((s) => s.id === activeShowcaseId) ?? null : null),
    [activeShowcaseId, showcases]
  );

  const filteredShowcases = useMemo(() => {
    const q = query.trim().toLowerCase();
    return showcases.filter((item) => {
      if (!matchesLibraryFilter(item, categoryFilter)) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.toolsUsed.some((t) => t.toLowerCase().includes(q)) ||
        item.researchNotes.toLowerCase().includes(q)
      );
    });
  }, [showcases, categoryFilter, query]);

  const activeHookCategory = useMemo(
    () =>
      VIRAL_HOOK_CATEGORIES.find((c) => c.id === activeHookCatId) ??
      VIRAL_HOOK_CATEGORIES[0],
    [activeHookCatId]
  );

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
    setTimeout(() => setCopiedKey(null), 1800);
  };

  const handleCopyDirectLink = (id: string) => {
    const url = buildShowcaseShareUrl(window.location.origin, id);
    void copyText(`slug-${id}`, url);
  };

  const handleDeleteShowcase = async (item: ShowcaseItem) => {
    if (!isAdmin || item.isStarterDemo) return;
    try {
      await deleteDoc(doc(db, 'showcases', item.id));
      onSelectShowcase(null);
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `showcases/${item.id}`);
    }
  };

  // Direct Share View (/p/{slug})
  if (activeShowcaseId) {
    if (loading && !activeShowcase) {
      return (
        <div className="min-h-[70vh] flex items-center justify-center p-8">
          <div className="text-center space-y-2">
            <div className="w-10 h-10 mx-auto rounded-full border-4 border-amber-500 border-t-transparent animate-spin" />
            <p className="text-sm font-bold text-slate-600 dark:text-slate-300">
              {lang === 'bn' ? 'প্রম্পট ব্লুপ্রিন্ট লোড হচ্ছে...' : 'Loading prompt blueprint...'}
            </p>
          </div>
        </div>
      );
    }

    if (!activeShowcase) {
      return (
        <div className="max-w-xl mx-auto px-4 py-16 text-center space-y-4">
          <h1 className="text-2xl font-extrabold text-slate-950 dark:text-white">
            {lang === 'bn' ? 'প্রম্পট পেজটি পাওয়া যায়নি' : 'Showcase Not Found'}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            {lang === 'bn'
              ? 'এই লিংকের কনটেন্টটি হয়তো মুছে ফেলা হয়েছে বা এখনো পাবলিশ হয়নি।'
              : 'This showcase link may have been removed or is not yet published.'}
          </p>
          <button
            type="button"
            onClick={() => onSelectShowcase(null)}
            className="px-5 py-2.5 rounded-xl bg-amber-500 text-slate-950 text-sm font-extrabold cursor-pointer"
          >
            {lang === 'bn' ? 'প্রম্পট লাইব্রেরি দেখুন' : 'Browse Prompt Library'}
          </button>
        </div>
      );
    }

    return (
      <>
        <ShowcaseDetailView
          showcase={activeShowcase}
          lang={lang}
          isAdmin={isAdmin}
          onBack={() => onSelectShowcase(null)}
          onEdit={(item) => {
            setEditingItem(item);
            setUploadModalOpen(true);
          }}
          onDelete={handleDeleteShowcase}
        />
        {isAdmin && user && (
          <AdminUploadModal
            key={editingItem?.id ?? 'new'}
            isOpen={uploadModalOpen}
            lang={lang}
            authorId={user.uid}
            authorName={user.displayName || 'Rayhan AI Studio'}
            editingItem={editingItem}
            onClose={() => {
              setUploadModalOpen(false);
              setEditingItem(null);
            }}
            onSaved={(savedSlug) => {
              setUploadModalOpen(false);
              setEditingItem(null);
              onSelectShowcase(savedSlug);
            }}
          />
        )}
      </>
    );
  }

  return (
    <div className="min-h-[82vh] pb-16">
      {/* Obsidian Header Banner */}
      <section className="studio-brand-hero border-b border-white/10 py-10 sm:py-12 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
            <div className="max-w-3xl space-y-2">
              <p className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-amber-400">
                <FolderHeart className="w-3.5 h-3.5" />
                <span>
                  {lang === 'bn'
                    ? `প্রম্পট লাইব্রেরি · ${showcases.length}টি ব্লুপ্রিন্ট · ৫০টি ভাইরাল হুক`
                    : `Prompt Library · ${showcases.length} Blueprints · 50 Viral Hooks`}
                </span>
              </p>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
                {lang === 'bn'
                  ? 'AI ভিডিও ওয়ার্কফ্লো, ১০টি প্রম্পট ব্লুপ্রিন্ট ও হুক লাইব্রেরি'
                  : 'Exact Prompts, 10 Blueprints & 50 Viral Hooks'}
              </h1>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {lang === 'bn'
                  ? 'প্রতিটি প্রজেক্টে ব্যবহৃত AI টুলস, ধাপে ধাপে ইংরেজি প্রম্পট ও বাংলা ব্যাখ্যা — ১ ক্লিকে কপি করেই কাজে লাগাও।'
                  : 'Every blueprint includes its AI tool stack, copy-ready prompts, Bangla tips, and a permanent /p/... share link.'}
              </p>
            </div>

            {/* Admin Studio Controls */}
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              {!user ? (
                <button
                  type="button"
                  disabled={authBusy}
                  onClick={onAdminSignIn}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs sm:text-sm font-extrabold shadow-xs transition-colors cursor-pointer"
                >
                  <LogIn className="w-4 h-4" />
                  <span>
                    {authBusy
                      ? lang === 'bn'
                        ? 'সাইন-ইন হচ্ছে...'
                        : 'Signing in...'
                      : lang === 'bn'
                      ? 'অ্যাডমিন লগইন'
                      : 'Admin Login'}
                  </span>
                </button>
              ) : isAdmin ? (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      setEditingItem(null);
                      setUploadModalOpen(true);
                    }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs sm:text-sm font-extrabold shadow-md cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>
                      {lang === 'bn' ? 'নতুন প্রম্পট ব্লুপ্রিন্ট আপলোড' : 'Upload Prompt Blueprint'}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={onSignOut}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#0D1216] border border-white/15 text-xs font-bold text-slate-200 hover:border-amber-400/50 cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>{lang === 'bn' ? 'লগআউট' : 'Sign Out'}</span>
                  </button>
                </>
              ) : (
                <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-amber-950/60 border border-amber-500/40 text-xs text-amber-200">
                  <span>
                    {lang === 'bn'
                      ? 'আপলোড কেবল অনুমোদিত অ্যাডমিন অ্যাকাউন্টের জন্য।'
                      : 'Uploads are restricted to the verified admin account.'}
                  </span>
                  <button
                    type="button"
                    onClick={onSignOut}
                    className="font-extrabold underline cursor-pointer shrink-0"
                  >
                    {lang === 'bn' ? 'লগআউট' : 'Sign out'}
                  </button>
                </div>
              )}
            </div>
          </div>

          {isAdmin && (
            <div className="p-3.5 rounded-2xl bg-teal-950/60 border border-teal-500/35 flex items-center gap-2.5 text-xs sm:text-sm font-bold text-teal-200">
              <ShieldCheck className="w-5 h-5 text-teal-400 shrink-0" />
              <span>
                {lang === 'bn'
                  ? `অ্যাডমিন স্টুডিও সক্রিয় (${user?.email}) — আপনি নতুন প্রম্পট ব্লুপ্রিন্ট ও রিসার্চ আপলোড ও শেয়ার করতে পারবেন।`
                  : `Admin Studio active (${user?.email}) — upload, edit, and generate direct /p/... share links.`}
              </span>
            </div>
          )}

          {/* Search & Category Filter (সবগুলো / ভিডিও / প্রোডাক্ট অ্যাড / ফেসলেস / নিউজ / মোটিভেশনাল) */}
          <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3">
            <div className="flex-1 relative flex items-center bg-[#0D1216] rounded-2xl border border-white/15 focus-within:border-amber-400">
              <Search className="w-4.5 h-4.5 text-amber-400 ml-4 shrink-0" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  lang === 'bn'
                    ? 'প্রম্পট, ব্লুপ্রিন্ট বা AI টুলের নাম খুঁজুন (যেমন: ফেসলেস, প্রোডাক্ট, HeyGen)...'
                    : 'Search prompts, blueprints, or AI tools...'
                }
                aria-label={lang === 'bn' ? 'প্রম্পট লাইব্রেরি সার্চ' : 'Search prompt library'}
                className="w-full px-3 py-3 bg-transparent text-sm text-white placeholder:text-slate-400 focus:outline-none"
              />
            </div>
            <div className="flex flex-wrap gap-1.5">
              {FILTER_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setCategoryFilter(tab.id)}
                  className={`px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer border whitespace-nowrap ${
                    categoryFilter === tab.id
                      ? 'bg-amber-500 text-slate-950 border-amber-400'
                      : 'bg-[#0D1216] text-slate-200 border-white/15 hover:border-amber-400/50'
                  }`}
                >
                  {lang === 'bn' ? tab.bn : tab.en}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Showcase / Blueprint Cards Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-8">
        {filteredShowcases.length === 0 ? (
          <div className="p-10 rounded-3xl bg-white dark:bg-[#0D1216] border border-stone-200 dark:border-white/10 text-center space-y-3">
            <p className="text-base font-extrabold text-slate-950 dark:text-white">
              কোনো প্রম্পট ব্লুপ্রিন্ট পাওয়া যায়নি।
            </p>
            <button
              type="button"
              onClick={() => {
                setCategoryFilter('all');
                setQuery('');
              }}
              className="px-4 py-2 rounded-xl bg-amber-500 text-slate-950 text-xs font-extrabold cursor-pointer"
            >
              সব ব্লুপ্রিন্ট দেখো
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredShowcases.map((item, idx) => {
              const cardHeaders = [
                'from-[#0D1216] via-[#131C21] to-[#070A0D]',
                'from-[#064E3B] via-[#0B3B31] to-[#071A16]',
                'from-[#1C140A] via-[#2B1D0B] to-[#0D0A07]',
              ];
              return (
                <article
                  key={item.id}
                  className="rounded-3xl bg-white dark:bg-[#0D1216] border border-stone-200 dark:border-white/10 shadow-sm hover:border-amber-500/50 hover:shadow-lg hover:-translate-y-0.5 transition-all overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <button
                      type="button"
                      onClick={() => onSelectShowcase(item.id)}
                      className={`w-full h-36 p-5 bg-gradient-to-br ${cardHeaders[idx % cardHeaders.length]} text-white text-left flex flex-col justify-between relative cursor-pointer group border-b border-white/10`}
                    >
                      {item.thumbnailUrl && (
                        <img
                          src={item.thumbnailUrl}
                          alt={item.title}
                          className="absolute inset-0 w-full h-full object-cover opacity-35 group-hover:scale-105 transition-transform duration-300"
                        />
                      )}
                      <div className="relative z-10 flex items-center justify-between gap-2">
                        <span className="px-2.5 py-1 rounded-lg bg-amber-500/20 border border-amber-400/30 text-amber-300 text-[11px] font-bold">
                          {item.prompts.length} {lang === 'bn' ? 'টি ধাপে প্রম্পট' : 'Steps'}
                        </span>
                        {!item.isPublished && (
                          <span className="px-2 py-0.5 rounded-md bg-amber-400 text-slate-950 text-[10px] font-extrabold">
                            DRAFT
                          </span>
                        )}
                      </div>
                      <p className="relative z-10 text-xs font-mono text-slate-300 truncate flex items-center gap-1">
                        <Link2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                        <span>/p/{item.id}</span>
                      </p>
                    </button>

                    <div className="p-5 space-y-3">
                      <h2 className="text-base sm:text-lg font-extrabold text-slate-950 dark:text-white leading-snug line-clamp-2">
                        {item.title}
                      </h2>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 line-clamp-3 leading-relaxed">
                        {item.summary}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {item.toolsUsed.slice(0, 4).map((t) => (
                          <span
                            key={t}
                            className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-stone-100 dark:bg-white/5 border border-stone-200 dark:border-white/10 text-slate-700 dark:text-slate-200"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="px-5 pb-5 pt-2 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onSelectShowcase(item.id)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-950 dark:bg-amber-500 text-white dark:text-slate-950 hover:opacity-90 text-xs font-extrabold cursor-pointer"
                    >
                      <Wand2 className="w-3.5 h-3.5" />
                      <span>{lang === 'bn' ? 'প্রম্পট দেখুন ও কপি' : 'Open Prompts'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleCopyDirectLink(item.id)}
                      aria-label={lang === 'bn' ? 'শেয়ার লিংক কপি' : 'Copy share link'}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-stone-100 dark:bg-white/5 border border-stone-200 dark:border-white/10 hover:border-amber-500/50 text-slate-800 dark:text-slate-100 text-xs font-bold cursor-pointer"
                    >
                      {copiedKey === `slug-${item.id}` ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-teal-500" />
                          <span>{lang === 'bn' ? 'কপি!' : 'Copied'}</span>
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                          <span>{lang === 'bn' ? 'লিংক' : 'Link'}</span>
                        </>
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* STEP 6: VIRAL HOOK LIBRARY (50 HOOKS) + 5 CAPTION TEMPLATES BELOW PROMPT LIBRARY */}
      <section
        id="viral-hook-library"
        className="max-w-7xl mx-auto px-4 sm:px-6 pt-14 space-y-10"
      >
        <div className="rounded-3xl bg-white dark:bg-[#0D1216] border border-stone-200 dark:border-white/10 p-5 sm:p-8 space-y-6">
          <div className="max-w-3xl space-y-1.5">
            <p className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-amber-700 dark:text-amber-400">
              <Flame className="w-3.5 h-3.5" />
              <span>৫০টি বাংলা ভাইরাল হুক · ৫টি ক্যাটাগরি</span>
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 dark:text-white leading-tight">
              ভাইরাল হুক লাইব্রেরি — প্রথম ৩ সেকেন্ডেই থামিয়ে দাও
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
              রিলস, শর্টস বা ইউটিউব ভিডিওর প্রথম ৩ সেকেন্ডে ব্যবহার করার জন্য ৫০টি পরীক্ষিত বাংলা হুক — ১ ক্লিকেই কপি করো।
            </p>
          </div>

          {/* 5 Hook Category Tabs */}
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="হুক ক্যাটাগরি">
            {VIRAL_HOOK_CATEGORIES.map((cat) => {
              const active = cat.id === activeHookCategory.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveHookCatId(cat.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold border transition-all cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-slate-950 dark:bg-amber-500 text-white dark:text-slate-950 border-slate-950 dark:border-amber-400'
                      : 'bg-[#F7F7F4] dark:bg-white/5 text-slate-700 dark:text-slate-200 border-stone-200 dark:border-white/10 hover:border-amber-500/50'
                  }`}
                >
                  {cat.label_bn}
                </button>
              );
            })}
          </div>

          {/* 10 Hooks in Active Category */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {activeHookCategory.hooks.map((hook, idx) => {
              const key = `hook-${activeHookCategory.id}-${idx}`;
              const isCopied = copiedKey === key;
              return (
                <div
                  key={key}
                  className="p-4 rounded-2xl bg-[#F7F7F4] dark:bg-[#070A0D] border border-stone-200 dark:border-white/10 flex items-center justify-between gap-3"
                >
                  <div className="flex items-start gap-2.5 min-w-0">
                    <span className="text-xs font-extrabold font-mono tabular-nums text-amber-700 dark:text-amber-400 pt-0.5 shrink-0">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <p className="text-sm font-bold text-slate-900 dark:text-slate-100 leading-relaxed">
                      &ldquo;{hook}&rdquo;
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => void copyText(key, hook)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-extrabold bg-white dark:bg-white/10 border border-stone-200 dark:border-white/10 hover:border-amber-500 text-slate-900 dark:text-white cursor-pointer shrink-0"
                  >
                    {isCopied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
                        <span>কপি!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>কপি</span>
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>

          {/* 5 CAPTION TEMPLATES RIGHT BELOW HOOKS */}
          <div className="pt-6 border-t border-stone-200 dark:border-white/10 space-y-4">
            <div className="space-y-1">
              <p className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-teal-700 dark:text-teal-400">
                <MessageSquareQuote className="w-3.5 h-3.5" />
                <span>৫টি রেডি ক্যাপশন</span>
              </p>
              <h3 className="text-xl sm:text-2xl font-extrabold text-slate-950 dark:text-white">
                ক্যাপশন টেমপ্লেট
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {CAPTION_TEMPLATES.map((cap, idx) => {
                const key = `caption-${cap.id}`;
                const isCopied = copiedKey === key;
                return (
                  <div
                    key={cap.id}
                    className="p-4 rounded-2xl bg-[#070A0D] text-white border border-white/10 flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-1.5">
                      <p className="text-[11px] font-extrabold text-amber-400">
                        ০{idx + 1} · {cap.label_bn}
                      </p>
                      <p className="text-sm text-slate-100 leading-relaxed">{cap.text}</p>
                    </div>
                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={() => void copyText(key, cap.text)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold cursor-pointer transition-colors"
                      >
                        {isCopied ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            <span>কপি হয়েছে!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>কপি করুন</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {isAdmin && user && (
        <AdminUploadModal
          key={editingItem?.id ?? 'new-create'}
          isOpen={uploadModalOpen}
          lang={lang}
          authorId={user.uid}
          authorName={user.displayName || 'Rayhan AI Studio'}
          editingItem={editingItem}
          onClose={() => {
            setUploadModalOpen(false);
            setEditingItem(null);
          }}
          onSaved={(savedSlug) => {
            setUploadModalOpen(false);
            setEditingItem(null);
            onSelectShowcase(savedSlug);
          }}
        />
      )}
    </div>
  );
}
