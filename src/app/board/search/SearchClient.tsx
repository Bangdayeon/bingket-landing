'use client';
import { useLocalizedPath } from '@/components/LocaleProvider';

import { useState, useEffect, useCallback, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { searchPosts } from '@/lib/community';
import type { CommunityPost } from '@/types/community';
import { PostCard } from '@/components/board/PostCard';
import { ArrowBackIcon, CloseIcon, SearchIcon } from '@/components/board/icons';
import { useBoardText, useMessages } from '@/components/LocaleProvider';
import { LanguageSwitcher } from '@/components/LocaleProvider';
import { Suspense } from 'react';

const MAX_RECENT = 10;
const STORAGE_KEY = 'bingket-recent-searches';

function getRecentSearches(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
}

function saveRecentSearches(list: string[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch { /* noop */ }
}

export function SearchClient() {
  const b = useBoardText();
  const t = useMessages();
  const router = useRouter();
  const localized = useLocalizedPath();
  const inputRef = useRef<HTMLInputElement>(null);

  const [value, setValue] = useState('');
  const [searches, setSearches] = useState<string[]>([]);
  const [results, setResults] = useState<CommunityPost[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setSearches(getRecentSearches());
    inputRef.current?.focus();
  }, []);

  const runSearch = useCallback(
    async (query: string) => {
      const trimmed = query.trim();
      if (!trimmed) return;

      const updated = [trimmed, ...searches.filter((s) => s !== trimmed)].slice(0, MAX_RECENT);
      setSearches(updated);
      saveRecentSearches(updated);

      setLoading(true);
      setFailed(false);
      try {
        const data = await searchPosts(trimmed);
        setResults(data);
      } catch {
        setResults([]);
        setFailed(true);
      } finally {
        setLoading(false);
      }
    },
    [searches],
  );

  function handleDelete(label: string) {
    const updated = searches.filter((s) => s !== label);
    setSearches(updated);
    saveRecentSearches(updated);
  }

  function handleDeleteAll() {
    setSearches([]);
    saveRecentSearches([]);
  }

  return (
    <>
      {/* 헤더 */}
      <div className="flex items-center gap-3 px-4 h-[60px]">
        <Suspense><LanguageSwitcher /></Suspense>
        <button
          onClick={() => router.back()}
          aria-label={t.back}
          className="p-1 -ml-1 rounded-full text-bk-gray-700 hover:bg-bk-gray-100 transition-colors cursor-pointer"
        >
          <ArrowBackIcon />
        </button>
        <div className="flex-1 flex items-center gap-1 bg-bk-gray-200 rounded-xl h-12 px-3">
          <SearchIcon className={value ? 'text-bk-gray-800' : 'text-bk-gray-500'} />
          <input
            ref={inputRef}
            value={value}
            onChange={(e) => {
              setValue(e.target.value);
              if (!e.target.value) { setResults(null); setFailed(false); }
            }}
            onKeyDown={(e) => { if (e.key === 'Enter') runSearch(value); }}
            placeholder={t.search}
            maxLength={50}
            className="flex-1 min-w-0 bg-transparent text-base text-bk-gray-800 outline-none placeholder:text-bk-gray-500"
          />
          {value && (
            <button
              onClick={() => { setValue(''); setResults(null); setFailed(false); inputRef.current?.focus(); }}
              aria-label={b.delete}
              className="text-bk-gray-800 cursor-pointer shrink-0"
            >
              <CloseIcon />
            </button>
          )}
        </div>
      </div>

      {/* 로딩 */}
      {loading && (
        <div className="flex justify-center py-20">
          <div className="w-6 h-6 border-2 border-bk-green-400 border-t-transparent rounded-full animate-spin" />
        </div>
      )}

      {/* 검색 결과 */}
      {!loading && results !== null && (
        failed ? (
          <div className="flex flex-col items-center justify-center gap-6 px-4 py-16">
            <p className="text-center text-base text-bk-gray-500">{b.searchError}</p>
            <button
              onClick={() => runSearch(value)}
              className="h-11 px-6 rounded-xl border border-bk-green-400 text-bk-green-500 text-sm font-semibold hover:bg-bk-green-50 transition-colors cursor-pointer"
            >
              {t.retry}
            </button>
          </div>
        ) : results.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-4 py-16">
            <p className="text-center text-base text-bk-gray-500">{b.noResults}</p>
          </div>
        ) : (
          <div className="flex flex-col divide-y divide-bk-gray-300">
            {results.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        )
      )}

      {/* 최근 검색어 */}
      {!loading && results === null && (
        <div className="px-4 pt-5">
          <div className="flex items-center justify-between mb-4">
            <span className="text-lg font-semibold text-bk-gray-900">{t.recentSearches}</span>
            {searches.length > 0 && (
              <button
                onClick={handleDeleteAll}
                className="text-base text-bk-gray-800 hover:text-bk-gray-900 cursor-pointer"
              >
                {b.clearAll}
              </button>
            )}
          </div>
          {searches.length === 0 ? (
            <p className="text-sm text-center text-bk-gray-500 py-4">{b.noRecent}</p>
          ) : (
            <div className="flex flex-wrap gap-x-1 gap-y-2">
              {searches.map((search) => (
                <div
                  key={search}
                  className="flex items-center gap-2.5 h-10 px-3 rounded-full bg-bk-white border border-bk-gray-200"
                >
                  <button
                    onClick={() => { setValue(search); runSearch(search); }}
                    className="text-sm text-bk-gray-800 cursor-pointer"
                  >
                    {search}
                  </button>
                  <button
                    onClick={() => handleDelete(search)}
                    aria-label={`${search} ${b.delete}`}
                    className="text-bk-gray-600 hover:text-bk-gray-800 cursor-pointer"
                  >
                    <CloseIcon size={18} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </>
  );
}
