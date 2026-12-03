import { Suspense } from 'react';
import type { Metadata } from 'next';
import { SearchClient } from './SearchClient';
import { getServerLocale } from '@/lib/server-locale';
import { getMessages } from '@/lib/translations';

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getServerLocale();
  return { title: `${getMessages(locale).search} | Bingket`, robots: { index: false } };
}

export default function SearchPage() {
  return (
    <div className="w-full flex justify-center">
      <div className="w-full max-w-lg bg-bk-white min-h-screen border-x border-bk-gray-200">
        <Suspense>
          <SearchClient />
        </Suspense>
      </div>
    </div>
  );
}
