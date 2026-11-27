import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  Cpu,
  Globe,
  HelpCircle,
  Sparkles,
} from 'lucide-react';
import { AI_SYSTEMS_APPROACHES, getCategoryById } from '../data';
import type { AtlasCategory, Language } from '../data/types';
import { IconResolver } from './IconResolver';

interface AiOverviewSectionProps {
  lang: Language;
  onOpenCategory: (cat: AtlasCategory) => void;
}

interface ExpandableCardItem {
  id: string;
  title_bn: string;
  title_en: string;
  summary_bn: string;
  summary_en: string;
  detail_bn: string;
  detail_en: string;
}

const OVERVIEW_PILLARS: ExpandableCardItem[] = [
  {
    id: 'what-is-ai',
    title_bn: 'AI (কৃত্রিম বুদ্ধিমত্তা) কী?',
    title_en: 'What is Artificial Intelligence?',
    summary_bn:
      'কম্পিউটার সিস্টেমকে ডেটা থেকে শেখা, ভাষা ও ছবি বোঝা, যুক্তি বিশ্লেষণ এবং নতুন কিছু তৈরি করার সক্ষমতা দেওয়ার প্রযুক্তিই কৃত্রিম বুদ্ধিমত্তা।',
    summary_en:
      'Technology that enables computer systems to learn from data, interpret language and visuals, reason over patterns, and assist humans.',
    detail_bn:
      'সাধারণ সফটওয়্যারে প্রতিটি নিয়ম হাতে লিখে দিতে হয়। আধুনিক AI মডেল বিপুল উদাহরণ ও ডেটা বিশ্লেষণ করে নিজেই প্যাটার্ন শেখে—ফলে অনুবাদ, লেখালেখি, ছবি বোঝা, কোডিং ও গবেষণায় মানুষকে সহায়তা করে।',
    detail_en:
      'Unlike rule-based software, modern AI models learn statistical representations from examples—enabling translation, writing, image understanding, coding, and forecasting.',
  },
  {
    id: 'how-ai-works',
    title_bn: 'AI কীভাবে কাজ করে?',
    title_en: 'How Does AI Work?',
    summary_bn:
      'ডেটা সংগ্রহ → মডেল ট্রেনিং → প্যাটার্ন শেখা → মানুষের নির্দেশনা (Prompt/Input) অনুযায়ী ফলাফল ও উত্তর তৈরি।',
    summary_en:
      'Data collection → Model training → Pattern learning → Generating answers or creations from human prompts.',
    detail_bn:
      'প্রথমে বিপুল টেক্সট, ছবি বা অডিও দিয়ে নিউরাল নেটওয়ার্ক ট্রেনিং নেয়। ব্যবহারের সময় (Inference) আপনি যা জানতে চান তা বিশ্লেষণ করে সবচেয়ে প্রাসঙ্গিক উত্তর বা কনটেন্ট তৈরি করে।',
    detail_en:
      'During training, neural networks adjust billions of weights across examples. At inference time, the model uses your prompt to generate helpful responses or media.',
  },
  {
    id: 'why-important',
    title_bn: 'শিক্ষার্থীদের জন্য AI কেন গুরুত্বপূর্ণ?',
    title_en: 'Why AI Matters for Students',
    summary_bn:
      'ব্যক্তিগতকৃত শেখা, জটিল বিষয় সহজ বাংলায় বোঝা, গবেষণার গতি বাড়ানো এবং সৃজনশীল প্রজেক্ট দ্রুত বানানোর জন্য।',
    summary_en:
      'Personalized tutoring, clear explanations, faster literature synthesis, and rapid creative prototyping.',
    detail_bn:
      'সঠিক AI ওয়ার্কফ্লো ব্যবহার করে একজন শিক্ষার্থী কঠিন গণিত বা বিজ্ঞানের বিষয় নিজের গতিতে বুঝতে পারেন এবং নিজের আইডিয়াকে বাস্তব প্রজেক্টে রূপ দিতে পারেন।',
    detail_en:
      'Used thoughtfully, AI helps every learner understand hard concepts at their own pace and bring original projects to life faster.',
  },
  {
    id: 'global-impact',
    title_bn: 'বিশ্বজুড়ে প্রভাব ও দায়িত্বশীল ব্যবহার',
    title_en: 'Global Impact & Responsibility',
    summary_bn:
      'স্বাস্থ্য, শিক্ষা, কৃষি, বিজ্ঞান ও মিডিয়া—প্রতিটি খাতেই AI মানুষের সহকারী (Co-pilot) হিসেবে যুক্ত হচ্ছে।',
    summary_en:
      'Across healthcare, education, agriculture, science, and media, AI acts as a human-led digital co-pilot.',
    detail_bn:
      'AI-এর তথ্য সবসময় যাচাই করে নেওয়া উচিত—বিশেষত পড়াশোনা, চিকিৎসা ও আইনি বিষয়ে মানুষের সমালোচনামূলক চিন্তাই চূড়ান্ত।',
    detail_en:
      'Critical thinking and source verification remain essential—AI augments human capability rather than replacing human accountability.',
  },
];

const BENEFITS_LIST: ExpandableCardItem[] = [
  {
    id: 'ben-speed',
    title_bn: 'কাজের গতি ও উৎপাদনশীলতা বৃদ্ধি',
    title_en: 'Faster Execution & Productivity',
    summary_bn: 'প্রাথমিক খসড়া, সারসংক্ষেপ, ডেটা বিশ্লেষণ ও ফরম্যাটিং দ্রুত সম্পন্ন করা যায়।',
    summary_en: 'Accelerates drafting, summarization, structured analysis, and formatting.',
    detail_bn: 'মানুষের মূল সিদ্ধান্ত ঠিক রেখে পুনরাবৃত্তিমূলক প্রস্তুতির সময় অনেক কমিয়ে আনে।',
    detail_en: 'Reduces routine preparation time so people can focus on strategy and original judgment.',
  },
  {
    id: 'ben-education',
    title_bn: 'শিক্ষা ও ব্যক্তিগতকৃত শেখা',
    title_en: 'Personalized Learning & Accessibility',
    summary_bn: 'শিক্ষার্থীর বোঝার গতি অনুযায়ী সহজ ব্যাখ্যা, অনুশীলন ও অনুবাদ পাওয়া যায়।',
    summary_en: 'Adapts explanations, practice exercises, and translations to each learner’s pace.',
    detail_bn: 'মাতৃভাষায় জটিল প্রযুক্তি বা বিজ্ঞান বুঝতে AI বড় ভূমিকা রাখে।',
    detail_en: 'Bridges language barriers and supports tailored study plans and accessibility.',
  },
  {
    id: 'ben-research',
    title_bn: 'গবেষণা ও উদ্ভাবনে গতি',
    title_en: 'Accelerated Research & Discovery',
    summary_bn: 'জটিল সায়েন্টিফিক পেপার, প্রোটিন মডেলিং ও ম্যাটেরিয়াল গবেষণায় সহায়তা করে।',
    summary_en: 'Supports literature synthesis, molecular modeling, and materials exploration.',
    detail_bn: 'বিজ্ঞানীরা বিশাল ডেটাসেট থেকে সম্ভাব্য প্যাটার্ন দ্রুত চিহ্নিত করতে পারেন।',
    detail_en: 'Helps researchers prioritize candidate hypotheses before lab validation.',
  },
  {
    id: 'ben-creativity',
    title_bn: 'সৃজনশীলতা ও নতুন কনটেন্ট তৈরির সুযোগ',
    title_en: 'Expanded Creative Expression',
    summary_bn: 'আইডিয়া, ভিজ্যুয়াল কনসেপ্ট, অডিও, অ্যানিমেশন ও প্রোটোটাইপ দ্রুত পরীক্ষা করা যায়।',
    summary_en: 'Enables rapid prototyping of stories, visuals, audio, animation, and designs.',
    detail_bn: 'স্বতন্ত্র ক্রিয়েটর বা শিক্ষার্থী অল্প খরচেই তাদের কল্পনাকে ভিজ্যুয়ালে রূপ দিতে পারেন।',
    detail_en: 'Empowers independent creators to explore multiple visual directions quickly.',
  },
];

const RISKS_LIST: ExpandableCardItem[] = [
  {
    id: 'risk-accuracy',
    title_bn: 'ভুল তথ্য ও হ্যালুসিনেশন',
    title_en: 'Hallucinations & Factual Errors',
    summary_bn: 'AI আত্মবিশ্বাসের সাথে ভুল তথ্য বা কাল্পনিক রেফারেন্স তৈরি করতে পারে।',
    summary_en: 'Models can generate plausible-sounding but incorrect facts or citations.',
    detail_bn: 'গুরুত্বপূর্ণ তথ্য, তারিখ, আইন, চিকিৎসা বা একাডেমিক রেফারেন্স সর্বদা মূল উৎস থেকে যাচাই করুন।',
    detail_en: 'Always verify factual claims and citations against primary authoritative sources.',
  },
  {
    id: 'risk-privacy',
    title_bn: 'গোপনীয়তা ও ব্যক্তিগত ডেটা ঝুঁকি',
    title_en: 'Privacy & Sensitive Data Exposure',
    summary_bn: 'ব্যক্তিগত, আর্থিক বা গোপন তথ্য পাবলিক AI টুলে দিলে ঝুঁকি তৈরি হয়।',
    summary_en: 'Sharing personal, financial, or confidential records in public tools risks leakage.',
    detail_bn: 'পাবলিক AI টুলে পাসওয়ার্ড, জাতীয় পরিচয়পত্র বা গোপন নথি দেওয়া থেকে বিরত থাকুন।',
    detail_en: 'Never paste passwords, personal IDs, or private records into public prompts.',
  },
  {
    id: 'risk-deepfake',
    title_bn: 'ডিপফেক ও কপিরাইট সতর্কতা',
    title_en: 'Deepfakes & Copyright',
    summary_bn: 'অন্যের অনুমতি ছাড়া কণ্ঠ/ছবি ক্লোন করা বা কপিরাইটযুক্ত কাজ নকল করা অনৈতিক।',
    summary_en: 'Cloning likenesses without consent or infringing copyrighted work is harmful and unethical.',
    detail_bn: 'বাণিজ্যিক কাজে ব্যবহৃত ছবি/মিউজিকের লাইসেন্স যাচাই করুন এবং মিডিয়া সাক্ষরতা চর্চা করুন।',
    detail_en: 'Check commercial licensing terms and verify synthetic media sources.',
  },
  {
    id: 'risk-reliance',
    title_bn: 'অতিরিক্ত নির্ভরতা এড়ানো',
    title_en: 'Avoiding Over-Reliance',
    summary_bn: 'নিজের চিন্তা ও অনুশীলন বাদ দিয়ে সবকিছু AI-কে দিয়ে করালে নিজস্ব দক্ষতা কমে।',
    summary_en: 'Delegating all thinking to AI weakens personal mastery and critical reasoning.',
    detail_bn: 'AI-কে সর্বদা শিক্ষক বা সহকারী (Co-pilot) হিসেবে ব্যবহার করুন—নিজে শিখুন ও যাচাই করুন।',
    detail_en: 'Treat AI as a tutor and co-pilot—keep learning and final judgment in your own hands.',
  },
];

export function AiOverviewSection({ lang, onOpenCategory }: AiOverviewSectionProps) {
  const [expandedCards, setExpandedCards] = useState<Record<string, boolean>>({});
  const [selectedSystemId, setSelectedSystemId] = useState<string>(AI_SYSTEMS_APPROACHES[0].id);

  const toggleCard = (id: string) => {
    setExpandedCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const activeSystem =
    AI_SYSTEMS_APPROACHES.find((s) => s.id === selectedSystemId) || AI_SYSTEMS_APPROACHES[0];

  return (
    <section id="ai-overview" className="py-10 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-14">
        {/* 1. AI OVERVIEW */}
        <div>
          <div className="max-w-3xl mb-6">
            <p className="text-xs font-semibold text-[#15803D] dark:text-emerald-400">
              {lang === 'bn'
                ? 'মৌলিক পরিচিতি · AI-এর ভিত্তি ও বৈশ্বিক প্রেক্ষাপট'
                : 'Foundations · Understanding Artificial Intelligence'}
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#053B2C] dark:text-white mt-1">
              {lang === 'bn'
                ? 'কৃত্রিম বুদ্ধিমত্তা: মূল ধারণা, উপকারিতা ও সতর্কতা'
                : 'Artificial Intelligence: Core Concepts, Benefits & Risks'}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {OVERVIEW_PILLARS.map((item, idx) => {
              const isOpen = Boolean(expandedCards[item.id]);
              const Icon = idx === 0 ? HelpCircle : idx === 1 ? Cpu : idx === 2 ? Sparkles : Globe;
              return (
                <article
                  key={item.id}
                  className="p-5 rounded-2xl bg-white dark:bg-[#091F18] border border-emerald-900/12 dark:border-emerald-500/20 flex flex-col justify-between shadow-2xs"
                >
                  <div>
                    <Icon className="w-5 h-5 text-[#16A34A] dark:text-emerald-400 mb-3" />
                    <h3 className="text-base font-extrabold text-[#053B2C] dark:text-white">
                      {lang === 'bn' ? item.title_bn : item.title_en}
                    </h3>
                    <p className="text-sm text-emerald-950/75 dark:text-emerald-100/75 mt-2 leading-relaxed">
                      {lang === 'bn' ? item.summary_bn : item.summary_en}
                    </p>
                    {isOpen && (
                      <p className="text-xs text-emerald-950/75 dark:text-emerald-200/80 mt-3 pt-3 border-t border-emerald-900/10 dark:border-emerald-500/20 leading-relaxed">
                        {lang === 'bn' ? item.detail_bn : item.detail_en}
                      </p>
                    )}
                  </div>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleCard(item.id)}
                    className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#15803D] dark:text-emerald-400 hover:underline self-start cursor-pointer"
                  >
                    <span>
                      {isOpen
                        ? lang === 'bn'
                          ? 'সংক্ষেপে দেখুন'
                          : 'Show less'
                        : lang === 'bn'
                        ? 'আরও জানুন'
                        : 'Learn more'}
                    </span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                    />
                  </button>
                </article>
              );
            })}
          </div>
        </div>

        {/* 2. BENEFITS VS RISKS */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl bg-white dark:bg-[#091F18] border border-emerald-900/12 dark:border-emerald-500/20">
            <div className="flex items-center gap-2.5 mb-4">
              <CheckCircle2 className="w-5 h-5 text-[#16A34A] shrink-0" />
              <div>
                <h3 className="text-lg font-extrabold text-[#053B2C] dark:text-white">
                  {lang === 'bn' ? 'AI-এর প্রধান উপকারিতা' : 'Key Benefits of AI'}
                </h3>
                <p className="text-xs text-emerald-900/60 dark:text-emerald-200/65">
                  {lang === 'bn'
                    ? 'সঠিক ব্যবহারে মানুষ ও শিক্ষার্থীদের যেসব সুবিধা তৈরি হয়'
                    : 'How responsible AI empowers students and professionals'}
                </p>
              </div>
            </div>

            <div className="divide-y divide-emerald-900/10 dark:divide-emerald-500/15">
              {BENEFITS_LIST.map((item) => {
                const isOpen = Boolean(expandedCards[item.id]);
                return (
                  <div key={item.id} className="py-3 first:pt-1 last:pb-0">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => toggleCard(item.id)}
                      className="w-full flex items-start justify-between gap-3 text-left group cursor-pointer"
                    >
                      <div>
                        <p className="text-sm font-bold text-[#053B2C] dark:text-white group-hover:text-[#16A34A] transition-colors">
                          {lang === 'bn' ? item.title_bn : item.title_en}
                        </p>
                        <p className="text-xs text-emerald-950/70 dark:text-emerald-100/70 mt-0.5">
                          {lang === 'bn' ? item.summary_bn : item.summary_en}
                        </p>
                      </div>
                      <span className="shrink-0 text-[11px] font-bold text-[#15803D] dark:text-emerald-400 inline-flex items-center gap-0.5 mt-0.5">
                        {lang === 'bn' ? (isOpen ? 'কম' : 'আরও') : isOpen ? 'Less' : 'More'}
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </span>
                    </button>
                    {isOpen && (
                      <p className="mt-2 text-xs text-emerald-950/80 dark:text-emerald-100/80 leading-relaxed bg-[#F4FBF6] dark:bg-[#0C251D] p-3 rounded-xl">
                        {lang === 'bn' ? item.detail_bn : item.detail_en}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-white dark:bg-[#091F18] border border-emerald-900/12 dark:border-emerald-500/20">
            <div className="flex items-center gap-2.5 mb-4">
              <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0" />
              <div>
                <h3 className="text-lg font-extrabold text-[#053B2C] dark:text-white">
                  {lang === 'bn' ? 'AI-এর সীমাবদ্ধতা ও ঝুঁকি' : 'Limitations, Ethics & Risks'}
                </h3>
                <p className="text-xs text-emerald-900/60 dark:text-emerald-200/65">
                  {lang === 'bn'
                    ? 'নিরাপদ ও দায়িত্বশীল ব্যবহারের জন্য যেসব বিষয়ে সতর্ক থাকা জরুরি'
                    : 'Critical guardrails every learner and builder should understand'}
                </p>
              </div>
            </div>

            <div className="divide-y divide-emerald-900/10 dark:divide-emerald-500/15">
              {RISKS_LIST.map((item) => {
                const isOpen = Boolean(expandedCards[item.id]);
                return (
                  <div key={item.id} className="py-3 first:pt-1 last:pb-0">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => toggleCard(item.id)}
                      className="w-full flex items-start justify-between gap-3 text-left group cursor-pointer"
                    >
                      <div>
                        <p className="text-sm font-bold text-[#053B2C] dark:text-white group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                          {lang === 'bn' ? item.title_bn : item.title_en}
                        </p>
                        <p className="text-xs text-emerald-950/70 dark:text-emerald-100/70 mt-0.5">
                          {lang === 'bn' ? item.summary_bn : item.summary_en}
                        </p>
                      </div>
                      <span className="shrink-0 text-[11px] font-bold text-amber-700 dark:text-amber-400 inline-flex items-center gap-0.5 mt-0.5">
                        {lang === 'bn' ? (isOpen ? 'কম' : 'আরও') : isOpen ? 'Less' : 'More'}
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </span>
                    </button>
                    {isOpen && (
                      <p className="mt-2 text-xs text-amber-950/85 dark:text-amber-100/85 leading-relaxed bg-amber-50/70 dark:bg-amber-950/30 p-3 rounded-xl">
                        {lang === 'bn' ? item.detail_bn : item.detail_en}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* 3. AI SYSTEMS & APPROACHES */}
        <div id="ai-systems">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-xs font-semibold text-[#15803D] dark:text-emerald-400">
                {lang === 'bn'
                  ? 'স্বতন্ত্র প্রযুক্তিগত কাঠামো · AI Systems & Approaches (১০টি মূল ধারা)'
                  : 'Distinct Technical Layer · 10 Core AI Systems & Approaches'}
              </p>
              <h3 className="text-2xl font-extrabold text-[#053B2C] dark:text-white mt-1">
                {lang === 'bn'
                  ? 'AI সিস্টেম ও প্রযুক্তিগত পদ্ধতি (কীভাবে AI তৈরি হয়)'
                  : 'AI Systems & Approaches (How AI Works Under the Hood)'}
              </h3>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
              {AI_SYSTEMS_APPROACHES.map((sys, idx) => {
                const active = sys.id === activeSystem.id;
                return (
                  <button
                    key={sys.id}
                    type="button"
                    onClick={() => setSelectedSystemId(sys.id)}
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-left flex items-center justify-between gap-3 transition-all cursor-pointer ${
                      active
                        ? 'bg-emerald-100/80 dark:bg-emerald-900/50 border-[#16A34A] text-[#053B2C] dark:text-white'
                        : 'bg-white dark:bg-[#091F18] border-emerald-900/12 dark:border-emerald-500/20 text-[#064E3B] dark:text-emerald-100 hover:border-[#16A34A]'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="font-mono tabular-nums text-[11px] font-bold text-[#16A34A] w-5">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <IconResolver
                        name={sys.icon}
                        className="w-4 h-4 shrink-0 text-[#065F46] dark:text-emerald-300"
                      />
                      <span className="text-xs sm:text-sm font-bold truncate">
                        {lang === 'bn' ? sys.title_bn : sys.title_en}
                      </span>
                    </div>
                    <span className="text-[11px] text-emerald-900/55 dark:text-emerald-300/60 shrink-0 hidden sm:inline">
                      {lang === 'bn' ? sys.title_en : ''}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSystem.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#091F18] border border-emerald-900/12 dark:border-emerald-500/20 flex flex-col justify-between h-full shadow-xs"
                >
                  <div className="space-y-5">
                    <div className="flex items-start gap-3">
                      <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 bg-emerald-100 dark:bg-emerald-900/60 text-[#065F46] dark:text-emerald-300">
                        <IconResolver name={activeSystem.icon} className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-xl font-extrabold text-[#053B2C] dark:text-white">
                          {lang === 'bn' ? activeSystem.title_bn : activeSystem.title_en}
                        </h4>
                        <p className="text-xs font-medium text-emerald-900/60 dark:text-emerald-300/65 mt-0.5">
                          {lang === 'bn' ? activeSystem.title_en : activeSystem.title_bn}
                        </p>
                      </div>
                    </div>

                    <p className="text-sm text-emerald-950/80 dark:text-emerald-100/80 leading-relaxed">
                      {lang === 'bn' ? activeSystem.summary.bn : activeSystem.summary.en}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="p-4 rounded-xl bg-[#F4FBF6] dark:bg-[#0B231B] border border-emerald-900/10 dark:border-emerald-500/20">
                        <p className="text-xs font-bold text-[#15803D] dark:text-emerald-400 mb-1.5">
                          {lang === 'bn' ? 'কীভাবে কাজ করে' : 'How It Works'}
                        </p>
                        <p className="text-xs text-emerald-950/80 dark:text-emerald-100/80 leading-relaxed">
                          {lang === 'bn'
                            ? activeSystem.how_it_works.bn
                            : activeSystem.how_it_works.en}
                        </p>
                      </div>
                      <div className="p-4 rounded-xl bg-[#F4FBF6] dark:bg-[#0B231B] border border-emerald-900/10 dark:border-emerald-500/20">
                        <p className="text-xs font-bold text-[#065F46] dark:text-emerald-300 mb-1.5">
                          {lang === 'bn' ? 'অন্যদের সাথে মূল পার্থক্য' : 'Key Distinction'}
                        </p>
                        <p className="text-xs text-emerald-950/80 dark:text-emerald-100/80 leading-relaxed">
                          {lang === 'bn'
                            ? activeSystem.key_difference.bn
                            : activeSystem.key_difference.en}
                        </p>
                      </div>
                    </div>

                    <div>
                      <p className="text-xs font-bold text-emerald-900/65 dark:text-emerald-300/70 mb-2">
                        {lang === 'bn' ? 'বাস্তব উদাহরণ' : 'Real-World Examples'}
                      </p>
                      <ul className="space-y-1.5">
                        {activeSystem.examples.map((ex, i) => (
                          <li
                            key={i}
                            className="text-xs sm:text-sm text-emerald-950/80 dark:text-emerald-100/80 flex items-start gap-2"
                          >
                            <span className="text-[#16A34A] mt-0.5">•</span>
                            <span>{lang === 'bn' ? ex.bn : ex.en}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-emerald-900/10 dark:border-emerald-500/20">
                    <p className="text-xs font-semibold text-emerald-900/65 dark:text-emerald-300/70 mb-2">
                      {lang === 'bn' ? 'সম্পর্কিত AI সক্ষমতা বিভাগ' : 'Connected AI Capabilities'}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {activeSystem.related_capability_ids.map((id) => {
                        const cat = getCategoryById(id);
                        if (!cat) return null;
                        return (
                          <button
                            key={id}
                            type="button"
                            onClick={() => onOpenCategory(cat)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#F3FAF5] dark:bg-[#0B231B] border border-emerald-900/12 dark:border-emerald-500/20 text-[#053B2C] dark:text-emerald-100 hover:border-[#16A34A] transition-colors cursor-pointer"
                          >
                            <span>{lang === 'bn' ? cat.title_bn : cat.title_en}</span>
                            <ArrowUpRight className="w-3 h-3 text-[#16A34A]" />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
