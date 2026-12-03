'use client';

import { createContext, useContext, type ReactNode } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { languageNames, localizePath, type Locale } from '@/lib/i18n';
import { getMessages } from '@/lib/translations';
import { boardText } from '@/lib/board-translations';

const Context = createContext<Locale>('ko');
export const useLocale = () => useContext(Context);
export const useMessages = () => getMessages(useLocale());
export const useBoardText = () => boardText[useLocale()];
export const useLocalizedPath = () => {
  const locale = useLocale();
  return (path: string) => localizePath(path, locale);
};

export function LocaleProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  return <Context.Provider value={locale}>{children}</Context.Provider>;
}

export function LanguageSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();
  const search = useSearchParams();
  const router = useRouter();
  return <label className="text-sm text-bk-gray-700">
    <span className="sr-only">Language</span>
    <select aria-label="Language" value={locale} className="rounded-lg border border-bk-gray-300 bg-bk-white px-2 py-2" onChange={event => {
      const next = event.target.value as Locale;
      document.cookie = `bingket-locale=${next}; Path=/; Max-Age=31536000; SameSite=Lax`;
      const query = search.toString();
      router.push(`${localizePath(pathname, next)}${query ? `?${query}` : ''}`);
    }}>
      {Object.entries(languageNames).map(([code, name]) => <option key={code} value={code}>{name}</option>)}
    </select>
  </label>;
}
