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

const RETIRED_IDS = new Set([
  'amer-shafi',
  'hassan-abdel-fattah',
  'shikabala',
  'baha-abdel-rahman',
  'ahmed-hegazi',
]);

/**
 * Manual difficulty strictly based on how well the ARAB football audience knows each player
 * (NOT rating and NOT tier):
 * - easy:   يعرفه حتى المتابع العادي
 * - medium: يعرفه متابع الدوريات
 * - hard:   يعرفه المتابع المدقق فقط
 */
const MANUAL_DIFFICULTY: Record<string, DifficultyMode> = {
  // ===== TOP 5 — GK =====
  'courtois': 'easy',
  'alisson': 'easy',
  'ederson': 'easy',
  'donnarumma': 'easy',
  'ter-stegen': 'easy',
  'oblak': 'easy',
  'neuer': 'easy',
  'emiliano-martinez': 'easy',
  'maignan': 'medium',
  'david-raya': 'medium',
  'yann-sommer': 'medium',
  'unai-simon': 'medium',
  'onana': 'medium',
  'pickford': 'medium',
  'mamardashvili': 'hard',
  'kobel': 'hard',
  'lunin': 'medium',
  'chevalier': 'hard',
  'bauman': 'hard',
  'maignan-bounou-carnesecchi': 'hard',

  // ===== TOP 5 — DEF =====
  'van-dijk': 'easy',
  'ruben-dias': 'easy',
  'saliba': 'easy',
  'rudiger': 'easy',
  'hakimi': 'easy',
  'alexander-arnold': 'easy',
  'carvajal': 'easy',
  'theo-hernandez': 'easy',
  'marquinhos': 'easy',
  'alaba': 'easy',
  'alphonso-davies': 'easy',
  'kounde': 'easy',
  'araujo': 'easy',
  'militao': 'easy',
  'kyle-walker': 'easy',
  'cancelo': 'easy',
  'laporte': 'easy',
  'mazraoui': 'easy',
  'robertson': 'medium',
  'stones': 'medium',
  'konate': 'medium',
  'gvardiol': 'medium',
  'gabriel': 'medium',
  'bastoni': 'medium',
  'dimarco': 'medium',
  'grimaldo': 'medium',
  'frimpong': 'medium',
  'upamecano': 'medium',
  'kim-min-jae': 'medium',
  'lisandro-martinez': 'medium',
  'ben-white': 'medium',
  'cubarsi': 'medium',
  'nuno-mendes': 'medium',
  'ferland-mendy': 'medium',
  'romero': 'medium',
  'akanji': 'medium',
  'pavard': 'medium',
  'james': 'medium',
  'aguerd': 'easy',
  'bremer': 'hard',
  'mendes-tah': 'hard',
  'van-de-ven': 'hard',
  'schlotterbeck': 'hard',
  'calafiori': 'hard',
  'prodl-bastoni-dante': 'hard',
  'karsdorp-di-lorenzo': 'hard',
  'tomori': 'hard',
  'pau-torres': 'hard',

  // ===== TOP 5 — MID =====
  'bellingham': 'easy',
  'rodri': 'easy',
  'de-bruyne': 'easy',
  'valverde': 'easy',
  'odegaard': 'easy',
  'pedri': 'easy',
  'musiala': 'easy',
  'modric': 'easy',
  'rice': 'easy',
  'bruno-fernandes': 'easy',
  'bernardo-silva': 'easy',
  'palmer': 'easy',
  'foden': 'easy',
  'camavinga': 'easy',
  'tchouameni': 'easy',
  'kimmich': 'easy',
  'de-jong': 'easy',
  'gavi': 'easy',
  'casemiro': 'easy',
  'brahim-diaz': 'easy',
  'kante': 'easy',
  'wirtz': 'medium',
  'barella': 'medium',
  'mac-allister': 'medium',
  'vitinha': 'medium',
  'calhanoglu': 'medium',
  'gundogan': 'medium',
  'dani-olmo': 'medium',
  'xhaka': 'medium',
  'szoboszlai': 'medium',
  'enzo-fernandez': 'medium',
  'caicedo': 'medium',
  'bruno-guimaraes': 'medium',
  'maddison': 'medium',
  'de-paul': 'medium',
  'koke': 'medium',
  'joao-neves': 'medium',
  'bennacer': 'medium',
  'amrabat': 'medium',
  'kovacic': 'medium',
  'fabinho': 'medium',
  'reijnders': 'hard',
  'zaire-emery': 'hard',
  'gravenberch': 'medium',
  'fabian-ruiz': 'medium',
  'ounahi': 'hard',
  'brandt': 'hard',
  'sabitzer': 'hard',
  'zielinski': 'hard',
  'pellegrini': 'hard',
  'eze': 'hard',
  'palacios': 'hard',
  'savanier': 'hard',

  // ===== TOP 5 — FWD =====
  'mbappe': 'easy',
  'haaland': 'easy',
  'vinicius': 'easy',
  'salah': 'easy',
  'yamal': 'easy',
  'kane': 'easy',
  'lewandowski': 'easy',
  'saka': 'easy',
  'lautaro': 'easy',
  'griezmann': 'easy',
  'raphinha': 'easy',
  'rodrygo': 'easy',
  'rafael-leao': 'easy',
  'son': 'easy',
  'dembele': 'easy',
  'nico-williams': 'easy',
  'osimhen': 'easy',
  'marmoush': 'easy',
  'dybala': 'easy',
  'benzema': 'easy',
  'neymar': 'easy',
  'aubameyang': 'easy',
  'kvaratskhelia': 'medium',
  'julian-alvarez': 'medium',
  'isak': 'medium',
  'marcus-thuram': 'medium',
  'watkins': 'medium',
  'luis-diaz': 'medium',
  'gakpo': 'medium',
  'barcola': 'medium',
  'sane': 'medium',
  'lookman': 'medium',
  'vlahovic': 'medium',
  'havertz': 'medium',
  'rashford': 'medium',
  'martinelli': 'medium',
  'darwin-nunez': 'medium',
  'doku': 'medium',
  'pulisic': 'medium',
  'kolo-muani': 'medium',
  'lacazette': 'medium',
  'guirassy': 'hard',
  'openda': 'hard',
  'kubot': 'hard',
  'jonathan-david': 'hard',
  'dovbyk': 'hard',
  'sorloth': 'hard',
  'iago-aspas': 'hard',
  'gerard-moreno': 'hard',
  'berardi': 'hard',
  'bowen': 'hard',
  'mitoma': 'hard',

  // ===== LEGENDS (TOP 5) =====
  'buffon': 'easy',
  'casillas': 'easy',
  'maldini': 'easy',
  'puyol': 'easy',
  'roberto-carlos': 'easy',
  'marcelo': 'easy',
  'zidane': 'easy',
  'xavi': 'easy',
  'iniesta': 'easy',
  'pirlo': 'easy',
  'kroos': 'easy',
  'ozil': 'easy',
  'ronaldinho': 'easy',
  'ronaldo-r9': 'easy',
  'henry': 'easy',
  'ibrahimovic': 'easy',
  'rooney': 'easy',
  'bale': 'easy',
  'hazard': 'easy',
  'van-der-sar': 'medium',
  'kahn': 'medium',
  'cafu': 'medium',
  'nesta': 'medium',
  'terry': 'medium',
  'lahm': 'medium',
  'gerrard': 'medium',
  'lampard': 'medium',
  'xabi-alonso': 'medium',
  'drogba': 'easy',
  'etoo': 'medium',
  'robben': 'medium',
  'ribery': 'medium',
  'totti': 'medium',
  'dida': 'hard',
  'zanetti': 'hard',
  'yaya-toure': 'hard',
  'vieira': 'hard',
  'del-piero': 'hard',

  // ===== SAUDI PRO LEAGUE =====
  'bounou': 'easy',
  'mendy-edouard': 'easy',
  'koulibaly': 'easy',
  'saud-abdulhamid': 'easy',
  'al-bulayhi': 'easy',
  'nacho': 'easy',
  'milinkovic-savic': 'easy',
  'ruben-neves': 'easy',
  'salem-al-dawsari': 'easy',
  'ronaldo': 'easy',
  'mane': 'easy',
  'en-nesyri': 'easy',
  'bento': 'medium',
  'rajkovic': 'medium',
  'al-owais': 'medium',
  'renan-lodi': 'medium',
  'ibanez': 'medium',
  'demiral': 'medium',
  'hassan-tambakti': 'medium',
  'kessie': 'medium',
  'aouar': 'medium',
  'otavio': 'medium',
  'wijnaldum': 'medium',
  'malcom': 'medium',
  'talisca': 'medium',
  'ivan-toney': 'medium',
  'diaby': 'medium',
  'al-buraikan': 'medium',
  'trezeguet': 'medium',
  'casteels': 'hard',
  'nawaf-al-aqidi': 'hard',
  'simakan': 'hard',
  'kano': 'medium',
  'musab-al-juwayr': 'hard',
  'gabri-veiga': 'hard',

  // ===== ARAB LEAGUES & STARS =====
  'el-shenawy': 'easy',
  'abdelmonem': 'easy',
  'maaloul': 'medium',
  'emam-ashour': 'easy',
  'zizo': 'easy',
  'afsha': 'medium',
  'shikabala': 'easy',
  'ziyech': 'easy',
  'akram-afif': 'easy',
  'rahimi': 'easy',
  'mahrez': 'easy',
  'mitrovic': 'easy',
  'firmino': 'easy',
  'brozovic': 'medium',
  'jalal-hassan': 'medium',
  'munir-mohamedi': 'medium',
  'khalid-eisa': 'medium',
  'attiyat-allah': 'medium',
  'saiss': 'easy',
  'bensebaini': 'easy',
  'aissa-mandi': 'medium',
  'youcef-atal': 'medium',
  'ahmed-hegazi': 'medium',
  'hassan-al-haydos': 'medium',
  'hannibal-mejbri': 'medium',
  'belaili': 'medium',
  'bounedjah': 'medium',
  'aymen-hussein': 'medium',
  'gouiri': 'medium',
  'hussein-el-shahat': 'medium',
  'almoez-ali': 'medium',
  'ali-mabkhout': 'medium',
  'kaabi': 'medium',
  'zniti': 'hard',
  'barsham': 'medium',
  'mostafa-shobeir': 'hard',
  'meriah': 'hard',
  'mohamed-hany': 'hard',
  'montassar-talbi': 'hard',
  'ali-abdi': 'hard',
  'rebin-sulaka': 'hard',
  'jabrane': 'hard',
  'marouane-attia': 'hard',
  'fares-chaibi': 'hard',
  'ali-jasim': 'hard',
  'ibrahim-adel': 'hard',
  'elias-achouri': 'hard',
  'sasse': 'hard',
  'kodjo-laba': 'hard',
  'awad-mohamed': 'hard',
  'wessam-abou-ali': 'medium',

  // ===== ARAB & SAUDI LEGENDS =====
  'el-hadary': 'easy',
  'wael-gomaa': 'easy',
  'aboutrika': 'easy',
  'majed-abdullah': 'easy',
  'yasser-al-qahtani': 'easy',
  'younis-mahmoud': 'easy',
  'ahmed-hassan': 'medium',
  'mohammed-noor': 'medium',
  'sami-al-jaber': 'medium',
  'rabah-madjer': 'hard',

  // ===== JORDANIAN STARS =====
  'abu-laila': 'medium',
  'amer-shafi': 'easy',
  'yazan-al-arab': 'medium',
  'ehsan-haddad': 'easy',
  'al-taamari': 'easy',
  'yazan-al-naimat': 'easy',
  'hassan-abdel-fattah': 'easy',
  'ali-olwan': 'medium',
  'noor-al-rawabdeh': 'medium',
  'nizar-al-rashdan': 'medium',
  'mahmoud-al-mardi': 'medium',
  'baha-abdel-rahman': 'medium',
  'sharara': 'medium',
  'al-fakhouri': 'hard',
  'noor-bani-atia': 'hard',
  'abdallah-nasib': 'hard',
  'anas-bani-yaseen': 'hard',
  'salem-al-ajalin': 'hard',
  'tareq-khattab': 'hard',
  'ibrahim-sadeh': 'hard',
  'rajaei-ayed': 'hard',
  'saleh-rateb': 'hard',
  'rezq-bani-hani': 'hard',
  'hamza-al-dardour': 'medium',
  'bahaa-faisal': 'hard',
  'ahmad-ersan': 'hard',
};

function inferDifficulty(p: Omit<Player, 'difficulty'> & { difficulty?: DifficultyMode }): DifficultyMode {
  return MANUAL_DIFFICULTY[p.id] ?? p.difficulty ?? 'medium';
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

const ARAB_NATIONALITY_CODES = new Set([
  'EG', 'MA', 'DZ', 'TN', 'LY', 'SD', 'JO', 'PS', 'LB', 'SY', 'IQ',
  'SA', 'AE', 'QA', 'KW', 'BH', 'OM', 'YE', 'MR', 'SO', 'DJ', 'KM',
]);

function matchesLeagueFilter(p: Player, filters: LeagueFilter[]): boolean {
  const active = filters.length > 0 ? filters : (['top5', 'arab'] as LeagueFilter[]);
  const isArabLeague = p.leagueGroup === 'saudi' || p.leagueGroup === 'arab' || p.leagueGroup === 'jordan';
  const isArab = isArabLeague || ARAB_NATIONALITY_CODES.has(p.nationalityCode);
  const isGlobal = p.leagueGroup === 'top5' || p.leagueGroup === 'other';
  if (active.includes('arab') && isArab) return true;
  if (active.includes('top5') && isGlobal) return true;
  return false;
}

function matchesDifficulty(p: Player, difficulty: DifficultyMode): boolean {
  if (difficulty === 'easy') return p.difficulty === 'easy';
  if (difficulty === 'medium') return p.difficulty === 'medium' || p.difficulty === 'easy';
  return p.difficulty === 'hard' || p.difficulty === 'medium';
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

function rollTargetDifficulty(mode: DifficultyMode): DifficultyMode {
  if (mode === 'easy') return 'easy';
  if (mode === 'medium') return Math.random() < 0.7 ? 'medium' : 'easy';
  return Math.random() < 0.7 ? 'hard' : 'medium';
}

function fallbackOrderFor(mode: DifficultyMode, primary: DifficultyMode): DifficultyMode[] {
  if (mode === 'easy') return ['easy'];
  if (mode === 'medium') return primary === 'medium' ? ['medium', 'easy'] : ['easy', 'medium'];
  return primary === 'hard' ? ['hard', 'medium'] : ['medium', 'hard'];
}

/**
 * Builds an anti-repeat round plan using ONLY players with verified real photos.
 * - Strict fame-based weighted draws for BOTH auctionPlayer and altPlayer:
 *   easy: 100% easy | medium: 70% medium / 30% easy | hard: 70% hard / 30% medium
 * - Caps Jordanian players to max 2 per 10 drawn players when using the Arab filter.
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

  const activeLeagues = selectedLeagues.length > 0 ? selectedLeagues : (['top5', 'arab'] as LeagueFilter[]);
  const isArabOnly = activeLeagues.includes('arab') && !activeLeagues.includes('top5');
  const maxJordanCount = isArabOnly ? Math.max(1, Math.floor((slots.length * 2) * 0.2)) : Infinity;

  let expansionReasonAr: string | null = null;
  let pool = filterPlayers(activeLeagues, difficulty, includeRetired);
  if (!hasEnoughPerPosition(pool, countsNeeded)) {
    pool = ALL_PLAYERS.filter(
      (p) =>
        Boolean(p.verifiedPhoto) &&
        matchesLeagueFilter(p, activeLeagues) &&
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
  let jordanCount = 0;
  const plans: RoundPlan[] = [];

  for (const slot of slots) {
    const pickFrom = (
      source: Player[],
      predicate: (p: Player) => boolean,
      respectJordanCap: boolean
    ): Player | null => {
      const list = source.filter(
        (p) =>
          p.position === slot.position &&
          !chosenThisMatch.has(p.id) &&
          (!respectJordanCap || p.nationalityCode !== 'JO' || jordanCount < maxJordanCount) &&
          predicate(p)
      );
      if (list.length === 0) return null;
      return shuffle(list)[0];
    };

    const pickByWeightedDiff = (preferPred: (p: Player) => boolean): Player | null => {
      const primary = rollTargetDifficulty(difficulty);
      const order = fallbackOrderFor(difficulty, primary);

      for (const respectCap of [true, false]) {
        for (const d of order) {
          for (const preferUnused of [true, false]) {
            const withPref = pickFrom(
              pool,
              (p) =>
                p.difficulty === d &&
                (!preferUnused || !effectiveUsed.has(p.id)) &&
                preferPred(p),
              respectCap
            );
            if (withPref) return withPref;

            const anyInDiff = pickFrom(
              pool,
              (p) => p.difficulty === d && (!preferUnused || !effectiveUsed.has(p.id)),
              respectCap
            );
            if (anyInDiff) return anyInDiff;
          }
        }
        // Final fallback if pool had to expand beyond target difficulties
        for (const preferUnused of [true, false]) {
          const picked = pickFrom(
            pool,
            (p) => (!preferUnused || !effectiveUsed.has(p.id)) && preferPred(p),
            respectCap
          );
          if (picked) return picked;

          const anyPicked = pickFrom(
            pool,
            (p) => !preferUnused || !effectiveUsed.has(p.id),
            respectCap
          );
          if (anyPicked) return anyPicked;
        }
      }
      return null;
    };

    let auctionPlayer =
      pickByWeightedDiff((p) => p.tier === 'star') ||
      pool.find((p) => p.position === slot.position && !chosenThisMatch.has(p.id));
    if (!auctionPlayer) {
      throw new Error(`No verified player available for position ${slot.position}`);
    }
    chosenThisMatch.add(auctionPlayer.id);
    if (auctionPlayer.nationalityCode === 'JO') jordanCount++;

    const isFairGap = (p: Player) => {
      const gap = auctionPlayer!.rating - p.rating;
      return gap >= 2 && gap <= 10;
    };

    let altPlayer = pickByWeightedDiff((p) => isFairGap(p));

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
    if (altPlayer.nationalityCode === 'JO') jordanCount++;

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
