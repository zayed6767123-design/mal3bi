import { X } from 'lucide-react';
import type { FormatMode, PlayerSide } from '../types/game';
import { PitchView } from './PitchView';

interface SquadDrawerProps {
  open: boolean;
  onClose: () => void;
  format: FormatMode;
  p1: PlayerSide;
  p2: PlayerSide;
}

export function SquadDrawer({ open, onClose, format, p1, p2 }: SquadDrawerProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-3 sm:p-5 animate-subtle-fade"
      role="dialog"
      aria-modal="true"
      aria-label="التشكيلات الحالية"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[88vh] overflow-y-auto rounded-2xl border border-[#E2D6BE]/25 bg-[#232C28] p-3.5 sm:p-5 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 border-b border-[#E2D6BE]/15 pb-3 mb-4">
          <h2 className="font-cairo font-bold text-base sm:text-lg text-[#F5EFE4]">
            التشكيلات الحالية
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق"
            className="h-9 w-9 inline-flex items-center justify-center rounded-xl border border-[#45564E] bg-[#2C3732] text-[#F2EDE3] hover:border-[#E2D6BE] transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <PitchView title={p1.name} format={format} picks={p1.picks} budgetLeft={p1.budget} />
          <PitchView title={p2.name} format={format} picks={p2.picks} budgetLeft={p2.budget} />
        </div>
      </div>
    </div>
  );
}
