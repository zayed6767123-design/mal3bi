import { X } from 'lucide-react';

interface RulesModalProps {
  open: boolean;
  onClose: () => void;
}

export function RulesModal({ open, onClose }: RulesModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 animate-subtle-fade"
      role="dialog"
      aria-modal="true"
      aria-label="طريقة اللعب"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl border border-[#E2D6BE]/30 bg-[#2A3530] p-5 shadow-2xl space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#E2D6BE]/15 pb-2.5">
          <h2 className="font-cairo font-bold text-lg text-[#F5EFE4]">طريقة اللعب</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق"
            className="h-9 w-9 inline-flex items-center justify-center rounded-xl border border-[#45564E] bg-[#232C28] text-[#F2EDE3] hover:border-[#E2D6BE] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <ol className="space-y-2.5 text-xs sm:text-sm font-tajawal text-[#D6DFDA] leading-relaxed list-decimal list-inside">
          <li>يبدأ كل لاعب بنفس الميزانية لبناء تشكيلة خماسي أو سداسي أو 11 لاعب.</li>
          <li>اللعبة تعرض النجم بصورته ومعلوماته أمام اللاعبين معاً.</li>
          <li>تزايدوا بصوتكم بشكل طبيعي بجانب بعضكم حتى يتوقف أحدكم.</li>
          <li>اختاروا اسم اللاعب الذي اشترى النجم واكتبوا المبلغ المتفق عليه ثم اضغطوا تأكيد.</li>
          <li>الخصم يحصل تلقائياً على لاعب بديل في نفس المركز <strong className="text-[#E2D6BE]">ببلاش (0M)</strong>.</li>
          <li>اختر مستوى الصعوبة (سهل / متوسط / صعب) وخيار إضافة الأساطير المعتزلين قبل البدء.</li>
          <li>بعد انتهاء الجولات تظهر التشكيلة الأقوى حسب معدل تقييم اللاعبين، ويمكنكم دائماً تحديد الفائز يدوياً.</li>
        </ol>

        <button
          type="button"
          onClick={onClose}
          className="w-full min-h-[44px] rounded-xl bg-[#E2D6BE] text-[#1D2622] font-cairo font-extrabold text-sm cursor-pointer"
        >
          تمام، يلا نبدأ
        </button>
      </div>
    </div>
  );
}
