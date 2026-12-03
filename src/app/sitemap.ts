import type { MetadataRoute } from 'next';
import { fetchPostsForSitemap } from '@/lib/community';
import { locales, localizePath } from '@/lib/i18n';
import { BASE_URL, languageAlternates } from '@/lib/server-locale';
export default async function sitemap():Promise<MetadataRoute.Sitemap>{const posts=await fetchPostsForSitemap();const paths=['/','/bingo','/board',...posts.map(p=>`/board/${p.id}`)];return paths.flatMap(path=>locales.map(locale=>({url:BASE_URL+localizePath(path,locale),lastModified:new Date(),changeFrequency:path==='/board'?'hourly' as const:'weekly' as const,priority:path==='/'?1:path==='/board'?0.9:0.7,alternates:{languages:languageAlternates(path)}})));}
