// Small, build-time data that every page of the new design needs (menu thumbnails, category names and URLs).
// Fetched once per build and shared, so 300+ pages don't each hit the Google Sheet.
import { getVideosForCategory, getVideoPages, type Video } from './sheets';
import { showcases } from '../data/ai-showcases';

// short keys used by the new design's scripts → the real site's URLs (unchanged, Google knows them)
export const CAT_KEYS = ['bar', 'bat', 'birthday', 'wedding', 'trip', 'ai', 'other'] as const;
export const CAT_URL: Record<string, string> = {
  bar: '/מצגות/bar_mitzva', bat: '/מצגות/bat_mitzva', birthday: '/מצגות/birthday',
  wedding: '/מצגות/wedding', trip: '/מצגות/trip', other: '/מצגות/other', ai: '/שדרוגי-ai',
};
export const SHEET_KEY: Record<string, string> = {
  bar: 'bar_mitzva', bat: 'bat_mitzva', birthday: 'birthday', wedding: 'wedding', trip: 'trip', other: 'other',
};
export const CAT_LABEL: Record<string, { label: string; h1: string }> = {
  bar: { label: 'בר מצווה', h1: 'מצגות בר מצווה' },
  bat: { label: 'בת מצווה', h1: 'מצגות בת מצווה' },
  birthday: { label: 'ימי הולדת', h1: 'מצגות ימי הולדת' },
  wedding: { label: 'חתונות', h1: 'מצגות חתונות' },
  trip: { label: 'טיולים', h1: 'מצגות טיולים' },
  ai: { label: 'סרטוני AI', h1: 'סרטוני AI' },
  other: { label: 'עוד מצגות', h1: 'מצגות שוות לכל אירוע' },
};

export type NavCats = Record<string, { label: string; h1: string; items: { img: string }[] }>;

let cached: Promise<NavCats> | null = null;
export function getNavCats(): Promise<NavCats> {
  if (!cached) cached = (async () => {
    const out: NavCats = {};
    for (const k of CAT_KEYS) {
      let imgs: string[] = [];
      try {
        if (k === 'ai') imgs = showcases.filter(s => !s.hideFromGrid).map(s => s.thumbnailIsVideo ? (s.original?.src || s.portrait?.src || '') : s.thumbnail);
        else imgs = (await getVideosForCategory(SHEET_KEY[k])).map(v => v.thumbnail);
      } catch { /* a tab that failed to load: the menu just shows fewer pictures */ }
      out[k] = { ...CAT_LABEL[k], items: imgs.filter(Boolean).slice(0, 8).map(img => ({ img })) };
    }
    return out;
  })();
  return cached;
}

// one fetch per category / per build, shared by every presentation page
const catCache = new Map<string, Promise<Video[]>>();
export function getCatVideos(sheetKey: string): Promise<Video[]> {
  if (!catCache.has(sheetKey)) catCache.set(sheetKey, getVideosForCategory(sheetKey).catch(() => []));
  return catCache.get(sheetKey)!;
}
let pagesCache: ReturnType<typeof getVideoPages> | null = null;
export function getVideoPagesCached() {
  if (!pagesCache) pagesCache = getVideoPages().catch(() => []);
  return pagesCache;
}
