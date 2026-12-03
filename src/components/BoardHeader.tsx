'use client'

import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { ArrowBackIcon } from './board/icons'
import { LanguageSwitcher, useLocalizedPath, useMessages } from './LocaleProvider'
import { Suspense } from 'react'

export default function BoardHeader() {
  const router = useRouter()
  const localized = useLocalizedPath()
  const t = useMessages()
  return (
    <div className="flex items-center justify-between px-4 py-3 border-b border-bk-gray-300">
      <button
        onClick={() => router.back()}
        className="p-1 -ml-1 rounded-full text-bk-gray-900 hover:bg-bk-gray-100 transition-colors cursor-pointer"
        aria-label={t.back}
      >
        <ArrowBackIcon />
      </button>
      <button
        onClick={() => router.push(localized('/'))}
        className="flex items-center gap-1.5 cursor-pointer"
        aria-label={t.home}
      >
        <Image src="/images/logo.png" alt="빙킷" width={32} height={32} />
        <Image src="/images/logo_text.png" alt="빙킷" width={70} height={17} className="contain-content" />
      </button>
      <Suspense><LanguageSwitcher /></Suspense>
    </div>
  )
}
