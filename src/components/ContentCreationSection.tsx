import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Bookmark, Film, Layers, Sparkles } from 'lucide-react';
import { AI_CONTENT_CREATION } from '../data';
import type { AtlasCategory, Language } from '../data/types';
import { IconResolver } from './IconResolver';

interface ContentCreationSectionProps {
  lang: Language;
  onOpenCategory: (cat: AtlasCategory) => void;
  bookmarkedIds: Set<string>;
  onToggleBookmark: (cat: AtlasCategory) => void;
}

type TrackFilter = 'All' | NonNullable<AtlasCategory['track_group']>;

const MEDIA_PILLARS: {
  group: NonNullable<AtlasCategory['track_group']>;
  label_bn: string;
  label_en: string;
  shade: string;
  note_bn: string;
  note_en: string;
}[] = [
  { group: 'Text', label_bn: 'AI টেক্সট', label_en: 'AI Text', shade: '#16A34A', note_bn: 'স্ক্রিপ্ট, ব্লগ, কপি', note_en: 'Scripts & Copy' },
  { group: 'Image', label_bn: 'AI ইমেজ', label_en: 'AI Image', shade: '#059669', note_bn: 'আর্ট, থাম্বনেইল, পোস্টার', note_en: 'Visuals & Posters' },
  { group: 'Voice', label_bn: 'AI ভয়েস', label_en: 'AI Voice', shade: '#0D9488', note_bn: 'ভয়েসওভার ও ডাবিং', note_en: 'Voiceover & Dubbing' },
  { group: 'Audio', label_bn: 'AI অডিও ও SFX', label_en: 'AI Audio & SFX', shade: '#15803D', note_bn: 'সাউন্ড এফেক্ট, ক্লিনআপ', note_en: 'Sound FX & Mastering' },
  { group: 'Music', label_bn: 'AI মিউজিক', label_en: 'AI Music', shade: '#047857', note_bn: 'ব্যাকগ্রাউন্ড স্কোর ও বিট', note_en: 'Scores & Tracks' },
  { group: 'Video', label_bn: 'AI ভিডিও', label_en: 'AI Video', shade: '#065F46', note_bn: 'জেনারেশন ও এডিটিং', note_en: 'Generation & Editing' },
  { group: '3D & CGI', label_bn: 'AI 3D ও CGI', label_en: 'AI 3D & CGI', shade: '#16A34A', note_bn: 'মডেল, এনভায়রনমেন্ট', note_en: 'Models & Scenes' },
  { group: 'Animation', label_bn: 'AI অ্যানিমেশন', label_en: 'AI Animation', shade: '#059669', note_bn: '2D/3D ক্যারেক্টার মোশন', note_en: 'Character Motion' },
  { group: 'VFX', label_bn: 'AI VFX', label_en: 'AI VFX', shade: '#065F46', note_bn: 'কম্পোজিটিং ও এফেক্টস', note_en: 'Compositing & FX' },
];

const EXTRA_FILTERS: { id: TrackFilter; bn: string; en: string }[] = [
  { id: 'All', bn: 'সব ২১টি ট্র্যাক', en: 'All 21 Tracks' },
  { id: 'Strategy', bn: 'আইডিয়া ও স্ট্র্যাটেজি', en: 'Strategy' },
  { id: 'Web & Design', bn: 'ওয়েব ও ডিজাইন', en: 'Web & Design' },
  { id: 'Growth & Ops', bn: 'গ্রোথ, SEO ও এথিক্স', en: 'Growth & Ethics' },
];

export function ContentCreationSection({
  lang,
  onOpenCategory,
  bookmarkedIds,
  onToggleBookmark,
}: ContentCreationSectionProps) {
  const [activeGroup, setActiveGroup] = useState<TrackFilter>('All');

  const visibleTracks = useMemo(() => {
    if (activeGroup === 'All') return AI_CONTENT_CREATION;
    return AI_CONTENT_CREATION.filter((item) => item.track_group === activeGroup);
  }, [activeGroup]);

  return (
    <div className="min-h-[82vh] pb-16">
      {/* Page Hero */}
      <section className="atlas-green-ambient atlas-grid-bg border-b border-emerald-900/10 dark:border-emerald-500/15 py-12 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold text-[#15803D] dark:text-emerald-400 inline-flex items-center gap-1.5">
                <Film className="w-3.5 h-3.5" />
                <span>
                  {lang === 'bn'
                    ? 'বিশেষায়িত ক্রিয়েটর ট্র্যাক · AI FOR CONTENT CREATION (২১টি বিভাগ)'
                    : 'Dedicated Creator Track · AI FOR CONTENT CREATION (21 Modules)'}
                </span>
              </p>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-[#053B2C] dark:text-white mt-1.5">
                {lang === 'bn'
                  ? 'কনটেন্ট তৈরির প্রতিটি ধাপে কৃত্রিম বুদ্ধিমত্তার ব্যবহার'
                  : 'Artificial Intelligence Across Every Stage of Content Creation'}
              </h1>
              <p className="text-sm sm:text-base text-emerald-950/75 dark:text-emerald-100/75 mt-2 leading-relaxed">
                {lang === 'bn'
                  ? 'টেক্সট, ইমেজ, ভয়েস, অডিও, মিউজিক, ভিডিও, 3D/CGI, অ্যানিমেশন এবং VFX—প্রতিটি মিডিয়া শাখাকে আলাদা করে সাজানো হয়েছে যাতে শিক্ষার্থীরা সহজেই শিখতে পারেন।'
                  : 'Text, Image, Voice, Audio, Music, Video, 3D & CGI, Animation, and VFX neatly organized into clear modules with real sample prompts.'}
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {EXTRA_FILTERS.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setActiveGroup(f.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                    activeGroup === f.id
                      ? 'bg-[#053B2C] dark:bg-emerald-500 text-white dark:text-[#04241A] border-[#053B2C] dark:border-emerald-400'
                      : 'bg-white dark:bg-[#091F18] border-emerald-900/15 dark:border-emerald-500/20 text-[#064E3B] dark:text-emerald-100 hover:border-[#16A34A]'
                  }`}
                >
                  {lang === 'bn' ? f.bn : f.en}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-8">
        {/* Visual 9-Pillar Media Filter */}
        <div className="mb-8 p-5 sm:p-6 rounded-2xl bg-[#F3FAF5] dark:bg-[#081F18] border border-emerald-900/12 dark:border-emerald-500/20">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
            <div className="flex items-center gap-2 text-xs font-bold text-[#053B2C] dark:text-emerald-100">
              <Layers className="w-4 h-4 text-[#16A34A]" />
              <span>
                {lang === 'bn'
                  ? '৯টি স্বতন্ত্র মিডিয়া শাখা (ক্লিক করে ফিল্টার করুন)'
                  : '9 Distinct Media Pillars (Click any pillar to filter)'}
              </span>
            </div>
            {activeGroup !== 'All' && (
              <button
                type="button"
                onClick={() => setActiveGroup('All')}
                className="text-xs font-bold text-[#15803D] dark:text-emerald-400 hover:underline self-start sm:self-auto cursor-pointer"
              >
                {lang === 'bn' ? 'সব ২১টি ট্র্যাক দেখুন' : 'Show all 21 tracks'}
              </button>
            )}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-9 gap-2.5">
            {MEDIA_PILLARS.map((pillar) => {
              const selected = activeGroup === pillar.group;
              return (
                <button
                  key={pillar.group}
                  type="button"
                  onClick={() => setActiveGroup(selected ? 'All' : pillar.group)}
                  className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                    selected
                      ? 'atlas-deep-green-card text-white border-emerald-400 shadow-md'
                      : 'bg-white dark:bg-[#0B231B] border-emerald-900/12 dark:border-emerald-500/20 hover:border-[#16A34A]'
                  }`}
                >
                  <div
                    className="w-6 h-1 rounded-full mb-2"
                    style={{ backgroundColor: selected ? '#A7F3D0' : pillar.shade }}
                  />
                  <p
                    className={`text-xs font-bold leading-snug ${
                      selected ? 'text-white' : 'text-[#053B2C] dark:text-white'
                    }`}
                  >
                    {lang === 'bn' ? pillar.label_bn : pillar.label_en}
                  </p>
                  <p
                    className={`text-[10px] mt-0.5 line-clamp-1 ${
                      selected
                        ? 'text-emerald-100/85'
                        : 'text-emerald-900/60 dark:text-emerald-200/65'
                    }`}
                  >
                    {lang === 'bn' ? pillar.note_bn : pillar.note_en}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* 21 Content Creation Track Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {visibleTracks.map((track, idx) => {
            const isSaved = bookmarkedIds.has(track.id);
            return (
              <motion.article
                key={track.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.26,
                  delay: Math.min(idx * 0.03, 0.25),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group rounded-2xl bg-white dark:bg-[#091F18] border border-emerald-900/12 dark:border-emerald-500/20 hover:border-[#16A34A] hover:shadow-md transition-all p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-emerald-100/80 dark:bg-emerald-900/50 text-[#065F46] dark:text-emerald-300 shrink-0">
                        <IconResolver name={track.icon} className="w-4.5 h-4.5" />
                      </div>
                      <span className="font-mono tabular-nums text-[11px] font-semibold text-emerald-800/65 dark:text-emerald-300/70">
                        {String(idx + 1).padStart(2, '0')} · {track.track_group || 'Creator'}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onToggleBookmark(track)}
                      aria-label={isSaved ? 'Remove bookmark' : 'Bookmark module'}
                      className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                        isSaved
                          ? 'text-[#16A34A] bg-emerald-50 dark:bg-emerald-900/40'
                          : 'text-emerald-800/45 hover:text-[#16A34A]'
                      }`}
                    >
                      <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenCategory(track)}
                    className="text-left w-full cursor-pointer"
                  >
                    <h3 className="text-base font-extrabold text-[#053B2C] dark:text-white group-hover:text-[#15803D] dark:group-hover:text-emerald-300 transition-colors">
                      {lang === 'bn' ? track.title_bn : track.title_en}
                    </h3>
                    <p className="text-xs text-emerald-900/60 dark:text-emerald-300/60 mt-0.5">
                      {lang === 'bn' ? track.title_en : track.title_bn}
                    </p>
                    <p className="text-xs sm:text-sm text-emerald-950/75 dark:text-emerald-100/75 mt-2 line-clamp-2 leading-relaxed">
                      {lang === 'bn' ? track.short_description.bn : track.short_description.en}
                    </p>
                  </button>

                  {track.sample_prompt && (
                    <div className="mt-3 p-3 rounded-xl bg-[#F4FBF6] dark:bg-[#0C251D] border border-emerald-900/10 dark:border-emerald-500/20">
                      <p className="text-[10px] font-bold text-[#15803D] dark:text-emerald-400 inline-flex items-center gap-1 mb-1">
                        <Sparkles className="w-3 h-3" />
                        <span>{lang === 'bn' ? 'নমুনা প্রম্পট' : 'Sample Prompt'}</span>
                      </p>
                      <p className="text-[11px] text-[#053B2C] dark:text-emerald-100 line-clamp-2 font-mono">
                        {lang === 'bn' ? track.sample_prompt.bn : track.sample_prompt.en}
                      </p>
                    </div>
                  )}
                </div>

                <div className="mt-4 pt-3 border-t border-emerald-900/10 dark:border-emerald-500/15 flex items-center justify-between gap-2 text-xs">
                  <span className="text-emerald-900/65 dark:text-emerald-200/65 truncate">
                    {track.tools.slice(0, 3).join(', ')}
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenCategory(track)}
                    className="shrink-0 inline-flex items-center gap-1 font-bold text-[#15803D] dark:text-emerald-400 hover:underline cursor-pointer"
                  >
                    <span>{lang === 'bn' ? 'গাইড দেখুন' : 'Open Guide'}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
