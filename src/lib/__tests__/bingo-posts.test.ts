import { beforeEach, describe, expect, it, vi } from 'vitest';

const { rpc } = vi.hoisted(() => ({ rpc: vi.fn() }));
vi.mock('../supabase', () => ({ supabase: { rpc } }));

import { fetchPosts, searchPosts } from '../community';

const bingoPost = {
  id: 'bingo-1',
  category: 'bingo_memo',
  title: '빙고 글',
  content: '',
  like_count: 0,
  comment_count: 0,
  created_at: '2026-12-01T00:00:00Z',
  user_id: 'author-1',
  image_urls: null,
  is_anonymous: false,
  bingo_boards: null,
  bingo_snapshot: { title: '빙고', cells: [], grid: '3x3', theme: 'default' },
  users: { display_name: '작성자', avatar_url: null },
};

beforeEach(() => rpc.mockReset());

describe('빙고 구경 조회', () => {
  it('빙고 전용 ID를 조회한 뒤 작성자 정보를 포함한 글만 표시한다', async () => {
    rpc.mockResolvedValueOnce({ data: [{ id: 'bingo-1' }], error: null });
    rpc.mockResolvedValueOnce({ data: [bingoPost, { ...bingoPost, id: 'community-1', category: 'free' }], error: null });

    const posts = await fetchPosts(0);

    expect(rpc).toHaveBeenNthCalledWith(1, 'bingos_post_ids', { p_offset: 0, p_limit: 15 });
    expect(rpc).toHaveBeenNthCalledWith(2, 'community_posts', { p_ids: ['bingo-1'], p_limit: 100 });
    expect(posts.map((p) => [p.id, p.author])).toEqual([['bingo-1', '작성자']]);
  });

  it('검색 결과의 ID를 빙고 글로 제한한다', async () => {
    rpc.mockResolvedValueOnce({ data: [{ id: 'bingo-1' }], error: null });
    rpc.mockResolvedValueOnce({ data: [bingoPost], error: null });

    expect((await searchPosts('빙고')).map((p) => p.id)).toEqual(['bingo-1']);
    expect(rpc).toHaveBeenNthCalledWith(2, 'community_posts', { p_ids: ['bingo-1'], p_limit: 100 });
  });
});
