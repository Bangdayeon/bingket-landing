import type { Metadata } from 'next';
import Landing from './(route)/Landing';
import { getServerLocale, BASE_URL, languageAlternates } from '@/lib/server-locale';
import { getMessages } from '@/lib/translations';
import { localizePath } from '@/lib/i18n';
export async function generateMetadata():Promise<Metadata>{const locale=await getServerLocale();const t=getMessages(locale);const url=BASE_URL+localizePath('/',locale);return {title:t.hero+' | Bingket',description:t.metadataDescription,alternates:{canonical:url,languages:languageAlternates('/')},openGraph:{title:t.hero,description:t.metadataDescription,url,locale,images:[{url:'/images/og.png',width:1200,height:630}]},twitter:{card:'summary_large_image',title:t.hero,description:t.metadataDescription,images:['/images/og.png']}};}
export default async function Home(){const locale=await getServerLocale();const t=getMessages(locale);const schema={'@context':'https://schema.org','@type':'FAQPage',inLanguage:locale,mainEntity:t.faq.map(([q,a])=>({'@type':'Question',name:q,acceptedAnswer:{'@type':'Answer',text:a}}))};return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/><Landing/></>}
