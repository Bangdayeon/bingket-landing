export function PostSkeleton({ hasMedia = false }: { hasMedia?: boolean }) {
  return (
    <div className="px-4 py-4 border-b border-bk-gray-300 animate-pulse">
      {/* 작성자 */}
      <div className="flex items-center gap-2">
        <div className="w-10 h-10 rounded-full bg-bk-gray-200 shrink-0" />
        <div className="h-3.5 w-20 bg-bk-gray-200 rounded-full" />
        <div className="h-3 w-12 bg-bk-gray-200 rounded-full" />
      </div>
      {/* 미디어 */}
      {hasMedia && <div className="mt-4 w-full aspect-square bg-bk-gray-200 rounded-2xl" />}
      {/* 본문 */}
      <div className="mt-3 h-3.5 w-4/5 bg-bk-gray-200 rounded-md" />
      <div className="mt-2 h-3.5 w-3/5 bg-bk-gray-200 rounded-md" />
      {/* 카운터 */}
      <div className="flex gap-4 mt-3">
        <div className="h-5 w-10 bg-bk-gray-200 rounded-md" />
        <div className="h-5 w-10 bg-bk-gray-200 rounded-md" />
      </div>
    </div>
  );
}

export function PostSkeletonList({ count = 6 }: { count?: number }) {
  return (
    <div className="flex flex-col">
      {Array.from({ length: count }).map((_, i) => (
        <PostSkeleton key={i} hasMedia={i % 3 === 0} />
      ))}
    </div>
  );
}
