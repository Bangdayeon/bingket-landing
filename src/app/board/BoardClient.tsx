'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { fetchPosts, PAGE_SIZE } from '@/lib/community';
import { toast } from '@/lib/toast';
import type { CommunityPost } from '@/types/community';
import { PostCard } from '@/components/board/PostCard';
import { PostSkeletonList } from '@/components/board/PostSkeleton';
import { useBoardText, useMessages } from '@/components/LocaleProvider';

// 위쪽 N개 카드는 LCP 후보이므로 이미지를 즉시 로드한다
const PRIORITY_COUNT = 3;

export function BoardClient() {
  const b = useBoardText();
  const t = useMessages();
  const [posts, setPosts] = useState<CommunityPost[]>([]);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState(false);

  const sentinelRef = useRef<HTMLDivElement>(null);
  const loadingMoreRef = useRef(false);
  const hasMoreRef = useRef(true);
  const pageRef = useRef(0);

  const load = useCallback(async () => {
    setLoading(true);
    setError(false);
    try {
      const data = await fetchPosts(0);
      setPosts(data);
      pageRef.current = 0;
      hasMoreRef.current = data.length === PAGE_SIZE;
      setHasMore(data.length === PAGE_SIZE);
    } catch {
      setPosts([]);
      setError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  // IntersectionObserver — 400px 미리 감지해서 자연스럽게 로드
  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;

    const observer = new IntersectionObserver(
      async ([entry]) => {
        if (!entry.isIntersecting || loadingMoreRef.current || !hasMoreRef.current) return;

        loadingMoreRef.current = true;
        setLoadingMore(true);
        try {
          const next = pageRef.current + 1;
          const data = await fetchPosts(next);
          setPosts((prev) => [...prev, ...data]);
          pageRef.current = next;
          hasMoreRef.current = data.length === PAGE_SIZE;
          setHasMore(data.length === PAGE_SIZE);
        } catch {
          toast(b.moreError, 'error');
        } finally {
          loadingMoreRef.current = false;
          setLoadingMore(false);
        }
      },
      { rootMargin: '400px' },
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="flex flex-col min-h-full">
      {/* 카테고리 필터 자리 — 글이 쌓여 분류를 다시 나눌 때 되살린다 (components/board/Filter.tsx) */}

      <div className="flex-1">
        {loading ? (
          <PostSkeletonList count={6} />
        ) : error ? (
          // 조회 실패와 빈 목록은 다른 상황이므로 화면도 구분한다 (앱 ErrorState)
          <div className="flex flex-col items-center justify-center gap-6 px-4 py-16">
            <p className="text-center text-base text-bk-gray-500 whitespace-pre-line">
              {b.loadError}
            </p>
            <button
              onClick={load}
              className="h-11 px-6 rounded-xl border border-bk-green-400 text-bk-green-500 text-sm font-semibold hover:bg-bk-green-50 transition-colors cursor-pointer"
            >
              {t.retry}
            </button>
          </div>
        ) : posts.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-4 py-16">
            <p className="text-center text-base text-bk-gray-500 whitespace-pre-line">
              {b.empty}
            </p>
          </div>
        ) : (
          <>
            <div className="flex flex-col divide-y divide-bk-gray-300">
              {posts.map((post, i) => (
                <PostCard key={post.id} post={post} priority={i < PRIORITY_COUNT} />
              ))}
            </div>
            {/* 목록 바로 아래에 붙인다. sentinel 뒤에 두면 화면 맨 밑으로 밀린다 (8185304) */}
            {!hasMore && (
              <p className="text-center text-xs text-bk-gray-400 py-6">{b.allLoaded}</p>
            )}
          </>
        )}
      </div>

      {/* 무한스크롤 sentinel — 콘텐츠 아래 바로 위치 */}
      <div ref={sentinelRef} className="h-1" />

      {loadingMore && (
        <div className="flex justify-center py-5">
          <div className="w-5 h-5 border-2 border-bk-green-400 border-t-transparent rounded-full animate-spin" />
        </div>
      )}
    </div>
  );
}
