import { useEffect, useState } from 'react';
import { VERIFIED_PLAYER_PHOTOS } from '../data/verifiedPhotos';
import type { Player } from '../types/game';
import { loadPhotoCache, savePhotoCache } from './storage';

const memoryCache: Record<string, string> = loadPhotoCache();
const notFoundCache = new Set<string>();
const inflight = new Map<string, Promise<string | null>>();

function isSafeWikimediaUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return (
      parsed.protocol === 'https:' &&
      (parsed.hostname === 'upload.wikimedia.org' ||
        parsed.hostname === 'thumb.wikimedia.org')
    );
  } catch {
    return false;
  }
}

function isLikelyPortrait(url: string): boolean {
  const low = url.toLowerCase();
  return !(
    low.includes('.svg') ||
    low.includes('flag') ||
    low.includes('logo') ||
    low.includes('crest') ||
    low.includes('kit_body') ||
    low.includes('shirt') ||
    low.includes('coat_of_arms') ||
    low.includes('placeholder') ||
    low.includes('silhouette') ||
    low.includes('stadium')
  );
}

/** Immediately warms the browser cache for upcoming verified player photos */
export async function prefetchPlayerPhotos(players: Player[]): Promise<void> {
  const missingFromVerified: Player[] = [];

  for (const p of players) {
    const verified = p.verifiedPhoto || VERIFIED_PLAYER_PHOTOS[p.id];
    if (verified && isSafeWikimediaUrl(verified)) {
      memoryCache[p.wikiTitle] = verified;
      const img = new Image();
      img.referrerPolicy = 'no-referrer';
      img.src = verified;
    } else if (!memoryCache[p.wikiTitle] && !notFoundCache.has(p.wikiTitle)) {
      missingFromVerified.push(p);
    }
  }

  if (missingFromVerified.length === 0) return;

  // Fallback live lookup on English Wikipedia (allowing both upload. & thumb. wikimedia hosts)
  const titlesParam = missingFromVerified.slice(0, 30).map((p) => p.wikiTitle).join('|');
  const url =
    `https://en.wikipedia.org/w/api.php?action=query&redirects=1` +
    `&titles=${encodeURIComponent(titlesParam)}` +
    `&prop=pageimages&piprop=thumbnail&pithumbsize=500&format=json&origin=*`;

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 6500);
    const res = await fetch(url, { signal: controller.signal });
    clearTimeout(timeout);
    if (!res.ok) return;
    const data = await res.json();
    const pages: Record<string, { title?: string; thumbnail?: { source?: string } }> =
      data?.query?.pages || {};
    const titleToThumb = new Map<string, string>();
    for (const page of Object.values(pages)) {
      const src = page.thumbnail?.source;
      if (page.title && src && isSafeWikimediaUrl(src) && isLikelyPortrait(src)) {
        titleToThumb.set(page.title, src);
      }
    }
    let updated = false;
    for (const p of missingFromVerified) {
      const thumb = titleToThumb.get(p.wikiTitle);
      if (thumb) {
        memoryCache[p.wikiTitle] = thumb;
        updated = true;
      }
    }
    if (updated) savePhotoCache(memoryCache);
  } catch {
    // Offline or blocked — jersey fallback handles gracefully
  }
}

export async function fetchSinglePlayerPhoto(player: Player): Promise<string | null> {
  const verified = player.verifiedPhoto || VERIFIED_PLAYER_PHOTOS[player.id];
  if (verified && isSafeWikimediaUrl(verified)) {
    return verified;
  }
  if (memoryCache[player.wikiTitle]) return memoryCache[player.wikiTitle];
  if (notFoundCache.has(player.wikiTitle)) return null;
  if (inflight.has(player.wikiTitle)) return inflight.get(player.wikiTitle)!;

  const promise = (async () => {
    // Try EN Wikipedia first, then AR Wikipedia fallback
    const lookups: Array<[string, string]> = [
      ['en.wikipedia.org', player.wikiTitle],
      ['ar.wikipedia.org', player.nameAr],
    ];
    for (const [host, title] of lookups) {
      try {
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 5500);
        const url =
          `https://${host}/w/api.php?action=query&redirects=1` +
          `&titles=${encodeURIComponent(title)}` +
          `&prop=pageimages&piprop=thumbnail&pithumbsize=500&format=json&origin=*`;
        const res = await fetch(url, { signal: controller.signal });
        clearTimeout(timeout);
        if (!res.ok) continue;
        const data = await res.json();
        const pages = Object.values(
          (data?.query?.pages || {}) as Record<string, { thumbnail?: { source?: string } }>
        );
        const src = pages.find((pg) => pg?.thumbnail?.source)?.thumbnail?.source;
        if (src && isSafeWikimediaUrl(src) && isLikelyPortrait(src)) {
          memoryCache[player.wikiTitle] = src;
          savePhotoCache(memoryCache);
          return src;
        }
      } catch {
        // continue
      }
    }
    notFoundCache.add(player.wikiTitle);
    return null;
  })();

  inflight.set(player.wikiTitle, promise);
  return promise;
}

export function usePlayerPhoto(player: Player | null): string | null {
  const verified = player ? player.verifiedPhoto || VERIFIED_PLAYER_PHOTOS[player.id] : null;
  const title = player?.wikiTitle ?? '';

  const [photoUrl, setPhotoUrl] = useState<string | null>(() => {
    if (verified && isSafeWikimediaUrl(verified)) return verified;
    return title && memoryCache[title] ? memoryCache[title] : null;
  });

  useEffect(() => {
    if (!player) {
      setPhotoUrl(null);
      return;
    }
    const direct = player.verifiedPhoto || VERIFIED_PLAYER_PHOTOS[player.id];
    if (direct && isSafeWikimediaUrl(direct)) {
      setPhotoUrl(direct);
      return;
    }
    if (memoryCache[player.wikiTitle]) {
      setPhotoUrl(memoryCache[player.wikiTitle]);
      return;
    }
    let active = true;
    setPhotoUrl(null);
    fetchSinglePlayerPhoto(player).then((url) => {
      if (active) setPhotoUrl(url);
    });
    return () => {
      active = false;
    };
  }, [player]);

  return photoUrl;
}
