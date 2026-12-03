'use client';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import { fetchThemes, getThemeName, type BingoThemeConfig } from '@/lib/theme';
import { useLocale, useMessages } from '@/components/LocaleProvider';
import type { BINGO_NUM, BINGO_THEME } from '@/types/bingo';
interface Props { bingoNum: BINGO_NUM; onSelect: (theme: BINGO_THEME) => void }
export default function SelectTheme({ bingoNum, onSelect }: Props) {
  const locale = useLocale();
  const t = useMessages();
  const [themes, setThemes] = useState<BingoThemeConfig[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => { let active = true; fetchThemes().then(map => { if (active) { setThemes([...new Map(Object.values(map).map(t => [t.id, t])).values()]); setLoading(false); } }); return () => { active = false; }; }, []);
  if (loading) return <p>{t.loadingThemes}</p>;
  if (!themes.length) return <p>{t.failedThemes}</p>;
  return <div className="flex flex-wrap justify-center gap-3">{themes.filter(theme => theme.images[bingoNum]).map(theme => <button key={theme.id} onClick={() => onSelect(theme.id)} className="flex flex-col gap-2 rounded-lg cursor-pointer"><span>{getThemeName(theme, locale)}</span><Image src={theme.images[bingoNum]} alt={getThemeName(theme, locale)} width={160} height={200} unoptimized /></button>)}</div>;
}
