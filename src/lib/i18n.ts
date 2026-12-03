export const locales = ['ko', 'en', 'ja', 'es', 'fr'] as const;
export type Locale = (typeof locales)[number];
export const isLocale = (value: string): value is Locale => locales.includes(value as Locale);

export function localizePath(path: string, locale: Locale): string {
  const bare = path.replace(/^\/(ko|en|ja|es|fr)(?=\/|$)/, '') || '/';
  return locale === 'ko' ? bare : `/${locale}${bare === '/' ? '' : bare}`;
}

export function localeFromPath(path: string): Locale {
  const first = path.split('/')[1];
  return isLocale(first) ? first : 'ko';
}

export const languageNames: Record<Locale, string> = {
  ko: '한국어', en: 'English', ja: '日本語', es: 'Español', fr: 'Français',
};
