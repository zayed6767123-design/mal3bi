import { evaluateSquad } from '../data/players';
import type { DraftPick, FormatMode, PlayerSide } from '../types/game';
import { FORMATIONS } from '../types/game';

export interface ShareResultCardInput {
  format: FormatMode;
  p1: PlayerSide;
  p2: PlayerSide;
  finalWinner: 0 | 1 | 'draw';
  gameUrl?: string;
}

export interface GeneratedResultCard {
  blob: Blob;
  file: File;
  objectUrl: string;
}

const WIDTH = 1080;
const HEIGHT = 1920;

const COLORS = {
  bgTop: '#1A221E',
  bgBottom: '#26312C',
  surface: '#2B3631',
  surfaceDark: '#1F2723',
  cream: '#E2D6BE',
  creamBright: '#F7F3EB',
  creamMuted: '#BAC9C1',
  creamDim: '#9EB0A6',
  terracotta: '#E0784D',
  pitchTop: '#243D2D',
  pitchMid: '#284532',
  pitchBot: '#213829',
  pitchStripe: 'rgba(255, 255, 255, 0.028)',
  pitchLine: 'rgba(226, 214, 190, 0.28)',
  gold: '#EED99C',
};

function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T | null> {
  return new Promise((resolve) => {
    const timer = setTimeout(() => resolve(null), ms);
    promise
      .then((res) => {
        clearTimeout(timer);
        resolve(res);
      })
      .catch(() => {
        clearTimeout(timer);
        resolve(null);
      });
  });
}

/**
 * Ensures Arabic webfonts (Cairo & Tajawal) are actually fetched and decoded
 * before rendering Arabic text onto the canvas (passing Arabic sample glyphs
 * forces unicode-range Arabic subsets to load).
 */
export async function ensureArabicFontsLoaded(): Promise<void> {
  if (typeof document === 'undefined' || !('fonts' in document)) return;
  const arabicSample = 'ملعبي التشكيلة الفائز تعادل ضد مزاد خماسي سداسي';
  const tasks = [
    document.fonts.load('800 56px Cairo', arabicSample),
    document.fonts.load('700 32px Cairo', arabicSample),
    document.fonts.load('600 24px Cairo', arabicSample),
    document.fonts.load('700 24px Tajawal', arabicSample),
    document.fonts.load('500 22px Tajawal', arabicSample),
    document.fonts.ready,
  ];
  await withTimeout(Promise.allSettled(tasks), 3500);
}

export function getCleanGameUrl(raw?: string): string {
  if (raw) return raw;
  const configured =
    typeof import.meta !== 'undefined' && import.meta.env
      ? String(import.meta.env.VITE_PUBLIC_APP_URL || '').trim()
      : '';
  if (configured) return configured.replace(/\/$/, '');
  if (typeof window === 'undefined') return '';
  try {
    const host = window.location.hostname;
    // Never print private AI Studio preview/dev URLs on a shareable result card
    if (/^ais-(dev|pre)-/i.test(host)) {
      return '';
    }
    const path = window.location.pathname === '/' ? '' : window.location.pathname.replace(/\/$/, '');
    return `${window.location.origin}${path}`;
  } catch {
    return '';
  }
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
): void {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function fitText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string {
  const clean = text.trim();
  if (!clean) return '';
  if (ctx.measureText(clean).width <= maxWidth) return clean;
  let cut = clean;
  while (cut.length > 1 && ctx.measureText(`${cut}…`).width > maxWidth) {
    cut = cut.slice(0, -1).trimEnd();
  }
  return `${cut}…`;
}

/**
 * Draws the signature "ملعبي" squircle logo directly using vector Canvas primitives
 * matching BrandLogo.tsx — zero external images, guaranteed sharp at 1080x1920.
 */
function drawMalabiLogo(ctx: CanvasRenderingContext2D, x: number, y: number, size: number): void {
  const scale = size / 120;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  // Subtle drop shadow
  ctx.shadowColor = 'rgba(0, 0, 0, 0.35)';
  ctx.shadowBlur = 18;
  ctx.shadowOffsetY = 8;

  const grad = ctx.createLinearGradient(12, 8, 108, 112);
  grad.addColorStop(0, '#3E5048');
  grad.addColorStop(0.52, '#2E3B35');
  grad.addColorStop(1, '#212B26');
  drawRoundedRect(ctx, 2, 2, 116, 116, 30);
  ctx.fillStyle = grad;
  ctx.fill();

  ctx.shadowColor = 'transparent';
  ctx.shadowBlur = 0;
  ctx.shadowOffsetY = 0;

  // Sheen
  const sheen = ctx.createRadialGradient(34, 22, 4, 34, 22, 86);
  sheen.addColorStop(0, 'rgba(226, 214, 190, 0.16)');
  sheen.addColorStop(1, 'rgba(226, 214, 190, 0)');
  drawRoundedRect(ctx, 2, 2, 116, 116, 30);
  ctx.fillStyle = sheen;
  ctx.fill();

  // Outer cream hairline
  drawRoundedRect(ctx, 3, 3, 114, 114, 29);
  ctx.strokeStyle = 'rgba(226, 214, 190, 0.28)';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Geometric Arabic wordmark: م ل ع ب ي
  ctx.translate(3, 0);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.strokeStyle = '#F6F2E9';

  // Baseline
  ctx.lineWidth = 7.2;
  ctx.beginPath();
  ctx.moveTo(92, 63);
  ctx.lineTo(24, 63);
  ctx.stroke();

  // م loop
  ctx.lineWidth = 6.4;
  ctx.beginPath();
  ctx.arc(92.5, 55.8, 6.2, 0, Math.PI * 2);
  ctx.stroke();

  // ل stem
  ctx.lineWidth = 7.4;
  ctx.beginPath();
  ctx.moveTo(75.5, 63);
  ctx.lineTo(75.5, 31);
  ctx.stroke();

  // ع eye
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(60.5, 61.5);
  ctx.lineTo(64, 47.5);
  ctx.lineTo(48, 47.5);
  ctx.lineTo(51.5, 61.5);
  ctx.stroke();

  // ب tooth
  ctx.lineWidth = 7.2;
  ctx.beginPath();
  ctx.moveTo(38.5, 63);
  ctx.lineTo(38.5, 49);
  ctx.stroke();

  // ي return-hook
  ctx.lineWidth = 6.8;
  ctx.beginPath();
  ctx.moveTo(24, 63);
  ctx.bezierCurveTo(17, 63, 15.5, 66, 15.5, 69.5);
  ctx.bezierCurveTo(15.5, 73.5, 19, 75.5, 24.5, 75.5);
  ctx.lineTo(27.5, 75.5);
  ctx.stroke();

  // Dots under ي
  ctx.fillStyle = '#F6F2E9';
  ctx.beginPath();
  ctx.arc(19.5, 86, 2.7, 0, Math.PI * 2);
  ctx.arc(26.5, 86, 2.7, 0, Math.PI * 2);
  ctx.fill();

  // Signature terracotta dot under ب
  ctx.fillStyle = COLORS.terracotta;
  ctx.beginPath();
  ctx.arc(40.5, 77.5, 4.9, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function drawTrophyIcon(ctx: CanvasRenderingContext2D, cx: number, cy: number, size: number, color: string): void {
  ctx.save();
  ctx.translate(cx, cy);
  const s = size / 24;
  ctx.scale(s, s);
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = 2.1;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // Cup bowl
  ctx.beginPath();
  ctx.moveTo(-7, -9);
  ctx.lineTo(7, -9);
  ctx.lineTo(5.5, 0);
  ctx.quadraticCurveTo(5, 5, 0, 5);
  ctx.quadraticCurveTo(-5, 5, -5.5, 0);
  ctx.closePath();
  ctx.stroke();

  // Handles
  ctx.beginPath();
  ctx.moveTo(-6.5, -6.5);
  ctx.quadraticCurveTo(-11, -6.5, -10.5, -2.5);
  ctx.quadraticCurveTo(-10, 0.5, -5.8, 0.5);
  ctx.moveTo(6.5, -6.5);
  ctx.quadraticCurveTo(11, -6.5, 10.5, -2.5);
  ctx.quadraticCurveTo(10, 0.5, 5.8, 0.5);
  ctx.stroke();

  // Stem & base
  ctx.beginPath();
  ctx.moveTo(0, 5);
  ctx.lineTo(0, 9.5);
  ctx.moveTo(-5, 9.5);
  ctx.lineTo(5, 9.5);
  ctx.stroke();

  ctx.restore();
}

function drawPitchMarkings(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number
): void {
  ctx.save();

  // Clip inside rounded pitch
  drawRoundedRect(ctx, x, y, w, h, 34);
  ctx.clip();

  // Base turf gradient
  const turfGrad = ctx.createLinearGradient(x, y, x, y + h);
  turfGrad.addColorStop(0, COLORS.pitchTop);
  turfGrad.addColorStop(0.5, COLORS.pitchMid);
  turfGrad.addColorStop(1, COLORS.pitchBot);
  ctx.fillStyle = turfGrad;
  ctx.fillRect(x, y, w, h);

  // Horizontal mowed turf stripes
  const stripeCount = 12;
  const stripeH = h / stripeCount;
  ctx.fillStyle = COLORS.pitchStripe;
  for (let i = 0; i < stripeCount; i += 2) {
    ctx.fillRect(x, y + i * stripeH, w, stripeH);
  }

  // Subtle vignette along edges
  const vignette = ctx.createRadialGradient(
    x + w / 2,
    y + h / 2,
    w * 0.25,
    x + w / 2,
    y + h / 2,
    h * 0.6
  );
  vignette.addColorStop(0, 'rgba(0,0,0,0)');
  vignette.addColorStop(1, 'rgba(0,0,0,0.28)');
  ctx.fillStyle = vignette;
  ctx.fillRect(x, y, w, h);

  // Pitch lines
  const inset = 22;
  const lx = x + inset;
  const ly = y + inset;
  const lw = w - inset * 2;
  const lh = h - inset * 2;
  const midY = ly + lh / 2;

  ctx.strokeStyle = COLORS.pitchLine;
  ctx.lineWidth = 3;
  ctx.strokeRect(lx, ly, lw, lh);

  // Halfway line
  ctx.beginPath();
  ctx.moveTo(lx, midY);
  ctx.lineTo(lx + lw, midY);
  ctx.stroke();

  // Center circle & spot
  ctx.beginPath();
  ctx.arc(lx + lw / 2, midY, 108, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = 'rgba(226, 214, 190, 0.55)';
  ctx.beginPath();
  ctx.arc(lx + lw / 2, midY, 6, 0, Math.PI * 2);
  ctx.fill();

  // Top & Bottom penalty boxes
  const boxW = lw * 0.56;
  const boxH = 148;
  const boxX = lx + (lw - boxW) / 2;
  const smallW = lw * 0.28;
  const smallH = 58;
  const smallX = lx + (lw - smallW) / 2;

  // Top penalty area
  ctx.strokeRect(boxX, ly, boxW, boxH);
  ctx.strokeRect(smallX, ly, smallW, smallH);
  ctx.beginPath();
  ctx.arc(lx + lw / 2, ly + boxH - 12, 66, 0.12 * Math.PI, 0.88 * Math.PI);
  ctx.stroke();

  // Bottom penalty area
  ctx.strokeRect(boxX, ly + lh - boxH, boxW, boxH);
  ctx.strokeRect(smallX, ly + lh - smallH, smallW, smallH);
  ctx.beginPath();
  ctx.arc(lx + lw / 2, ly + lh - boxH + 12, 66, 1.12 * Math.PI, 1.88 * Math.PI);
  ctx.stroke();

  ctx.restore();

  // Outer pitch frame stroke
  drawRoundedRect(ctx, x, y, w, h, 34);
  ctx.strokeStyle = 'rgba(226, 214, 190, 0.34)';
  ctx.lineWidth = 3;
  ctx.stroke();
}

function drawPlayerMarker(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  pick: DraftPick | undefined,
  fallbackShort: string,
  accentColor: string,
  isDense: boolean,
  maxNameWidth: number
): void {
  const r = isDense ? 24 : 30;
  const kitPrimary = pick?.player.kitPrimary || '#3A4A43';
  const kitSecondary = pick?.player.kitSecondary || '#E2D6BE';

  ctx.save();

  // Badge circle with subtle shadow
  ctx.shadowColor = 'rgba(0, 0, 0, 0.42)';
  ctx.shadowBlur = 10;
  ctx.shadowOffsetY = 4;

  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fillStyle = kitPrimary;
  ctx.fill();

  ctx.shadowColor = 'transparent';
  ctx.shadowBlur = 0;
  ctx.shadowOffsetY = 0;

  // Inner kit stripe accent for visual variety (no photos!)
  if (pick?.player.kitPattern === 'stripes' || pick?.player.kitPattern === 'halves') {
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, r - 2, 0, Math.PI * 2);
    ctx.clip();
    ctx.fillStyle = kitSecondary;
    ctx.globalAlpha = 0.25;
    if (pick.player.kitPattern === 'halves') {
      ctx.fillRect(cx, cy - r, r, r * 2);
    } else {
      ctx.fillRect(cx - r * 0.45, cy - r, r * 0.28, r * 2);
      ctx.fillRect(cx + r * 0.17, cy - r, r * 0.28, r * 2);
    }
    ctx.restore();
  }

  // Outer ring in team accent color
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.strokeStyle = accentColor;
  ctx.lineWidth = isDense ? 3.2 : 3.8;
  ctx.stroke();

  // Rating inside circle (clean high-contrast text backing)
  const ratingText = pick ? String(pick.player.rating) : '—';
  ctx.font = `800 ${isDense ? 20 : 24}px Cairo, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.lineWidth = 4;
  ctx.strokeStyle = 'rgba(15, 22, 18, 0.72)';
  ctx.strokeText(ratingText, cx, cy + 1);
  ctx.fillStyle = '#FFFFFF';
  ctx.fillText(ratingText, cx, cy + 1);

  // Player Arabic name pill below circle
  const label = pick ? pick.player.nameAr : fallbackShort;
  ctx.font = `700 ${isDense ? 19 : 23}px Cairo, sans-serif`;
  const fittedName = fitText(ctx, label, maxNameWidth - 18);
  const measuredW = ctx.measureText(fittedName).width;
  const pillW = Math.min(maxNameWidth, Math.max(82, measuredW + 20));
  const pillH = isDense ? 30 : 35;
  const pillX = cx - pillW / 2;
  const pillY = cy + r + 5;

  drawRoundedRect(ctx, pillX, pillY, pillW, pillH, 10);
  ctx.fillStyle = 'rgba(18, 25, 21, 0.88)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(226, 214, 190, 0.28)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.direction = 'rtl';
  ctx.fillStyle = COLORS.creamBright;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(fittedName, cx, pillY + pillH / 2 + 1);

  ctx.restore();
}

function drawTeamBadgeHeader(
  ctx: CanvasRenderingContext2D,
  centerX: number,
  centerY: number,
  name: string,
  avgRating: number,
  isWinner: boolean,
  accentColor: string
): void {
  const pillW = 470;
  const pillH = 54;
  const x = centerX - pillW / 2;
  const y = centerY - pillH / 2;

  ctx.save();
  drawRoundedRect(ctx, x, y, pillW, pillH, 16);
  ctx.fillStyle = isWinner ? 'rgba(226, 214, 190, 0.20)' : 'rgba(18, 25, 21, 0.82)';
  ctx.fill();
  ctx.strokeStyle = isWinner ? COLORS.gold : 'rgba(226, 214, 190, 0.28)';
  ctx.lineWidth = isWinner ? 2.5 : 1.5;
  ctx.stroke();

  // Accent dot + winner label
  ctx.beginPath();
  ctx.arc(x + pillW - 24, centerY, 7, 0, Math.PI * 2);
  ctx.fillStyle = accentColor;
  ctx.fill();

  // Team Name (RTL right-aligned inside badge)
  ctx.direction = 'rtl';
  ctx.font = '800 26px Cairo, sans-serif';
  ctx.fillStyle = isWinner ? COLORS.gold : COLORS.creamBright;
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  const safeName = fitText(ctx, name, 280);
  ctx.fillText(safeName, x + pillW - 44, centerY + 1);

  // Average rating pill on left side
  const avgText = `${avgRating.toFixed(1)}`;
  drawRoundedRect(ctx, x + 12, centerY - 19, 86, 38, 10);
  ctx.fillStyle = isWinner ? COLORS.cream : '#1A221E';
  ctx.fill();
  ctx.direction = 'ltr';
  ctx.font = '800 23px Cairo, sans-serif';
  ctx.fillStyle = isWinner ? '#1A221E' : COLORS.cream;
  ctx.textAlign = 'center';
  ctx.fillText(avgText, x + 55, centerY + 1);

  if (isWinner) {
    drawTrophyIcon(ctx, x + 122, centerY, 22, COLORS.gold);
  }

  ctx.restore();
}

export async function generateResultCardBlob(
  input: ShareResultCardInput
): Promise<GeneratedResultCard> {
  await ensureArabicFontsLoaded();

  const canvas = document.createElement('canvas');
  canvas.width = WIDTH;
  canvas.height = HEIGHT;
  canvas.dir = 'rtl';
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Canvas 2D context is not available');
  }

  const { format, p1, p2, finalWinner } = input;
  const formation = FORMATIONS[format];
  const isDense = format === '11v11';
  const eval1 = evaluateSquad(p1);
  const eval2 = evaluateSquad(p2);

  // Background gradient
  const bg = ctx.createLinearGradient(0, 0, 0, HEIGHT);
  bg.addColorStop(0, COLORS.bgTop);
  bg.addColorStop(0.5, '#202925');
  bg.addColorStop(1, COLORS.bgBottom);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, WIDTH, HEIGHT);

  // Subtle decorative top glow
  const glow = ctx.createRadialGradient(WIDTH / 2, 130, 20, WIDTH / 2, 130, 560);
  glow.addColorStop(0, 'rgba(226, 214, 190, 0.14)');
  glow.addColorStop(1, 'rgba(226, 214, 190, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, WIDTH, 680);

  // ── 1) Brand Header (y: 44 → 136) ──
  const logoSize = 78;
  // Center logo + wordmark pair together
  ctx.font = '800 52px Cairo, sans-serif';
  const brandW = ctx.measureText('ملعبي').width;
  const pairGap = 20;
  const totalBrandW = logoSize + pairGap + brandW;
  const pairStartX = (WIDTH - totalBrandW) / 2;

  drawMalabiLogo(ctx, pairStartX + brandW + pairGap, 48, logoSize);

  ctx.direction = 'rtl';
  ctx.font = '800 52px Cairo, sans-serif';
  ctx.fillStyle = COLORS.creamBright;
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  ctx.fillText('ملعبي', pairStartX + brandW, 78);

  ctx.font = '600 22px Tajawal, sans-serif';
  ctx.fillStyle = COLORS.creamMuted;
  ctx.fillText(`مزاد ${formation.titleAr} · 1 ضد 1`, pairStartX + brandW, 114);

  // ── 2) Winner Card Banner (y: 152 → 312) ──
  const bannerX = 48;
  const bannerY = 152;
  const bannerW = WIDTH - 96;
  const bannerH = 156;
  drawRoundedRect(ctx, bannerX, bannerY, bannerW, bannerH, 28);
  ctx.fillStyle = 'rgba(43, 54, 49, 0.94)';
  ctx.fill();
  ctx.strokeStyle = finalWinner === 'draw' ? 'rgba(226, 214, 190, 0.38)' : 'rgba(238, 217, 156, 0.52)';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  const winnerTitle =
    finalWinner === 'draw'
      ? 'تعادل مستحق'
      : `الفائز: ${fitText(ctx, finalWinner === 0 ? p1.name : p2.name, 620)}`;

  // Trophy + Winner headline
  ctx.font = '800 44px Cairo, sans-serif';
  const titleW = ctx.measureText(winnerTitle).width;
  const trophyOffset = finalWinner === 'draw' ? 0 : 28;
  ctx.direction = 'rtl';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = finalWinner === 'draw' ? COLORS.creamBright : COLORS.gold;
  ctx.fillText(winnerTitle, WIDTH / 2 - (trophyOffset ? 18 : 0), bannerY + 52);

  if (finalWinner !== 'draw') {
    drawTrophyIcon(ctx, WIDTH / 2 + titleW / 2 + 12, bannerY + 50, 38, COLORS.gold);
  }

  // Score strip inside banner
  const scoreY = bannerY + 114;
  ctx.strokeStyle = 'rgba(226, 214, 190, 0.16)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(bannerX + 56, bannerY + 84);
  ctx.lineTo(bannerX + bannerW - 56, bannerY + 84);
  ctx.stroke();

  // P1 score (right side in RTL)
  ctx.direction = 'rtl';
  ctx.font = '700 26px Cairo, sans-serif';
  ctx.fillStyle = finalWinner === 0 ? COLORS.gold : COLORS.creamMuted;
  ctx.textAlign = 'right';
  ctx.fillText(fitText(ctx, p1.name, 260), WIDTH / 2 + 430, scoreY);
  ctx.direction = 'ltr';
  ctx.font = '800 34px Cairo, sans-serif';
  ctx.fillStyle = finalWinner === 0 ? COLORS.cream : COLORS.creamBright;
  ctx.textAlign = 'left';
  ctx.fillText(eval1.avgRating.toFixed(1), WIDTH / 2 + 54, scoreY);

  // Center "ضد"
  ctx.direction = 'rtl';
  ctx.font = '700 24px Cairo, sans-serif';
  ctx.fillStyle = COLORS.creamDim;
  ctx.textAlign = 'center';
  ctx.fillText('ضد', WIDTH / 2, scoreY);

  // P2 score (left side in RTL)
  ctx.direction = 'ltr';
  ctx.font = '800 34px Cairo, sans-serif';
  ctx.fillStyle = finalWinner === 1 ? COLORS.cream : COLORS.creamBright;
  ctx.textAlign = 'right';
  ctx.fillText(eval2.avgRating.toFixed(1), WIDTH / 2 - 54, scoreY);
  ctx.direction = 'rtl';
  ctx.font = '700 26px Cairo, sans-serif';
  ctx.fillStyle = finalWinner === 1 ? COLORS.gold : COLORS.creamMuted;
  ctx.textAlign = 'left';
  ctx.fillText(fitText(ctx, p2.name, 260), WIDTH / 2 - 430, scoreY);

  // ── 3) Unified Dual-Team Tactical Pitch (y: 334 → 1726) ──
  const pitchX = 48;
  const pitchY = 334;
  const pitchW = WIDTH - 96;
  const pitchH = 1392;
  drawPitchMarkings(ctx, pitchX, pitchY, pitchW, pitchH);

  const p1Accent = COLORS.cream;
  const p2Accent = COLORS.terracotta;

  // Team 1 header strip inside top edge of pitch
  drawTeamBadgeHeader(
    ctx,
    WIDTH / 2,
    pitchY + 56,
    p1.name,
    eval1.avgRating,
    finalWinner === 0,
    p1Accent
  );

  // Team 2 header strip inside bottom edge of pitch
  drawTeamBadgeHeader(
    ctx,
    WIDTH / 2,
    pitchY + pitchH - 56,
    p2.name,
    eval2.avgRating,
    finalWinner === 1,
    p2Accent
  );

  // Vertical & horizontal safe plotting bounds inside each half
  const padX = isDense ? 48 : 84;
  const plotW = pitchW - padX * 2;
  const maxNameW = isDense ? 174 : 250;

  // Top half (Team 1: GK near top, FWD facing center)
  const topStartY = pitchY + 124;
  const topEndY = pitchY + pitchH / 2 - 86;
  const p1BySlot = new Map(p1.picks.map((pk) => [pk.slotIndex, pk]));

  for (const slot of formation.slots) {
    // Invert X and Y so Team 1 faces Team 2 across the halfway line
    const normX = (100 - slot.x) / 100;
    const normY = (100 - slot.y - 10) / 75;
    const clampedY = Math.max(0.02, Math.min(0.98, normY));
    const px = pitchX + padX + normX * plotW;
    const py = topStartY + clampedY * (topEndY - topStartY);
    drawPlayerMarker(
      ctx,
      px,
      py,
      p1BySlot.get(slot.index),
      slot.shortAr,
      p1Accent,
      isDense,
      maxNameW
    );
  }

  // Bottom half (Team 2: FWD facing center, GK near bottom)
  const botStartY = pitchY + pitchH / 2 + 54;
  const botEndY = pitchY + pitchH - 152;
  const p2BySlot = new Map(p2.picks.map((pk) => [pk.slotIndex, pk]));

  for (const slot of formation.slots) {
    const normX = slot.x / 100;
    const normY = (slot.y - 15) / 75;
    const clampedY = Math.max(0.02, Math.min(0.98, normY));
    const px = pitchX + padX + normX * plotW;
    const py = botStartY + clampedY * (botEndY - botStartY);
    drawPlayerMarker(
      ctx,
      px,
      py,
      p2BySlot.get(slot.index),
      slot.shortAr,
      p2Accent,
      isDense,
      maxNameW
    );
  }

  // ── 4) Footer CTA & Game URL (y: 1752 → 1880) ──
  const cleanUrl = getCleanGameUrl(input.gameUrl);
  const footX = 48;
  const footY = 1756;
  const footW = WIDTH - 96;
  const footH = 122;

  drawRoundedRect(ctx, footX, footY, footW, footH, 24);
  ctx.fillStyle = 'rgba(31, 39, 35, 0.94)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(226, 214, 190, 0.28)';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.direction = 'rtl';
  ctx.font = '800 30px Cairo, sans-serif';
  ctx.fillStyle = COLORS.creamBright;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('تحدّى صاحبك وابنِ تشكيلتك الآن', WIDTH / 2, footY + 42);

  if (cleanUrl) {
    ctx.direction = 'ltr';
    ctx.font = '600 22px Cairo, sans-serif';
    ctx.fillStyle = COLORS.cream;
    ctx.textAlign = 'center';
    ctx.fillText(fitText(ctx, cleanUrl.replace(/^https?:\/\//, ''), footW - 64), WIDTH / 2, footY + 86);
  }

  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (b) => {
        if (b) resolve(b);
        else reject(new Error('Failed to export result canvas as PNG'));
      },
      'image/png',
      0.95
    );
  });

  const file = new File([blob], `malabi-result-${format}.png`, {
    type: 'image/png',
  });
  const objectUrl = URL.createObjectURL(blob);

  return { blob, file, objectUrl };
}

export function canShareFile(file: File): boolean {
  if (typeof navigator === 'undefined') return false;
  if (typeof navigator.share !== 'function') return false;
  if (typeof navigator.canShare !== 'function') return false;
  try {
    return navigator.canShare({ files: [file] });
  } catch {
    return false;
  }
}

export function triggerDownload(objectUrl: string, filename = 'malabi-result.png'): void {
  const link = document.createElement('a');
  link.href = objectUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
