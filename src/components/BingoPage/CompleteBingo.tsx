'use client';

import { BingoData, BINGO_THEME } from "@/types/bingo";
import { useEffect, useState } from "react";
import Image from "next/image";
import Button from "../commons/Button";
import Footer from "./Footer";
import { fetchThemes, getThemeImageUrl, getThemeName, type BingoThemeConfig } from "@/lib/theme";
import { useLocale, useMessages } from '@/components/LocaleProvider';

interface Props {
  savedBingo: BingoData | null;
  handleReset: () => void;
  onUpdate: (data: BingoData) => void;
}



export default function CompleteBingo({
  savedBingo,
  handleReset,
  onUpdate,
}: Props) {
  const locale = useLocale();
  const t = useMessages();
  const [isEditing, setIsEditing] = useState(false);
  const [themes, setThemes] = useState<BingoThemeConfig[]>([]);
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [checkSrc, setCheckSrc] = useState<string | null>(null);
  const [draft, setDraft] = useState<BingoData | null>(savedBingo);
  const [showResetModal, setShowResetModal] = useState(false);
  const [checked, setChecked] = useState<boolean[]>(() =>
    Array(savedBingo?.tasks.length ?? 0).fill(false)
  );

  useEffect(() => { let active = true; fetchThemes().then(map => { if (active) setThemes([...new Map(Object.values(map).map(t => [t.id, t])).values()]); }); return () => { active = false; }; }, []);
  useEffect(() => { let active = true; if (draft) Promise.all([getThemeImageUrl(draft.theme, draft.bingoNum), getThemeImageUrl(draft.theme, "check")]).then(([image, check]) => { if (active) { setImageSrc(image); setCheckSrc(check); } }); return () => { active = false; }; }, [draft?.theme, draft?.bingoNum]);
  function toggleCheck(index: number) {
    setChecked(prev => prev.map((v, i) => i === index ? !v : v));
  }

  if (!savedBingo || !draft) {
    return (
      <div className="flex flex-col gap-6 items-center">
        <h1 className="mt-10 text-2xl font-bold text-bk-gray-900">
          {t.todayDetail}
        </h1>

        <Button onClick={handleReset}>{t.makeBingo}</Button>
      </div>
    );
  }

  const gridSize = draft.bingoNum === '4x4' ? 4 : 3;


  const updateTask = (index: number, value: string) => {
    const newTasks = [...draft.tasks];
    newTasks[index] = value;

    setDraft({
      ...draft,
      tasks: newTasks,
    });
  };

  const handleSave = () => {
    if (!draft) return;

    localStorage.setItem("bingo", JSON.stringify(draft));
    onUpdate(draft);
    setIsEditing(false);
  };

  return (
    <div className="relative flex flex-col items-center gap-6 w-full pb-80">

      {/* header */}
      <div className="flex flex-col items-center gap-1 mt-5">
        <div className="flex flex-col items-center gap-3">
          <div className="flex gap-3">
            <h1 className="text-2xl font-bold text-bk-gray-900">
              {t.todayBingo}
            </h1>
            {!isEditing ? (
              <Button size="sm" variant="secondary" onClick={() => setIsEditing(true)}>{t.edit}</Button>
            ) : (
              <Button size="sm" onClick={handleSave}>{t.save}</Button>
            )}
          </div>
          <div className="flex flex-col items-center justify-center text-bk-gray-600 text-sm">
            <p>{t.todayDetail}</p>
          </div>

        </div>

        {/* THEME SELECT (edit only) */}
        {isEditing && (
          <div className="flex gap-2">
            {themes.filter(t => t.images[draft.bingoNum]).map((theme) => (
              <button
                key={theme.id}
                onClick={() =>
                  setDraft({ ...draft, theme: theme.id })
                }
                className={`px-2 py-1 text-xs rounded cursor-pointer hover:bg-bk-green-400 transition-all ${
                  draft.theme === theme.id
                    ? "bg-bk-green-500 text-bk-white"
                    : "bg-bk-white/50"
                }`}
              >
                {getThemeName(theme, locale)}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* canvas */}
      <div className="relative w-full max-w-120 aspect-259/345">

        {imageSrc && <Image src={imageSrc} alt="" fill className="object-cover" unoptimized />}

        {/* TITLE */}
        {isEditing ? (
          <input
            value={draft.title}
            onChange={(e) =>
              setDraft({ ...draft, title: e.target.value })
            }
            className="absolute top-[3%] left-[4%] w-[60%] text-2xl font-semibold bg-bk-white/40"
          />
        ) : (
          <div className="absolute top-[3%] left-[4%] text-2xl font-semibold">
            {draft.title}
          </div>
        )}

        {/* GRID */}
        <div
          className="absolute"
          style={{
            top: "13%",
            left: "3.7%",
            right: "3.7%",
            bottom: "26%",
            display: "grid",
            gridTemplateColumns: `repeat(${gridSize}, 1fr)`,
            gridTemplateRows: `repeat(${gridSize}, 1fr)`,
            gap: "2%",
          }}
        >
          {draft.tasks.map((task, i) =>
            isEditing ? (
              <textarea
                key={i}
                value={task}
                onChange={(e) => updateTask(i, e.target.value)}
                placeholder={t.todayDetail}
                rows={3}
                className="
                  w-full h-full
                  bg-bk-white/30
                  outline-none
                  resize-none
                  text-center
                  text-md
                  wrap-break-word
                  rounded-4xl
                  pt-8
                  custom-scrollbar
                "
              />
            ) : (
              <div
                key={i}
                className="relative flex items-center justify-center text-md text-center wrap-break-word cursor-pointer select-none"
                onClick={() => toggleCheck(i)}
              >
                {task}
                {checked[i] && checkSrc && (
                  <Image src={checkSrc} alt="check" fill className="object-contain pointer-events-none" unoptimized />
                )}
              </div>
            )
          )}
        </div>

      </div>

      {/* reset */}
      <Button onClick={() => setShowResetModal(true)}>{t.reset}</Button>

      <Footer/>

      {/* reset confirm modal */}
      {showResetModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-bk-black/40" onClick={() => setShowResetModal(false)}/>
          <div className="relative bg-bk-white rounded-2xl px-8 py-7 flex flex-col items-center gap-5 max-w-xs w-full mx-4 shadow-xl">
            <p className="text-center text-bk-gray-800 font-medium leading-relaxed whitespace-pre-line">
              {t.reset}
            </p>
            <div className="flex gap-3 w-full">
              <Button variant="secondary" className="w-34" onClick={() => setShowResetModal(false)}>{t.cancel}</Button>
              <Button className="w-34" onClick={() => { setShowResetModal(false); handleReset(); }}>{t.reset}</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
