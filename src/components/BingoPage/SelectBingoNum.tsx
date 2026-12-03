'use client';
import { BINGO_NUM } from "@/types/bingo";

interface Props {
  onSelect: (num: BINGO_NUM) => void;
}

export default function SelectBingoNum({ onSelect }: Props) {
  return (
    <div className="flex flex-col gap-6 items-center">

      {/* 선택 버튼 */}
      <div className="flex gap-5">

        {/* 4x4 */}
        <button
          className="w-45 h-55 bg-bk-green-100 flex flex-col gap-3 rounded-lg p-3 cursor-pointer hover:bg-bk-green-200 transition-colors"
          onClick={() => onSelect('4x4')}
        >
          <span className="text-md font-medium">4x4 빙고</span>

          <div className="grid grid-cols-4 gap-1.5 flex-1">
            {Array.from({ length: 16 }).map((_, i) => (
              <div key={i} className="aspect-square bg-bk-white rounded-sm" />
            ))}
          </div>
        </button>

        {/* 3x3 */}
        <button
          className="w-45 h-55 bg-bk-green-100 flex flex-col gap-3 rounded-lg p-3 cursor-pointer hover:bg-bk-green-200 transition-colors"
          onClick={() => onSelect('3x3')}
        >
          <span className="text-md font-medium">3x3 빙고</span>

          <div className="grid grid-cols-3 gap-1.5 flex-1">
            {Array.from({ length: 9 }).map((_, i) => (
              <div key={i} className="aspect-square bg-bk-white rounded-sm" />
            ))}
          </div>
        </button>

      </div>
    </div>
  );
}
