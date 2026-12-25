export type Position = 'GK' | 'DEF' | 'MID' | 'FWD';

/** Source group inside the dataset */
export type LeagueGroup = 'top5' | 'other' | 'saudi' | 'arab' | 'jordan';

/** Simplified user-facing league toggle requested by user */
export type LeagueFilter = 'top5' | 'arab';

export type DifficultyMode = 'easy' | 'medium' | 'hard';

export type FormatMode = '5v5' | '6v6' | '11v11';

export type KitPattern = 'solid' | 'stripes' | 'sash' | 'halves' | 'hoops';

export interface Player {
  id: string;
  nameAr: string;
  nameEn: string;
  wikiTitle: string;
  position: Position;
  subPosition: string;
  tier: 'star' | 'alt';
  difficulty?: DifficultyMode;
  retired?: boolean;
  rating: number;
  clubAr: string;
  previousClubAr: string;
  leagueAr: string;
  leagueGroup: LeagueGroup;
  nationalityAr: string;
  nationalityCode: string;
  shirtNumber: number;
  kitPrimary: string;
  kitSecondary: string;
  kitPattern: KitPattern;
  summaryAr: string;
  clubCheckedAt?: string;
  verifiedPhoto?: string;
}

export interface FormationSlot {
  index: number;
  position: Position;
  labelAr: string;
  shortAr: string;
  x: number;
  y: number;
}

export interface DraftPick {
  slotIndex: number;
  slotLabelAr: string;
  position: Position;
  player: Player;
  price: number;
  isFree: boolean;
}

export interface RoundPlan {
  slot: FormationSlot;
  auctionPlayer: Player;
  altPlayer: Player;
}

export interface RoundOutcome {
  roundIndex: number;
  slot: FormationSlot;
  auctionPlayer: Player;
  altPlayer: Player;
  winnerIndex: 0 | 1;
  winningPrice: number;
}

export interface PlayerSide {
  name: string;
  budget: number;
  initialBudget: number;
  picks: DraftPick[];
}

export interface MatchConfig {
  p1Name: string;
  p2Name: string;
  format: FormatMode;
  difficulty: DifficultyMode;
  includeRetired: boolean;
  initialBudget: number;
  selectedLeagues: LeagueFilter[];
}

export interface MatchHistoryEntry {
  id: string;
  dateIso: string;
  format: FormatMode;
  difficulty: DifficultyMode;
  p1Name: string;
  p2Name: string;
  p1Score: number;
  p2Score: number;
  winnerName: string;
  isDraw: boolean;
  p1BudgetLeft: number;
  p2BudgetLeft: number;
  judgedBy: 'auto' | 'manual';
}

export interface PlayerGroup {
  id: string;
  name: string;
  p1Name: string;
  p2Name: string;
  createdAt: string;
}

export interface SquadEvaluation {
  avgRating: number;
  totalScore: number;
  lineRatings: {
    GK: number | null;
    DEF: number | null;
    MID: number | null;
    FWD: number | null;
  };
  freeCount: number;
  paidCount: number;
  totalSpent: number;
}

export interface SavedActiveMatch {
  matchId: string;
  config: MatchConfig;
  plans: RoundPlan[];
  roundIndex: number;
  p1: PlayerSide;
  p2: PlayerSide;
  outcomes: RoundOutcome[];
  updatedAt: string;
}

export const POSITION_LABELS: Record<Position, string> = {
  GK: 'حارس مرمى',
  DEF: 'مدافع',
  MID: 'لاعب وسط',
  FWD: 'مهاجم',
};

export const LEAGUE_FILTER_LABELS: Record<LeagueFilter, string> = {
  top5: 'النجوم العالميين',
  arab: 'الدوري العربي',
};

export const DIFFICULTY_INFO: Record<DifficultyMode, { labelAr: string; descAr: string }> = {
  easy: { labelAr: 'سهل', descAr: 'أشهر النجوم فقط' },
  medium: { labelAr: 'متوسط', descAr: 'خليط نجوم ومعروفين' },
  hard: { labelAr: 'صعب', descAr: 'كل اللاعبين + أسماء صعبة' },
};

export const FORMATIONS: Record<
  FormatMode,
  { titleAr: string; shortAr: string; count: number; defaultBudget: number; slots: FormationSlot[] }
> = {
  '5v5': {
    titleAr: 'خماسي',
    shortAr: 'خماسي',
    count: 5,
    defaultBudget: 100,
    slots: [
      { index: 0, position: 'GK', labelAr: 'حارس المرمى', shortAr: 'حارس', x: 50, y: 86 },
      { index: 1, position: 'DEF', labelAr: 'المدافع', shortAr: 'دفاع', x: 50, y: 65 },
      { index: 2, position: 'MID', labelAr: 'وسط أيمن', shortAr: 'وسط', x: 75, y: 44 },
      { index: 3, position: 'MID', labelAr: 'وسط أيسر', shortAr: 'وسط', x: 25, y: 44 },
      { index: 4, position: 'FWD', labelAr: 'المهاجم', shortAr: 'هجوم', x: 50, y: 19 },
    ],
  },
  '6v6': {
    titleAr: 'سداسي',
    shortAr: 'سداسي',
    count: 6,
    defaultBudget: 120,
    slots: [
      { index: 0, position: 'GK', labelAr: 'حارس المرمى', shortAr: 'حارس', x: 50, y: 87 },
      { index: 1, position: 'DEF', labelAr: 'مدافع أيمن', shortAr: 'دفاع', x: 70, y: 67 },
      { index: 2, position: 'DEF', labelAr: 'مدافع أيسر', shortAr: 'دفاع', x: 30, y: 67 },
      { index: 3, position: 'MID', labelAr: 'وسط أيمن', shortAr: 'وسط', x: 74, y: 42 },
      { index: 4, position: 'MID', labelAr: 'وسط أيسر', shortAr: 'وسط', x: 26, y: 42 },
      { index: 5, position: 'FWD', labelAr: 'رأس الحربة', shortAr: 'هجوم', x: 50, y: 17 },
    ],
  },
  '11v11': {
    titleAr: '11 لاعب',
    shortAr: '11 لاعب',
    count: 11,
    defaultBudget: 250,
    slots: [
      { index: 0, position: 'GK', labelAr: 'حارس المرمى', shortAr: 'GK', x: 50, y: 90 },
      { index: 1, position: 'DEF', labelAr: 'ظهير أيمن', shortAr: 'RB', x: 84, y: 70 },
      { index: 2, position: 'DEF', labelAr: 'قلب دفاع أيمن', shortAr: 'CB', x: 61, y: 73 },
      { index: 3, position: 'DEF', labelAr: 'قلب دفاع أيسر', shortAr: 'CB', x: 39, y: 73 },
      { index: 4, position: 'DEF', labelAr: 'ظهير أيسر', shortAr: 'LB', x: 16, y: 70 },
      { index: 5, position: 'MID', labelAr: 'وسط أيمن', shortAr: 'CM', x: 74, y: 47 },
      { index: 6, position: 'MID', labelAr: 'وسط ارتكاز', shortAr: 'CDM', x: 50, y: 52 },
      { index: 7, position: 'MID', labelAr: 'وسط أيسر', shortAr: 'CAM', x: 26, y: 47 },
      { index: 8, position: 'FWD', labelAr: 'جناح أيمن', shortAr: 'RW', x: 80, y: 24 },
      { index: 9, position: 'FWD', labelAr: 'رأس الحربة', shortAr: 'ST', x: 50, y: 15 },
      { index: 10, position: 'FWD', labelAr: 'جناح أيسر', shortAr: 'LW', x: 20, y: 24 },
    ],
  },
};
