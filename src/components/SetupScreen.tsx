import { useEffect, useState } from 'react';
import { History, Minus, Play, Plus, RotateCcw, Users, X } from 'lucide-react';
import { getPoolCount } from '../data/players';
import type {
  DifficultyMode,
  FormatMode,
  LeagueFilter,
  MatchConfig,
  MatchHistoryEntry,
  PlayerGroup,
  SavedActiveMatch,
} from '../types/game';
import { DIFFICULTY_INFO, FORMATIONS, LEAGUE_FILTER_LABELS } from '../types/game';
import { BrandLogo } from './BrandLogo';

interface SetupScreenProps {
  usedCount: number;
  totalVerifiedCount: number;
  history: MatchHistoryEntry[];
  groups: PlayerGroup[];
  initialGroupId: string | null;
  lastConfig: MatchConfig | null;
  savedMatch: SavedActiveMatch | null;
  onStart: (config: MatchConfig) => void;
  onResumeMatch: () => void;
  onDiscardSavedMatch: () => void;
  onResetUsedPool: () => void;
  onClearHistory: () => void;
  onOpenRules: () => void;
  onOpenGroups: () => void;
}

const LEAGUE_OPTIONS: LeagueFilter[] = ['top5', 'arab'];
const DIFFICULTY_OPTIONS: DifficultyMode[] = ['easy', 'medium', 'hard'];

export function SetupScreen({
  usedCount,
  totalVerifiedCount,
  history,
  groups,
  initialGroupId,
  lastConfig,
  savedMatch,
  onStart,
  onResumeMatch,
  onDiscardSavedMatch,
  onResetUsedPool,
  onClearHistory,
  onOpenRules,
  onOpenGroups,
}: SetupScreenProps) {
  const [p1Name, setP1Name] = useState(lastConfig?.p1Name || 'أحمد');
  const [p2Name, setP2Name] = useState(lastConfig?.p2Name || 'زيد');
  const [selectedGroupId, setSelectedGroupId] = useState<string | null>(initialGroupId);
  const [format, setFormat] = useState<FormatMode>(lastConfig?.format || '5v5');
  const [difficulty, setDifficulty] = useState<DifficultyMode>(lastConfig?.difficulty || 'medium');
  const [includeRetired, setIncludeRetired] = useState<boolean>(lastConfig?.includeRetired ?? false);
  const [budget, setBudget] = useState<number>(
    lastConfig?.initialBudget || FORMATIONS['5v5'].defaultBudget
  );
  const [selectedLeagues, setSelectedLeagues] = useState<LeagueFilter[]>(
    lastConfig?.selectedLeagues?.length ? lastConfig.selectedLeagues : ['top5', 'arab']
  );
  const [showHistory, setShowHistory] = useState(false);

  useEffect(() => {
    if (!initialGroupId) return;
    const found = groups.find((g) => g.id === initialGroupId);
    if (found) {
      setSelectedGroupId(found.id);
      if (found.p1Name) setP1Name(found.p1Name);
      if (found.p2Name) setP2Name(found.p2Name);
    }
  }, [initialGroupId, groups]);

  const handleApplyGroup = (group: PlayerGroup) => {
    setSelectedGroupId(group.id);
    if (group.p1Name) setP1Name(group.p1Name);
    if (group.p2Name) setP2Name(group.p2Name);
  };

  const activeCount = getPoolCount(selectedLeagues, difficulty, includeRetired);
  const minNeeded = FORMATIONS[format].count * 2;

  const handleSelectFormat = (next: FormatMode) => {
    setFormat(next);
    setBudget(FORMATIONS[next].defaultBudget);
  };

  const toggleLeague = (lg: LeagueFilter) => {
    setSelectedLeagues((prev) => {
      if (prev.includes(lg)) {
        if (prev.length === 1) return prev;
        return prev.filter((x) => x !== lg);
      }
      return [...prev, lg];
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onStart({
      p1Name: p1Name.trim() || 'اللاعب 1',
      p2Name: p2Name.trim() || 'اللاعب 2',
      format,
      difficulty,
      includeRetired,
      initialBudget: Math.max(20, Math.min(500, budget)),
      selectedLeagues,
    });
  };

  return (
    <div className="mx-auto w-full max-w-5xl px-3 sm:px-6 py-4 sm:py-10 pb-24 space-y-3.5">
      {savedMatch && (
        <div className="rounded-2xl border border-[#E0784D]/55 bg-[#2B3631] px-3.5 py-2.5 flex items-center justify-between gap-3 animate-subtle-fade">
          <div className="min-w-0">
            <div className="font-cairo font-bold text-xs sm:text-sm text-[#F5EFE4] truncate">
              مباراة غير مكتملة: {savedMatch.p1.name} × {savedMatch.p2.name}
            </div>
            <div className="font-tajawal text-xs text-[#BAC9C1] tabular-nums">
              {FORMATIONS[savedMatch.config.format].shortAr} · الجولة {savedMatch.roundIndex + 1} من {savedMatch.plans.length}
            </div>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={onResumeMatch}
              className="h-9 px-3 rounded-lg bg-[#E0784D] text-[#1C120E] font-cairo font-extrabold text-xs inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
            >
              <Play className="h-3.5 w-3.5" />
              متابعة
            </button>
            <button
              type="button"
              onClick={onDiscardSavedMatch}
              aria-label="إلغاء المباراة المحفوظة"
              className="h-9 w-9 inline-flex items-center justify-center rounded-lg border border-[#45564E] bg-[#232C28] text-[#BAC9C1] hover:text-[#F5EFE4] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-start">
        {/* Compact Intro Column (tight on mobile, generous on desktop) */}
        <div className="lg:col-span-5 space-y-3 lg:pt-6 text-right">
          <div className="hidden lg:block mb-3">
            <BrandLogo variant="hero" />
          </div>
          <h1 className="font-cairo font-extrabold text-xl sm:text-2xl lg:text-3xl leading-snug text-[#F5EFE4] [text-wrap:balance]">
            مزاد كرة القدم 1 ضد 1 على أفضل تشكيلة
          </h1>
          <p className="font-tajawal text-xs sm:text-sm text-[#C9D2CC] leading-relaxed">
            اللعبة تعرض النجم بصورة واضحة، تتزايدون شفوياً بجانب بعضكم، ثم تحددون من اشتراه والمبلغ — والخصم يأخذ البديل بنفس المركز ببلاش.
          </p>
          <div className="hidden lg:flex items-center gap-5 pt-4 border-t border-[#E2D6BE]/15 text-xs font-tajawal text-[#BAC9C1] tabular-nums">
            <span>
              <strong className="font-cairo text-lg text-[#E2D6BE] block">{totalVerifiedCount}</strong>
              لاعب بصورة موثقة
            </span>
            <span>
              <strong className="font-cairo text-lg text-[#F5EFE4] block">3</strong>
              مستويات صعوبة
            </span>
            <span>
              <strong className="font-cairo text-lg text-[#F5EFE4] block">3</strong>
              تشكيلات لعب
            </span>
          </div>
        </div>

        {/* Compact Mobile-First Setup Form */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 rounded-2xl border border-[#E2D6BE]/22 bg-[#2B3631] p-3.5 sm:p-5 shadow-[0_14px_36px_rgba(0,0,0,0.25)] space-y-3.5 sm:space-y-4"
        >
          {/* Player names side-by-side even on narrow phones (always freely editable) */}
          <div className="space-y-2">
            <div className="grid grid-cols-2 gap-2.5">
              <label className="block min-w-0">
                <span className="block font-cairo font-semibold text-xs text-[#E2D6BE] mb-1">
                  اسم اللاعب الأول
                </span>
                <input
                  type="text"
                  value={p1Name}
                  onChange={(e) => {
                    setP1Name(e.target.value);
                    setSelectedGroupId(null);
                  }}
                  maxLength={16}
                  placeholder="أحمد"
                  className="w-full h-10 sm:h-11 rounded-xl border border-[#45564E] bg-[#202925] px-3 text-sm font-cairo font-semibold text-[#F5EFE4] placeholder:text-[#73887E] focus:border-[#E2D6BE] focus:outline-none focus:ring-1 focus:ring-[#E2D6BE]"
                />
              </label>

              <label className="block min-w-0">
                <span className="block font-cairo font-semibold text-xs text-[#E2D6BE] mb-1">
                  اسم اللاعب الثاني
                </span>
                <input
                  type="text"
                  value={p2Name}
                  onChange={(e) => {
                    setP2Name(e.target.value);
                    setSelectedGroupId(null);
                  }}
                  maxLength={16}
                  placeholder="زيد"
                  className="w-full h-10 sm:h-11 rounded-xl border border-[#45564E] bg-[#202925] px-3 text-sm font-cairo font-semibold text-[#F5EFE4] placeholder:text-[#73887E] focus:border-[#E2D6BE] focus:outline-none focus:ring-1 focus:ring-[#E2D6BE]"
                />
              </label>
            </div>

            {/* Optional Quick-Pick from Saved 2-Player Groups */}
            {groups.length > 0 ? (
              <div className="rounded-xl border border-[#3E4E46] bg-[#232C28] p-2.5 space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 text-[11px] font-cairo font-semibold text-[#BAC9C1]">
                    <Users className="h-3.5 w-3.5 text-[#E2D6BE]" />
                    اختيار سريع من مجموعاتي
                  </span>
                  <button
                    type="button"
                    onClick={onOpenGroups}
                    className="text-[10px] font-tajawal text-[#E2D6BE] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    إدارة
                  </button>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {groups.map((g) => {
                    const active = selectedGroupId === g.id || (p1Name.trim() === g.p1Name && p2Name.trim() === g.p2Name);
                    return (
                      <button
                        key={g.id}
                        type="button"
                        onClick={() => handleApplyGroup(g)}
                        className={`h-8 px-2.5 rounded-lg border text-xs font-cairo font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                          active
                            ? 'border-[#E2D6BE] bg-[#E2D6BE] text-[#1D2622]'
                            : 'border-[#45564E] bg-[#2B3631] text-[#D6DFDA] hover:border-[#93A79D]'
                        }`}
                      >
                        {g.name}
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-end">
                <button
                  type="button"
                  onClick={onOpenGroups}
                  className="inline-flex items-center gap-1 text-[11px] font-tajawal text-[#BAC9C1] hover:text-[#E2D6BE] cursor-pointer"
                >
                  <Users className="h-3 w-3 text-[#E2D6BE]" />
                  احفظ أسماء اللاعبين في «مجموعاتي» للاختيار السريع
                </button>
              </div>
            )}
          </div>

          {/* Formation Selector: crisp short labels that NEVER overflow on 360px */}
          <div>
            <div className="font-cairo font-semibold text-xs text-[#C9D2CC] mb-1.5">
              حجم التشكيلة
            </div>
            <div className="grid grid-cols-3 gap-2">
              {(['5v5', '6v6', '11v11'] as FormatMode[]).map((mode) => {
                const info = FORMATIONS[mode];
                const active = format === mode;
                return (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => handleSelectFormat(mode)}
                    className={`min-h-[48px] min-w-0 rounded-xl border px-2 py-1.5 text-center transition-colors cursor-pointer ${
                      active
                        ? 'border-[#E2D6BE] bg-[#E2D6BE] text-[#1D2622]'
                        : 'border-[#45564E] bg-[#232C28] text-[#F2EDE3] hover:border-[#93A79D]'
                    }`}
                  >
                    <div className="font-cairo font-bold text-xs sm:text-sm whitespace-nowrap truncate">
                      {info.shortAr}
                    </div>
                    <div
                      className={`font-tajawal text-[10px] tabular-nums whitespace-nowrap ${
                        active ? 'text-[#2B3631]' : 'text-[#9EB0A6]'
                      }`}
                    >
                      {info.count} لاعبين
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Difficulty Selector */}
          <div>
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <span className="font-cairo font-semibold text-xs text-[#C9D2CC]">مستوى الصعوبة</span>
              <span className="font-tajawal text-[11px] text-[#E2D6BE] truncate">
                {DIFFICULTY_INFO[difficulty].descAr}
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {DIFFICULTY_OPTIONS.map((mode) => {
                const active = difficulty === mode;
                return (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setDifficulty(mode)}
                    className={`min-h-[40px] min-w-0 rounded-xl border px-2 text-xs sm:text-sm font-cairo font-bold transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'border-[#E2D6BE] bg-[#3B4A43] text-[#F7F3EB] ring-1 ring-[#E2D6BE]/40'
                        : 'border-[#45564E] bg-[#232C28] text-[#BAC9C1] hover:border-[#93A79D]'
                    }`}
                  >
                    {DIFFICULTY_INFO[mode].labelAr}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Simplified League Filters: Top 5 + Arab */}
          <div>
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <span className="font-cairo font-semibold text-xs text-[#C9D2CC]">الدوريات</span>
              <span className="text-[11px] font-tajawal text-[#9EB0A6] tabular-nums">
                {activeCount} لاعباً جاهزاً
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {LEAGUE_OPTIONS.map((lg) => {
                const active = selectedLeagues.includes(lg);
                return (
                  <button
                    key={lg}
                    type="button"
                    onClick={() => toggleLeague(lg)}
                    className={`min-h-[40px] min-w-0 rounded-xl border px-2.5 text-xs font-cairo font-bold transition-colors cursor-pointer truncate ${
                      active
                        ? 'border-[#E2D6BE]/75 bg-[#3B4A43] text-[#F7F3EB]'
                        : 'border-[#45564E] bg-[#232C28] text-[#9EB0A6] hover:text-[#F2EDE3]'
                    }`}
                  >
                    {LEAGUE_FILTER_LABELS[lg]}
                  </button>
                );
              })}
            </div>
            {activeCount < minNeeded && (
              <p className="mt-1.5 text-[11px] text-[#E2D6BE] font-tajawal">
                سيتم التوسيع تلقائياً لتغطية جميع جولات {FORMATIONS[format].titleAr}.
              </p>
            )}
          </div>

          {/* Budget + Retired Toggle Row */}
          <div className="grid grid-cols-2 gap-2.5 items-end">
            <div>
              <div className="font-cairo font-semibold text-xs text-[#C9D2CC] mb-1.5">
                الميزانية
              </div>
              <div className="flex items-center justify-between h-10 rounded-xl border border-[#45564E] bg-[#202925] px-1">
                <button
                  type="button"
                  onClick={() => setBudget((b) => Math.max(40, b - 10))}
                  aria-label="إنقاص الميزانية"
                  className="h-8 w-8 inline-flex items-center justify-center rounded-lg text-[#C9D2CC] hover:bg-[#313E38] cursor-pointer"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="font-cairo font-extrabold text-sm text-[#E2D6BE] tabular-nums">
                  {budget}M
                </span>
                <button
                  type="button"
                  onClick={() => setBudget((b) => Math.min(500, b + 10))}
                  aria-label="زيادة الميزانية"
                  className="h-8 w-8 inline-flex items-center justify-center rounded-lg text-[#C9D2CC] hover:bg-[#313E38] cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <div>
              <div className="font-cairo font-semibold text-xs text-[#C9D2CC] mb-1.5">
                الأساطير المعتزلون
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={includeRetired}
                onClick={() => setIncludeRetired((v) => !v)}
                className={`w-full h-10 rounded-xl border px-3 flex items-center justify-between gap-2 text-xs font-cairo font-bold transition-colors cursor-pointer ${
                  includeRetired
                    ? 'border-[#E2D6BE] bg-[#3B4A43] text-[#F7F3EB]'
                    : 'border-[#45564E] bg-[#202925] text-[#9EB0A6]'
                }`}
              >
                <span className="truncate">{includeRetired ? 'مُفعّل' : 'بدون معتزلين'}</span>
                <span
                  className={`h-4 w-7 rounded-full relative transition-colors shrink-0 ${
                    includeRetired ? 'bg-[#E2D6BE]' : 'bg-[#45564E]'
                  }`}
                >
                  <span
                    className={`absolute top-0.5 h-3 w-3 rounded-full transition-transform ${
                      includeRetired ? 'left-0.5 bg-[#1D2622]' : 'right-0.5 bg-[#C9D2CC]'
                    }`}
                  />
                </span>
              </button>
            </div>
          </div>

          {/* Primary Start Button */}
          <button
            type="submit"
            className="w-full min-h-[48px] rounded-xl bg-[#E2D6BE] text-[#1D2622] font-cairo font-extrabold text-base hover:bg-[#EEE6D6] active:scale-[0.99] transition shadow-[0_8px_22px_rgba(0,0,0,0.2)] cursor-pointer"
          >
            ابدأ المزاد
          </button>

          {/* Compact Utility Row */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-tajawal text-[#BAC9C1] pt-0.5">
            <button
              type="button"
              onClick={onOpenRules}
              className="hover:text-[#F5EFE4] underline underline-offset-4 cursor-pointer whitespace-nowrap"
            >
              طريقة اللعب
            </button>

            <div className="flex items-center gap-3">
              {usedCount > 0 && (
                <button
                  type="button"
                  onClick={onResetUsedPool}
                  className="inline-flex items-center gap-1 hover:text-[#E2D6BE] cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="h-3 w-3" />
                  تصفير ({usedCount})
                </button>
              )}
              {history.length > 0 && (
                <button
                  type="button"
                  onClick={() => setShowHistory((v) => !v)}
                  className="inline-flex items-center gap-1 hover:text-[#F5EFE4] cursor-pointer whitespace-nowrap"
                >
                  <History className="h-3 w-3" />
                  السجل ({history.length})
                </button>
              )}
            </div>
          </div>
        </form>
      </div>

      {/* Optional Match History Ledger */}
      {showHistory && history.length > 0 && (
        <div className="mt-5 rounded-2xl border border-[#45564E] bg-[#2B3631] p-4 animate-subtle-fade">
          <div className="flex items-center justify-between gap-4 mb-3">
            <h2 className="font-cairo font-bold text-sm text-[#F5EFE4]">آخر المباريات</h2>
            <button
              type="button"
              onClick={onClearHistory}
              className="text-[11px] font-tajawal text-[#BAC9C1] hover:text-[#E2D6BE] cursor-pointer"
            >
              مسح السجل
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-right text-xs">
              <thead className="border-b border-[#E2D6BE]/15 text-[#9EB0A6] font-cairo">
                <tr>
                  <th className="py-2 pl-3">النمط</th>
                  <th className="py-2 pl-3">المواجهة</th>
                  <th className="py-2 pl-3">الفائز</th>
                  <th className="py-2">النتيجة</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#3A4942] font-tajawal">
                {history.slice(0, 8).map((entry) => (
                  <tr key={entry.id}>
                    <td className="py-2 pl-3 text-[#C9D2CC] whitespace-nowrap">
                      {FORMATIONS[entry.format].shortAr}
                    </td>
                    <td className="py-2 pl-3 text-[#F2EDE3] whitespace-nowrap">
                      {entry.p1Name} × {entry.p2Name}
                    </td>
                    <td className="py-2 pl-3 font-cairo font-bold text-[#E2D6BE] whitespace-nowrap">
                      {entry.isDraw ? 'تعادل' : entry.winnerName}
                    </td>
                    <td className="py-2 text-[#BAC9C1] tabular-nums whitespace-nowrap">
                      {entry.p1Score} - {entry.p2Score}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
