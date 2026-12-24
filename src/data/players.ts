import type {
  DifficultyMode,
  FormationSlot,
  LeagueFilter,
  Player,
  PlayerSide,
  Position,
  RoundPlan,
  SquadEvaluation,
} from '../types/game';
import { ARAB_SAUDI_JORDAN } from './playersArabJordan';
import { EUROPE_GK_DEF } from './playersEuropeGkDef';
import { EUROPE_MID_FWD } from './playersEuropeMidFwd';
import { LEGENDS_AND_HARD_PLAYERS } from './playersLegendsAndHard';
import { VERIFIED_PLAYER_PHOTOS } from './verifiedPhotos';

const RETIRED_IDS = new Set(['amer-shafi', 'hassan-abdel-fattah']);

const EASY_STAR_IDS = new Set([
  // World Superstars
  'courtois', 'alisson', 'ederson', 'donnarumma', 'ter-stegen', 'neuer', 'emiliano-martinez', 'oblak', 'maignan',
  'van-dijk', 'ruben-dias', 'saliba', 'rudiger', 'hakimi', 'alexander-arnold', 'carvajal', 'theo-hernandez',
  'alphonso-davies', 'kounde', 'araujo', 'militao', 'marquinhos', 'alaba', 'kyle-walker', 'cancelo', 'koulibaly', 'laporte',
  'bellingham', 'rodri', 'de-bruyne', 'valverde', 'odegaard', 'pedri', 'musiala', 'wirtz', 'modric', 'rice',
  'bruno-fernandes', 'bernardo-silva', 'palmer', 'foden', 'camavinga', 'tchouameni', 'kimmich', 'de-jong',
  'kante', 'milinkovic-savic', 'ruben-neves', 'salem-al-dawsari', 'gavi', 'casemiro', 'brahim-diaz',
  'mbappe', 'haaland', 'vinicius', 'salah', 'yamal', 'kane', 'lewandowski', 'saka', 'lautaro', 'griezmann',
  'raphinha', 'rodrygo', 'rafael-leao', 'son', 'dembele', 'nico-williams', 'osimhen', 'marmoush', 'ronaldo',
  'benzema', 'mahrez', 'mane', 'neymar', 'mitrovic', 'firmino', 'dybala',
  // Big Arab & Jordanian Names Everyone Knows
  'bounou', 'mendy-edouard', 'el-shenawy', 'maaloul', 'abdelmonem', 'emam-ashour', 'zizo', 'shikabala', 'afsha',
  'akram-afif', 'rahimi', 'al-taamari', 'yazan-al-naimat', 'yazan-al-arab', 'abu-laila', 'amer-shafi', 'hassan-abdel-fattah',
]);

const HARD_IDS = new Set([
  'chevalier', 'lunin', 'mamardashvili', 'david-raya', 'unai-simon',
  'calafiori', 'van-de-ven', 'schlotterbeck', 'mendes-tah', 'aguerd', 'cubarsi',
  'joao-neves', 'zaire-emery', 'reijnders', 'gravenberch', 'fabian-ruiz', 'ounahi',
  'openda', 'guirassy', 'kubot', 'dovbyk', 'sorloth', 'jonathan-david', 'barcola',
  'sasse', 'jabrane', 'marouane-attia', 'kodjo-laba', 'al-fakhouri', 'noor-bani-atia',
  'tareq-khattab', 'salem-al-ajalin', 'rajaei-ayed', 'saleh-rateb', 'ibrahim-sadeh', 'rezq-bani-hani',
  'casteels', 'simakan', 'gabri-veiga', 'al-buraikan',
]);

function inferDifficulty(p: Omit<Player, 'difficulty'> & { difficulty?: DifficultyMode }): DifficultyMode {
  if (p.difficulty) return p.difficulty;
  if (EASY_STAR_IDS.has(p.id)) return 'easy';
  if (HARD_IDS.has(p.id)) return 'hard';
  if (p.rating >= 86) return 'easy';
  if (p.rating <= 79 && p.tier === 'alt') return 'hard';
  return 'medium';
}

type RawPlayer = Omit<Player, 'difficulty'> & { difficulty?: DifficultyMode };

const combinedRaw: RawPlayer[] = [
  ...(EUROPE_GK_DEF as RawPlayer[]),
  ...(EUROPE_MID_FWD as RawPlayer[]),
  ...(ARAB_SAUDI_JORDAN as RawPlayer[]),
  ...LEGENDS_AND_HARD_PLAYERS,
];

const seenIds = new Set<string>();
export const ALL_PLAYERS: Player[] = combinedRaw
  .filter((p) => {
    if (seenIds.has(p.id)) return false;
    seenIds.add(p.id);
    return true;
  })
  .map((p) => ({
    ...p,
    difficulty: inferDifficulty(p),
    retired: p.retired ?? RETIRED_IDS.has(p.id),
    verifiedPhoto: VERIFIED_PLAYER_PHOTOS[p.id],
  }));

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function matchesLeagueFilter(p: Player, filters: LeagueFilter[]): boolean {
  const active = filters.length > 0 ? filters : (['top5', 'arab'] as LeagueFilter[]);
  const isArab = p.leagueGroup === 'saudi' || p.leagueGroup === 'arab' || p.leagueGroup === 'jordan';
  if (isArab) return active.includes('arab');
  return active.includes('top5');
}

function matchesDifficulty(p: Player, difficulty: DifficultyMode): boolean {
  if (difficulty === 'easy') return p.difficulty === 'easy';
  if (difficulty === 'medium') return p.difficulty === 'easy' || p.difficulty === 'medium';
  return true;
}

export function filterPlayers(
  selectedLeagues: LeagueFilter[],
  difficulty: DifficultyMode,
  includeRetired: boolean
): Player[] {
  return ALL_PLAYERS.filter(
    (p) =>
      Boolean(p.verifiedPhoto) &&
      matchesLeagueFilter(p, selectedLeagues) &&
      matchesDifficulty(p, difficulty) &&
      (includeRetired || !p.retired)
  );
}

export function getPoolCount(
  selectedLeagues: LeagueFilter[],
  difficulty: DifficultyMode,
  includeRetired: boolean
): number {
  return filterPlayers(selectedLeagues, difficulty, includeRetired).length;
}

function hasEnoughPerPosition(list: Player[], countsNeeded: Record<string, number>): boolean {
  return Object.entries(countsNeeded).every(
    ([pos, req]) => list.filter((p) => p.position === pos).length >= req
  );
}

/**
 * Builds an anti-repeat round plan using ONLY players with verified real photos.
 * Guarantees per-position availability, distinct auction/alt players in every round,
 * weighted difficulty feel, and a fair quality gap between star and free alternative.
 */
export function buildRoundPlans(
  slots: FormationSlot[],
  selectedLeagues: LeagueFilter[],
  difficulty: DifficultyMode,
  includeRetired: boolean,
  usedPlayerIds: Set<string>
): {
  plans: RoundPlan[];
  recycledPositions: Position[];
  recycledPool: boolean;
  expansionReasonAr: string | null;
} {
  const countsNeeded: Record<string, number> = {};
  for (const s of slots) {
    countsNeeded[s.position] = (countsNeeded[s.position] || 0) + 2;
  }

  let expansionReasonAr: string | null = null;
  let pool = filterPlayers(selectedLeagues, difficulty, includeRetired);
  if (!hasEnoughPerPosition(pool, countsNeeded)) {
    pool = ALL_PLAYERS.filter(
      (p) =>
        Boolean(p.verifiedPhoto) &&
        matchesLeagueFilter(p, selectedLeagues) &&
        (includeRetired || !p.retired)
    );
    expansionReasonAr = 'تم توسيع مستوى الصعوبة تلقائياً لتغطية جميع المراكز.';
  }
  if (!hasEnoughPerPosition(pool, countsNeeded)) {
    pool = ALL_PLAYERS.filter(
      (p) => Boolean(p.verifiedPhoto) && (includeRetired || !p.retired)
    );
    expansionReasonAr = 'تم توسيع الدوريات تلقائياً لتغطية جميع المراكز المطلوبة.';
  }
  if (!hasEnoughPerPosition(pool, countsNeeded)) {
    pool = ALL_PLAYERS.filter((p) => Boolean(p.verifiedPhoto));
    expansionReasonAr = 'تم تفعيل جميع اللاعبين المتاحين لتغطية جميع المراكز.';
  }

  // Track which specific positions ran out of unused players and recycle only those
  const recycledPositions: Position[] = [];
  const effectiveUsed = new Set(usedPlayerIds);
  for (const [pos, req] of Object.entries(countsNeeded) as Array<[Position, number]>) {
    const unusedInPos = pool.filter((p) => p.position === pos && !effectiveUsed.has(p.id));
    if (unusedInPos.length < req) {
      recycledPositions.push(pos);
      for (const p of pool) {
        if (p.position === pos) effectiveUsed.delete(p.id);
      }
    }
  }

  const chosenThisMatch = new Set<string>();
  const plans: RoundPlan[] = [];

  for (const slot of slots) {
    const pickFrom = (source: Player[], predicate: (p: Player) => boolean): Player | null => {
      const list = source.filter(
        (p) => p.position === slot.position && !chosenThisMatch.has(p.id) && predicate(p)
      );
      if (list.length === 0) return null;
      return shuffle(list)[0];
    };

    const pickWeightedAuction = (preferUnused: boolean): Player | null => {
      const unusedOk = (p: Player) => !preferUnused || !effectiveUsed.has(p.id);

      if (difficulty === 'hard') {
        const roll = Math.random();
        const target: DifficultyMode = roll < 0.5 ? 'hard' : roll < 0.8 ? 'medium' : 'easy';
        return (
          pickFrom(pool, (p) => unusedOk(p) && p.difficulty === target) ||
          pickFrom(pool, (p) => unusedOk(p) && p.difficulty === 'hard') ||
          pickFrom(pool, (p) => unusedOk(p) && p.difficulty === 'medium') ||
          pickFrom(pool, (p) => unusedOk(p)) ||
          pickFrom(pool, () => true)
        );
      }
      if (difficulty === 'medium') {
        const wantMedium = Math.random() < 0.55;
        const primaryDiff: DifficultyMode = wantMedium ? 'medium' : 'easy';
        return (
          pickFrom(pool, (p) => unusedOk(p) && p.difficulty === primaryDiff && p.tier === 'star') ||
          pickFrom(pool, (p) => unusedOk(p) && p.difficulty === primaryDiff) ||
          pickFrom(pool, (p) => unusedOk(p) && p.tier === 'star') ||
          pickFrom(pool, (p) => unusedOk(p)) ||
          pickFrom(pool, () => true)
        );
      }
      return (
        pickFrom(pool, (p) => unusedOk(p) && p.tier === 'star') ||
        pickFrom(pool, (p) => unusedOk(p)) ||
        pickFrom(pool, () => true)
      );
    };

    let auctionPlayer =
      pickWeightedAuction(true) ||
      pickWeightedAuction(false) ||
      pool.find((p) => p.position === slot.position && !chosenThisMatch.has(p.id));
    if (!auctionPlayer) {
      throw new Error(`No verified player available for position ${slot.position}`);
    }
    chosenThisMatch.add(auctionPlayer.id);

    const isFairGap = (p: Player) => {
      const gap = auctionPlayer!.rating - p.rating;
      return gap >= 3 && gap <= 10;
    };

    let altPlayer =
      pickFrom(pool, (p) => !effectiveUsed.has(p.id) && p.tier === 'alt' && isFairGap(p)) ||
      pickFrom(pool, (p) => !effectiveUsed.has(p.id) && isFairGap(p)) ||
      pickFrom(pool, (p) => !effectiveUsed.has(p.id) && p.tier === 'alt' && p.rating <= auctionPlayer!.rating) ||
      pickFrom(pool, (p) => !effectiveUsed.has(p.id) && p.rating < auctionPlayer!.rating) ||
      pickFrom(pool, (p) => !effectiveUsed.has(p.id)) ||
      pickFrom(pool, (p) => p.tier === 'alt' && p.rating <= auctionPlayer!.rating) ||
      pickFrom(pool, (p) => p.rating < auctionPlayer!.rating) ||
      pickFrom(pool, () => true);

    if (!altPlayer || altPlayer.id === auctionPlayer.id) {
      const verifiedSamePos = ALL_PLAYERS.filter(
        (p) => Boolean(p.verifiedPhoto) && p.position === slot.position && !chosenThisMatch.has(p.id)
      );
      altPlayer = shuffle(verifiedSamePos)[0];
    }
    if (!altPlayer || altPlayer.id === auctionPlayer.id) {
      throw new Error(`No distinct verified alternative available for position ${slot.position}`);
    }
    chosenThisMatch.add(altPlayer.id);

    // Ensure the stronger player is always the main auction star
    if (altPlayer.rating > auctionPlayer.rating) {
      const tmp = auctionPlayer;
      auctionPlayer = altPlayer;
      altPlayer = tmp;
    }

    plans.push({ slot, auctionPlayer, altPlayer });
  }

  return {
    plans,
    recycledPositions,
    recycledPool: recycledPositions.length > 0,
    expansionReasonAr,
  };
}

/**
 * Clean, straightforward squad evaluation based solely on actual drafted player strength
 * (overall average rating and per-line averages — no market value or leftover budget bias).
 */
export function evaluateSquad(side: PlayerSide): SquadEvaluation {
  const count = side.picks.length;
  const emptyLines = { GK: null, DEF: null, MID: null, FWD: null };
  if (count === 0) {
    return {
      avgRating: 0,
      totalScore: 0,
      lineRatings: emptyLines,
      freeCount: 0,
      paidCount: 0,
      totalSpent: 0,
    };
  }

  const avg = (nums: number[]): number | null =>
    nums.length === 0 ? null : Math.round((nums.reduce((a, b) => a + b, 0) / nums.length) * 10) / 10;

  const avgRating = avg(side.picks.map((p) => p.player.rating)) ?? 0;

  const byPos = (pos: Position) =>
    side.picks.filter((p) => p.position === pos).map((p) => p.player.rating);

  const freeCount = side.picks.filter((p) => p.isFree).length;
  const paidCount = count - freeCount;
  const totalSpent = side.initialBudget - side.budget;

  return {
    avgRating,
    totalScore: avgRating,
    lineRatings: {
      GK: avg(byPos('GK')),
      DEF: avg(byPos('DEF')),
      MID: avg(byPos('MID')),
      FWD: avg(byPos('FWD')),
    },
    freeCount,
    paidCount,
    totalSpent,
  };
}
