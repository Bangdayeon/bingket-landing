'use client';
import { useLocalizedPath } from '@/components/LocaleProvider';

import SelectBingoNum from "@/components/BingoPage/SelectBingoNum";
import SelectTheme from "@/components/BingoPage/SelectTheme";
import WriteBingo from "@/components/BingoPage/WriteBingo";
import { useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import { useEffect, useState } from "react";
import CompleteBingo from "@/components/BingoPage/CompleteBingo";
import { BINGO_NUM, BINGO_THEME, BingoData } from "@/types/bingo";
import { useMessages } from '@/components/LocaleProvider';

type STEP = 'selectNum' | 'selectTheme' | 'write';


export default function Bingo() {
  const router = useRouter();
  const t = useMessages();
  const localized = useLocalizedPath();
  const searchParams = useSearchParams();

  const step = (searchParams.get('step') as STEP) ?? 'selectNum';
  const bingoNum = searchParams.get('num') as BINGO_NUM | null;
  const theme = searchParams.get('theme') as BINGO_THEME | null;

  const ui = {
    selectNum: { title: t.selectCount, subtitle: t.fixedCount },
    selectTheme: { title: t.selectTheme, subtitle: t.editableTheme },
    write: { title: t.writeTitle, subtitle: t.editableTheme },
  }[step] ?? { title: t.selectCount, subtitle: t.fixedCount };

  const [savedBingo, setSavedBingo] = useState<BingoData | null>(() => {
    if (typeof window === 'undefined') return null;
    const data = localStorage.getItem("bingo");
    if (!data) return null;
    try {
      const parsed = JSON.parse(data) as BingoData;
      if ((parsed.bingoNum === '3x3' || parsed.bingoNum === '4x4') &&
          parsed.tasks?.length === (parsed.bingoNum === '4x4' ? 16 : 9)) return parsed;
    } catch { /* Ignore invalid saved data. */ }
    localStorage.removeItem('bingo');
    return null;
  });

  const handleReset = () => {
    localStorage.removeItem("bingo");
    setSavedBingo(null);
    router.push(localized('/bingo?step=selectNum'));
  };

  const handleUpdate = (data: BingoData) => {
    setSavedBingo(data);
    localStorage.setItem("bingo", JSON.stringify(data));
  };

  const handleBack = () => {
    router.back();
  };

  // 빙고 완성 후 URL 정리 (쿼리파라미터 제거)
  useEffect(() => {
    if (savedBingo) router.replace(localized('/bingo'));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // =========================
  // 1. 완성된 빙고 화면
  // =========================
  if (savedBingo) {
    return <CompleteBingo savedBingo={savedBingo} handleReset={handleReset} onUpdate={handleUpdate}/>;
  }

  // =========================
  // 2. 생성 flow
  // =========================
  return (
    <div className="flex flex-col items-center flex-1 w-full">

      <h1 className="mt-10 text-3xl font-bold text-bk-gray-900">
        {t.todayBingo}
      </h1>

      <p className="mt-4 mb-10 text-bk-gray-600">
        {t.todayDetail}
      </p>

      <div className="relative flex flex-col items-center w-full max-w-xl bg-bk-white/80 rounded-4xl py-10">

        {/* back */}
        {step !== 'selectNum' && (
          <button
            className="absolute top-5 left-5"
            onClick={handleBack}
          >
            <Image src="/images/arrow_back.png" alt="" width={24} height={24} />
          </button>
        )}

        {/* header */}
        <div className="flex flex-col items-center mb-8">
          <span className="text-lg md:text-2xl font-semibold text-center">
            {ui.title}
          </span>

          <span className="text-sm text-bk-gray-500 text-center">
            {ui.subtitle}
          </span>
        </div>

        {/* body */}
        <div className="w-full max-w-lg">

          {step === 'selectNum' && (
            <SelectBingoNum
              onSelect={(num) => {
                router.push(localized(`/bingo?step=selectTheme&num=${num}`));
              }}
            />
          )}

          {step === 'selectTheme' && (
            <SelectTheme
              bingoNum={bingoNum!}
              onSelect={(t) => {
                router.push(localized(`/bingo?step=write&num=${bingoNum}&theme=${t}`));
              }}
            />
          )}

          {step === 'write' && (
            <WriteBingo
              key={`${bingoNum}-${theme}`} // 빙고 번호나 테마가 바뀔 때마다 컴포넌트 초기화
              bingoNum={bingoNum}
              theme={theme}
              onSubmit={(data) => {
                localStorage.setItem("bingo", JSON.stringify(data));
                setSavedBingo(data);
              }}
            />
          )}

        </div>
      </div>
    </div>
  );
}
