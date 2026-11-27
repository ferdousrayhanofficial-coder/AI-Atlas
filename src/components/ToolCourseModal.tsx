import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  BookOpen,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Layers,
  Sparkles,
  Wand2,
  X,
} from 'lucide-react';
import type { StudioAiTool } from '../data/studioDirectory';
import { getCategoryMeta } from '../data/studioDirectory';
import type { Language } from '../data/types';
import { ToolLogoBadge } from './ToolLogoBadge';

interface ToolCourseModalProps {
  tool: StudioAiTool | null;
  lang: Language;
  onClose: () => void;
  onAskAi?: (topic: string) => void;
}

export function ToolCourseModal({ tool, lang, onClose, onAskAi }: ToolCourseModalProps) {
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  const handleCopyPrompt = async (text: string, idx: number) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedIdx(idx);
      setTimeout(() => setCopiedIdx(null), 2000);
    } catch {
      // Fallback copy
      const el = document.createElement('textarea');
      el.value = text;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
      setCopiedIdx(idx);
      setTimeout(() => setCopiedIdx(null), 2000);
    }
  };

  return (
    <AnimatePresence>
      {tool && tool.fullCourse && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-end bg-slate-950/55 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={`${tool.name} Full Course`}
          onClick={onClose}
        >
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 360, damping: 34 }}
            className="w-full max-w-2xl h-full bg-white dark:bg-[#0D1216] shadow-2xl overflow-y-auto flex flex-col border-l border-stone-200 dark:border-white/10"
            onClick={(e) => e.stopPropagation()}
          >
            {(() => {
              const cat = getCategoryMeta(tool.category);
              const course = tool.fullCourse;
              return (
                <>
                  {/* Brand-Anchored Header Banner */}
                  <div className="relative p-6 sm:p-7 studio-brand-hero border-b border-amber-500/25 text-white">
                    <button
                      type="button"
                      onClick={onClose}
                      aria-label={lang === 'bn' ? 'কোর্স বন্ধ করুন' : 'Close course'}
                      className="absolute top-5 right-5 p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
                    >
                      <X className="w-5 h-5" />
                    </button>

                    <div className="flex items-start gap-4 pr-12">
                      <ToolLogoBadge
                        name={tool.name}
                        domain={tool.domain}
                        brandColor={tool.brandColor}
                        size="lg"
                      />
                      <div className="min-w-0">
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide bg-amber-500/20 border border-amber-400/30 text-amber-300 px-2.5 py-1 rounded-lg">
                          <BookOpen className="w-3.5 h-3.5" />
                          {lang === 'bn' ? course.badge_bn : course.badge_en}
                        </span>
                        <h2 className="text-2xl sm:text-3xl font-extrabold mt-2 leading-tight">
                          {tool.name}
                        </h2>
                        <p className="text-xs sm:text-sm text-slate-300 mt-1">
                          {tool.maker} · {lang === 'bn' ? cat.title_bn : cat.title_en}
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-2.5">
                      <a
                        href={tool.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs sm:text-sm shadow-sm transition-colors"
                      >
                        <span>{lang === 'bn' ? 'সরাসরি ওয়েবসাইটে যান (Visit)' : 'Visit Official Site'}</span>
                        <ExternalLink className="w-4 h-4" />
                      </a>
                      {onAskAi && (
                        <button
                          type="button"
                          onClick={() => {
                            onClose();
                            onAskAi(`${tool.name} দিয়ে কীভাবে শুরু করবো?`);
                          }}
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-black/20 hover:bg-black/30 text-white font-semibold text-xs sm:text-sm transition-colors cursor-pointer"
                        >
                          <Sparkles className="w-4 h-4" />
                          <span>{lang === 'bn' ? 'AI গাইডকে জিজ্ঞেস করুন' : 'Ask AI Guide'}</span>
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 sm:p-7 space-y-7 flex-1">
                    {/* Overview */}
                    <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800">
                      <p className="text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed">
                        {lang === 'bn' ? course.overview.bn : course.overview.en}
                      </p>
                    </div>

                    {/* What You Can Do */}
                    <section className="space-y-3">
                      <h3 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                        <span
                          className="w-2.5 h-6 rounded-full"
                          style={{ backgroundColor: cat.colorHex }}
                        />
                        <span>
                          {lang === 'bn'
                            ? `${tool.name} দিয়ে কী কী করা যায়?`
                            : `What You Can Build with ${tool.name}`}
                        </span>
                      </h3>
                      <div className="grid grid-cols-1 gap-2.5">
                        {course.whatYouCanDo.map((item, i) => (
                          <div
                            key={i}
                            className="flex items-start gap-3 p-3.5 rounded-xl bg-white dark:bg-slate-900/50 border border-slate-200/80 dark:border-slate-800"
                          >
                            <CheckCircle2
                              className="w-5 h-5 shrink-0 mt-0.5"
                              style={{ color: cat.colorHex }}
                            />
                            <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                              {lang === 'bn' ? item.bn : item.en}
                            </p>
                          </div>
                        ))}
                      </div>
                    </section>

                    {/* Key Features */}
                    <section className="space-y-3">
                      <h3 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                        <Layers className="w-5 h-5" style={{ color: cat.colorHex }} />
                        <span>{lang === 'bn' ? 'প্রধান ফিচারসমূহ' : 'Core Features'}</span>
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {course.keyFeatures.map((feat, i) => (
                          <div
                            key={i}
                            className={`p-3.5 rounded-xl border ${cat.softBgClass} ${cat.borderClass}`}
                          >
                            <p className="text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-100 leading-relaxed">
                              {lang === 'bn' ? feat.bn : feat.en}
                            </p>
                          </div>
                        ))}
                      </div>
                    </section>

                    {/* Step-by-step Mastery */}
                    <section className="space-y-3">
                      <h3 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                        <Wand2 className="w-5 h-5" style={{ color: cat.colorHex }} />
                        <span>
                          {lang === 'bn'
                            ? 'ধাপে ধাপে ব্যবহারের নিয়ম (প্রো মেথড)'
                            : 'Step-by-Step Pro Workflow'}
                        </span>
                      </h3>
                      <ol className="space-y-2.5">
                        {course.stepByStepMastery.map((step, i) => (
                          <li
                            key={i}
                            className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 text-sm text-slate-700 dark:text-slate-200 leading-relaxed"
                          >
                            {lang === 'bn' ? step.bn : step.en}
                          </li>
                        ))}
                      </ol>
                    </section>

                    {/* Copyable Pro Prompts */}
                    {course.proPrompts.length > 0 && (
                      <section className="space-y-3">
                        <h3 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
                          {lang === 'bn' ? 'রেডিমেড প্রো প্রম্পট (কপি করে ব্যবহার করুন)' : 'Ready-to-Use Pro Prompts'}
                        </h3>
                        <div className="space-y-3">
                          {course.proPrompts.map((p, idx) => (
                            <div
                              key={idx}
                              className="rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden bg-slate-950 text-slate-100"
                            >
                              <div className="px-4 py-2.5 bg-slate-900 border-b border-slate-800 flex items-center justify-between gap-3">
                                <span className="text-xs font-bold text-amber-300">
                                  {lang === 'bn' ? p.label_bn : p.label_en}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => handleCopyPrompt(p.prompt, idx)}
                                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
                                >
                                  {copiedIdx === idx ? (
                                    <>
                                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                                      <span className="text-emerald-300">
                                        {lang === 'bn' ? 'কপি হয়েছে!' : 'Copied!'}
                                      </span>
                                    </>
                                  ) : (
                                    <>
                                      <Copy className="w-3.5 h-3.5" />
                                      <span>{lang === 'bn' ? 'প্রম্পট কপি' : 'Copy'}</span>
                                    </>
                                  )}
                                </button>
                              </div>
                              <pre className="p-4 text-xs sm:text-sm font-mono whitespace-pre-wrap leading-relaxed text-slate-100">
                                {p.prompt}
                              </pre>
                            </div>
                          ))}
                        </div>
                      </section>
                    )}

                    {/* Best Paired With */}
                    {course.bestPairedWith.length > 0 && (
                      <section className="pt-2 border-t border-slate-200 dark:border-slate-800">
                        <p className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400 mb-2">
                          {lang === 'bn'
                            ? 'যে টুলগুলোর সাথে মিলিয়ে ব্যবহার করলে সেরা ফল পাবেন'
                            : 'Best Paired With'}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {course.bestPairedWith.map((partner) => (
                            <span
                              key={partner}
                              className="px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700"
                            >
                              {partner}
                            </span>
                          ))}
                        </div>
                      </section>
                    )}
                  </div>
                </>
              );
            })()}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
