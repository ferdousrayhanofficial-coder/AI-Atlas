import { useMemo, useState } from 'react';
import { BookMarked, Compass, Search } from 'lucide-react';
import {
  AI_GLOSSARY_TERMS,
  LEARNING_ROADMAP_LEVELS,
} from '../data/studioExpansionData';
import type { Language } from '../data/types';

interface GlossaryRoadmapSectionProps {
  lang: Language;
}

export function GlossaryRoadmapSection({ lang }: GlossaryRoadmapSectionProps) {
  const [glossaryQuery, setGlossaryQuery] = useState('');

  const filteredTerms = useMemo(() => {
    const q = glossaryQuery.trim().toLowerCase();
    if (!q) return AI_GLOSSARY_TERMS;
    return AI_GLOSSARY_TERMS.filter(
      (item) =>
        item.term.toLowerCase().includes(q) ||
        item.meaning_bn.toLowerCase().includes(q)
    );
  }, [glossaryQuery]);

  return (
    <div className="border-t border-stone-200 dark:border-white/10">
      {/* 1. AI GLOSSARY — 20 TERMS IN SIMPLE BANGLA + SEARCH */}
      <section
        id="ai-glossary"
        className="py-14 sm:py-16 bg-white dark:bg-[#0B1014]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="max-w-3xl space-y-1.5">
              <p className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-teal-700 dark:text-teal-400">
                <BookMarked className="w-3.5 h-3.5" />
                <span>
                  {lang === 'bn'
                    ? 'AI শব্দকোষ · ২০টি প্রয়োজনীয় শব্দ'
                    : 'AI Glossary · 20 Essential Terms in Plain Bangla'}
                </span>
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 dark:text-white leading-tight">
                AI শব্দকোষ — কঠিন শব্দ, সহজ বাংলা
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
                নতুনদের জন্য প্রতিটি টেকনিক্যাল AI শব্দের একদম সহজ ১–২ লাইনের বাংলা ব্যাখ্যা।
              </p>
            </div>

            <div className="w-full lg:w-80 relative flex items-center bg-[#F7F7F4] dark:bg-[#0D1216] rounded-xl border border-stone-300 dark:border-white/15 focus-within:border-amber-500">
              <Search className="w-4 h-4 text-amber-600 dark:text-amber-400 ml-3.5 shrink-0" />
              <input
                type="search"
                value={glossaryQuery}
                onChange={(e) => setGlossaryQuery(e.target.value)}
                placeholder="শব্দ খুঁজুন (যেমন: MCP, RAG, প্রম্পট, হুক)..."
                aria-label="AI শব্দকোষ সার্চ"
                className="w-full px-3 py-2.5 bg-transparent text-sm text-slate-950 dark:text-white placeholder:text-slate-500 focus:outline-none"
              />
            </div>
          </div>

          {filteredTerms.length === 0 ? (
            <div className="p-8 rounded-2xl bg-[#F7F7F4] dark:bg-[#0D1216] border border-stone-200 dark:border-white/10 text-center space-y-2">
              <p className="text-sm font-bold text-slate-800 dark:text-slate-200">
                এই নামে কোনো শব্দ পাওয়া যায়নি।
              </p>
              <button
                type="button"
                onClick={() => setGlossaryQuery('')}
                className="px-4 py-2 rounded-xl bg-amber-500 text-slate-950 text-xs font-extrabold cursor-pointer"
              >
                সব ২০টি শব্দ দেখো
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {filteredTerms.map((item) => (
                <article
                  key={item.id}
                  className="p-4 rounded-2xl bg-[#F7F7F4] dark:bg-[#0D1216] border border-stone-200 dark:border-white/10 space-y-1.5"
                >
                  <h3 className="text-base font-extrabold text-amber-700 dark:text-amber-400 leading-snug">
                    {item.term}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    {item.meaning_bn}
                  </p>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 2. LEARNING ROADMAP — 4 LEVELS FROM BEGINNER TO PRO */}
      <section
        id="learning-roadmap"
        className="py-14 sm:py-16 bg-[#F7F7F4] dark:bg-[#070A0D] border-t border-stone-200 dark:border-white/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
          <div className="max-w-3xl space-y-1.5">
            <p className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-amber-700 dark:text-amber-400">
              <Compass className="w-3.5 h-3.5" />
              <span>{lang === 'bn' ? '৪-লেভেলের গাইড' : '4-Level Learning Path'}</span>
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 dark:text-white leading-tight">
              শেখার রোডম্যাপ — নতুন থেকে প্রো
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
              কোথা থেকে শুরু করবে বুঝতে পারছো না? নিচের ৪টি ধাপ অনুসরণ করলে প্রথম সপ্তাহেই ভিডিও বানানো শুরু করতে পারবে।
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {LEARNING_ROADMAP_LEVELS.map((lv) => (
              <article
                key={lv.level}
                className="p-5 rounded-2xl bg-white dark:bg-[#0D1216] border border-stone-200 dark:border-white/10 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="w-9 h-9 rounded-xl bg-slate-950 dark:bg-amber-500 text-amber-400 dark:text-slate-950 font-extrabold text-sm font-mono tabular-nums flex items-center justify-center shrink-0">
                      0{lv.level}
                    </span>
                    <span className="text-xs font-bold text-teal-700 dark:text-teal-400">
                      {lv.timeframe_bn}
                    </span>
                  </div>

                  <h3 className="text-base sm:text-lg font-extrabold text-slate-950 dark:text-white leading-snug">
                    {lv.label_bn}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {lv.steps_bn}
                  </p>
                </div>

                <div className="pt-3 border-t border-stone-200 dark:border-white/10">
                  <p className="text-xs font-extrabold text-amber-700 dark:text-amber-400">
                    লক্ষ্য: <span className="text-slate-900 dark:text-white">{lv.goal_bn}</span>
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
