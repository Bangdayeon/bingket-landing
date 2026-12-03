import type { Metadata } from 'next';
import { BoardClient } from './BoardClient';
import BoardHeader from '@/components/BoardHeader';
import { SearchIcon } from '@/components/board/icons';
import Link from '@/components/LocalizedLink';
import { getServerLocale, BASE_URL, languageAlternates } from '@/lib/server-locale';
import { getMessages } from '@/lib/translations';
import { boardText } from '@/lib/board-translations';
import { localizePath } from '@/lib/i18n';
export async function generateMetadata():Promise<Metadata>{const locale=await getServerLocale();const t=getMessages(locale);const description=boardText[locale].subtitle;const url=BASE_URL+localizePath('/board',locale);return {title:t.board+' | Bingket',description,alternates:{canonical:url,languages:languageAlternates('/board')},openGraph:{title:t.board,description,url,locale,images:[{url:'/images/og_default.png',width:1200,height:630}]},twitter:{card:'summary_large_image',title:t.board,description,images:['/images/og_default.png']}};}
export default async function BoardPage(){const locale=await getServerLocale(),t=getMessages(locale),b=boardText[locale];const url=BASE_URL+localizePath('/board',locale);const schema={'@context':'https://schema.org','@type':'CollectionPage',name:t.board,description:b.subtitle,inLanguage:locale,url};return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/><div className="w-full flex justify-center"><div className="w-full max-w-lg bg-bk-white min-h-screen border-x border-bk-gray-200"><BoardHeader/><header className="flex items-center justify-between gap-3 px-4 py-3 border-b border-bk-gray-300"><div className="min-w-0"><h1 className="text-xl font-bold text-bk-gray-900">{t.board}</h1><p className="text-sm text-bk-gray-500 mt-0.5">{b.subtitle}</p></div><Link href="/board/search" aria-label={t.search} className="p-2 -mr-2 rounded-full text-bk-gray-700 hover:bg-bk-gray-100 transition-colors shrink-0"><SearchIcon size={28}/></Link></header><BoardClient/></div></div></>}
