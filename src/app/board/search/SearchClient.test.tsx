import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

const { searchPosts } = vi.hoisted(() => ({ searchPosts: vi.fn() }));
vi.mock('@/lib/community', () => ({ searchPosts }));
vi.mock('next/navigation', () => ({
  useRouter: () => ({ back: vi.fn(), push: vi.fn() }),
  usePathname: () => '/board/search',
  useSearchParams: () => new URLSearchParams(),
}));

import { SearchClient } from './SearchClient';

beforeEach(() => {
  searchPosts.mockReset();
  searchPosts.mockResolvedValue([]);
  localStorage.clear();
});

describe('빙고 구경 검색창', () => {
  it('돋보기 버튼을 누르면 입력한 검색어로 조회한다', async () => {
    render(<SearchClient />);
    fireEvent.change(screen.getByPlaceholderText('검색'), { target: { value: '빙고' } });
    fireEvent.click(screen.getByRole('button', { name: '검색' }));

    await waitFor(() => expect(searchPosts).toHaveBeenCalledWith('빙고'));
  });

  it('Enter 키로도 검색한다', async () => {
    render(<SearchClient />);
    const input = screen.getByPlaceholderText('검색');
    fireEvent.change(input, { target: { value: '빙고' } });
    fireEvent.submit(input.closest('form')!);

    await waitFor(() => expect(searchPosts).toHaveBeenCalledWith('빙고'));
  });
});
