'use client';

import { BINGO_NUM, BINGO_THEME } from "@/types/bingo";
import { useEffect, useState } from "react";
import Image from "next/image";
import Button from "../commons/Button";
import { getThemeImageUrl } from "@/lib/theme";
import { useMessages } from '@/components/LocaleProvider';


interface Props {
  bingoNum: BINGO_NUM | null;
  theme: BINGO_THEME | null;

  onSubmit: (data: {
    title: string;
    tasks: string[];
    bingoNum: BINGO_NUM;
    theme: BINGO_THEME;
  }) => void;
}

export default function WriteBingo({
  bingoNum,
  theme,
  onSubmit,
}: Props) {
  const t = useMessages();

  const [title, setTitle] = useState("");
  const total = bingoNum === '4x4' ? 16 : 9;
  const [tasks, setTasks] = useState<string[]>(() => Array(total).fill(""));

  const updateTask = (index: number, value: string) => {
    const newTasks = [...tasks];
    newTasks[index] = value;
    setTasks(newTasks);
  };

  const [imageSrc, setImageSrc] = useState<string | null>(null);
  useEffect(() => { let active = true; if (theme && bingoNum) getThemeImageUrl(theme, bingoNum).then(url => { if (active) setImageSrc(url); }); return () => { active = false; }; }, [theme, bingoNum]);

  const handleSubmit = () => {
    if (!bingoNum || !theme) return;

    onSubmit({
      title,
      tasks,
      bingoNum,
      theme,
    });
  };

  const isInvalid =
    !bingoNum ||
    !theme ||
    !title.trim() ||
    tasks.length === 0 ||
    tasks.some(t => !t.trim());

  return (
    <div className="flex flex-col items-center gap-6">

      {/* canvas wrapper (비율 고정) */}
      <div className="relative w-full max-w-[320px] aspect-259/345">

        {/* background image */}
        {imageSrc && <Image src={imageSrc} alt="" fill className="object-cover" unoptimized />}

        {/* title */}
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder={t.writeTitle}
          className="absolute top-[3.5%] left-[4%] w-[75%] text-xs px-2 py-1 bg-bk-white/30 rounded focus:bg-bk-white/50 outline-none"
        />

        {/* grid */}
        <div
          className="absolute grid"
          style={{
            top: "13%", left: "3.7%", right: "3.7%", bottom: "26%", gap: "2%",
            gridTemplateColumns: `repeat(${bingoNum === "4x4" ? 4 : 3}, 1fr)`,
            gridTemplateRows: `repeat(${bingoNum === "4x4" ? 4 : 3}, 1fr)`,
          }}
        >
          {tasks.map((task, index) => (
            <textarea
              key={index}
              value={task}
              onChange={(e) => updateTask(index, e.target.value)}
              placeholder={t.todayDetail}
              rows={3}
              className="
                w-full h-full
                bg-bk-white/30
                outline-none
                resize-none
                text-center
                text-sm
                wrap-break-word
                rounded-4xl
                pt-8
                custom-scrollbar
              "
            />
          ))}
        </div>

      </div>

      {/* submit */}
      <Button onClick={handleSubmit} disabled={isInvalid}>{t.create}</Button>

    </div>
  );
}
