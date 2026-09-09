/**
 * 게시판 카테고리(빙고판 / 빙고 달성 / 자유게시판) 뱃지 — 지금은 쓰지 않는다.
 *
 * 앱이 카테고리 분류를 뺐고(Bingket 20260908120000_posts_category_default.sql),
 * 새 글은 전부 기본값 'free'로 들어온다. 글이 더 쌓여서 분류가 의미 있어지면
 * 이 파일과 Filter.tsx의 주석을 풀고, lib/community.ts·types/community.ts의
 * category 주석도 함께 되살리면 된다.
 */

// import type { PostCategory } from '@/types/community';
//
// const CATEGORY_CONFIG: Record<PostCategory, { label: string; className: string }> = {
//   bingo_board: { label: '빙고판', className: 'bg-bk-green-100 text-bk-green-800' },
//   bingo_achieve: { label: '빙고 달성', className: 'bg-bk-green-200 text-bk-green-800' },
//   free: { label: '자유게시판', className: 'bg-bk-gray-200 text-bk-gray-700' },
// };
//
// export function CategoryBadge({ category }: { category: PostCategory }) {
//   const { label, className } = CATEGORY_CONFIG[category];
//   return (
//     <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${className}`}>
//       {label}
//     </span>
//   );
// }

export {};
