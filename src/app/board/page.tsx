import type { Metadata } from 'next';
import Link from 'next/link';
import { BoardClient } from './BoardClient';
import BoardHeader from '@/components/BoardHeader';
import { SearchIcon } from '@/components/board/icons';

const BASE_URL = 'https://bingket-landing.vercel.app';
const BOARD_URL = `${BASE_URL}/board`;

export const metadata: Metadata = {
  title: '게시판 | 빙킷',
  description: '빙킷 유저들의 빙고판과 목표 달성 후기를 구경해보세요. 투두리스트·버킷리스트를 빙고로 이루는 사람들의 이야기가 가득해요.',
  keywords: [
    '빙고판', '빙고', '빙킷', '목표달성', '자기계발', '버킷리스트', '투두리스트',
    '빙고 커뮤니티', '목표 공유', '빙고 달성', '게시판',
  ],
  alternates: { canonical: BOARD_URL },
  openGraph: {
    type: 'website',
    title: '게시판 | 빙킷',
    description: '빙킷 유저들의 빙고판과 목표 달성 이야기를 구경해보세요.',
    url: BOARD_URL,
    siteName: '빙킷',
    locale: 'ko_KR',
    images: [{ url: `${BASE_URL}/images/og_default.png`, width: 1200, height: 630, alt: '빙킷 게시판' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: '게시판 | 빙킷',
    description: '빙킷 유저들의 빙고판과 목표 달성 이야기를 구경해보세요.',
    images: [`${BASE_URL}/images/og_default.png`],
  },
};

/* 카테고리 분류를 되살릴 땐 CollectionPage에 hasPart(빙고판/빙고 달성/자유게시판)를
   다시 넣는다. 지금은 분류가 없어 ?category= 주소가 존재하지 않는다. */
const jsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: '빙킷',
    url: BASE_URL,
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${BASE_URL}/board/search?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': BOARD_URL,
    name: '빙킷 게시판',
    inLanguage: 'ko',
    description: '빙킷 유저들이 빙고판, 목표 달성 후기, 일상을 공유하는 커뮤니티. 투두리스트·버킷리스트를 빙고로 이루는 사람들의 공간.',
    url: BOARD_URL,
    isPartOf: { '@type': 'WebSite', name: '빙킷', url: BASE_URL },
    about: {
      '@type': 'Thing',
      name: '빙고 목표 달성 커뮤니티',
      description: '투두리스트와 버킷리스트를 빙고 형태로 관리하고 공유하는 커뮤니티',
    },
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${BASE_URL}/board/search?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: '빙킷', item: BASE_URL },
      { '@type': 'ListItem', position: 2, name: '게시판', item: BOARD_URL },
    ],
  },
];

export default function BoardPage() {
  return (
    <>
      {jsonLd.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      <div className="w-full flex justify-center">
        <div className="w-full max-w-lg bg-white min-h-screen border-x border-bk-gray-200">
          <BoardHeader />

          {/* 크롤러용 서버사이드 시맨틱 헤더 — 검색엔진이 페이지 주제 파악 */}
          <header className="flex items-center justify-between gap-3 px-4 py-3 border-b border-bk-gray-300">
            <div className="min-w-0">
              <h1 className="text-xl font-bold text-bk-gray-900">게시판</h1>
              <p className="text-sm text-bk-gray-500 mt-0.5">빙킷 유저들의 이야기를 구경해보세요</p>
            </div>
            <Link
              href="/board/search"
              aria-label="검색"
              className="p-2 -mr-2 rounded-full text-bk-gray-700 hover:bg-bk-gray-100 transition-colors shrink-0"
            >
              <SearchIcon size={28} />
            </Link>
          </header>

          <BoardClient />
        </div>
      </div>
    </>
  );
}
