'use client';

import { openAppInstallModal } from '@/lib/appModal';
import { FavoriteOffIcon } from './icons';

interface LikeButtonProps {
  likeCount: number;
  size?: number;
}

export function LikeButton({ likeCount, size = 24 }: LikeButtonProps) {
  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        openAppInstallModal();
      }}
      aria-label="좋아요"
      className="flex items-center gap-1 text-bk-gray-700 hover:text-bk-danger transition-colors cursor-pointer"
    >
      <FavoriteOffIcon size={size} />
      <span className="text-sm">{likeCount}</span>
    </button>
  );
}
