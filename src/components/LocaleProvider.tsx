'use client';

import { createContext, useContext, type ReactNode } from 'react';
import { localizePath, type Locale } from '@/lib/i18n';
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
