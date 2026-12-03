'use client'

import Image from "next/image"
import { useRouter } from "next/navigation"
import { LanguageSwitcher, useLocalizedPath, useMessages } from './LocaleProvider'
import { Suspense } from 'react'

export default function Header() {
  const router = useRouter()
  const localized = useLocalizedPath()
  const t = useMessages()

  return (
    <div className="flex items-center justify-between w-full max-w-6xl px-5 py-3">
      <button className="flex gap-2 items-center cursor-pointer" onClick={() => router.push(localized('/'))}>
        <Image src="/images/logo.png" alt="빙킷 로고" width={48} height={48}/>
        <Image src="/images/logo_text.png" alt="빙킷 로고 텍스트" width={100} height={24} className="contain-content"/>
      </button>
      <div className="flex items-center gap-3">
        <button
          className="text-sm font-medium text-bk-gray-700 border border-bk-gray-300 rounded-lg px-4 py-2 hover:border-bk-gray-500 hover:text-bk-gray-900 transition-colors cursor-pointer"
          onClick={() => router.push(localized('/bingo'))}
        >
          {t.makeBingo}
        </button>
        <button
          className="text-sm font-medium text-bk-gray-700 border border-bk-gray-300 rounded-lg px-4 py-2 hover:border-bk-gray-500 hover:text-bk-gray-900 transition-colors cursor-pointer"
          onClick={() => router.push(localized('/board'))}
        >
          {t.board}
        </button>
        <Suspense><LanguageSwitcher /></Suspense>
      </div>
    </div>
  )
}
