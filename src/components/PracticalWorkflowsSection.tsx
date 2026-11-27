import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bot,
  Check,
  ChevronDown,
  Copy,
  GitBranch,
  Play,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { PRACTICAL_WORKFLOWS, getCategoryById } from '../data';
import type { AtlasCategory, Language, WorkflowStep } from '../data/types';

interface PracticalWorkflowsSectionProps {
  lang: Language;
  activeWorkflowId: string;
  onSelectWorkflow: (workflowId: string) => void;
  onOpenCategory: (cat: AtlasCategory) => void;
  onAskAiAbout: (topic: string) => void;
}

const PHASE_COLORS: Record<WorkflowStep['phase'], string> = {
  planning: '#16A34A',
  scripting: '#059669',
  production: '#0D9488',
  post: '#15803D',
  launch: '#065F46',
};

export function PracticalWorkflowsSection({
  lang,
  activeWorkflowId,
  onSelectWorkflow,
  onOpenCategory,
  onAskAiAbout,
}: PracticalWorkflowsSectionProps) {
  const workflow =
    PRACTICAL_WORKFLOWS.find((w) => w.id === activeWorkflowId) || PRACTICAL_WORKFLOWS[0];

  const [selectedStepId, setSelectedStepId] = useState<string>(workflow.steps[0].id);
  const [phaseFilter, setPhaseFilter] = useState<'all' | WorkflowStep['phase']>('all');
  const [expandedStepBranches, setExpandedStepBranches] = useState<Record<string, boolean>>({
    [workflow.steps[0].id]: true,
  });
  const [copiedPrompt, setCopiedPrompt] = useState(false);

  useEffect(() => {
    setPhaseFilter('all');
  }, [workflow.id]);

  useEffect(() => {
    if (!workflow.steps.some((s) => s.id === selectedStepId)) {
      const firstId = workflow.steps[0].id;
      setSelectedStepId(firstId);
      setExpandedStepBranches({ [firstId]: true });
    }
  }, [workflow, selectedStepId]);

  const visibleSteps =
    phaseFilter === 'all'
      ? workflow.steps
      : workflow.steps.filter((s) => s.phase === phaseFilter);

  const activeStepIndex = Math.max(
    0,
    workflow.steps.findIndex((s) => s.id === selectedStepId)
  );
  const activeStep = workflow.steps[activeStepIndex] || workflow.steps[0];

  const handleSelectStep = (step: WorkflowStep) => {
    setSelectedStepId(step.id);
    setExpandedStepBranches((prev) => ({ ...prev, [step.id]: true }));
    setCopiedPrompt(false);
  };

  const handleCopyPrompt = async () => {
    const text = lang === 'bn' ? activeStep.sample_prompt.bn : activeStep.sample_prompt.en;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedPrompt(true);
      setTimeout(() => setCopiedPrompt(false), 2000);
    } catch {
      setCopiedPrompt(false);
    }
  };

  const goPrev = () => {
    if (activeStepIndex > 0) handleSelectStep(workflow.steps[activeStepIndex - 1]);
  };

  const goNext = () => {
    if (activeStepIndex < workflow.steps.length - 1) {
      handleSelectStep(workflow.steps[activeStepIndex + 1]);
    }
  };

  return (
    <div className="min-h-[82vh] pb-16">
      {/* Page Hero */}
      <section className="atlas-green-ambient atlas-grid-bg border-b border-emerald-900/10 dark:border-emerald-500/15 py-12 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold text-[#15803D] dark:text-emerald-400 inline-flex items-center gap-1.5">
              <GitBranch className="w-3.5 h-3.5" />
              <span>
                {lang === 'bn'
                  ? 'বাস্তব প্রজেক্ট ফ্লোচার্ট · Practical AI Workflows (ধাপে ধাপে নির্দেশিকা)'
                  : 'Interactive Connected Flowcharts · Practical AI Workflows'}
              </span>
            </p>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#053B2C] dark:text-white mt-1.5">
              {lang === 'bn'
                ? 'একটি সম্পূর্ণ কাজ AI দিয়ে শুরু থেকে শেষ পর্যন্ত কীভাবে করবেন'
                : 'Step-by-Step Practical AI Workflows'}
            </h1>
            <p className="text-sm sm:text-base text-emerald-950/75 dark:text-emerald-100/75 mt-2 leading-relaxed">
              {lang === 'bn'
                ? 'যেকোনো ধাপে ক্লিক করলে এর উপ-শাখা খুলে যাবে এবং পাশে বিস্তারিত টুলস, ইনপুট, আউটপুট ও কপিযোগ্য নমুনা প্রম্পট দেখতে পাবেন।'
                : 'Click any workflow step to reveal its sub-branches, tools, inputs, outputs, and copyable prompts.'}
            </p>
          </div>

          {/* Workflow Switcher Tabs */}
          <div className="flex flex-wrap gap-2 mt-6">
            {PRACTICAL_WORKFLOWS.map((wf) => {
              const active = wf.id === workflow.id;
              return (
                <button
                  key={wf.id}
                  type="button"
                  onClick={() => {
                    onSelectWorkflow(wf.id);
                    setSelectedStepId(wf.steps[0].id);
                    setExpandedStepBranches({ [wf.steps[0].id]: true });
                  }}
                  className={`px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border transition-all inline-flex items-center gap-2 cursor-pointer ${
                    active
                      ? 'bg-[#053B2C] dark:bg-emerald-500 text-white dark:text-[#04241A] border-[#053B2C] dark:border-emerald-400 shadow-xs'
                      : 'bg-white dark:bg-[#091F18] text-[#064E3B] dark:text-emerald-100 border-emerald-900/15 dark:border-emerald-500/20 hover:border-[#16A34A]'
                  }`}
                >
                  <Play className="w-3.5 h-3.5 shrink-0" />
                  <span>{lang === 'bn' ? wf.title_bn : wf.title_en}</span>
                  <span className="font-mono tabular-nums text-[11px] opacity-80">
                    {wf.steps.length} {lang === 'bn' ? 'ধাপ' : 'steps'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-8">
        {/* Root Goal Banner */}
        <div className="mb-6 p-5 sm:p-6 rounded-2xl atlas-deep-green-card text-white flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-md">
          <div>
            <p className="text-xs font-semibold text-emerald-200">
              {lang === 'bn' ? 'মূল লক্ষ্য (Root Goal)' : 'Root Goal'}
            </p>
            <h2 className="text-lg sm:text-xl font-extrabold mt-1">
              “{lang === 'bn' ? workflow.root_prompt.bn : workflow.root_prompt.en}”
            </h2>
            <p className="text-xs sm:text-sm text-emerald-100/85 mt-1">
              {lang === 'bn' ? workflow.description.bn : workflow.description.en}
            </p>
          </div>
          <div className="shrink-0 text-xs text-emerald-50 bg-white/10 border border-white/15 rounded-xl px-4 py-3 max-w-xs">
            <span className="text-emerald-200 font-bold block mb-0.5">
              {lang === 'bn' ? 'চূড়ান্ত ফলাফল' : 'Expected Outcome'}
            </span>
            {lang === 'bn' ? workflow.estimated_outcome.bn : workflow.estimated_outcome.en}
          </div>
        </div>

        {/* Phase Filter Bar */}
        {workflow.steps.length > 6 && (
          <div className="flex flex-wrap items-center gap-1.5 mb-6">
            {([
              { id: 'all' as const, bn: `সব ধাপ (${workflow.steps.length})`, en: `All Steps (${workflow.steps.length})` },
              { id: 'planning' as const, bn: '১. পরিকল্পনা ও গবেষণা', en: '1. Planning & Research' },
              { id: 'scripting' as const, bn: '২. কাঠামো ও স্ক্রিপ্টিং', en: '2. Scripting' },
              { id: 'production' as const, bn: '৩. অ্যাসেট ও প্রোডাকশন', en: '3. Production' },
              { id: 'post' as const, bn: '৪. এডিটিং ও পোস্ট', en: '4. Post-Production' },
              { id: 'launch' as const, bn: '৫. প্যাকেজিং ও প্রকাশ', en: '5. Packaging & Growth' },
            ]).map((ph) => (
              <button
                key={ph.id}
                type="button"
                onClick={() => {
                  setPhaseFilter(ph.id);
                  if (ph.id !== 'all') {
                    const firstInPhase = workflow.steps.find((s) => s.phase === ph.id);
                    if (firstInPhase) handleSelectStep(firstInPhase);
                  }
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                  phaseFilter === ph.id
                    ? 'bg-emerald-100 dark:bg-emerald-900/50 border-[#16A34A] text-[#053B2C] dark:text-emerald-200'
                    : 'bg-white dark:bg-[#091F18] border-emerald-900/12 dark:border-emerald-500/20 text-emerald-900/70 dark:text-emerald-200/70 hover:text-[#053B2C]'
                }`}
              >
                {lang === 'bn' ? ph.bn : ph.en}
              </button>
            ))}
          </div>
        )}

        {/* Main 2-Column Flowchart + Sticky Inspector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* LEFT: Connected Visual Flowchart Tree */}
          <div className="lg:col-span-6 space-y-2.5 relative">
            <div
              aria-hidden="true"
              className="hidden sm:block absolute left-6 top-6 bottom-6 w-0.5 bg-gradient-to-b from-[#16A34A] via-[#059669] to-[#065F46] opacity-40"
            />
            {visibleSteps.map((step) => {
              const isSelected = step.id === activeStep.id;
              const isExpanded = Boolean(expandedStepBranches[step.id]);
              const phaseColor = PHASE_COLORS[step.phase];
              return (
                <div key={step.id} className="relative sm:pl-12">
                  <span
                    aria-hidden="true"
                    style={{ backgroundColor: isSelected ? phaseColor : undefined }}
                    className={`hidden sm:flex items-center justify-center w-6 h-6 rounded-full text-[10px] font-mono font-bold absolute left-3 top-4 border transition-colors ${
                      isSelected
                        ? 'text-white border-white shadow-sm'
                        : 'bg-white dark:bg-[#091F18] text-[#065F46] dark:text-emerald-300 border-emerald-700/30'
                    }`}
                  >
                    {step.stepNumber}
                  </span>

                  <div
                    className={`rounded-2xl border transition-all overflow-hidden ${
                      isSelected
                        ? 'bg-white dark:bg-[#0B231B] border-[#16A34A] shadow-md'
                        : 'bg-white dark:bg-[#091F18] border-emerald-900/12 dark:border-emerald-500/20 hover:border-emerald-600/50'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => handleSelectStep(step)}
                      className="w-full px-4 py-3.5 text-left flex items-start justify-between gap-3 cursor-pointer"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 text-[11px] font-semibold">
                          <span
                            className="font-mono tabular-nums font-bold"
                            style={{ color: phaseColor }}
                          >
                            {lang === 'bn' ? `ধাপ ${step.stepNumber}` : `Step ${step.stepNumber}`}
                          </span>
                          <span className="text-emerald-700/40">·</span>
                          <span className="text-emerald-900/60 dark:text-emerald-200/65">
                            {lang === 'bn' ? step.phaseLabel.bn : step.phaseLabel.en}
                          </span>
                        </div>
                        <p className="text-sm font-extrabold text-[#053B2C] dark:text-white mt-0.5">
                          {lang === 'bn' ? step.title_bn : step.title_en}
                        </p>
                        <p className="text-xs text-emerald-900/65 dark:text-emerald-200/65 mt-0.5 line-clamp-1">
                          {lang === 'bn' ? step.short_goal.bn : step.short_goal.en}
                        </p>
                      </div>

                      <span
                        onClick={(e) => {
                          e.stopPropagation();
                          setExpandedStepBranches((prev) => ({
                            ...prev,
                            [step.id]: !prev[step.id],
                          }));
                        }}
                        className="p-1 text-emerald-800/50 hover:text-[#16A34A] shrink-0 mt-1"
                        title={lang === 'bn' ? 'উপ-শাখা দেখুন' : 'Toggle sub-branches'}
                      >
                        <ChevronDown
                          className={`w-4 h-4 transition-transform ${
                            isExpanded ? 'rotate-180' : ''
                          }`}
                        />
                      </span>
                    </button>

                    <AnimatePresence>
                      {isExpanded && step.sub_branches.length > 0 && (
                        <motion.div
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          transition={{ duration: 0.18 }}
                          className="px-4 pb-3.5 pt-2.5 border-t border-emerald-900/10 dark:border-emerald-500/15 bg-[#F4FBF6] dark:bg-[#071A14] space-y-1.5"
                        >
                          {step.sub_branches.map((sub) => (
                            <div
                              key={sub.id}
                              className="flex items-start gap-2 text-xs text-emerald-950/80 dark:text-emerald-100/80"
                            >
                              <span
                                className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0"
                                style={{ backgroundColor: phaseColor }}
                              />
                              <div>
                                <span className="font-bold text-[#053B2C] dark:text-white">
                                  {lang === 'bn' ? sub.title_bn : sub.title_en}:
                                </span>{' '}
                                <span>{lang === 'bn' ? sub.detail.bn : sub.detail.en}</span>
                              </div>
                            </div>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              );
            })}
          </div>

          {/* RIGHT: Sticky Step Inspector Panel */}
          <div className="lg:col-span-6 lg:sticky lg:top-20">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#091F18] border border-emerald-900/12 dark:border-emerald-500/20 shadow-lg space-y-5"
              >
                <div className="flex items-start justify-between gap-3 pb-4 border-b border-emerald-900/10 dark:border-emerald-500/20">
                  <div>
                    <p
                      className="text-xs font-mono font-bold"
                      style={{ color: PHASE_COLORS[activeStep.phase] }}
                    >
                      {lang === 'bn'
                        ? `ধাপ ${activeStep.stepNumber} / ${workflow.steps.length} · ${activeStep.phaseLabel.bn}`
                        : `Step ${activeStep.stepNumber} of ${workflow.steps.length} · ${activeStep.phaseLabel.en}`}
                    </p>
                    <h3 className="text-xl font-extrabold text-[#053B2C] dark:text-white mt-1">
                      {lang === 'bn' ? activeStep.title_bn : activeStep.title_en}
                    </h3>
                    <p className="text-xs text-emerald-900/60 dark:text-emerald-300/60 mt-0.5">
                      {lang === 'bn' ? activeStep.title_en : activeStep.title_bn}
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={goPrev}
                      disabled={activeStepIndex === 0}
                      aria-label={lang === 'bn' ? 'আগের ধাপ' : 'Previous step'}
                      className="p-2 rounded-xl border border-emerald-900/15 dark:border-emerald-500/25 text-[#053B2C] dark:text-emerald-100 hover:border-[#16A34A] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={goNext}
                      disabled={activeStepIndex === workflow.steps.length - 1}
                      aria-label={lang === 'bn' ? 'পরবর্তী ধাপ' : 'Next step'}
                      className="p-2 rounded-xl border border-emerald-900/15 dark:border-emerald-500/25 text-[#053B2C] dark:text-emerald-100 hover:border-[#16A34A] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="p-3.5 rounded-xl bg-[#F4FBF6] dark:bg-[#0B231B] border border-emerald-900/10 dark:border-emerald-500/20">
                    <p className="text-[11px] font-bold text-[#15803D] dark:text-emerald-400 mb-1">
                      {lang === 'bn' ? 'এই ধাপ কেন প্রয়োজন?' : 'Why This Step Matters'}
                    </p>
                    <p className="text-xs text-emerald-950/80 dark:text-emerald-100/80 leading-relaxed">
                      {lang === 'bn' ? activeStep.why_needed.bn : activeStep.why_needed.en}
                    </p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[#F4FBF6] dark:bg-[#0B231B] border border-emerald-900/10 dark:border-emerald-500/20">
                    <p className="text-[11px] font-bold text-[#059669] dark:text-emerald-400 mb-1">
                      {lang === 'bn' ? 'এই ধাপে কী করা হয়?' : 'What Gets Done'}
                    </p>
                    <p className="text-xs text-emerald-950/80 dark:text-emerald-100/80 leading-relaxed">
                      {lang === 'bn' ? activeStep.what_is_done.bn : activeStep.what_is_done.en}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="p-3.5 rounded-xl bg-[#F4FBF6] dark:bg-[#0B231B] border border-emerald-900/10 dark:border-emerald-500/20">
                    <p className="text-[11px] font-bold text-emerald-900/60 dark:text-emerald-300/70 mb-1">
                      {lang === 'bn' ? 'কী ইনপুট দিতে হবে' : 'Input Needed'}
                    </p>
                    <p className="text-xs text-[#053B2C] dark:text-emerald-100">
                      {lang === 'bn' ? activeStep.input_needed.bn : activeStep.input_needed.en}
                    </p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[#F4FBF6] dark:bg-[#0B231B] border border-emerald-900/10 dark:border-emerald-500/20">
                    <p className="text-[11px] font-bold text-emerald-900/60 dark:text-emerald-300/70 mb-1">
                      {lang === 'bn' ? 'কী আউটপুট পাওয়া যাবে' : 'Output Created'}
                    </p>
                    <p className="text-xs text-[#053B2C] dark:text-emerald-100">
                      {lang === 'bn' ? activeStep.output_created.bn : activeStep.output_created.en}
                    </p>
                  </div>
                </div>

                <div>
                  <p className="text-xs font-bold text-[#053B2C] dark:text-white mb-2">
                    {lang === 'bn' ? 'কীভাবে কাজটি করবেন (ধাপসমূহ)' : 'How to Execute'}
                  </p>
                  <ol className="space-y-1.5">
                    {activeStep.how_to_execute.map((item, i) => (
                      <li
                        key={i}
                        className="text-xs text-emerald-950/80 dark:text-emerald-100/80 flex items-start gap-2"
                      >
                        <span className="font-mono text-[11px] font-bold text-[#16A34A] mt-0.5">
                          {i + 1}.
                        </span>
                        <span>{lang === 'bn' ? item.bn : item.en}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                {/* Copyable Sample Prompt */}
                <div className="p-4 rounded-2xl atlas-deep-green-card text-white">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-bold text-emerald-200 inline-flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>
                        {lang === 'bn' ? 'ব্যবহারযোগ্য নমুনা প্রম্পট' : 'Copyable Sample Prompt'}
                      </span>
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyPrompt}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-white/15 hover:bg-white/25 text-white transition-colors cursor-pointer"
                    >
                      {copiedPrompt ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-300" />
                          <span>{lang === 'bn' ? 'কপি হয়েছে' : 'Copied'}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span>{lang === 'bn' ? 'কপি করুন' : 'Copy'}</span>
                        </>
                      )}
                    </button>
                  </div>
                  <p className="text-xs font-mono text-emerald-50 leading-relaxed whitespace-pre-wrap">
                    {lang === 'bn' ? activeStep.sample_prompt.bn : activeStep.sample_prompt.en}
                  </p>
                </div>

                <div className="text-xs text-emerald-950/80 dark:text-emerald-100/80 leading-relaxed">
                  <span className="font-bold text-[#053B2C] dark:text-white">
                    {lang === 'bn' ? 'বাস্তব উদাহরণ: ' : 'Practical Example: '}
                  </span>
                  {lang === 'bn'
                    ? activeStep.practical_example.bn
                    : activeStep.practical_example.en}
                </div>

                <div className="pt-4 border-t border-emerald-900/10 dark:border-emerald-500/20 space-y-3">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="inline-flex items-center gap-1 font-bold text-[#15803D] dark:text-emerald-400">
                      <Wrench className="w-3.5 h-3.5" />
                      {lang === 'bn' ? 'টুলস:' : 'Tools:'}
                    </span>
                    <span className="text-[#053B2C] dark:text-emerald-100">
                      {activeStep.tools.join(' · ')}
                    </span>
                  </div>

                  <div>
                    <p className="text-[11px] font-semibold text-emerald-900/60 dark:text-emerald-300/70 mb-2">
                      {lang === 'bn'
                        ? 'এই ধাপে ব্যবহৃত AI বিভাগসমূহ (ক্লিক করে জানুন)'
                        : 'Linked AI Categories Used in This Step'}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {activeStep.ai_category_ids.map((id) => {
                        const cat = getCategoryById(id);
                        if (!cat) return null;
                        return (
                          <button
                            key={id}
                            type="button"
                            onClick={() => onOpenCategory(cat)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-semibold bg-[#F3FAF5] dark:bg-[#0B231B] text-[#053B2C] dark:text-emerald-100 hover:border-[#16A34A] border border-emerald-900/12 transition-colors cursor-pointer"
                          >
                            <span>{lang === 'bn' ? cat.title_bn : cat.title_en}</span>
                            <ArrowUpRight className="w-3 h-3 text-[#16A34A]" />
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="pt-2 flex flex-wrap items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        onAskAiAbout(
                          `${lang === 'bn' ? workflow.title_bn : workflow.title_en} — ${
                            lang === 'bn' ? activeStep.title_bn : activeStep.title_en
                          }`
                        )
                      }
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-[#065F46] hover:bg-[#15803D] text-white transition-colors cursor-pointer"
                    >
                      <Bot className="w-4 h-4" />
                      <span>
                        {lang === 'bn'
                          ? 'এই ধাপ নিয়ে AI গাইডকে প্রশ্ন করুন'
                          : 'Ask AI Guide about this step'}
                      </span>
                    </button>

                    {activeStepIndex < workflow.steps.length - 1 && (
                      <button
                        type="button"
                        onClick={goNext}
                        className="inline-flex items-center gap-1 text-xs font-bold text-[#15803D] dark:text-emerald-400 hover:underline cursor-pointer"
                      >
                        <span>
                          {lang === 'bn'
                            ? `পরবর্তী: ধাপ ${activeStep.stepNumber + 1}`
                            : `Next: Step ${activeStep.stepNumber + 1}`}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
