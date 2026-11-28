import { useState, type FormEvent } from 'react';
import { createPortal } from 'react-dom';
import { doc, serverTimestamp, setDoc, updateDoc } from 'firebase/firestore';
import {
  Check,
  Copy,
  ExternalLink,
  Plus,
  Save,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { db, handleFirestoreError, OperationType } from '../firebase';
import type { Language } from '../data/types';
import {
  buildShowcaseShareUrl,
  generateSafeShowcaseSlug,
  validateShowcaseInput,
  type ShowcaseCategory,
  type ShowcaseItem,
  type ShowcasePromptStep,
} from '../utils/showcaseValidation';

interface AdminUploadModalProps {
  isOpen: boolean;
  lang: Language;
  authorId: string;
  authorName: string;
  editingItem?: ShowcaseItem | null;
  onClose: () => void;
  onSaved: (savedSlug: string) => void;
}

const QUICK_TOOL_CHIPS = [
  'Google Flow (Omni 1.2 Flash)',
  'Higgsfield AI',
  'ChatGPT',
  'Claude AI',
  'NotebookLM',
  'ElevenLabs',
  'Suno AI',
  'Midjourney',
  'Google Imagen',
  'CapCut AI',
  'Premiere Pro AI',
];

const EMPTY_PROMPT_STEP: ShowcasePromptStep = {
  stepLabel: 'ধাপ ১ · মূল প্রম্পট',
  toolName: 'Google Flow (Omni 1.2 Flash)',
  toolUrl: 'https://labs.google/fx/tools/flow',
  promptText: '',
  usageGuide: '',
};

export function AdminUploadModal({
  isOpen,
  lang,
  authorId,
  authorName,
  editingItem,
  onClose,
  onSaved,
}: AdminUploadModalProps) {
  const isEditing = Boolean(editingItem && !editingItem.isStarterDemo);

  const [title, setTitle] = useState(editingItem?.title ?? '');
  const [slug, setSlug] = useState(editingItem?.id ?? '');
  const [category, setCategory] = useState<ShowcaseCategory>(
    editingItem?.category ?? 'video-generation'
  );
  const [summary, setSummary] = useState(editingItem?.summary ?? '');
  const [videoUrl, setVideoUrl] = useState(editingItem?.videoUrl ?? '');
  const [thumbnailUrl, setThumbnailUrl] = useState(editingItem?.thumbnailUrl ?? '');
  const [toolsText, setToolsText] = useState(
    editingItem?.toolsUsed.join(', ') ?? 'Google Flow (Omni 1.2 Flash), Higgsfield AI, Claude AI'
  );
  const [prompts, setPrompts] = useState<ShowcasePromptStep[]>(
    editingItem?.prompts.length ? editingItem.prompts : [{ ...EMPTY_PROMPT_STEP }]
  );
  const [researchNotes, setResearchNotes] = useState(editingItem?.researchNotes ?? '');
  const [isPublished, setIsPublished] = useState(editingItem?.isPublished ?? true);

  const [saving, setSaving] = useState(false);
  const [validationErrors, setValidationErrors] = useState<string[]>([]);
  const [savedSlug, setSavedSlug] = useState<string | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);

  if (!isOpen || typeof document === 'undefined') return null;

  const handleTitleChange = (val: string) => {
    setTitle(val);
    if (!isEditing && !slug.trim()) {
      // Wait until submit or blur to auto-fill if empty
    }
  };

  const handleAddQuickTool = (toolName: string) => {
    const existing = toolsText
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);
    if (!existing.includes(toolName)) {
      setToolsText([...existing, toolName].join(', '));
    }
  };

  const handleUpdatePrompt = (
    idx: number,
    field: keyof ShowcasePromptStep,
    value: string
  ) => {
    setPrompts((prev) =>
      prev.map((step, i) => (i === idx ? { ...step, [field]: value } : step))
    );
  };

  const handleAddPromptStep = () => {
    setPrompts((prev) => [
      ...prev,
      {
        stepLabel: `ধাপ ${prev.length + 1} · পরবর্তী প্রম্পট`,
        toolName: '',
        toolUrl: '',
        promptText: '',
        usageGuide: '',
      },
    ]);
  };

  const handleRemovePromptStep = (idx: number) => {
    if (prompts.length <= 1) return;
    setPrompts((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setValidationErrors([]);

    const finalSlug = isEditing
      ? editingItem!.id
      : slug.trim() || generateSafeShowcaseSlug(title);

    const parsedTools = toolsText
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    const cleanedPrompts = prompts.map((p) => ({
      stepLabel: p.stepLabel.trim(),
      toolName: p.toolName.trim(),
      toolUrl: p.toolUrl.trim(),
      promptText: p.promptText.trim(),
      usageGuide: p.usageGuide.trim(),
    }));

    const payload = {
      id: finalSlug,
      title: title.trim(),
      summary: summary.trim(),
      category,
      videoUrl: videoUrl.trim(),
      thumbnailUrl: thumbnailUrl.trim(),
      toolsUsed: parsedTools,
      prompts: cleanedPrompts,
      researchNotes: researchNotes.trim(),
      isPublished,
      authorId,
      authorName: authorName.trim() || 'Ferdous Rayhan',
    };

    const check = validateShowcaseInput(payload);
    if (!check.valid) {
      setValidationErrors(check.errors);
      return;
    }

    setSaving(true);
    try {
      const docRef = doc(db, 'showcases', finalSlug);
      if (isEditing) {
        await updateDoc(docRef, {
          title: payload.title,
          summary: payload.summary,
          category: payload.category,
          videoUrl: payload.videoUrl,
          thumbnailUrl: payload.thumbnailUrl,
          toolsUsed: payload.toolsUsed,
          prompts: payload.prompts,
          researchNotes: payload.researchNotes,
          isPublished: payload.isPublished,
          authorName: payload.authorName,
          updatedAt: serverTimestamp(),
        });
      } else {
        const { id: _docId, ...firestoreData } = payload;
        void _docId;
        await setDoc(docRef, {
          ...firestoreData,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      setSavedSlug(finalSlug);
    } catch (err) {
      try {
        handleFirestoreError(
          err,
          isEditing ? OperationType.UPDATE : OperationType.CREATE,
          `showcases/${finalSlug}`
        );
      } catch {
        setValidationErrors([
          lang === 'bn'
            ? 'প্রম্পট সেভ করতে সমস্যা হয়েছে। অনুগ্রহ করে সব ফিল্ড ও আপনার অ্যাডমিন অ্যাকাউন্ট যাচাই করে আবার চেষ্টা করুন।'
            : 'Could not save prompt blueprint. Please verify all fields and your admin account.',
        ]);
      }
    } finally {
      setSaving(false);
    }
  };

  const generatedShareUrl = savedSlug
    ? buildShowcaseShareUrl(window.location.origin, savedSlug)
    : '';

  const handleCopyGeneratedLink = async () => {
    if (!generatedShareUrl) return;
    try {
      await navigator.clipboard.writeText(generatedShareUrl);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = generatedShareUrl;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2200);
  };

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-slate-950/60 backdrop-blur-xs overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label={lang === 'bn' ? 'প্রম্পট ব্লুপ্রিন্ট আপলোড স্টুডিও' : 'Admin Upload Studio'}
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[92vh] overflow-y-auto rounded-3xl bg-white dark:bg-[#0D1216] border border-stone-200 dark:border-white/15 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 px-6 py-4 bg-[#070A0D] border-b border-amber-500/30 text-white flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Sparkles className="w-5 h-5 text-amber-400" />
            <h2 className="text-base sm:text-lg font-extrabold">
              {isEditing
                ? lang === 'bn'
                  ? 'প্রম্পট ব্লুপ্রিন্ট এডিট করুন'
                  : 'Edit Prompt Blueprint'
                : lang === 'bn'
                ? 'নতুন প্রম্পট ব্লুপ্রিন্ট ও রিসার্চ আপলোড করুন'
                : 'Upload New Prompt Blueprint & Research'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1.5 rounded-xl bg-black/20 hover:bg-black/35 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Success Share-Link Screen */}
        {savedSlug ? (
          <div className="p-7 sm:p-10 text-center space-y-5">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-emerald-100 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
              <Check className="w-9 h-9" />
            </div>
            <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white">
              {lang === 'bn'
                ? 'সফলভাবে পাবলিশ হয়েছে! আপনার ডিরেক্ট শেয়ার লিংক তৈরি'
                : 'Published! Your Direct Share Link Is Ready'}
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 max-w-lg mx-auto">
              {lang === 'bn'
                ? 'এই লিংকটি আপনার ফেসবুক ভিডিওর ক্যাপশন বা কমেন্টে দিন—ক্লিক করলেই দর্শক সরাসরি এই ভিডিও ও সব প্রম্পট দেখতে পাবে!'
                : 'Paste this link into your Facebook post or comment—viewers will jump straight to this video and its prompts!'}
            </p>
            <div className="p-3.5 rounded-2xl bg-stone-100 dark:bg-white/5 border border-stone-200 dark:border-white/15 font-mono text-xs sm:text-sm text-amber-700 dark:text-amber-300 break-all">
              {generatedShareUrl}
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={handleCopyGeneratedLink}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-sm shadow-sm cursor-pointer"
              >
                {copiedLink ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                <span>
                  {copiedLink
                    ? lang === 'bn'
                      ? 'লিংক কপি হয়েছে!'
                      : 'Copied!'
                    : lang === 'bn'
                    ? 'শেয়ার লিংক কপি করুন'
                    : 'Copy Share Link'}
                </span>
              </button>
              <button
                type="button"
                onClick={() => onSaved(savedSlug)}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold text-sm cursor-pointer"
              >
                <span>{lang === 'bn' ? 'সরাসরি পেজটি দেখুন' : 'Open Showcase Page'}</span>
                <ExternalLink className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-5">
            {validationErrors.length > 0 && (
              <div className="p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-500/35 text-xs sm:text-sm text-rose-700 dark:text-rose-300 space-y-1">
                {validationErrors.map((err, i) => (
                  <p key={i}>• {err}</p>
                ))}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-extrabold text-slate-700 dark:text-slate-200 mb-1.5">
                  {lang === 'bn' ? 'ভিডিও / প্রোজেক্টের শিরোনাম *' : 'Video / Project Title *'}
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => handleTitleChange(e.target.value)}
                  placeholder="যেমন: বৃষ্টির ঢাকা AI শর্ট ফিল্ম — Google Flow + Higgsfield প্রম্পট"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-extrabold text-slate-700 dark:text-slate-200 mb-1.5">
                  {lang === 'bn' ? 'ক্যাটাগরি' : 'Category'}
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as ShowcaseCategory)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-amber-500"
                >
                  <option value="video-generation">AI ভিডিও জেনারেশন</option>
                  <option value="viral-reels">ভাইরাল রিলস ও শর্টস</option>
                  <option value="cinematic-ad">কমার্শিয়াল ও অ্যাড</option>
                  <option value="image-art">AI ইমেজ ও আর্ট</option>
                  <option value="audio-music">ভয়েস, মিউজিক ও SFX</option>
                  <option value="research-vault">রিসার্চ ভল্ট</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-extrabold text-slate-700 dark:text-slate-200 mb-1.5">
                  {lang === 'bn'
                    ? 'কাস্টম শেয়ার লিংক স্লাগ (খালি রাখলে অটো হবে)'
                    : 'Custom Link Slug (auto if blank)'}
                </label>
                <input
                  type="text"
                  disabled={isEditing}
                  value={slug}
                  onChange={(e) => setSlug(e.target.value.replace(/[^a-zA-Z0-9_-]/g, ''))}
                  placeholder="my-viral-ai-video"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm font-mono text-slate-900 dark:text-white disabled:opacity-60 focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-extrabold text-slate-700 dark:text-slate-200 mb-1.5">
                  {lang === 'bn' ? 'সংক্ষিপ্ত বিবরণ *' : 'Short Summary *'}
                </label>
                <textarea
                  required
                  rows={2}
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  placeholder="এই ভিডিওটি কীভাবে বানানো হয়েছে এবং দর্শক এখান থেকে কী শিখবে..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-extrabold text-slate-700 dark:text-slate-200 mb-1.5">
                  {lang === 'bn'
                    ? 'ভিডিও লিংক (YouTube / Facebook / Drive / MP4)'
                    : 'Video URL (YouTube / Facebook / Drive / MP4)'}
                </label>
                <input
                  type="url"
                  value={videoUrl}
                  onChange={(e) => setVideoUrl(e.target.value)}
                  placeholder="https://youtube.com/watch?v=... বা Facebook Video URL"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-extrabold text-slate-700 dark:text-slate-200 mb-1.5">
                  {lang === 'bn' ? 'থাম্বনেইল ইমেজ লিংক (ঐচ্ছিক)' : 'Thumbnail Image URL (Optional)'}
                </label>
                <input
                  type="url"
                  value={thumbnailUrl}
                  onChange={(e) => setThumbnailUrl(e.target.value)}
                  placeholder="https://..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="sm:col-span-2 space-y-2">
                <label className="block text-xs font-extrabold text-slate-700 dark:text-slate-200">
                  {lang === 'bn' ? 'ব্যবহৃত AI টুলস (কমা দিয়ে লিখুন বা ক্লিক করুন) *' : 'AI Tools Used *'}
                </label>
                <input
                  type="text"
                  required
                  value={toolsText}
                  onChange={(e) => setToolsText(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-amber-500"
                />
                <div className="flex flex-wrap gap-1.5">
                  {QUICK_TOOL_CHIPS.map((chip) => (
                    <button
                      key={chip}
                      type="button"
                      onClick={() => handleAddQuickTool(chip)}
                      className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-amber-50 dark:bg-amber-500/15 text-amber-800 dark:text-amber-300 border border-amber-200/80 dark:border-amber-500/30 hover:bg-amber-100 cursor-pointer"
                    >
                      + {chip}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Dynamic Prompt Steps Builder */}
            <div className="space-y-3 pt-2 border-t border-slate-200 dark:border-slate-800">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                  {lang === 'bn' ? 'ধাপে ধাপে প্রম্পটসমূহ *' : 'Step-by-Step Prompts *'}
                </h3>
                <button
                  type="button"
                  onClick={handleAddPromptStep}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 text-xs font-bold hover:bg-emerald-200 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>{lang === 'bn' ? 'আরও ধাপ যোগ করুন' : 'Add Step'}</span>
                </button>
              </div>

              {prompts.map((step, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/75 border border-slate-200 dark:border-slate-700 space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-extrabold text-amber-700 dark:text-amber-400">
                      {lang === 'bn' ? `প্রম্পট ধাপ #${idx + 1}` : `Prompt Step #${idx + 1}`}
                    </span>
                    {prompts.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleRemovePromptStep(idx)}
                        className="text-xs font-bold text-rose-600 hover:underline inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>{lang === 'bn' ? 'বাদ দিন' : 'Remove'}</span>
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    <input
                      type="text"
                      required
                      value={step.stepLabel}
                      onChange={(e) => handleUpdatePrompt(idx, 'stepLabel', e.target.value)}
                      placeholder="ধাপের নাম (যেমন: ধাপ ১ · ইমেজ ফ্রেম)"
                      className="px-3 py-2 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white"
                    />
                    <input
                      type="text"
                      required
                      value={step.toolName}
                      onChange={(e) => handleUpdatePrompt(idx, 'toolName', e.target.value)}
                      placeholder="কোন AI টুল (যেমন: Google Flow)"
                      className="px-3 py-2 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white"
                    />
                    <input
                      type="url"
                      value={step.toolUrl}
                      onChange={(e) => handleUpdatePrompt(idx, 'toolUrl', e.target.value)}
                      placeholder="টুলের লিংক (https://...)"
                      className="px-3 py-2 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white"
                    />
                  </div>

                  <textarea
                    required
                    rows={3}
                    value={step.promptText}
                    onChange={(e) => handleUpdatePrompt(idx, 'promptText', e.target.value)}
                    placeholder="আসল প্রম্পটটি এখানে পেস্ট করুন..."
                    className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-xs font-mono text-slate-900 dark:text-white"
                  />

                  <input
                    type="text"
                    value={step.usageGuide}
                    onChange={(e) => handleUpdatePrompt(idx, 'usageGuide', e.target.value)}
                    placeholder="ব্যবহারের নিয়ম / সেটিংস নোট (যেমন: 9:16 রেশিও দিয়ে Crash Zoom সিলেক্ট করুন)"
                    className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white"
                  />
                </div>
              ))}
            </div>

            {/* Research Notes & Publish Toggle */}
            <div className="space-y-3">
              <label className="block text-xs font-extrabold text-slate-700 dark:text-slate-200">
                {lang === 'bn' ? 'রিসার্চ নোটস ও প্রো টিপস (ঐচ্ছিক)' : 'Research Notes (Optional)'}
              </label>
              <textarea
                rows={3}
                value={researchNotes}
                onChange={(e) => setResearchNotes(e.target.value)}
                placeholder="আপনার রিসার্চ, এডিটিং টিপস বা গুরুত্বপূর্ণ নোটস এখানে লিখে রাখুন..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white"
              />

              <label className="inline-flex items-center gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isPublished}
                  onChange={(e) => setIsPublished(e.target.checked)}
                  className="w-4 h-4 rounded accent-amber-500"
                />
                <span className="text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-200">
                  {lang === 'bn'
                    ? 'পাবলিকলি প্রকাশ করুন (যেকোনো দর্শক লিংকে ক্লিক করে দেখতে পারবে)'
                    : 'Publish publicly (anyone with the link can view)'}
                </span>
              </label>
            </div>

            <div className="pt-3 border-t border-stone-200 dark:border-white/10 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-xl border border-stone-200 dark:border-white/15 text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-200 cursor-pointer"
              >
                {lang === 'bn' ? 'বাতিল' : 'Cancel'}
              </button>
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs sm:text-sm font-extrabold shadow-md disabled:opacity-60 cursor-pointer"
              >
                <Save className="w-4 h-4" />
                <span>
                  {saving
                    ? lang === 'bn'
                      ? 'সেভ হচ্ছে...'
                      : 'Saving...'
                    : lang === 'bn'
                    ? 'পাবলিশ করুন ও শেয়ার লিংক তৈরি করুন'
                    : 'Publish & Generate Share Link'}
                </span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>,
    document.body
  );
}
