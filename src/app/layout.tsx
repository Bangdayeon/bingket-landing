import type { Metadata } from 'next';
import './globals.css';
import GlobalHeader from '@/components/GlobalHeader';
import Script from 'next/script';
import { ToastContainer } from '@/components/ToastContainer';
import { AppInstallModal } from '@/components/AppInstallModal';
import { LocaleProvider } from '@/components/LocaleProvider';
import { getServerLocale, BASE_URL } from '@/lib/server-locale';
import { getMessages } from '@/lib/translations';
export async function generateMetadata(): Promise<Metadata> { const locale=await getServerLocale(); const t=getMessages(locale); return { metadataBase:new URL(BASE_URL), title:'Bingket', description:t.metadataDescription }; }
export default async function RootLayout({children}:{children:React.ReactNode}) { const locale=await getServerLocale(); const t=getMessages(locale); return <html lang={locale}><head><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({'@context':'https://schema.org','@type':'SoftwareApplication',name:'Bingket',description:t.metadataDescription,inLanguage:locale,operatingSystem:'iOS, Android',applicationCategory:'LifestyleApplication',offers:{'@type':'Offer',price:'0',priceCurrency:'KRW'}})}} /></head><body className="min-h-screen flex flex-col items-center bg-linear-to-tr from-bk-green-50 to-bk-gray-50 custom-scrollbar"><Script src="https://www.googletagmanager.com/gtag/js?id=G-C1VD72NR9M" strategy="afterInteractive"/><Script id="gtag-init" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','G-C1VD72NR9M');`}</Script><LocaleProvider locale={locale}><GlobalHeader/><ToastContainer/><AppInstallModal/><main className="flex flex-1 w-full max-w-6xl">{children}</main></LocaleProvider></body></html>; }
