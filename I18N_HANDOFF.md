# Bingket landing i18n handoff (2026-12-03)

This branch is **work in progress**. It has not passed a production build or a browser review. The user asked for five languages (`ko`, `en`, `ja`, `es`, `fr`) across the whole site, with Korean at the existing unprefixed URLs, browser language detection on first visit, a persistent manual selection, and user posts/comments shown in their original language.

## What is already in the working tree

- Previous work: app-aligned color tokens, Supabase theme images, removal of the `2x2` demo and `public/bingo-themes`.
- `src/proxy.ts` detects the browser or saved locale, preserves unprefixed Korean URLs, and rewrites `/en`, `/ja`, `/es`, `/fr` requests to the existing routes while passing `x-bingket-locale`.
- `src/components/LocaleProvider.tsx` adds a language selector and locale context; `LocalizedLink.tsx` and selected navigation calls retain the locale. Translation data lives in `src/lib/translations.ts`, `marketing.ts`, and `board-translations.ts`.
- Landing sections, the bingo flow, board list/search UI, and part of the board detail UI use translated messages. Theme names use Supabase `names` with the app's fallback order. Root/home/board metadata and sitemap were partly localized.
- `npx.cmd tsc --noEmit` passes. `npm.cmd test -- --run` passes (2 files, 6 tests). `npm.cmd run lint` fails on 3 existing `react-hooks/set-state-in-effect` errors, plus warnings including new hook dependencies.

## Finish in this order

1. **Verify routing in a browser.** Check `/`, `/en`, `/ja/board`, `/es/board/search`, `/fr/bingo`, and `/en/board/[id]`; confirm rendered `<html lang>`, language selector, links, query preservation, browser detection, cookie override, and no redirect loop. Check `/ko` and localized `/lounge`; the latter may need a locale-preserving redirect in the proxy. Check the Next.js 16 docs under `node_modules/next/dist/docs/` before changing framework code.
2. **Complete visible translations.** Search `rg -n '[가-힣]' src/app src/components src/lib` and ignore comments, app data, and Korean entries in dictionaries. Remaining UI includes bingo board-size labels, detail-page labels/alt text, and any stale strings in `src/components/BingoPage/CompleteBingo.tsx`. Review all five languages for meaning and layout. The replacement of some marketing sections is simplified; compare their content and image order with the original design if fidelity matters.
3. **Finish localized board detail and SEO.** `src/app/board/[id]/page.tsx` still has Korean metadata keywords, fallback descriptions, and structured-data labels. Keep user-authored title/body/comments untranslated, but localize surrounding text, canonical, structured data, and dates. `src/lib/community.ts` still constructs Korean relative-time/anonymous labels; displayed times should use `src/lib/format-time.ts` consistently. Check board/search metadata and every `hreflang`/sitemap URL.
4. **Validate production behavior.** Run `npm.cmd run lint`, `npm.cmd test`, `npx.cmd tsc --noEmit`, and `npm.cmd run build`. Earlier builds failed because Turbopack inferred `C:\Users\dnflq` as the workspace root and the sandbox denied access; set `turbopack.root` to the project directory in `next.config.ts` if that persists (see the installed Next.js guide). Fix newly introduced warnings and inspect a browser at mobile/desktop widths. Add focused routing/locale tests where they cover a real risk.

## Notes

- Avoid overwriting the prior color/theme changes or restoring deleted `public/bingo-themes` files.
- Existing links to external app stores and legal pages intentionally remain external. Images/screenshots contain their original text.
- The Git commit that contains this file is a checkpoint, not a completed i18n release.
