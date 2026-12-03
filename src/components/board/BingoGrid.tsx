'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import {
  FIGMA_W,
  FIGMA_H,
  GRID_CONFIGS,
  getThemeImageUrl,
  getThemeForegroundColor,
} from '@/lib/theme';

interface BingoGridProps {
  cells: string[];
  grid: string;
  title?: string;
  theme?: string;
}

// 앱 BingoPreview의 TITLE_STYLE md 값. 앱은 카드·상세 모두 md를 쓴다.
const TITLE_STYLE = { top: 48, left: 48, right: 48, fontSize: 18 } as const;

export function BingoGrid({ cells, grid, title, theme }: BingoGridProps) {
  const [cols, rows] = grid.split('x').map(Number);

  const [image, setImage] = useState<string | null>(null);
  const [fgColor, setFgColor] = useState<string>('#181C1C');

  useEffect(() => {
    if (!theme) return;
    let active = true;
    (async () => {
      const [bg, color] = await Promise.all([
        getThemeImageUrl(theme, grid as '3x3' | '4x3' | '4x4'),
        getThemeForegroundColor(theme),
      ]);
      if (!active) return;
      setImage(bg);
      setFgColor(color);
    })();
    return () => {
      active = false;
    };
  }, [theme, grid]);

  // 테마 배경 이미지 로드 성공 → 이미지 위에 제목/셀 오버레이
  if (image) {
    const cfg = GRID_CONFIGS[grid];
    const ts = TITLE_STYLE;

    return (
      <div className="relative w-full overflow-hidden" style={{ aspectRatio: `${FIGMA_W} / ${FIGMA_H}` }}>
        <Image src={image} alt={title ?? '빙고판'} fill sizes="(max-width: 512px) calc(100vw - 40px), 472px" className="object-cover" />

        {title && (
          <p
            className="absolute font-semibold line-clamp-2 leading-tight"
            style={{
              top: `${(ts.top / FIGMA_H) * 100}%`,
              left: `${(ts.left / FIGMA_W) * 100}%`,
              right: `${(ts.right / FIGMA_W) * 100}%`,
              color: fgColor,
              fontSize: ts.fontSize,
            }}
          >
            {title}
          </p>
        )}

        {cfg &&
          Array.from({ length: cols * rows }).map((_, i) => {
            const col = i % cols;
            const row = Math.floor(i / cols);
            return (
              <div
                key={i}
                className="absolute flex items-center justify-center p-1"
                style={{
                  left: `${((cfg.left + col * (cfg.cellW + cfg.gapX)) / FIGMA_W) * 100}%`,
                  top: `${((cfg.top + row * (cfg.cellH + cfg.gapY)) / FIGMA_H) * 100}%`,
                  width: `${(cfg.cellW / FIGMA_W) * 100}%`,
                  height: `${(cfg.cellH / FIGMA_H) * 100}%`,
                }}
              >
                <span className="text-center leading-tight text-bk-gray-900 line-clamp-2 text-xs">
                  {cells[i] ?? ''}
                </span>
              </div>
            );
          })}
      </div>
    );
  }

  // fallback: 테마 이미지가 없거나 로드 실패 → 앱 BingoPreview 폴백과 같은 셀 그리드
  const gridColsClass: Record<number, string> = { 3: 'grid-cols-3', 4: 'grid-cols-4' };

  return (
    <div className={`grid w-full gap-1 ${gridColsClass[cols] ?? 'grid-cols-3'}`}>
      {cells.map((cell, i) => (
        <div
          key={i}
          className="aspect-square rounded border border-bk-gray-300 bg-bk-white flex items-center justify-center p-1"
        >
          <span className="text-center leading-tight text-bk-gray-900 line-clamp-2 text-[10px]">
            {cell}
          </span>
        </div>
      ))}
    </div>
  );
}
