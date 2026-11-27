import type { StudioCategoryId } from '../data/studioDirectory';

export type AppPageId = 'home' | 'tools' | 'video-studio' | 'library' | 'map';

export type DirectoryViewId = StudioCategoryId | 'hub' | 'free' | 'compare';

export interface ParsedRoute {
  page: AppPageId;
  showcaseId: string | null;
}

export interface PageMeta {
  id: AppPageId;
  path: string;
  nav_bn: string;
  nav_en: string;
  title_bn: string;
  title_en: string;
  accentHex: string;
}

export const VALID_DIRECTORY_VIEWS: ReadonlySet<DirectoryViewId> = new Set<DirectoryViewId>([
  'hub',
  'free',
  'compare',
  'video',
  'chat',
  'image',
  'audio',
  'editing',
  'research',
  'marketing',
  'files',
  'design',
  'coding',
  'budget-models',
]);

export const APP_PAGES: PageMeta[] = [
  {
    id: 'home',
    path: '/',
    nav_bn: 'হোম',
    nav_en: 'Home',
    title_bn: 'Rayhan AI Studio | AI ডিরেক্টরি, PDF গাইড ও প্রম্পট লাইব্রেরি',
    title_en: 'Rayhan AI Studio — AI Tools Directory, PDF Guides & Prompt Library',
    accentHex: '#F59E0B',
  },
  {
    id: 'tools',
    path: '/tools',
    nav_bn: 'AI ডিরেক্টরি',
    nav_en: 'AI Directory',
    title_bn: 'AI টুলস ডিরেক্টরি, সরাসরি Visit ও গাইড — Rayhan AI Studio',
    title_en: 'AI Tools Directory & Flagship Tool Guides — Rayhan AI Studio',
    accentHex: '#0F766E',
  },
  {
    id: 'video-studio',
    path: '/video-studio',
    nav_bn: 'PDF গাইড সিরিজ',
    nav_en: 'PDF Guides',
    title_bn: '৮ ধাপের PDF গাইড সিরিজ — Rayhan AI Studio',
    title_en: '8-Step AI PDF Guide Series — Rayhan AI Studio',
    accentHex: '#D97706',
  },
  {
    id: 'library',
    path: '/library',
    nav_bn: 'প্রম্পট লাইব্রেরি',
    nav_en: 'Prompt Library',
    title_bn: 'প্রম্পট লাইব্রেরি ও রিসার্চ ভল্ট — Rayhan AI Studio',
    title_en: 'Prompt Library & Research Vault — Rayhan AI Studio',
    accentHex: '#F59E0B',
  },
  {
    id: 'map',
    path: '/map',
    nav_bn: 'AI মানচিত্র',
    nav_en: 'AI Map',
    title_bn: 'ইন্টারেক্টিভ AI মানচিত্র — Rayhan AI Studio',
    title_en: 'Interactive AI Knowledge Map — Rayhan AI Studio',
    accentHex: '#0D9488',
  },
];

const PATH_TO_PAGE = new Map<string, AppPageId>([
  ['/', 'home'],
  ['/tools', 'tools'],
  ['/models', 'tools'],
  ['/learn', 'tools'],
  ['/video-studio', 'video-studio'],
  ['/create', 'video-studio'],
  ['/workflows', 'video-studio'],
  ['/library', 'library'],
  ['/prompts', 'library'],
  ['/map', 'map'],
]);

const PAGE_TO_PATH = new Map<AppPageId, string>(APP_PAGES.map((p) => [p.id, p.path]));

export function parseDirectoryView(pathname: string): DirectoryViewId {
  const cleaned = pathname.replace(/\/+$/, '') || '/';
  const match = cleaned.match(/^\/tools\/([a-z0-9-]+)$/i);
  if (match) {
    const candidate = match[1].toLowerCase() as DirectoryViewId;
    if (VALID_DIRECTORY_VIEWS.has(candidate)) {
      return candidate;
    }
  }
  return 'hub';
}

export function getPathForDirectoryView(view: DirectoryViewId): string {
  if (view === 'hub') return '/tools';
  return `/tools/${encodeURIComponent(view)}`;
}

export function parseFullRoute(pathname: string): ParsedRoute {
  const cleaned = pathname.replace(/\/+$/, '') || '/';
  const directShowcase = cleaned.match(/^\/p\/([a-zA-Z0-9_-]{1,128})$/);
  if (directShowcase) {
    return { page: 'library', showcaseId: directShowcase[1] };
  }
  const directToolCategory = cleaned.match(/^\/tools\/([a-z0-9-]+)$/i);
  if (
    directToolCategory &&
    VALID_DIRECTORY_VIEWS.has(directToolCategory[1].toLowerCase() as DirectoryViewId)
  ) {
    return { page: 'tools', showcaseId: null };
  }
  return {
    page: PATH_TO_PAGE.get(cleaned) ?? 'home',
    showcaseId: null,
  };
}

export function parseRoute(pathname: string): AppPageId {
  return parseFullRoute(pathname).page;
}

export function getPathForPage(page: AppPageId, showcaseId?: string | null): string {
  if (page === 'library' && showcaseId) {
    return `/p/${encodeURIComponent(showcaseId)}`;
  }
  return PAGE_TO_PATH.get(page) ?? '/';
}

export function getPageMeta(page: AppPageId): PageMeta {
  return APP_PAGES.find((p) => p.id === page) ?? APP_PAGES[0];
}
