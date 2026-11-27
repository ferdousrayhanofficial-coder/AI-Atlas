export type ShowcaseCategory =
  | 'video-generation'
  | 'viral-reels'
  | 'cinematic-ad'
  | 'image-art'
  | 'audio-music'
  | 'research-vault';

export const SHOWCASE_CATEGORIES: ShowcaseCategory[] = [
  'video-generation',
  'viral-reels',
  'cinematic-ad',
  'image-art',
  'audio-music',
  'research-vault',
];

export interface ShowcasePromptStep {
  stepLabel: string;
  toolName: string;
  toolUrl: string;
  promptText: string;
  usageGuide: string;
}

export interface ShowcaseItem {
  id: string;
  title: string;
  summary: string;
  category: ShowcaseCategory;
  videoUrl: string;
  thumbnailUrl: string;
  toolsUsed: string[];
  prompts: ShowcasePromptStep[];
  researchNotes: string;
  isPublished: boolean;
  authorId: string;
  authorName: string;
  createdAtMs?: number;
  updatedAtMs?: number;
  isStarterDemo?: boolean;
}

// Verbatim constraints synchronized with firebase-blueprint.json & firestore.rules
export const SHOWCASE_LIMITS = {
  ID_MAX: 128,
  ID_REGEX: /^[a-zA-Z0-9_-]+$/,
  TITLE_MIN: 2,
  TITLE_MAX: 160,
  SUMMARY_MIN: 2,
  SUMMARY_MAX: 600,
  URL_MAX: 500,
  HTTPS_REGEX: /^(|https:\/\/.*)$/,
  THUMB_REGEX: /^(|https:\/\/.*|\/assets\/.*)$/,
  TOOLS_MAX: 12,
  TOOL_NAME_MAX: 60,
  PROMPTS_MAX: 15,
  STEP_LABEL_MAX: 100,
  PROMPT_TOOL_MAX: 80,
  PROMPT_URL_MAX: 300,
  PROMPT_TEXT_MAX: 3000,
  USAGE_GUIDE_MAX: 1500,
  RESEARCH_NOTES_MAX: 4000,
  AUTHOR_NAME_MAX: 80,
} as const;

export function generateSafeShowcaseSlug(title: string): string {
  const ascii = title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .slice(0, 42);
  const suffix = Math.random().toString(36).slice(2, 7);
  const base = ascii.length >= 3 ? ascii : 'rayhan-studio';
  return `${base}-${suffix}`.slice(0, SHOWCASE_LIMITS.ID_MAX);
}

export interface ValidationResult {
  valid: boolean;
  errors: string[];
}

export function validateShowcaseInput(input: {
  id: string;
  title: string;
  summary: string;
  category: string;
  videoUrl: string;
  thumbnailUrl: string;
  toolsUsed: string[];
  prompts: ShowcasePromptStep[];
  researchNotes: string;
  authorId: string;
  authorName: string;
  isPublished: boolean;
}): ValidationResult {
  const errors: string[] = [];

  if (
    !input.id ||
    input.id.length > SHOWCASE_LIMITS.ID_MAX ||
    !SHOWCASE_LIMITS.ID_REGEX.test(input.id)
  ) {
    errors.push('Invalid showcase slug ID (must match letters, numbers, hyphens, underscores).');
  }

  const title = input.title.trim();
  if (title.length < SHOWCASE_LIMITS.TITLE_MIN || title.length > SHOWCASE_LIMITS.TITLE_MAX) {
    errors.push(`Title must be ${SHOWCASE_LIMITS.TITLE_MIN}-${SHOWCASE_LIMITS.TITLE_MAX} characters.`);
  }

  const summary = input.summary.trim();
  if (summary.length < SHOWCASE_LIMITS.SUMMARY_MIN || summary.length > SHOWCASE_LIMITS.SUMMARY_MAX) {
    errors.push(`Summary must be ${SHOWCASE_LIMITS.SUMMARY_MIN}-${SHOWCASE_LIMITS.SUMMARY_MAX} characters.`);
  }

  if (!SHOWCASE_CATEGORIES.includes(input.category as ShowcaseCategory)) {
    errors.push('Invalid category.');
  }

  if (
    input.videoUrl.length > SHOWCASE_LIMITS.URL_MAX ||
    !SHOWCASE_LIMITS.HTTPS_REGEX.test(input.videoUrl)
  ) {
    errors.push('Video URL must be empty or a valid https:// URL (max 500 chars).');
  }

  if (
    input.thumbnailUrl.length > SHOWCASE_LIMITS.URL_MAX ||
    !SHOWCASE_LIMITS.THUMB_REGEX.test(input.thumbnailUrl)
  ) {
    errors.push('Thumbnail URL must be empty or a valid https:// URL (max 500 chars).');
  }

  if (
    !Array.isArray(input.toolsUsed) ||
    input.toolsUsed.length < 1 ||
    input.toolsUsed.length > SHOWCASE_LIMITS.TOOLS_MAX ||
    input.toolsUsed.some((t) => typeof t !== 'string' || !t.trim() || t.length > SHOWCASE_LIMITS.TOOL_NAME_MAX)
  ) {
    errors.push(`Provide 1 to ${SHOWCASE_LIMITS.TOOLS_MAX} valid AI tool names.`);
  }

  if (
    !Array.isArray(input.prompts) ||
    input.prompts.length < 1 ||
    input.prompts.length > SHOWCASE_LIMITS.PROMPTS_MAX
  ) {
    errors.push(`Add 1 to ${SHOWCASE_LIMITS.PROMPTS_MAX} prompt steps.`);
  } else {
    input.prompts.forEach((p, idx) => {
      if (!p.stepLabel.trim() || p.stepLabel.length > SHOWCASE_LIMITS.STEP_LABEL_MAX) {
        errors.push(`Prompt #${idx + 1} needs a step label (max ${SHOWCASE_LIMITS.STEP_LABEL_MAX} chars).`);
      }
      if (!p.toolName.trim() || p.toolName.length > SHOWCASE_LIMITS.PROMPT_TOOL_MAX) {
        errors.push(`Prompt #${idx + 1} needs an AI tool name (max ${SHOWCASE_LIMITS.PROMPT_TOOL_MAX} chars).`);
      }
      if (p.toolUrl.length > SHOWCASE_LIMITS.PROMPT_URL_MAX || !SHOWCASE_LIMITS.HTTPS_REGEX.test(p.toolUrl)) {
        errors.push(`Prompt #${idx + 1} tool URL must be empty or https://.`);
      }
      if (!p.promptText.trim() || p.promptText.length > SHOWCASE_LIMITS.PROMPT_TEXT_MAX) {
        errors.push(`Prompt #${idx + 1} text is required (max ${SHOWCASE_LIMITS.PROMPT_TEXT_MAX} chars).`);
      }
      if (p.usageGuide.length > SHOWCASE_LIMITS.USAGE_GUIDE_MAX) {
        errors.push(`Prompt #${idx + 1} usage guide exceeds ${SHOWCASE_LIMITS.USAGE_GUIDE_MAX} chars.`);
      }
    });
  }

  if (input.researchNotes.length > SHOWCASE_LIMITS.RESEARCH_NOTES_MAX) {
    errors.push(`Research notes max length is ${SHOWCASE_LIMITS.RESEARCH_NOTES_MAX} characters.`);
  }

  if (!input.authorId || !SHOWCASE_LIMITS.ID_REGEX.test(input.authorId)) {
    errors.push('Invalid authorId.');
  }

  if (!input.authorName.trim() || input.authorName.length > SHOWCASE_LIMITS.AUTHOR_NAME_MAX) {
    errors.push('Invalid authorName.');
  }

  return { valid: errors.length === 0, errors };
}

export type EmbeddedVideoInfo =
  | { kind: 'youtube'; embedUrl: string }
  | { kind: 'vimeo'; embedUrl: string }
  | { kind: 'drive'; embedUrl: string }
  | { kind: 'facebook'; embedUrl: string }
  | { kind: 'mp4'; src: string }
  | { kind: 'external'; href: string }
  | { kind: 'none' };

export function parseVideoEmbed(rawUrl: string): EmbeddedVideoInfo {
  const url = rawUrl.trim();
  if (!url || !url.startsWith('https://')) {
    return { kind: 'none' };
  }

  // Direct video files
  if (/\.(mp4|webm|ogg)(\?.*)?$/i.test(url)) {
    return { kind: 'mp4', src: url };
  }

  try {
    const parsed = new URL(url);
    const host = parsed.hostname.replace(/^www\./, '');

    // YouTube watch / shorts / youtu.be
    if (host === 'youtube.com' || host === 'm.youtube.com') {
      const v = parsed.searchParams.get('v');
      if (v && /^[a-zA-Z0-9_-]{6,20}$/.test(v)) {
        return { kind: 'youtube', embedUrl: `https://www.youtube.com/embed/${v}` };
      }
      const shortsMatch = parsed.pathname.match(/^\/shorts\/([a-zA-Z0-9_-]{6,20})/);
      if (shortsMatch) {
        return { kind: 'youtube', embedUrl: `https://www.youtube.com/embed/${shortsMatch[1]}` };
      }
      const embedMatch = parsed.pathname.match(/^\/embed\/([a-zA-Z0-9_-]{6,20})/);
      if (embedMatch) {
        return { kind: 'youtube', embedUrl: `https://www.youtube.com/embed/${embedMatch[1]}` };
      }
    }

    if (host === 'youtu.be') {
      const id = parsed.pathname.replace(/^\//, '').split('/')[0];
      if (id && /^[a-zA-Z0-9_-]{6,20}$/.test(id)) {
        return { kind: 'youtube', embedUrl: `https://www.youtube.com/embed/${id}` };
      }
    }

    // Vimeo
    if (host === 'vimeo.com') {
      const m = parsed.pathname.match(/^\/(\d+)/);
      if (m) {
        return { kind: 'vimeo', embedUrl: `https://player.vimeo.com/video/${m[1]}` };
      }
    }

    // Google Drive file preview
    if (host === 'drive.google.com') {
      const m = parsed.pathname.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
      if (m) {
        return { kind: 'drive', embedUrl: `https://drive.google.com/file/d/${m[1]}/preview` };
      }
    }

    // Facebook video / reel embed plugin
    if (host === 'facebook.com' || host === 'fb.watch' || host === 'm.facebook.com') {
      return {
        kind: 'facebook',
        embedUrl: `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(url)}&show_text=false`,
      };
    }

    return { kind: 'external', href: url };
  } catch {
    return { kind: 'none' };
  }
}

export function buildShowcaseShareUrl(origin: string, showcaseId: string): string {
  const cleanOrigin = origin.replace(/\/+$/, '');
  return `${cleanOrigin}/p/${encodeURIComponent(showcaseId)}`;
}
