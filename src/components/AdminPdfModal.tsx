import { useEffect, useState, type FormEvent } from 'react';
import { createPortal } from 'react-dom';
import { doc, serverTimestamp, setDoc, updateDoc } from 'firebase/firestore';
import { Check, Copy, ExternalLink, FilePlus2, Save, X } from 'lucide-react';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { buildPdfDeepLink } from '../data/studioExpansionData';
import type { Language } from '../data/types';
import {
  generateSafePdfSlug,
  validatePdfGuideInput,
  type LivePdfGuideItem,
} from '../utils/pdfGuideValidation';

interface AdminPdfModalProps {
  isOpen: boolean;
  lang: Language;
  authorId: string;
  authorName: string;
  editingGuide?: LivePdfGuideItem | null;
  onClose: () => void;
  onSaved: (savedSlug: string) => void;
}

const MODEL_PRESETS = [
  'Google Flow',
  'Gemini',
  'Claude AI',
  'Higgsfield AI',
  'ChatGPT',
  'Suno AI',
  'Midjourney',
  'Kling 3.0',
];

export function AdminPdfModal({
  isOpen,
  lang,
  authorId,
  authorName,
  editingGuide,
  onClose,
  onSaved,
}: AdminPdfModalProps) {
  const isEditing = Boolean(editingGuide && !editingGuide.isStarterGuide);

  const [titleBn, setTitleBn] = useState(editingGuide?.title_bn ?? '');
  const [summaryBn, setSummaryBn] = useState(editingGuide?.summary_bn ?? '');
  const [modelTag, setModelTag] = useState(editingGuide?.modelTag ?? 'Google Flow');
  const [keyword, setKeyword] = useState(editingGuide?.keyword ?? '');
  const [driveUrl, setDriveUrl] = useState(editingGuide?.driveUrl ?? '');
  const [slug, setSlug] = useState(editingGuide?.slug ?? '');
  const [isPublished, setIsPublished] = useState(editingGuide?.isPublished ?? true);

  const [saving, setSaving] = useState(false);
  const [validationErrors, setValidationErrors] = useState<string[]>([]);
  const [savedSlug, setSavedSlug] = useState<string | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || typeof document === 'undefined') return null;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setValidationErrors([]);

    const cleanedKeyword = keyword.trim().toUpperCase() || 'PDFGUIDE';
    const finalSlug = isEditing
      ? editingGuide!.slug
      : slug.trim() || generateSafePdfSlug(cleanedKeyword || modelTag || titleBn);

    const candidate = {
      slug: finalSlug,
      title_bn: titleBn.trim(),
      summary_bn: summaryBn.trim(),
      modelTag: modelTag.trim(),
      keyword: cleanedKeyword,
      driveUrl: driveUrl.trim(),
      isPublished,
      authorId,
      authorName: authorName.trim() || 'Ferdous Rayhan',
    };

    const check = validatePdfGuideInput(candidate);
    if (!check.valid) {
      setValidationErrors(check.errors);
      return;
    }

    setSaving(true);
    try {
      const docRef = doc(db, 'pdfGuides', finalSlug);
      if (isEditing) {
        await updateDoc(docRef, {
          title_bn: candidate.title_bn,
          summary_bn: candidate.summary_bn,
          modelTag: candidate.modelTag,
          keyword: candidate.keyword,
          driveUrl: candidate.driveUrl,
          isPublished: candidate.isPublished,
          authorName: candidate.authorName,
          updatedAt: serverTimestamp(),
        });
      } else {
        await setDoc(docRef, {
          title_bn: candidate.title_bn,
          summary_bn: candidate.summary_bn,
          modelTag: candidate.modelTag,
          keyword: candidate.keyword,
          driveUrl: candidate.driveUrl,
          isPublished: candidate.isPublished,
          authorId: candidate.authorId,
          authorName: candidate.authorName,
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
          `pdfGuides/${finalSlug}`
        );
      } catch {
        setValidationErrors([
          lang === 'bn'
            ? 'PDF সেভ করতে সমস্যা হয়েছে। অনুগ্রহ করে ইন্টারনেট ও অ্যাডমিন অ্যাকাউন্ট যাচাই করে আবার চেষ্টা করুন।'
            : 'Could not save PDF guide. Please check your connection and verified admin account.',
        ]);
      }
    } finally {
      setSaving(false);
    }
  };

  const generatedDeepLink = savedSlug
    ? buildPdfDeepLink(savedSlug, window.location.origin)
    : '';

  const handleCopyDeepLink = async () => {
    if (!generatedDeepLink) return;
    try {
      await navigator.clipboard.writeText(generatedDeepLink);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = generatedDeepLink;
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
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-slate-950/70 backdrop-blur-xs overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label={lang === 'bn' ? 'PDF গাইড যোগ করুন' : 'Add PDF Guide'}
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-3xl bg-white dark:bg-[#0D1216] border border-stone-200 dark:border-white/15 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 px-6 py-4 bg-[#070A0D] border-b border-teal-500/35 text-white flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <FilePlus2 className="w-5 h-5 text-teal-400" />
            <h2 className="text-base sm:text-lg font-extrabold">
              {isEditing
                ? lang === 'bn'
                  ? 'PDF গাইড এডিট করুন'
                  : 'Edit PDF Guide'
                : lang === 'bn'
                ? 'নতুন PDF গাইড যোগ করুন (লাইভ সেভ)'
                : 'Add New PDF Guide (Live Save)'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1.5 rounded-xl bg-white/10 hover:bg-white/20 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {savedSlug ? (
          <div className="p-7 sm:p-9 text-center space-y-5">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-teal-100 dark:bg-teal-500/20 text-teal-700 dark:text-teal-300 flex items-center justify-center">
              <Check className="w-9 h-9" />
            </div>
            <h3 className="text-xl sm:text-2xl font-extrabold text-slate-950 dark:text-white">
              {lang === 'bn'
                ? 'নতুন PDF গাইড লাইভ লাইব্রেরিতে যুক্ত হয়েছে!'
                : 'PDF Guide Published to Live Library!'}
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto">
              {lang === 'bn'
                ? 'এই লিংকটি ফেসবুক কমেন্ট বা ManyChat-এ দিন—ক্লিক করলেই সরাসরি এই PDF গাইডটি আনলক হয়ে ডাউনলোড করা যাবে।'
                : 'Share this link in comments or ManyChat—viewers jump straight to this PDF guide.'}
            </p>
            <div className="p-3.5 rounded-2xl bg-stone-100 dark:bg-white/5 border border-stone-200 dark:border-white/15 font-mono text-xs sm:text-sm text-teal-800 dark:text-teal-300 break-all">
              {generatedDeepLink}
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={handleCopyDeepLink}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-sm cursor-pointer"
              >
                {copiedLink ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                <span>
                  {copiedLink
                    ? lang === 'bn'
                      ? 'লিংক কপি হয়েছে!'
                      : 'Copied!'
                    : lang === 'bn'
                    ? 'PDF শেয়ার লিংক কপি করুন'
                    : 'Copy PDF Link'}
                </span>
              </button>
              <button
                type="button"
                onClick={() => onSaved(savedSlug)}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-teal-700 hover:bg-teal-600 text-white font-bold text-sm cursor-pointer"
              >
                <span>{lang === 'bn' ? 'PDF লাইব্রেরিতে দেখুন' : 'View in PDF Library'}</span>
                <ExternalLink className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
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
                  {lang === 'bn' ? 'PDF গাইডের শিরোনাম *' : 'PDF Guide Title *'}
                </label>
                <input
                  type="text"
                  required
                  value={titleBn}
                  onChange={(e) => setTitleBn(e.target.value)}
                  placeholder="যেমন: ফ্রি AI দিয়ে সিনেমাটিক ভিডিও বানানোর সম্পূর্ণ গাইড"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-teal-500"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-extrabold text-slate-700 dark:text-slate-200 mb-1.5">
                  {lang === 'bn'
                    ? 'Google Drive বা PDF ডাউনলোড লিংক (https://...) *'
                    : 'Google Drive or PDF Download Link (https://...) *'}
                </label>
                <input
                  type="url"
                  required
                  value={driveUrl}
                  onChange={(e) => setDriveUrl(e.target.value)}
                  placeholder="https://drive.google.com/file/d/.../view"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm font-mono text-slate-900 dark:text-white focus:outline-none focus:border-teal-500"
                />
              </div>

              <div>
                <label className="block text-xs font-extrabold text-slate-700 dark:text-slate-200 mb-1.5">
                  {lang === 'bn' ? 'AI মডেল / টপিক ট্যাগ *' : 'AI Model / Topic Tag *'}
                </label>
                <input
                  type="text"
                  required
                  value={modelTag}
                  onChange={(e) => setModelTag(e.target.value)}
                  placeholder="যেমন: Google Flow"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-teal-500"
                />
              </div>

              <div>
                <label className="block text-xs font-extrabold text-slate-700 dark:text-slate-200 mb-1.5">
                  {lang === 'bn' ? 'কীওয়ার্ড (কমেন্ট/অটো-DM) *' : 'Keyword (Comment/DM) *'}
                </label>
                <input
                  type="text"
                  required
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value.toUpperCase())}
                  placeholder="যেমন: FREEVIDEO"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm font-mono uppercase text-slate-900 dark:text-white focus:outline-none focus:border-teal-500"
                />
              </div>

              <div className="sm:col-span-2 flex flex-wrap gap-1.5">
                {MODEL_PRESETS.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setModelTag(preset)}
                    className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-teal-50 dark:bg-teal-500/15 text-teal-800 dark:text-teal-300 border border-teal-200/80 dark:border-teal-500/30 hover:bg-teal-100 cursor-pointer"
                  >
                    {preset}
                  </button>
                ))}
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-extrabold text-slate-700 dark:text-slate-200 mb-1.5">
                  {lang === 'bn' ? 'সংক্ষিপ্ত বিবরণ *' : 'Short Description *'}
                </label>
                <textarea
                  required
                  rows={3}
                  value={summaryBn}
                  onChange={(e) => setSummaryBn(e.target.value)}
                  placeholder="এই PDF গাইডটিতে কী কী ধাপ, প্রম্পট ও টিপস রয়েছে তা সংক্ষেপে লিখুন..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-teal-500"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-extrabold text-slate-700 dark:text-slate-200 mb-1.5">
                  {lang === 'bn'
                    ? 'কাস্টম লিংক স্লাগ (খালি রাখলে অটো তৈরি হবে)'
                    : 'Custom Slug (auto-generated if blank)'}
                </label>
                <input
                  type="text"
                  disabled={isEditing}
                  value={slug}
                  onChange={(e) => setSlug(e.target.value.replace(/[^a-zA-Z0-9_-]/g, ''))}
                  placeholder="free-ai-video-guide"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm font-mono text-slate-900 dark:text-white disabled:opacity-60 focus:outline-none focus:border-teal-500"
                />
              </div>
            </div>

            <label className="inline-flex items-center gap-2.5 cursor-pointer pt-1">
              <input
                type="checkbox"
                checked={isPublished}
                onChange={(e) => setIsPublished(e.target.checked)}
                className="w-4 h-4 rounded accent-teal-600"
              />
              <span className="text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-200">
                {lang === 'bn'
                  ? 'পাবলিকলি প্রকাশ করুন (সব ভিজিটর PDF লাইব্রেরিতে দেখতে ও ডাউনলোড করতে পারবে)'
                  : 'Publish publicly (all visitors can view and download in PDF Library)'}
              </span>
            </label>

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
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-600 text-white text-xs sm:text-sm font-extrabold shadow-md disabled:opacity-60 cursor-pointer"
              >
                <Save className="w-4 h-4" />
                <span>
                  {saving
                    ? lang === 'bn'
                      ? 'সেভ হচ্ছে...'
                      : 'Saving...'
                    : isEditing
                    ? lang === 'bn'
                      ? 'আপডেট সেভ করুন'
                      : 'Save Changes'
                    : lang === 'bn'
                    ? 'PDF গাইড পাবলিশ করুন'
                    : 'Publish PDF Guide'}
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
