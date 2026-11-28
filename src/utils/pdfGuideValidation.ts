import type { ValidationResult } from './showcaseValidation';

export interface LivePdfGuideItem {
  slug: string;
  title_bn: string;
  summary_bn: string;
  modelTag: string;
  keyword: string;
  driveUrl: string;
  isPublished: boolean;
  authorId?: string;
  authorName?: string;
  createdAtMs?: number;
  updatedAtMs?: number;
  isStarterGuide?: boolean;
}

// Verbatim constraints synchronized with firebase-blueprint.json & firestore.rules
export const PDF_GUIDE_LIMITS = {
  ID_MAX: 128,
  ID_REGEX: /^[a-zA-Z0-9_-]+$/,
  TITLE_MIN: 2,
  TITLE_MAX: 160,
  SUMMARY_MIN: 2,
  SUMMARY_MAX: 600,
  MODEL_TAG_MIN: 1,
  MODEL_TAG_MAX: 80,
  KEYWORD_MIN: 1,
  KEYWORD_MAX: 40,
  URL_MIN: 10,
  URL_MAX: 600,
  HTTPS_REGEX: /^https:\/\/.*$/,
  AUTHOR_NAME_MAX: 80,
} as const;

export function generateSafePdfSlug(titleOrKeyword: string): string {
  const ascii = titleOrKeyword
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .slice(0, 42);
  const suffix = Math.random().toString(36).slice(2, 7);
  const base = ascii.length >= 2 ? ascii : 'pdf-guide';
  return `${base}-${suffix}`.slice(0, PDF_GUIDE_LIMITS.ID_MAX);
}

export function validatePdfGuideInput(input: {
  slug: string;
  title_bn: string;
  summary_bn: string;
  modelTag: string;
  keyword: string;
  driveUrl: string;
  isPublished: boolean;
  authorId: string;
  authorName: string;
}): ValidationResult {
  const errors: string[] = [];

  if (
    !input.slug ||
    input.slug.length > PDF_GUIDE_LIMITS.ID_MAX ||
    !PDF_GUIDE_LIMITS.ID_REGEX.test(input.slug)
  ) {
    errors.push('স্লাগ আইডি কেবল ইংরেজি অক্ষর, সংখ্যা, হাইফেন (-) বা আন্ডারস্কোর (_) হতে হবে।');
  }

  const title = input.title_bn.trim();
  if (title.length < PDF_GUIDE_LIMITS.TITLE_MIN || title.length > PDF_GUIDE_LIMITS.TITLE_MAX) {
    errors.push(`গাইডের শিরোনাম ${PDF_GUIDE_LIMITS.TITLE_MIN}-${PDF_GUIDE_LIMITS.TITLE_MAX} অক্ষরের মধ্যে হতে হবে।`);
  }

  const summary = input.summary_bn.trim();
  if (summary.length < PDF_GUIDE_LIMITS.SUMMARY_MIN || summary.length > PDF_GUIDE_LIMITS.SUMMARY_MAX) {
    errors.push(`সংক্ষিপ্ত বিবরণ ${PDF_GUIDE_LIMITS.SUMMARY_MIN}-${PDF_GUIDE_LIMITS.SUMMARY_MAX} অক্ষরের মধ্যে হতে হবে।`);
  }

  const modelTag = input.modelTag.trim();
  if (modelTag.length < PDF_GUIDE_LIMITS.MODEL_TAG_MIN || modelTag.length > PDF_GUIDE_LIMITS.MODEL_TAG_MAX) {
    errors.push('টুল বা মডেলের নাম লিখুন (সর্বোচ্চ ৮০ অক্ষর)।');
  }

  const keyword = input.keyword.trim();
  if (keyword.length < PDF_GUIDE_LIMITS.KEYWORD_MIN || keyword.length > PDF_GUIDE_LIMITS.KEYWORD_MAX) {
    errors.push('একটি সংক্ষিপ্ত কীওয়ার্ড দিন (যেমন: FLOW বা CLAUDE)।');
  }

  const driveUrl = input.driveUrl.trim();
  if (
    driveUrl.length < PDF_GUIDE_LIMITS.URL_MIN ||
    driveUrl.length > PDF_GUIDE_LIMITS.URL_MAX ||
    !PDF_GUIDE_LIMITS.HTTPS_REGEX.test(driveUrl)
  ) {
    errors.push('সঠিক https:// দিয়ে শুরু হওয়া Google Drive বা PDF লিংক দিন।');
  }

  if (!input.authorId || !PDF_GUIDE_LIMITS.ID_REGEX.test(input.authorId)) {
    errors.push('অবৈধ authorId।');
  }

  if (!input.authorName.trim() || input.authorName.length > PDF_GUIDE_LIMITS.AUTHOR_NAME_MAX) {
    errors.push('অবৈধ authorName।');
  }

  return { valid: errors.length === 0, errors };
}
