'use client';
import FAQAccordion from './FAQAccordion';
import { useMessages } from '@/components/LocaleProvider';
export default function Section_FAQ() { const t=useMessages(); return <section className="w-full max-w-3xl mx-auto px-6 py-20"><h2 className="text-2xl md:text-3xl font-bold mb-10 text-center">{t.faqTitle}</h2><FAQAccordion faqs={t.faq.map(([q,a])=>({q,a}))} /></section>; }
