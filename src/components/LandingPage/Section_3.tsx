'use client';
import FadeInUp from '../commons/FadeInUp';
import Image from 'next/image';
import { useLocale } from '@/components/LocaleProvider';
import { marketing } from '@/lib/marketing';
const shots=[['/images/landing/example_2.jpg','/images/landing/example_1.jpg','/images/landing/example_7.jpg'],['/images/landing/example_3.jpg','/images/landing/example_4.jpg'],['/images/landing/example_6.jpg','/images/landing/example_5.jpg'],['/images/landing/example_3.jpg','/images/landing/example_4.jpg'],[]];
export default function Section_3(){const t=marketing[useLocale()];return <section className="flex flex-col w-screen items-center py-30 gap-40">{t.features.map(([title,detail],i)=><div key={i} className="flex flex-col items-center w-full"><FadeInUp><h3 className="text-2xl md:text-3xl font-bold text-center">{i+1}. {title}</h3><p className="text-center md:text-2xl font-semibold text-bk-gray-700">{detail}</p></FadeInUp>{shots[i].length>0&&<div className="mt-10 w-full overflow-x-auto custom-scrollbar"><div className="flex gap-2 md:gap-6 px-6 w-max mx-auto">{shots[i].map(src=><Image key={src} src={src} alt="Bingket app screenshot" width={200} height={500} className="object-contain rounded-2xl shrink-0" unoptimized/>)}</div></div>}</div>)}</section>}
