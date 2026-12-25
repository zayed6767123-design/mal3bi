import { useState } from 'react';
import {
  Check,
  Copy,
  Link2,
  LogOut,
  MessageCircle,
  Minus,
  Play,
  Plus,
  Send,
  Share2,
  Users,
  Wifi,
  WifiOff,
} from 'lucide-react';
import { getPoolCount } from '../data/players';
import type {
  DifficultyMode,
  FormatMode,
  LeagueFilter,
  MatchConfig,
} from '../types/game';
import { DIFFICULTY_INFO, FORMATIONS, LEAGUE_FILTER_LABELS } from '../types/game';
import type { OnlineRoomSettings, OnlineRoomSnapshot } from '../types/online';
import { getCleanGameUrl } from '../utils/shareResultCard';

interface OnlineLobbyScreenProps {
  lastConfig: MatchConfig | null;
  initialRoomCode: string;
  connectionStatus: 'idle' | 'connecting' | 'open' | 'reconnecting' | 'error';
  errorMsg: string | null;
  snapshot: OnlineRoomSnapshot | null;
  mySeat: 0 | 1 | null;
  onClearError: () => void;
  onCreateRoom: (name: string, settings: OnlineRoomSettings) => void;
  onJoinRoom: (roomCode: string, name: string) => void;
  onStartMatch: () => void;
  onLeaveRoom: () => void;
}

const LEAGUE_OPTIONS: LeagueFilter[] = ['top5', 'arab'];
const DIFFICULTY_OPTIONS: DifficultyMode[] = ['easy', 'medium', 'hard'];

export function OnlineLobbyScreen({
  lastConfig,
  initialRoomCode,
  connectionStatus,
  errorMsg,
  snapshot,
  mySeat,
  onClearError,
  onCreateRoom,
  onJoinRoom,
  onStartMatch,
  onLeaveRoom,
}: OnlineLobbyScreenProps) {
  const [tab, setTab] = useState<'create' | 'join'>(initialRoomCode ? 'join' : 'create');
  const [myName, setMyName] = useState<string>(lastConfig?.p1Name || 'أحمد');
  const [joinCode, setJoinCode] = useState<string>(initialRoomCode);
  const [format, setFormat] = useState<FormatMode>(lastConfig?.format || '5v5');
  const [difficulty, setDifficulty] = useState<DifficultyMode>(lastConfig?.difficulty || 'medium');
  const [includeRetired, setIncludeRetired] = useState<boolean>(lastConfig?.includeRetired ?? false);
  const [budget, setBudget] = useState<number>(
    lastConfig?.initialBudget || FORMATIONS['5v5'].defaultBudget
  );
  const [selectedLeagues, setSelectedLeagues] = useState<LeagueFilter[]>(
    lastConfig?.selectedLeagues?.length ? lastConfig.selectedLeagues : ['top5', 'arab']
  );
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedInvite, setCopiedInvite] = useState(false);

  const activeCount = getPoolCount(selectedLeagues, difficulty, includeRetired);
  const minNeeded = FORMATIONS[format].count * 2;
  const isBusy = connectionStatus === 'connecting';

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

  // Waiting Room View after creating or joining
  if (snapshot && snapshot.phase === 'WAITING' && mySeat !== null) {
    const cleanBase = getCleanGameUrl();
    const fallbackBase =
      typeof window !== 'undefined'
        ? `${window.location.origin}${window.location.pathname}`.replace(/\/$/, '')
        : '';
    const baseUrl = cleanBase || fallbackBase;
    const shareUrl = baseUrl
      ? `${baseUrl}/?room=${encodeURIComponent(snapshot.roomCode)}`
      : `?room=${snapshot.roomCode}`;
    const shareShortText = `تعال العب معي «ملعبي» 1 ضد 1!\nرمز الغرفة: ${snapshot.roomCode}`;
    const fullInviteText = `${shareShortText}\nأو ادخل مباشرة من الرابط:\n${shareUrl}`;
    const whatsappHref = `https://wa.me/?text=${encodeURIComponent(fullInviteText)}`;
    const telegramHref = `https://t.me/share/url?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareShortText)}`;

    const seat0 = snapshot.seats[0];
    const seat1 = snapshot.seats[1];
    const bothJoined = Boolean(seat0 && seat1);
    const isHost = mySeat === snapshot.hostSeat;

    const handleCopyCode = async () => {
      try {
        await navigator.clipboard.writeText(snapshot.roomCode);
        setCopiedCode(true);
        setTimeout(() => setCopiedCode(false), 1800);
      } catch {
        // Clipboard API may be restricted in some browsers
      }
    };

    const handleCopyLink = async () => {
      try {
        await navigator.clipboard.writeText(shareUrl);
        setCopiedLink(true);
        setTimeout(() => setCopiedLink(false), 1800);
      } catch {
        // ignore
      }
    };

    const handleCopyInvite = async () => {
      try {
        await navigator.clipboard.writeText(fullInviteText);
        setCopiedInvite(true);
        setTimeout(() => setCopiedInvite(false), 2600);
      } catch {
        // ignore
      }
    };

    const handleShareInvite = async () => {
      if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
        try {
          await navigator.share({
            title: 'ملعبي — تحدي المزاد 1 ضد 1',
            text: shareShortText,
            url: shareUrl,
          });
          return;
        } catch (err) {
          if (err instanceof DOMException && err.name === 'AbortError') {
            return;
          }
          // Fall back to copying full invite if native share fails or is blocked
        }
      }
      await handleCopyInvite();
    };

    return (
      <div className="mx-auto w-full max-w-lg px-3 sm:px-5 py-5 pb-24 space-y-4 animate-subtle-fade">
        <div className="rounded-2xl border border-[#E2D6BE]/28 bg-[#2B3631] p-4 sm:p-5 space-y-4 shadow-[0_14px_34px_rgba(0,0,0,0.28)]">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h1 className="font-cairo font-extrabold text-lg sm:text-xl text-[#F7F3EB]">
                غرفة مع صاحبك
              </h1>
              <p className="font-tajawal text-xs text-[#BAC9C1]">
                {FORMATIONS[snapshot.settings.format].shortAr} · {DIFFICULTY_INFO[snapshot.settings.difficulty].labelAr} · {snapshot.settings.initialBudget}M
              </p>
            </div>
            <button
              type="button"
              onClick={onLeaveRoom}
              className="h-9 px-3 rounded-lg border border-[#45564E] bg-[#232C28] text-xs font-cairo font-bold text-[#BAC9C1] hover:text-[#F5EFE4] inline-flex items-center gap-1 cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" />
              خروج
            </button>
          </div>

          {/* Room Code Hero */}
          <div className="rounded-xl border border-[#E2D6BE]/35 bg-[#202925] p-4 text-center space-y-2">
            <div className="text-[11px] font-tajawal text-[#BAC9C1]">رمز الغرفة</div>
            <div
              dir="ltr"
              className="font-cairo font-extrabold text-3xl sm:text-4xl tracking-[0.28em] text-[#E2D6BE] tabular-nums select-all allow-select"
            >
              {snapshot.roomCode}
            </div>
            <div className="flex items-center justify-center gap-2 pt-1">
              <button
                type="button"
                onClick={handleCopyCode}
                className="h-9 px-3 rounded-lg border border-[#45564E] bg-[#2B3631] text-xs font-cairo font-bold text-[#F2EDE3] inline-flex items-center gap-1.5 cursor-pointer hover:border-[#E2D6BE]/60"
              >
                {copiedCode ? <Check className="h-3.5 w-3.5 text-[#E2D6BE]" /> : <Copy className="h-3.5 w-3.5 text-[#E2D6BE]" />}
                {copiedCode ? 'تم النسخ' : 'نسخ الرمز'}
              </button>
              <button
                type="button"
                onClick={handleCopyLink}
                className="h-9 px-3 rounded-lg border border-[#45564E] bg-[#2B3631] text-xs font-cairo font-bold text-[#F2EDE3] inline-flex items-center gap-1.5 cursor-pointer hover:border-[#E2D6BE]/60"
              >
                {copiedLink ? <Check className="h-3.5 w-3.5 text-[#E2D6BE]" /> : <Link2 className="h-3.5 w-3.5 text-[#E2D6BE]" />}
                {copiedLink ? 'تم النسخ' : 'نسخ الرابط'}
              </button>
            </div>
            <button
              type="button"
              onClick={handleShareInvite}
              className="mt-1.5 w-full min-h-[44px] rounded-xl bg-[#E2D6BE] text-[#1D2622] font-cairo font-extrabold text-sm inline-flex items-center justify-center gap-2 hover:bg-[#EEE6D6] active:scale-[0.99] transition cursor-pointer"
            >
              <Share2 className="h-4 w-4" />
              مشاركة الدعوة
            </button>
            <p className="text-[11px] font-tajawal text-[#9EB0A6]">
              سناب شات · إنستغرام · واتساب · الرسائل · أو أي تطبيق
            </p>
            <p className="text-[11px] font-tajawal text-[#BAC9C1]/85">
              إذا فتح الرابط بالمتصفح بدل التطبيق المنزّل، اكتب رمز الغرفة داخل التطبيق.
            </p>
            <div className="grid grid-cols-3 gap-1.5 pt-0.5">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[36px] rounded-lg border border-[#45564E] bg-[#2B3631] px-2 text-xs font-cairo font-bold text-[#E7FBEF] inline-flex items-center justify-center gap-1 hover:border-[#25D366]/60 transition-colors"
              >
                <MessageCircle className="h-3.5 w-3.5 text-[#6BE59B] shrink-0" />
                واتساب
              </a>
              <a
                href={telegramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[36px] rounded-lg border border-[#45564E] bg-[#2B3631] px-2 text-xs font-cairo font-bold text-[#E5F4FD] inline-flex items-center justify-center gap-1 hover:border-[#5CB8EB]/60 transition-colors"
              >
                <Send className="h-3.5 w-3.5 text-[#7AC8F5] shrink-0" />
                تيليجرام
              </a>
              <button
                type="button"
                onClick={handleCopyInvite}
                className="min-h-[36px] rounded-lg border border-[#45564E] bg-[#2B3631] px-2 text-xs font-cairo font-bold text-[#F2EDE3] inline-flex items-center justify-center gap-1 cursor-pointer hover:border-[#E2D6BE]/60 transition-colors"
              >
                {copiedInvite ? (
                  <Check className="h-3.5 w-3.5 text-[#E2D6BE] shrink-0" />
                ) : (
                  <Copy className="h-3.5 w-3.5 text-[#E2D6BE] shrink-0" />
                )}
                {copiedInvite ? 'تم النسخ' : 'نسخ الدعوة'}
              </button>
            </div>
            {copiedInvite && (
              <p className="text-[11px] font-tajawal text-[#E2D6BE] animate-subtle-fade">
                تم نسخ نص الدعوة — الصقه في سناب أو إنستا أو أي تطبيق!
              </p>
            )}
          </div>

          {/* Players Seats */}
          <div className="grid grid-cols-2 gap-2.5">
            {([0, 1] as const).map((seatIdx) => {
              const s = seatIdx === 0 ? seat0 : seat1;
              const isMe = seatIdx === mySeat;
              const accent = seatIdx === 0 ? 'border-[#E2D6BE]/45' : 'border-[#E0784D]/55';
              return (
                <div
                  key={seatIdx}
                  className={`rounded-xl border p-3 text-center space-y-1 ${
                    s ? `${accent} bg-[#232C28]` : 'border-dashed border-[#45564E] bg-[#202925]/70'
                  }`}
                >
                  <div className="text-[11px] font-tajawal text-[#9EB0A6]">
                    {seatIdx === snapshot.hostSeat ? 'صاحب الغرفة' : 'الضيف'}
                    {isMe ? ' · أنت' : ''}
                  </div>
                  <div className="font-cairo font-bold text-sm text-[#F5EFE4] truncate">
                    {s ? s.name : 'بانتظار صاحبك...'}
                  </div>
                  <div className="inline-flex items-center gap-1 text-[11px] font-tajawal text-[#BAC9C1]">
                    {s ? (
                      s.connected ? (
                        <>
                          <Wifi className="h-3 w-3 text-[#7ED9A4]" />
                          <span>متصل</span>
                        </>
                      ) : (
                        <>
                          <WifiOff className="h-3 w-3 text-[#E0784D]" />
                          <span>يعيد الاتصال...</span>
                        </>
                      )
                    ) : (
                      <span>شارك الرمز أعلاه</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {errorMsg && (
            <div className="rounded-xl border border-[#E0784D]/60 bg-[#3B2620] px-3 py-2 text-xs font-tajawal text-[#FFD8CA] text-center">
              {errorMsg}
            </div>
          )}

          {isHost ? (
            <button
              type="button"
              disabled={!bothJoined}
              onClick={onStartMatch}
              className="w-full min-h-[48px] rounded-xl bg-[#E2D6BE] text-[#1D2622] font-cairo font-extrabold text-base disabled:opacity-45 disabled:cursor-not-allowed inline-flex items-center justify-center gap-2 cursor-pointer transition hover:bg-[#EEE6D6]"
            >
              <Play className="h-4 w-4" />
              {bothJoined ? 'ابدأ المزاد المباشر' : 'بانتظار انضمام صاحبك...'}
            </button>
          ) : (
            <div className="rounded-xl border border-[#45564E] bg-[#202925] py-3 px-4 text-center font-cairo font-bold text-xs text-[#E2D6BE]">
              بانتظار أن يبدأ صاحب الغرفة المباراة...
            </div>
          )}
        </div>
      </div>
    );
  }

  // Create / Join Tabs View
  return (
    <div className="mx-auto w-full max-w-lg px-3 sm:px-5 py-4 sm:py-8 pb-24 space-y-4">
      <div className="text-right space-y-1">
        <div className="inline-flex items-center gap-1.5 text-xs font-cairo font-bold text-[#E0784D]">
          <Users className="h-3.5 w-3.5" />
          لعب عن بُعد · بدون حسابات
        </div>
        <h1 className="font-cairo font-extrabold text-xl sm:text-2xl text-[#F5EFE4]">
          غرفة مع صاحبك
        </h1>
        <p className="font-tajawal text-xs sm:text-sm text-[#C9D2CC] leading-relaxed">
          أنشئ غرفة وشارك الدعوة مع صاحبك عبر أي تطبيق، وتزايدا مباشرة بأزرار سريعة وعداد 10 ثوانٍ.
        </p>
      </div>

      {/* Mode Switcher */}
      <div className="grid grid-cols-2 rounded-xl bg-[#2B3631] p-1 border border-[#45564E]">
        <button
          type="button"
          onClick={() => {
            setTab('create');
            onClearError();
          }}
          className={`min-h-[40px] rounded-lg font-cairo font-bold text-xs sm:text-sm cursor-pointer transition-colors ${
            tab === 'create' ? 'bg-[#E2D6BE] text-[#1D2622]' : 'text-[#C9D2CC] hover:text-[#F5EFE4]'
          }`}
        >
          إنشاء غرفة
        </button>
        <button
          type="button"
          onClick={() => {
            setTab('join');
            onClearError();
          }}
          className={`min-h-[40px] rounded-lg font-cairo font-bold text-xs sm:text-sm cursor-pointer transition-colors ${
            tab === 'join' ? 'bg-[#E2D6BE] text-[#1D2622]' : 'text-[#C9D2CC] hover:text-[#F5EFE4]'
          }`}
        >
          انضمام برمز
        </button>
      </div>

      {errorMsg && (
        <div className="rounded-xl border border-[#E0784D]/60 bg-[#3B2620] px-3 py-2.5 text-xs font-tajawal text-[#FFD8CA] text-center animate-subtle-fade">
          {errorMsg}
        </div>
      )}

      {tab === 'create' ? (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onCreateRoom(myName.trim() || 'اللاعب 1', {
              format,
              difficulty,
              includeRetired,
              initialBudget: Math.max(40, Math.min(500, budget)),
              selectedLeagues,
            });
          }}
          className="rounded-2xl border border-[#E2D6BE]/22 bg-[#2B3631] p-4 space-y-3.5 shadow-[0_14px_34px_rgba(0,0,0,0.24)]"
        >
          <label className="block">
            <span className="block font-cairo font-semibold text-xs text-[#E2D6BE] mb-1">
              اسمك داخل الغرفة
            </span>
            <input
              type="text"
              value={myName}
              onChange={(e) => setMyName(e.target.value)}
              maxLength={16}
              placeholder="أحمد"
              className="w-full h-11 rounded-xl border border-[#45564E] bg-[#202925] px-3 text-base font-cairo font-semibold text-[#F5EFE4] placeholder:text-[#73887E] focus:border-[#E2D6BE] focus:outline-none"
            />
          </label>

          {/* Formation */}
          <div>
            <div className="font-cairo font-semibold text-xs text-[#C9D2CC] mb-1.5">حجم التشكيلة</div>
            <div className="grid grid-cols-3 gap-2">
              {(['5v5', '6v6', '11v11'] as FormatMode[]).map((mode) => {
                const info = FORMATIONS[mode];
                const active = format === mode;
                return (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => handleSelectFormat(mode)}
                    className={`min-h-[46px] rounded-xl border px-2 text-center cursor-pointer transition-colors ${
                      active
                        ? 'border-[#E2D6BE] bg-[#E2D6BE] text-[#1D2622]'
                        : 'border-[#45564E] bg-[#232C28] text-[#F2EDE3]'
                    }`}
                  >
                    <div className="font-cairo font-bold text-xs whitespace-nowrap">{info.shortAr}</div>
                    <div className={`text-[11px] font-tajawal ${active ? 'text-[#2B3631]' : 'text-[#9EB0A6]'}`}>
                      {info.count} لاعبين
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Difficulty */}
          <div>
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <span className="font-cairo font-semibold text-xs text-[#C9D2CC]">مستوى الصعوبة</span>
              <span className="font-tajawal text-[11px] text-[#E2D6BE]">{DIFFICULTY_INFO[difficulty].descAr}</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {DIFFICULTY_OPTIONS.map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setDifficulty(mode)}
                  className={`min-h-[38px] rounded-xl border text-xs font-cairo font-bold cursor-pointer ${
                    difficulty === mode
                      ? 'border-[#E2D6BE] bg-[#3B4A43] text-[#F7F3EB]'
                      : 'border-[#45564E] bg-[#232C28] text-[#BAC9C1]'
                  }`}
                >
                  {DIFFICULTY_INFO[mode].labelAr}
                </button>
              ))}
            </div>
          </div>

          {/* Leagues */}
          <div>
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <span className="font-cairo font-semibold text-xs text-[#C9D2CC]">الدوريات</span>
              <span className="text-[11px] font-tajawal text-[#9EB0A6] tabular-nums">{activeCount} لاعباً</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {LEAGUE_OPTIONS.map((lg) => (
                <button
                  key={lg}
                  type="button"
                  onClick={() => toggleLeague(lg)}
                  className={`min-h-[38px] rounded-xl border px-2 text-xs font-cairo font-bold cursor-pointer truncate ${
                    selectedLeagues.includes(lg)
                      ? 'border-[#E2D6BE]/75 bg-[#3B4A43] text-[#F7F3EB]'
                      : 'border-[#45564E] bg-[#232C28] text-[#9EB0A6]'
                  }`}
                >
                  {LEAGUE_FILTER_LABELS[lg]}
                </button>
              ))}
            </div>
            {activeCount < minNeeded && (
              <p className="mt-1 text-[11px] font-tajawal text-[#E2D6BE]">
                سيتم التوسيع تلقائياً لتغطية جميع جولات {FORMATIONS[format].titleAr}.
              </p>
            )}
          </div>

          {/* Budget + Retired */}
          <div className="grid grid-cols-2 gap-2.5 items-end">
            <div>
              <div className="font-cairo font-semibold text-xs text-[#C9D2CC] mb-1.5">الميزانية</div>
              <div className="flex items-center justify-between h-10 rounded-xl border border-[#45564E] bg-[#202925] px-1">
                <button
                  type="button"
                  onClick={() => setBudget((b) => Math.max(40, b - 10))}
                  className="h-8 w-8 inline-flex items-center justify-center rounded-lg text-[#C9D2CC] cursor-pointer"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="font-cairo font-extrabold text-sm text-[#E2D6BE] tabular-nums">
                  {budget}M
                </span>
                <button
                  type="button"
                  onClick={() => setBudget((b) => Math.min(500, b + 10))}
                  className="h-8 w-8 inline-flex items-center justify-center rounded-lg text-[#C9D2CC] cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
            <div>
              <div className="font-cairo font-semibold text-xs text-[#C9D2CC] mb-1.5">المعتزلون</div>
              <button
                type="button"
                role="switch"
                aria-checked={includeRetired}
                onClick={() => setIncludeRetired((v) => !v)}
                className={`w-full h-10 rounded-xl border px-3 flex items-center justify-between text-xs font-cairo font-bold cursor-pointer ${
                  includeRetired
                    ? 'border-[#E2D6BE] bg-[#3B4A43] text-[#F7F3EB]'
                    : 'border-[#45564E] bg-[#202925] text-[#9EB0A6]'
                }`}
              >
                <span>{includeRetired ? 'مُفعّل' : 'بدونهم'}</span>
                <span className={`h-4 w-7 rounded-full relative ${includeRetired ? 'bg-[#E2D6BE]' : 'bg-[#45564E]'}`}>
                  <span
                    className={`absolute top-0.5 h-3 w-3 rounded-full ${
                      includeRetired ? 'left-0.5 bg-[#1D2622]' : 'right-0.5 bg-[#C9D2CC]'
                    }`}
                  />
                </span>
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={isBusy}
            className="w-full min-h-[48px] rounded-xl bg-[#E2D6BE] text-[#1D2622] font-cairo font-extrabold text-base hover:bg-[#EEE6D6] disabled:opacity-60 transition cursor-pointer"
          >
            {isBusy ? 'جارٍ إنشاء الغرفة...' : 'إنشاء غرفة جديدة'}
          </button>
        </form>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onJoinRoom(joinCode, myName.trim() || 'اللاعب 2');
          }}
          className="rounded-2xl border border-[#E2D6BE]/22 bg-[#2B3631] p-4 space-y-3.5 shadow-[0_14px_34px_rgba(0,0,0,0.24)]"
        >
          <label className="block">
            <span className="block font-cairo font-semibold text-xs text-[#E2D6BE] mb-1">
              اسمك
            </span>
            <input
              type="text"
              value={myName}
              onChange={(e) => setMyName(e.target.value)}
              maxLength={16}
              placeholder="زيد"
              className="w-full h-11 rounded-xl border border-[#45564E] bg-[#202925] px-3 text-base font-cairo font-semibold text-[#F5EFE4] placeholder:text-[#73887E] focus:border-[#E2D6BE] focus:outline-none"
            />
          </label>

          <label className="block">
            <span className="block font-cairo font-semibold text-xs text-[#E2D6BE] mb-1">
              رمز الغرفة (5 أحرف)
            </span>
            <input
              type="text"
              dir="ltr"
              value={joinCode}
              onChange={(e) =>
                setJoinCode(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 5))
              }
              maxLength={5}
              placeholder="AB7K2"
              className="w-full h-12 rounded-xl border border-[#45564E] bg-[#202925] px-3 text-center text-xl font-cairo font-extrabold tracking-[0.25em] text-[#E2D6BE] placeholder:text-[#5C7066] focus:border-[#E2D6BE] focus:outline-none"
            />
          </label>

          <button
            type="submit"
            disabled={isBusy || joinCode.length !== 5}
            className="w-full min-h-[48px] rounded-xl bg-[#E0784D] text-[#1C120E] font-cairo font-extrabold text-base disabled:opacity-45 disabled:cursor-not-allowed transition cursor-pointer"
          >
            {isBusy ? 'جارٍ الدخول...' : 'دخول الغرفة'}
          </button>
        </form>
      )}
    </div>
  );
}
