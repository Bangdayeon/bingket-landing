import { headers } from 'next/headers';
import { isLocale, type Locale } from './i18n';

export async function getServerLocale(): Promise<Locale> {
  const value = (await headers()).get('x-bingket-locale') ?? 'ko';
  return isLocale(value) ? value : 'ko';
}

export const BASE_URL = 'https://bingket-landing.vercel.app';
export function languageAlternates(path: string) {
  return {
    ko: `${BASE_URL}${path}`,
    en: `${BASE_URL}/en${path}`,
    ja: `${BASE_URL}/ja${path}`,
    es: `${BASE_URL}/es${path}`,
    fr: `${BASE_URL}/fr${path}`,
  };
}
