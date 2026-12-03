'use client';
import { memo } from 'react';
import Link from '@/components/LocalizedLink';
import { useLocale } from '@/components/LocaleProvider';
import { formatTimeAgo } from '@/lib/format-time';
import Image from 'next/image';
import type { CommunityPost } from '@/types/community';
import { parseBlocks, bodyPreview } from '@/lib/community';
import { BingoGrid } from './BingoGrid';
import { Avatar } from './Avatar';
import { LikeButton } from './LikeButton';
import { SmsIcon } from './icons';

interface PostCardProps {
  post: CommunityPost;
  priority?: boolean;
}

export const PostCard = memo(function PostCard({ post, priority = false }: PostCardProps) {
  const locale = useLocale();
  const blocks = parseBlocks(post.body);

  let firstImageUrl: string | null = null;
  let hasBingo = false;

  if (blocks) {
    for (const b of blocks) {
      if (b.type === 'image' && !firstImageUrl) firstImageUrl = (post.imageUrls ?? [])[b.index] ?? null;
      if (b.type === 'bingo') hasBingo = true;
    }
  } else {
    if (post.bingo) hasBingo = true;
    else if (post.imageUrls?.length) firstImageUrl = post.imageUrls[0];
  }

  const preview = bodyPreview(blocks, post.body);

  return (
    <article className="relative px-4 py-4 hover:bg-bk-gray-50 transition-colors">
      {/* 카드 전체를 덮는 SEO용 링크 (stretched link) */}
      <Link
        href={`/board/${post.id}`}
        prefetch={priority}
        aria-label={post.title}
        /* z-0이면 아래 미디어가 링크를 덮어 이미지 클릭이 먹지 않는다 (d1c776f) */
        className="absolute inset-0 z-[1]"
      />

      {/* 작성자 */}
      <div className="flex items-center gap-2">
        <Avatar
          avatarUrl={post.avatarUrl}
          author={post.author}
          seed={post.isAnonymous ? post.id : undefined}
          size={40}
        />
        <div className="flex items-baseline gap-1 min-w-0">
          <span className="text-[15px] text-bk-gray-800 truncate">{post.author}</span>
          <span className="text-xs text-bk-gray-600 shrink-0">· {formatTimeAgo(post.createdAt, locale)}</span>
        </div>
      </div>

      {/* 카테고리 뱃지 자리 — 글이 쌓여 분류를 다시 나눌 때 되살린다 (components/board/CategoryBadge.tsx) */}

      {/* 제목 — 앱 카드에는 없지만 검색·스크린리더를 위해 마크업으로 남긴다 */}
      <h2 className="sr-only">{post.title}</h2>

      {/* 미디어 (빙고 우선, 없으면 첫 이미지) */}
      {hasBingo && post.bingo ? (
        <div className="mt-4">
          <BingoGrid
            cells={post.bingo.cells}
            grid={post.bingo.grid}
            title={post.bingo.title}
            theme={post.bingo.theme}
          />
        </div>
      ) : firstImageUrl ? (
        <div className="mt-4 relative w-full aspect-square rounded-2xl overflow-hidden">
          <Image
            src={firstImageUrl}
            alt={post.title}
            fill
            loading={priority ? 'eager' : 'lazy'}
            sizes="(max-width: 512px) calc(100vw - 32px), 480px"
            className="object-contain"
          />
        </div>
      ) : null}

      {/* 본문 미리보기 */}
      {preview && <p className="mt-3 text-sm text-bk-gray-800 line-clamp-2">{preview}</p>}

      {/* 좋아요 / 댓글 — 좋아요만 인터랙티브, 오버레이 링크 위로 올림 */}
      <div className="relative z-10 flex items-center gap-4 mt-3 w-fit">
        <LikeButton likeCount={post.likeCount} />
        <div className="flex items-center gap-1">
          <SmsIcon className="text-bk-gray-400" />
          <span className="text-sm text-bk-gray-700">{post.commentCount}</span>
        </div>
      </div>
    </article>
  );
});
