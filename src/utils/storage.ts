import type { BookmarkRecord } from '../data/types';

export const BOOKMARKS_STORAGE_KEY = 'ai_atlas_bookmarks_v1';
export const RECENT_STORAGE_KEY = 'ai_atlas_recent_v1';
export const MAX_RECENT_ITEMS = 12;

export function toggleBookmarkList(
  current: BookmarkRecord[],
  item: Omit<BookmarkRecord, 'savedAt'>
): BookmarkRecord[] {
  const exists = current.some((entry) => entry.id === item.id);
  if (exists) {
    return current.filter((entry) => entry.id !== item.id);
  }
  return [{ ...item, savedAt: Date.now() }, ...current];
}

export function pushRecentList(
  current: BookmarkRecord[],
  item: Omit<BookmarkRecord, 'savedAt'>,
  maxItems = MAX_RECENT_ITEMS
): BookmarkRecord[] {
  const filtered = current.filter((entry) => entry.id !== item.id);
  return [{ ...item, savedAt: Date.now() }, ...filtered].slice(0, maxItems);
}

export function readStoredList(key: string): BookmarkRecord[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (x): x is BookmarkRecord =>
        x && typeof x.id === 'string' && typeof x.title_en === 'string' && typeof x.title_bn === 'string'
    );
  } catch {
    return [];
  }
}

export function writeStoredList(key: string, items: BookmarkRecord[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, JSON.stringify(items));
  } catch {
    // Ignore storage quota errors cleanly
  }
}
