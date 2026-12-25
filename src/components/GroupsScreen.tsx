import { useState } from 'react';
import { Check, Pencil, Play, Plus, Trash2, Users, X } from 'lucide-react';
import type { PlayerGroup } from '../types/game';

interface GroupsScreenProps {
  groups: PlayerGroup[];
  onCreateGroup: (name: string, p1Name: string, p2Name: string) => void;
  onUpdateGroup: (id: string, name: string, p1Name: string, p2Name: string) => void;
  onDeleteGroup: (id: string) => void;
  onStartWithGroup: (groupId: string) => void;
}

export function GroupsScreen({
  groups,
  onCreateGroup,
  onUpdateGroup,
  onDeleteGroup,
  onStartWithGroup,
}: GroupsScreenProps) {
  const [name, setName] = useState('');
  const [p1Name, setP1Name] = useState('');
  const [p2Name, setP2Name] = useState('');
  const [formError, setFormError] = useState<string | null>(null);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const [editP1, setEditP1] = useState('');
  const [editP2, setEditP2] = useState('');
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    const gName = name.trim().slice(0, 24);
    const n1 = p1Name.trim().slice(0, 16);
    const n2 = p2Name.trim().slice(0, 16);
    if (!gName || !n1 || !n2) {
      setFormError('اكتب اسم المجموعة واسم اللاعب الأول والثاني');
      return;
    }
    onCreateGroup(gName, n1, n2);
    setName('');
    setP1Name('');
    setP2Name('');
    setFormError(null);
  };

  const startEdit = (group: PlayerGroup) => {
    setEditingId(group.id);
    setEditName(group.name);
    setEditP1(group.p1Name);
    setEditP2(group.p2Name);
  };

  const saveEdit = (id: string) => {
    const gName = editName.trim().slice(0, 24);
    const n1 = editP1.trim().slice(0, 16);
    const n2 = editP2.trim().slice(0, 16);
    if (gName && n1 && n2) {
      onUpdateGroup(id, gName, n1, n2);
    }
    setEditingId(null);
  };

  return (
    <div className="mx-auto w-full max-w-2xl px-3 sm:px-6 py-4 sm:py-8 space-y-4 pb-24">
      <div className="text-right space-y-1">
        <h1 className="font-cairo font-extrabold text-xl sm:text-2xl text-[#F5EFE4] inline-flex items-center gap-2">
          <Users className="h-5 w-5 text-[#E2D6BE]" />
          مجموعاتي
        </h1>
        <p className="font-tajawal text-xs sm:text-sm text-[#BAC9C1]">
          كل مجموعة تحفظ لاعبين اثنين فقط (اللاعب الأول × اللاعب الثاني) لاختصار الوقت عند بدء المزاد.
        </p>
      </div>

      {/* Create 2-Player Group Form */}
      <form
        onSubmit={handleCreate}
        className="rounded-2xl border border-[#E2D6BE]/22 bg-[#2B3631] p-3.5 sm:p-5 space-y-3 shadow-[0_10px_28px_rgba(0,0,0,0.2)]"
      >
        <div className="font-cairo font-bold text-sm text-[#F5EFE4]">إضافة مجموعة جديدة</div>

        <label className="block min-w-0">
          <span className="block font-cairo font-semibold text-xs text-[#E2D6BE] mb-1">
            اسم المجموعة
          </span>
          <input
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (formError) setFormError(null);
            }}
            maxLength={24}
            placeholder="مثال: أنا وأخوي"
            className="w-full h-10 rounded-xl border border-[#45564E] bg-[#202925] px-3 text-base font-cairo font-semibold text-[#F5EFE4] placeholder:text-[#73887E] focus:border-[#E2D6BE] focus:outline-none focus:ring-1 focus:ring-[#E2D6BE]"
          />
        </label>

        <div className="grid grid-cols-2 gap-2.5">
          <label className="block min-w-0">
            <span className="block font-cairo font-semibold text-xs text-[#C9D2CC] mb-1">
              اسم اللاعب الأول
            </span>
            <input
              type="text"
              value={p1Name}
              onChange={(e) => {
                setP1Name(e.target.value);
                if (formError) setFormError(null);
              }}
              maxLength={16}
              placeholder="أحمد"
              className="w-full h-10 rounded-xl border border-[#45564E] bg-[#202925] px-3 text-base font-cairo font-semibold text-[#F5EFE4] placeholder:text-[#73887E] focus:border-[#E2D6BE] focus:outline-none focus:ring-1 focus:ring-[#E2D6BE]"
            />
          </label>

          <label className="block min-w-0">
            <span className="block font-cairo font-semibold text-xs text-[#C9D2CC] mb-1">
              اسم اللاعب الثاني
            </span>
            <input
              type="text"
              value={p2Name}
              onChange={(e) => {
                setP2Name(e.target.value);
                if (formError) setFormError(null);
              }}
              maxLength={16}
              placeholder="زيد"
              className="w-full h-10 rounded-xl border border-[#45564E] bg-[#202925] px-3 text-base font-cairo font-semibold text-[#F5EFE4] placeholder:text-[#73887E] focus:border-[#E2D6BE] focus:outline-none focus:ring-1 focus:ring-[#E2D6BE]"
            />
          </label>
        </div>

        {formError && <p className="font-tajawal text-xs text-[#E0784D]">{formError}</p>}

        <button
          type="submit"
          className="w-full sm:w-auto min-h-[42px] px-5 rounded-xl bg-[#E2D6BE] text-[#1D2622] font-cairo font-extrabold text-sm hover:bg-[#EEE6D6] transition inline-flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          حفظ المجموعة
        </button>
      </form>

      {/* Saved 2-Player Groups */}
      {groups.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#45564E] bg-[#26302B] p-6 text-center space-y-1.5">
          <Users className="h-7 w-7 text-[#84998F] mx-auto" />
          <div className="font-cairo font-bold text-sm text-[#D6DFDA]">
            لا توجد مجموعات محفوظة بعد
          </div>
          <p className="font-tajawal text-xs text-[#9EB0A6]">
            احفظ أسماء الثنائيات التي تلعب معها دائماً لتختارها بضغطة واحدة، ويمكنك دائماً كتابة أي اسمين جديدين من صفحة المزاد.
          </p>
        </div>
      ) : (
        <div className="space-y-2.5">
          {groups.map((group) => {
            const isEditing = editingId === group.id;
            const isDeleting = deletingId === group.id;
            return (
              <article
                key={group.id}
                className="rounded-2xl border border-[#45564E] bg-[#2B3631] p-3.5 space-y-2.5"
              >
                {isEditing ? (
                  <div className="space-y-2.5">
                    <input
                      type="text"
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      maxLength={24}
                      placeholder="اسم المجموعة"
                      className="w-full h-10 rounded-lg border border-[#E2D6BE]/70 bg-[#202925] px-2.5 text-base font-cairo font-bold text-[#F5EFE4] focus:outline-none"
                    />
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        value={editP1}
                        onChange={(e) => setEditP1(e.target.value)}
                        maxLength={16}
                        placeholder="اللاعب الأول"
                        className="w-full h-10 rounded-lg border border-[#45564E] bg-[#202925] px-2.5 text-base font-cairo font-semibold text-[#F5EFE4] focus:border-[#E2D6BE] focus:outline-none"
                      />
                      <input
                        type="text"
                        value={editP2}
                        onChange={(e) => setEditP2(e.target.value)}
                        maxLength={16}
                        placeholder="اللاعب الثاني"
                        className="w-full h-10 rounded-lg border border-[#45564E] bg-[#202925] px-2.5 text-base font-cairo font-semibold text-[#F5EFE4] focus:border-[#E2D6BE] focus:outline-none"
                      />
                    </div>
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        type="button"
                        onClick={() => setEditingId(null)}
                        className="h-8 px-3 rounded-lg border border-[#45564E] bg-[#232C28] text-[#BAC9C1] text-xs font-cairo font-semibold inline-flex items-center gap-1 cursor-pointer"
                      >
                        <X className="h-3.5 w-3.5" />
                        إلغاء
                      </button>
                      <button
                        type="button"
                        onClick={() => saveEdit(group.id)}
                        className="h-8 px-3 rounded-lg bg-[#E2D6BE] text-[#1D2622] text-xs font-cairo font-bold inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Check className="h-3.5 w-3.5" />
                        حفظ
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <h2 className="font-cairo font-extrabold text-sm sm:text-base text-[#F5EFE4] truncate">
                        {group.name}
                      </h2>
                      <div className="font-tajawal text-xs text-[#E2D6BE] truncate">
                        {group.p1Name}
                        <span className="mx-1.5 text-[#93A79D]">×</span>
                        {group.p2Name}
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => onStartWithGroup(group.id)}
                        className="h-9 px-3 rounded-lg bg-[#3B4A43] border border-[#E2D6BE]/55 text-[#F5EFE4] text-xs font-cairo font-bold hover:bg-[#46584F] inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
                      >
                        <Play className="h-3 w-3 text-[#E2D6BE]" />
                        استخدمها
                      </button>
                      <button
                        type="button"
                        onClick={() => startEdit(group)}
                        aria-label="تعديل المجموعة"
                        className="h-9 w-9 inline-flex items-center justify-center rounded-lg border border-[#45564E] bg-[#232C28] text-[#C9D2CC] hover:border-[#E2D6BE]/60 cursor-pointer"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeletingId(isDeleting ? null : group.id)}
                        aria-label="حذف المجموعة"
                        className="h-9 w-9 inline-flex items-center justify-center rounded-lg border border-[#45564E] bg-[#232C28] text-[#C9D2CC] hover:border-[#E0784D]/70 hover:text-[#E0784D] cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                )}

                {isDeleting && !isEditing && (
                  <div className="flex items-center justify-between gap-2 rounded-xl border border-[#E0784D]/40 bg-[#232C28] px-3 py-2 text-xs">
                    <span className="font-tajawal text-[#F5EFE4]">تأكيد حذف «{group.name}»؟</span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setDeletingId(null)}
                        className="h-7 px-2.5 rounded-lg border border-[#45564E] text-[#BAC9C1] font-cairo font-semibold cursor-pointer"
                      >
                        إلغاء
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          onDeleteGroup(group.id);
                          setDeletingId(null);
                        }}
                        className="h-7 px-2.5 rounded-lg bg-[#E0784D] text-[#1C120E] font-cairo font-bold cursor-pointer"
                      >
                        حذف
                      </button>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
