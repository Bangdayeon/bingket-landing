'use client';
import Image from 'next/image';
import HeroButtons from './HeroButtons';
import { useMessages } from '@/components/LocaleProvider';
export default function Section_1() { const t=useMessages(); return <section className="flex md:flex-row flex-col gap-10 h-screen justify-center items-center"><div className="flex flex-col gap-4"><h1 className="text-4xl md:text-5xl font-bold leading-12 md:leading-14 text-center text-bk-green-500">{t.hero}</h1><p className="text-sm md:text-base text-bk-gray-500 text-center -mt-1">{t.heroDetail}</p><HeroButtons /></div><div className="w-60 md:w-80 lg:w-100 aspect-10/17 relative"><Image src="/images/simulator_1.png" alt="Bingket app screenshot" fill className="object-contain float" unoptimized /></div></section>; }
