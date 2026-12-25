import { useState } from 'react';
import { Check, Compass, Download, MoreVertical, PlusSquare, Share, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { BrandLogo } from './BrandLogo';

interface PWAInstallButtonProps {
  className?: string;
}

export function PWAInstallButton({ className = '' }: PWAInstallButtonProps) {
  const { isInstallable, isInstalled, isIOS, isInAppBrowser, install } = usePWAInstall();
  const [guideOpen, setGuideOpen] = useState(false);

  // Hide completely when running as an installed standalone/fullscreen app
  if (isInstalled) {
    return null;
  }

  // Only show when Android/Chromium prompt is ready, or on iOS, or inside an in-app browser
  if (!isInstallable && !isIOS && !isInAppBrowser) {
    return null;
  }

  const handleClick = async () => {
    if (isInstallable) {
      await install();
      return;
    }
    setGuideOpen(true);
  };

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        className={`h-8 px-2.5 rounded-lg border border-[#E2D6BE]/40 bg-[#2B3631] text-[#E2D6BE] text-[11px] font-cairo font-bold hover:border-[#E2D6BE]/80 hover:bg-[#34423C] transition-colors inline-flex items-center gap-1 whitespace-nowrap cursor-pointer ${className}`}
      >
        <Download className="h-3.5 w-3.5 shrink-0" />
        <span>تنزيل اللعبة</span>
      </button>

      {guideOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4 animate-subtle-fade"
          role="dialog"
          aria-modal="true"
          aria-label="خطوات تنزيل ملعبي"
          onClick={() => setGuideOpen(false)}
        >
          <div
            className="w-full max-w-xs rounded-2xl border border-[#E2D6BE]/35 bg-[#232C28] p-5 space-y-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <BrandLogo variant="compact" />
              </div>
              <button
                type="button"
                onClick={() => setGuideOpen(false)}
                aria-label="إغلاق"
                className="h-8 w-8 inline-flex items-center justify-center rounded-full border border-[#45564E] bg-[#2B3631] text-[#F2EDE3] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {isIOS ? (
              <div className="space-y-3">
                <h2 className="font-cairo font-extrabold text-base text-[#F7F3EB]">
                  تنزيل ملعبي على آيفون
                </h2>

                {isInAppBrowser && (
                  <div className="rounded-xl border border-[#E0784D]/70 bg-[#3B2620] p-3 flex items-start gap-2.5">
                    <Compass className="h-5 w-5 text-[#FF9E78] shrink-0 mt-0.5" />
                    <div className="space-y-0.5">
                      <div className="font-cairo font-extrabold text-xs text-[#FFD8CA]">
                        افتحها في Safari أولاً
                      </div>
                      <p className="font-tajawal text-[11px] text-[#FFE2D6]/90 leading-relaxed">
                        المتصفح داخل التطبيق لا يدعم التنزيل مباشرة. اضغط القائمة واختر فتح في Safari.
                      </p>
                    </div>
                  </div>
                )}

                <ol className="space-y-2.5">
                  <li className="rounded-xl border border-[#45564E] bg-[#2B3631] p-3 flex items-center gap-3">
                    <div className="h-9 w-9 rounded-lg border border-[#E2D6BE]/35 bg-[#1F2723] flex items-center justify-center shrink-0">
                      <Share className="h-4 w-4 text-[#E2D6BE]" />
                    </div>
                    <div className="text-xs font-tajawal text-[#F2EDE3] leading-snug">
                      <span className="font-cairo font-bold text-[#E2D6BE]">1. المشاركة</span>
                      <div className="text-[11px] text-[#BAC9C1]">اضغط أيقونة المشاركة بشريط المتصفح (Safari / Chrome)</div>
                    </div>
                  </li>

                  <li className="rounded-xl border border-[#45564E] bg-[#2B3631] p-3 flex items-center gap-3">
                    <div className="h-9 w-9 rounded-lg border border-[#E2D6BE]/35 bg-[#1F2723] flex items-center justify-center shrink-0">
                      <PlusSquare className="h-4 w-4 text-[#E2D6BE]" />
                    </div>
                    <div className="text-xs font-tajawal text-[#F2EDE3] leading-snug">
                      <span className="font-cairo font-bold text-[#E2D6BE]">2. إضافة للشاشة الرئيسية</span>
                      <div className="text-[11px] text-[#BAC9C1]">انزل بالقائمة واخترها</div>
                    </div>
                  </li>

                  <li className="rounded-xl border border-[#45564E] bg-[#2B3631] p-3 flex items-center gap-3">
                    <div className="h-9 w-9 rounded-lg border border-[#E2D6BE]/35 bg-[#1F2723] flex items-center justify-center shrink-0">
                      <Check className="h-4 w-4 text-[#E2D6BE]" />
                    </div>
                    <div className="text-xs font-tajawal text-[#F2EDE3] leading-snug">
                      <span className="font-cairo font-bold text-[#E2D6BE]">3. إضافة</span>
                      <div className="text-[11px] text-[#BAC9C1]">بتنزل اللعبة وتفتح ملء الشاشة</div>
                    </div>
                  </li>
                </ol>
              </div>
            ) : (
              <div className="space-y-3">
                <h2 className="font-cairo font-extrabold text-base text-[#F7F3EB]">
                  تنزيل ملعبي على جهازك
                </h2>
                <div className="rounded-xl border border-[#E0784D]/70 bg-[#3B2620] p-3 flex items-start gap-2.5">
                  <MoreVertical className="h-5 w-5 text-[#FF9E78] shrink-0 mt-0.5" />
                  <div className="space-y-0.5">
                    <div className="font-cairo font-extrabold text-xs text-[#FFD8CA]">
                      افتحها في Chrome
                    </div>
                    <p className="font-tajawal text-[11px] text-[#FFE2D6]/90 leading-relaxed">
                      المتصفح داخل التطبيق لا يعرض نافذة التثبيت. افتح الرابط في Chrome واضغط القائمة ثم تثبيت التطبيق.
                    </p>
                  </div>
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={() => setGuideOpen(false)}
              className="w-full min-h-[42px] rounded-xl bg-[#E2D6BE] text-[#1D2622] font-cairo font-extrabold text-sm hover:bg-[#EEE6D6] transition cursor-pointer"
            >
              فهمت
            </button>
          </div>
        </div>
      )}
    </>
  );
}
