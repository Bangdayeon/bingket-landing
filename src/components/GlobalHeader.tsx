'use client'

import { usePathname } from 'next/navigation'
import Header from './Header'

export default function GlobalHeader() {
  const pathname = usePathname()
  if (/^\/(?:ko|en|ja|es|fr)?\/?board(?:\/|$)/.test(pathname)) return null
  return (
    <header className="sticky top-0 z-30 w-full flex justify-center bg-bk-white/60 backdrop-blur-md border-b border-bk-white/40">
      <Header />
    </header>
  )
}
