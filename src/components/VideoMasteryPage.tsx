import { useState } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  FileText,
  Lightbulb,
  Sparkles,
  Wand2,
} from 'lucide-react';
import { AI_VIDEO_PIPELINE_STEPS, AI_VIDEO_STYLES } from '../data/videoCourseData';
import { FACELESS_YT_STEPS } from '../data/studioExpansionData';
import type { Language } from '../data/types';
import { ToolLogoBadge } from './ToolLogoBadge';

interface VideoMasteryPageProps {
  lang: Language;
  onOpenLibrary: () => void;
}

export function VideoMasteryPage({ lang, onOpenLibrary }: VideoMasteryPageProps) {
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (id: string, text: string) => {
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
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const activeStep = AI_VIDEO_PIPELINE_STEPS[activeStepIdx] ?? AI_VIDEO_PIPELINE_STEPS[0];

  return (
    <div className="min-h-[82vh] pb-16">
      {/* Obsidian Brand Video Studio Header */}
      <section className="studio-brand-hero border-b border-white/10 py-11 sm:py-14 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-5">
          <div className="max-w-3xl space-y-2.5">
            <p className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-amber-400">
              <FileText className="w-3.5 h-3.5" />
              <span>
                {lang === 'bn'
                  ? '৮ ধাপের PDF গাইড সিরিজ'
                  : '8-Step AI PDF Guide Series'}
              </span>
            </p>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-white leading-tight">
              {lang === 'bn'
                ? 'শুরু থেকে সম্পূর্ণ AI কনটেন্ট বানানোর ৮ ধাপের PDF গাইড সিরিজ'
                : '8-Step Written & PDF Guide Series: Idea to Finished AI Content'}
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              {lang === 'bn'
                ? 'ChatGPT আইডিয়া → NotebookLM রিসার্চ → Claude স্ক্রিপ্ট → ElevenLabs ভয়েস → Imagen/Midjourney ফ্রেম → Google Flow (ফ্রি Omni 1.2 Flash) ও Higgsfield ভিডিও → Claude MCP + Suno সাউন্ড → Premiere/CapCut এডিটিং।'
                : 'Master every stage: ChatGPT Ideation, NotebookLM Research, Claude Scripts, ElevenLabs Voiceover, Keyframes, Google Flow & Higgsfield, Claude MCP + Suno Audio, and Editing.'}
            </p>
          </div>

          {/* 8-Step Interactive Progress Tabs */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2 pt-2">
            {AI_VIDEO_PIPELINE_STEPS.map((step, idx) => {
              const isActive = idx === activeStepIdx;
              const shortLabels = [
                'ChatGPT',
                'NotebookLM',
                'Claude AI',
                'ElevenLabs',
                'Imagen / MJ',
                'Flow + Higgsfield',
                'MCP + Suno',
                'Premiere / CapCut',
              ];
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => setActiveStepIdx(idx)}
                  className={`p-3 rounded-2xl text-left border transition-all cursor-pointer ${
                    isActive
                      ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-md'
                      : 'bg-[#0D1216] text-slate-200 border-white/15 hover:border-amber-400/50'
                  }`}
                >
                  <div className="text-[11px] font-extrabold font-mono tabular-nums opacity-85">
                    {lang === 'bn' ? `ধাপ ${step.stepNumber}` : `Step ${step.stepNumber}`}
                  </div>
                  <div className="text-xs font-extrabold mt-1 truncate">
                    {shortLabels[idx] ?? step.primaryTool.name}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ACTIVE STEP DEEP-DIVE CARD */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-8">
        <div className="rounded-3xl bg-white dark:bg-[#0D1216] border border-stone-200 dark:border-white/10 shadow-xl overflow-hidden">
          <div
            className={`p-6 sm:p-8 bg-gradient-to-r ${activeStep.gradientClass} text-white flex flex-col md:flex-row md:items-center justify-between gap-5 border-b border-white/10`}
          >
            <div className="flex items-start gap-4">
              <ToolLogoBadge
                name={activeStep.primaryTool.name}
                domain={activeStep.primaryTool.domain}
                brandColor={activeStep.colorHex}
                size="lg"
              />
              <div>
                <p className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
                  {lang === 'bn' ? activeStep.phase_bn : activeStep.phase_en}
                </p>
                <h2 className="text-2xl sm:text-3xl font-extrabold mt-1 leading-snug">
                  {lang === 'bn' ? activeStep.title_bn : activeStep.title_en}
                </h2>
                <p className="text-xs sm:text-sm font-bold text-slate-200 mt-1">
                  {activeStep.primaryTool.name} —{' '}
                  {lang === 'bn'
                    ? activeStep.primaryTool.badge_bn
                    : activeStep.primaryTool.badge_en}
                </p>
              </div>
            </div>

            <a
              href={activeStep.primaryTool.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-sm shadow-sm transition-colors shrink-0"
            >
              <span>{lang === 'bn' ? 'সরাসরি Visit করুন' : 'Open Tool'}</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>

          <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-7">
            <div className="lg:col-span-7 space-y-5">
              <div>
                <h3 className="text-sm font-extrabold uppercase tracking-wide text-teal-700 dark:text-teal-400">
                  {lang === 'bn' ? 'কেন এই ধাপে এই টুলটি সেরা?' : 'Why This Tool Wins Here'}
                </h3>
                <p className="mt-2 text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed">
                  {lang === 'bn' ? activeStep.whyBest.bn : activeStep.whyBest.en}
                </p>
              </div>

              <div className="space-y-2.5">
                <h3 className="text-sm font-extrabold uppercase tracking-wide text-teal-700 dark:text-teal-400">
                  {lang === 'bn' ? 'ধাপে ধাপে করণীয়' : 'Action Checklist'}
                </h3>
                {activeStep.howToUseSteps.map((s, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-2.5 p-3.5 rounded-xl bg-[#F7F7F4] dark:bg-white/5 border border-stone-200 dark:border-white/10"
                  >
                    <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5 text-amber-600 dark:text-amber-400" />
                    <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                      {lang === 'bn' ? s.bn : s.en}
                    </p>
                  </div>
                ))}
              </div>

              <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/35 border border-amber-200 dark:border-amber-500/30 flex items-start gap-3">
                <Lightbulb className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-extrabold text-amber-800 dark:text-amber-300">
                    {lang === 'bn' ? 'প্রো টিপস' : 'Pro Tip'}
                  </p>
                  <p className="text-xs sm:text-sm text-amber-950/90 dark:text-amber-100/90 mt-0.5 leading-relaxed">
                    {lang === 'bn' ? activeStep.proTip.bn : activeStep.proTip.en}
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-5">
              {/* Ready Prompt Box */}
              <div className="rounded-2xl overflow-hidden bg-[#070A0D] text-slate-100 border border-white/10">
                <div className="px-4 py-3 bg-[#0D1216] border-b border-white/10 flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-amber-400 flex items-center gap-1.5">
                    <Wand2 className="w-3.5 h-3.5" />
                    {lang === 'bn' ? 'রেডিমেড স্যাম্পল প্রম্পট' : 'Copy-Ready Sample Prompt'}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy(activeStep.id, activeStep.samplePrompt)}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold bg-white/10 hover:bg-white/20 text-white cursor-pointer"
                  >
                    {copiedId === activeStep.id ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-teal-400" />
                        <span className="text-teal-300">
                          {lang === 'bn' ? 'কপি হয়েছে!' : 'Copied!'}
                        </span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>{lang === 'bn' ? 'কপি করুন' : 'Copy'}</span>
                      </>
                    )}
                  </button>
                </div>
                <pre className="p-4 text-xs sm:text-sm font-mono whitespace-pre-wrap leading-relaxed text-slate-100">
                  {activeStep.samplePrompt}
                </pre>
              </div>

              {/* Alternative & Companion Tools */}
              <div className="space-y-2.5">
                <h3 className="text-xs font-extrabold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  {lang === 'bn' ? 'এই ধাপের আরও সেরা টুলস (Visit লিংকসহ)' : 'More Top Tools for This Step'}
                </h3>
                <div className="space-y-2">
                  {activeStep.alternativeTools.map((alt) => (
                    <a
                      key={alt.name}
                      href={alt.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-3 p-3 rounded-xl bg-[#F7F7F4] dark:bg-white/5 border border-stone-200 dark:border-white/10 hover:border-amber-500/50 transition-colors"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-slate-950 dark:text-white truncate">
                          {alt.name}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {lang === 'bn' ? alt.note_bn : alt.note_en}
                        </p>
                      </div>
                      <ExternalLink className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
                    </a>
                  ))}
                </div>
              </div>

              {/* Next / Previous Step Controls */}
              <div className="flex items-center justify-between gap-2 pt-2">
                <button
                  type="button"
                  disabled={activeStepIdx === 0}
                  onClick={() => setActiveStepIdx((i) => Math.max(0, i - 1))}
                  className="px-4 py-2 rounded-xl text-xs font-bold border border-stone-300 dark:border-white/15 text-slate-700 dark:text-slate-200 disabled:opacity-40 cursor-pointer"
                >
                  {lang === 'bn' ? '← আগের ধাপ' : '← Prev Step'}
                </button>
                <button
                  type="button"
                  disabled={activeStepIdx === AI_VIDEO_PIPELINE_STEPS.length - 1}
                  onClick={() =>
                    setActiveStepIdx((i) => Math.min(AI_VIDEO_PIPELINE_STEPS.length - 1, i + 1))
                  }
                  className="px-4 py-2 rounded-xl text-xs font-extrabold bg-amber-500 text-slate-950 disabled:opacity-40 cursor-pointer"
                >
                  {lang === 'bn' ? 'পরের ধাপ →' : 'Next Step →'}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* STEP 2: 6-STEP FACELESS YOUTUBE AUTOMATION COURSE (SECOND COURSE — DIRECTLY BELOW 8-STEP COURSE) */}
        <section
          id="faceless-youtube-course"
          className="mt-14 rounded-3xl bg-white dark:bg-[#0D1216] border border-stone-200 dark:border-white/10 overflow-hidden shadow-sm"
        >
          <div className="p-6 sm:p-8 bg-[#070A0D] text-white border-b border-white/10 space-y-2.5">
            <p className="text-xs font-extrabold uppercase tracking-wider text-amber-400">
              {lang === 'bn'
                ? '২য় সিরিজ · ৬ ধাপের লেখা ও প্রম্পট গাইড'
                : 'Guide Series #2 · 6-Step Written & Prompt Blueprint'}
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
              ফেসলেস YouTube Automation — PDF গাইড সিরিজ
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-3xl">
              ক্যামেরায় আসতে হয় না — লেখা গাইড ও রেডি প্রম্পট ব্যবহার করে AI স্ক্রিপ্ট, ভয়েস ও পুরো চ্যানেল ওয়ার্কফ্লো সাজাও।
            </p>
          </div>

          <div className="p-5 sm:p-8 grid grid-cols-1 md:grid-cols-2 gap-5">
            {FACELESS_YT_STEPS.map((fStep) => (
              <article
                key={fStep.id}
                className="rounded-2xl bg-[#F7F7F4] dark:bg-[#070A0D] border border-stone-200 dark:border-white/10 p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="w-8 h-8 rounded-xl bg-amber-500 text-slate-950 font-extrabold text-xs font-mono tabular-nums flex items-center justify-center shrink-0">
                        {fStep.stepNumber}
                      </span>
                      <span className="text-xs font-extrabold text-teal-700 dark:text-teal-400">
                        ধাপ {fStep.stepNumber} · {lang === 'bn' ? fStep.duration_bn : fStep.duration_en}
                      </span>
                    </div>
                    <a
                      href={fStep.toolUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-extrabold text-amber-700 dark:text-amber-400 hover:underline"
                    >
                      <span>{fStep.toolName}</span>
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                    </a>
                  </div>

                  <h3 className="text-lg font-extrabold text-slate-950 dark:text-white leading-snug">
                    {lang === 'bn' ? fStep.title_bn : fStep.title_en}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {lang === 'bn' ? fStep.action_bn : fStep.action_en}
                  </p>
                </div>

                <div className="rounded-xl bg-[#0D1216] text-slate-100 overflow-hidden border border-white/10">
                  <div className="px-3.5 py-2 bg-black/40 border-b border-white/10 flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold text-amber-400">
                      রেডি প্রম্পট / গাইড
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopy(fStep.id, fStep.readyPrompt)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-bold bg-white/10 hover:bg-white/20 text-white cursor-pointer"
                    >
                      {copiedId === fStep.id ? (
                        <>
                          <Check className="w-3 h-3 text-teal-400" />
                          <span>কপি হয়েছে!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span>কপি</span>
                        </>
                      )}
                    </button>
                  </div>
                  <p className="p-3.5 text-xs font-mono whitespace-pre-wrap leading-relaxed text-slate-200">
                    {fStep.readyPrompt}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 6 AI VIDEO GENERATION STYLES */}
        <div className="mt-14 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-teal-700 dark:text-teal-400">
                {lang === 'bn'
                  ? '৬টি জনপ্রিয় AI ভিডিও স্টাইল ও রেডিমেড প্রম্পট'
                  : '6 Viral AI Video Generation Styles & Prompts'}
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 dark:text-white mt-1">
                {lang === 'bn'
                  ? 'যেকোনো ধরনের AI ভিডিও বানানোর সম্পূর্ণ প্লেবুক'
                  : 'Playbooks for Every High-Performing AI Video Style'}
              </h2>
            </div>
            <button
              type="button"
              onClick={onOpenLibrary}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs sm:text-sm font-extrabold shadow-sm cursor-pointer self-start sm:self-auto"
            >
              <Sparkles className="w-4 h-4" />
              <span>{lang === 'bn' ? 'প্রম্পট লাইব্রেরি দেখুন' : 'Browse Prompt Library'}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {AI_VIDEO_STYLES.map((style) => (
              <article
                key={style.id}
                className="rounded-3xl bg-white dark:bg-[#0D1216] border border-stone-200 dark:border-white/10 overflow-hidden shadow-sm hover:shadow-xl transition-all flex flex-col justify-between"
              >
                <div>
                  <div className={`p-5 bg-gradient-to-r ${style.gradientClass} text-white border-b border-white/10`}>
                    <span className="text-[11px] font-bold bg-amber-500/20 border border-amber-400/30 text-amber-300 px-2.5 py-1 rounded-lg">
                      {lang === 'bn' ? style.difficulty_bn : style.difficulty_en}
                    </span>
                    <h3 className="text-lg sm:text-xl font-extrabold mt-2">
                      {lang === 'bn' ? style.title_bn : style.title_en}
                    </h3>
                    <p className="text-xs text-slate-300 mt-0.5">
                      {lang === 'bn' ? style.bestFor_bn : style.bestFor_en}
                    </p>
                  </div>

                  <div className="p-5 space-y-4">
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {lang === 'bn' ? style.howItWorks.bn : style.howItWorks.en}
                    </p>
                    <div className="p-3 rounded-xl bg-[#F7F7F4] dark:bg-white/5 border border-stone-200 dark:border-white/10 text-xs text-slate-700 dark:text-slate-200">
                      <span className="font-extrabold text-teal-700 dark:text-teal-400">
                        {lang === 'bn' ? 'ক্যামেরা ও মোশন: ' : 'Camera & Motion: '}
                      </span>
                      {lang === 'bn' ? style.cameraAndMotion.bn : style.cameraAndMotion.en}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {style.stack.map((tool) => (
                        <span
                          key={tool}
                          className="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-stone-100 dark:bg-white/5 border border-stone-200 dark:border-white/10 text-slate-700 dark:text-slate-200"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-5 pb-5">
                  <div className="rounded-2xl bg-[#070A0D] text-slate-100 overflow-hidden border border-white/10">
                    <div className="px-3.5 py-2 bg-[#0D1216] border-b border-white/10 flex items-center justify-between">
                      <span className="text-[11px] font-bold text-amber-400">
                        {lang === 'bn' ? 'রেডিমেড প্রম্পট' : 'Ready Prompt'}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopy(style.id, style.readyPrompt)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-bold bg-white/10 hover:bg-white/20 text-white cursor-pointer"
                      >
                        {copiedId === style.id ? (
                          <>
                            <Check className="w-3 h-3 text-teal-400" />
                            <span>{lang === 'bn' ? 'কপি হয়েছে!' : 'Copied!'}</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            <span>{lang === 'bn' ? 'কপি' : 'Copy'}</span>
                          </>
                        )}
                      </button>
                    </div>
                    <pre className="p-3.5 text-xs font-mono whitespace-pre-wrap leading-relaxed text-slate-200">
                      {style.readyPrompt}
                    </pre>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
