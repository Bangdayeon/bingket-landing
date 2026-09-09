/**
 * 게시판 카테고리 필터 — 지금은 쓰지 않는다. 이유는 CategoryBadge.tsx 주석 참고.
 * 되살릴 때는 BoardClient의 필터 자리(주석)에 다시 끼우고, category를 쿼리로
 * 넘기도록 fetchPosts 시그니처를 함께 되돌린다.
 */

// 'use client';
//
// import { useRouter, useSearchParams } from 'next/navigation';
// import type { PostCategory } from '@/types/community';
//
// const FILTERS: { label: string; value: PostCategory | null }[] = [
//   { label: '전체', value: null },
//   { label: '빙고판', value: 'bingo_board' },
//   { label: '빙고 달성', value: 'bingo_achieve' },
//   { label: '자유게시판', value: 'free' },
// ];
//
// export function BoardFilter() {
//   const router = useRouter();
//   const searchParams = useSearchParams();
//   const current = (searchParams.get('category') as PostCategory | null) ?? null;
//
//   return (
//     <div className="flex gap-1.5 py-2 overflow-x-auto no-scrollbar">
//       {FILTERS.map(({ label, value }) => {
//         const selected = current === value;
//         return (
//           <button
//             key={label}
//             onClick={() => router.push(`/board${value ? `?category=${value}` : ''}`)}
//             className={`h-8 px-3.5 rounded-full text-[13px] font-medium shrink-0 transition-colors cursor-pointer
//               ${selected
//                 ? 'bg-bk-green-400 text-bk-gray-900'
//                 : 'bg-bk-gray-200 text-bk-gray-700 hover:bg-bk-gray-300'
//               }`}
//           >
//             {label}
//           </button>
//         );
//       })}
//     </div>
//   );
// }

export {};
