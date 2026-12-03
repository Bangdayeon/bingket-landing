import type { MetadataRoute } from 'next';
import { locales, localizePath } from '@/lib/i18n';
import { BASE_URL } from '@/lib/server-locale';
export default function robots():MetadataRoute.Robots{return {rules:[{userAgent:'*',allow:'/',disallow:locales.map(locale=>localizePath('/board/search',locale))}],sitemap:BASE_URL+'/sitemap.xml'};}
