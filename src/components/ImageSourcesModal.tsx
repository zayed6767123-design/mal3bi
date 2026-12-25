import { useMemo, useState } from 'react';
import { ExternalLink, Search, X } from 'lucide-react';
import { IMAGE_ATTRIBUTIONS } from '../data/imageAttributions';
import { ALL_PLAYERS } from '../data/players';

interface ImageSourcesModalProps {
  open: boolean;
  onClose: () => void;
}

interface AttributionRow {
  id: string;
  nameAr: string;
  nameEn: string;
  artist: string;
  license: string;
  licenseUrl: string;
  pageUrl: string;
}

function normalizeArtist(raw: string): string {
  const cleaned = raw.trim();
  if (!cleaned) return 'غير محدد في المصدر';
  if (/^unknown author(\s+unknown author)*$/i.test(cleaned)) {
    return 'مؤلف غير محدد (حسب Wikimedia)';
  }
  return cleaned;
}

export function ImageSourcesModal({ open, onClose }: ImageSourcesModalProps) {
  const [query, setQuery] = useState('');

  const rows = useMemo<AttributionRow[]>(() => {
    const list: AttributionRow[] = [];
    for (const p of ALL_PLAYERS) {
      if (!p.verifiedPhoto) continue;
      const attr = IMAGE_ATTRIBUTIONS[p.id];
      if (!attr) continue;
      list.push({
        id: p.id,
        nameAr: p.nameAr,
        nameEn: p.nameEn,
        artist: normalizeArtist(attr.artist),
        license: attr.license || 'غير محددة',
        licenseUrl: attr.licenseUrl,
        pageUrl: attr.pageUrl,
      });
    }
    return list.sort((a, b) => a.nameAr.localeCompare(b.nameAr, 'ar'));
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return rows;
    return rows.filter(
      (r) =>
        r.nameAr.toLowerCase().includes(q) ||
        r.nameEn.toLowerCase().includes(q) ||
        r.artist.toLowerCase().includes(q) ||
        r.license.toLowerCase().includes(q)
    );
  }, [rows, query]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-3 sm:p-5 animate-subtle-fade"
      role="dialog"
      aria-modal="true"
      aria-label="مصادر الصور وحقوق المصورين"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[88vh] flex flex-col rounded-2xl border border-[#E2D6BE]/30 bg-[#232C28] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-4 border-b border-[#E2D6BE]/15 space-y-3 bg-[#1F2723]">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h2 className="font-cairo font-extrabold text-base sm:text-lg text-[#F5EFE4]">
                مصادر الصور وحقوق المصورين
              </h2>
              <p className="font-tajawal text-xs text-[#BAC9C1] mt-0.5 leading-relaxed">
                جميع صور اللاعبين ({rows.length} صورة) مصدرها Wikimedia Commons وتُعرض وفق رخصها الحرة (CC BY / CC BY-SA / CC0 / Public domain). تم سحب بيانات المصور والرخصة مباشرة من Wikimedia API.
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="إغلاق"
              className="h-9 w-9 shrink-0 inline-flex items-center justify-center rounded-xl border border-[#45564E] bg-[#2B3631] text-[#F2EDE3] hover:border-[#E2D6BE] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="relative">
            <Search className="h-4 w-4 text-[#9EB0A6] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="ابحث باسم اللاعب أو المصور أو الرخصة..."
              className="w-full h-10 rounded-xl border border-[#45564E] bg-[#2B3631] pr-9 pl-3 text-base font-tajawal text-[#F5EFE4] placeholder:text-[#8BA095] placeholder:text-xs sm:placeholder:text-sm focus:border-[#E2D6BE] focus:outline-none"
            />
          </div>
          <div className="text-[11px] font-tajawal text-[#9EB0A6] tabular-nums">
            المعروض: {filtered.length} من {rows.length}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-2">
          {filtered.length === 0 ? (
            <p className="text-center text-xs font-tajawal text-[#9EB0A6] py-8">
              لا توجد نتائج مطابقة لبحثك.
            </p>
          ) : (
            filtered.map((item) => (
              <div
                key={item.id}
                className="rounded-xl border border-[#45564E]/80 bg-[#2B3631] p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <div className="min-w-0 space-y-0.5">
                  <div className="flex items-baseline gap-2 flex-wrap">
                    <span className="font-cairo font-bold text-sm text-[#F7F3EB]">
                      {item.nameAr}
                    </span>
                    <span dir="ltr" className="text-[11px] font-tajawal text-[#9EB0A6]">
                      {item.nameEn}
                    </span>
                  </div>
                  <div className="text-[11px] font-tajawal text-[#CFD9D3] break-words">
                    <span className="text-[#9EB0A6]">المصور: </span>
                    <span>{item.artist}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0 flex-wrap">
                  {item.licenseUrl ? (
                    <a
                      href={item.licenseUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg border border-[#E2D6BE]/30 bg-[#232C28] px-2 py-1 text-[11px] font-cairo font-bold text-[#E2D6BE] hover:border-[#E2D6BE]/70"
                    >
                      <span dir="ltr">{item.license}</span>
                    </a>
                  ) : (
                    <span
                      dir="ltr"
                      className="inline-flex items-center rounded-lg border border-[#45564E] bg-[#232C28] px-2 py-1 text-[11px] font-cairo font-bold text-[#C9D2CC]"
                    >
                      {item.license}
                    </span>
                  )}

                  <a
                    href={item.pageUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg border border-[#E0784D]/45 bg-[#352622] px-2.5 py-1 text-[11px] font-cairo font-bold text-[#FFD8CA] hover:border-[#E0784D]"
                  >
                    <span>صفحة الملف</span>
                    <ExternalLink className="h-3 w-3 shrink-0" />
                  </a>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
