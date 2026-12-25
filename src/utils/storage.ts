import type { MatchConfig, MatchHistoryEntry, PlayerGroup, SavedActiveMatch } from '../types/game';

const USED_PLAYERS_KEY = 'tashkeelati_used_players_v1';
const HISTORY_KEY = 'tashkeelati_history_v1';
const PHOTO_CACHE_KEY = 'tashkeelati_photo_cache_v1';
const SOUND_KEY = 'tashkeelati_sound_v1';
const GROUPS_KEY = 'malabi_groups_v1';
const ACTIVE_MATCH_KEY = 'malabi_active_match_v1';
const LAST_CONFIG_KEY = 'malabi_last_config_v1';

export function loadUsedPlayerIds(): Set<string> {
  try {
    const raw = localStorage.getItem(USED_PLAYERS_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return new Set();
    return new Set(parsed.filter((x): x is string => typeof x === 'string'));
  } catch {
    return new Set();
  }
}

export function saveUsedPlayerIds(ids: Set<string>): void {
  try {
    localStorage.setItem(USED_PLAYERS_KEY, JSON.stringify(Array.from(ids)));
  } catch {
    // Ignore storage quota errors
  }
}

export function resetUsedPlayerIds(): void {
  try {
    localStorage.removeItem(USED_PLAYERS_KEY);
  } catch {
    // Ignore
  }
}

function isValidHistoryEntry(x: unknown): x is MatchHistoryEntry {
  if (!x || typeof x !== 'object') return false;
  const e = x as Partial<MatchHistoryEntry>;
  return (
    typeof e.id === 'string' &&
    typeof e.p1Name === 'string' &&
    typeof e.p2Name === 'string' &&
    typeof e.winnerName === 'string' &&
    typeof e.p1Score === 'number' &&
    typeof e.p2Score === 'number' &&
    (e.format === '5v5' || e.format === '6v6' || e.format === '11v11')
  );
}

export function loadMatchHistory(): MatchHistoryEntry[] {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter(isValidHistoryEntry).slice(0, 30) : [];
  } catch {
    return [];
  }
}

export function addMatchHistory(entry: MatchHistoryEntry): MatchHistoryEntry[] {
  const existing = loadMatchHistory();
  const next = [entry, ...existing.filter((e) => e.id !== entry.id)].slice(0, 30);
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(next));
  } catch {
    // Ignore
  }
  return next;
}

export function clearMatchHistory(): void {
  try {
    localStorage.removeItem(HISTORY_KEY);
  } catch {
    // Ignore
  }
}

export function loadPhotoCache(): Record<string, string> {
  try {
    const raw = localStorage.getItem(PHOTO_CACHE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function savePhotoCache(cache: Record<string, string>): void {
  try {
    localStorage.setItem(PHOTO_CACHE_KEY, JSON.stringify(cache));
  } catch {
    // Ignore
  }
}

export function loadSoundEnabled(): boolean {
  try {
    const raw = localStorage.getItem(SOUND_KEY);
    return raw === null ? true : raw === '1';
  } catch {
    return true;
  }
}

export function saveSoundEnabled(enabled: boolean): void {
  try {
    localStorage.setItem(SOUND_KEY, enabled ? '1' : '0');
  } catch {
    // Ignore
  }
}

export function loadGroups(): PlayerGroup[] {
  try {
    const raw = localStorage.getItem(GROUPS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .map((g): PlayerGroup | null => {
        if (!g || typeof g.id !== 'string' || typeof g.name !== 'string') return null;
        if (typeof g.p1Name === 'string' && typeof g.p2Name === 'string') {
          return {
            id: g.id,
            name: g.name,
            p1Name: g.p1Name,
            p2Name: g.p2Name,
            createdAt: typeof g.createdAt === 'string' ? g.createdAt : new Date().toISOString(),
          };
        }
        // Migrate old multi-member format to 2-player pair
        if (Array.isArray(g.members)) {
          return {
            id: g.id,
            name: g.name,
            p1Name: typeof g.members[0] === 'string' ? g.members[0] : '',
            p2Name: typeof g.members[1] === 'string' ? g.members[1] : '',
            createdAt: typeof g.createdAt === 'string' ? g.createdAt : new Date().toISOString(),
          };
        }
        return null;
      })
      .filter((g): g is PlayerGroup => g !== null && Boolean(g.p1Name.trim() || g.p2Name.trim()));
  } catch {
    return [];
  }
}

export function saveGroups(groups: PlayerGroup[]): void {
  try {
    localStorage.setItem(GROUPS_KEY, JSON.stringify(groups));
  } catch {
    // Ignore
  }
}

function isValidPlayerObj(x: unknown): boolean {
  if (!x || typeof x !== 'object') return false;
  const p = x as Record<string, unknown>;
  return (
    typeof p.id === 'string' &&
    typeof p.nameAr === 'string' &&
    typeof p.rating === 'number' &&
    (p.position === 'GK' || p.position === 'DEF' || p.position === 'MID' || p.position === 'FWD')
  );
}

function isValidSideObj(x: unknown): boolean {
  if (!x || typeof x !== 'object') return false;
  const s = x as Record<string, unknown>;
  return (
    typeof s.name === 'string' &&
    typeof s.budget === 'number' &&
    Number.isFinite(s.budget) &&
    s.budget >= 0 &&
    typeof s.initialBudget === 'number' &&
    s.initialBudget >= s.budget &&
    Array.isArray(s.picks)
  );
}

export function loadActiveMatch(): SavedActiveMatch | null {
  try {
    const raw = localStorage.getItem(ACTIVE_MATCH_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<SavedActiveMatch>;
    if (
      !parsed ||
      typeof parsed.matchId !== 'string' ||
      !parsed.config ||
      !Array.isArray(parsed.plans) ||
      parsed.plans.length === 0 ||
      typeof parsed.roundIndex !== 'number' ||
      !Number.isInteger(parsed.roundIndex) ||
      parsed.roundIndex < 0 ||
      parsed.roundIndex >= parsed.plans.length ||
      !isValidSideObj(parsed.p1) ||
      !isValidSideObj(parsed.p2) ||
      !Array.isArray(parsed.outcomes)
    ) {
      return null;
    }

    const plansValid = parsed.plans.every(
      (rp) =>
        rp &&
        rp.slot &&
        typeof rp.slot.index === 'number' &&
        isValidPlayerObj(rp.auctionPlayer) &&
        isValidPlayerObj(rp.altPlayer) &&
        rp.auctionPlayer.id !== rp.altPlayer.id &&
        rp.auctionPlayer.position === rp.slot.position &&
        rp.altPlayer.position === rp.slot.position
    );
    if (!plansValid) return null;

    const seenRounds = new Set<number>();
    for (const o of parsed.outcomes) {
      if (
        !o ||
        typeof o.roundIndex !== 'number' ||
        o.roundIndex < 0 ||
        o.roundIndex >= parsed.plans.length ||
        seenRounds.has(o.roundIndex) ||
        (o.winnerIndex !== 0 && o.winnerIndex !== 1) ||
        typeof o.winningPrice !== 'number' ||
        !Number.isSafeInteger(o.winningPrice) ||
        o.winningPrice < 0 ||
        !isValidPlayerObj(o.auctionPlayer) ||
        !isValidPlayerObj(o.altPlayer)
      ) {
        return null;
      }
      seenRounds.add(o.roundIndex);
    }

    return parsed as SavedActiveMatch;
  } catch {
    return null;
  }
}

export function saveActiveMatch(match: SavedActiveMatch): void {
  try {
    localStorage.setItem(ACTIVE_MATCH_KEY, JSON.stringify(match));
  } catch {
    // Ignore
  }
}

export function clearActiveMatch(): void {
  try {
    localStorage.removeItem(ACTIVE_MATCH_KEY);
  } catch {
    // Ignore
  }
}

export function loadLastConfig(): MatchConfig | null {
  try {
    const raw = localStorage.getItem(LAST_CONFIG_KEY);
    if (!raw) return null;
    const c = JSON.parse(raw) as Partial<MatchConfig>;
    if (!c || (c.format !== '5v5' && c.format !== '6v6' && c.format !== '11v11')) return null;
    if (c.difficulty !== 'easy' && c.difficulty !== 'medium' && c.difficulty !== 'hard') return null;
    if (!Array.isArray(c.selectedLeagues) || c.selectedLeagues.length === 0) return null;
    const validLeagues = c.selectedLeagues.filter(
      (x): x is 'top5' | 'arab' => x === 'top5' || x === 'arab'
    );
    return {
      p1Name: typeof c.p1Name === 'string' && c.p1Name.trim() ? c.p1Name : 'أحمد',
      p2Name: typeof c.p2Name === 'string' && c.p2Name.trim() ? c.p2Name : 'زيد',
      format: c.format,
      difficulty: c.difficulty,
      includeRetired: Boolean(c.includeRetired),
      initialBudget: typeof c.initialBudget === 'number' && c.initialBudget >= 20 ? c.initialBudget : 100,
      selectedLeagues: validLeagues.length > 0 ? validLeagues : ['top5', 'arab'],
    };
  } catch {
    return null;
  }
}

export function saveLastConfig(config: MatchConfig): void {
  try {
    localStorage.setItem(LAST_CONFIG_KEY, JSON.stringify(config));
  } catch {
    // Ignore
  }
}
