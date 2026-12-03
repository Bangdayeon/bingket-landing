'use client';
import Link, { type LinkProps } from 'next/link';
import type { ReactNode } from 'react';
import { useLocalizedPath } from './LocaleProvider';

export default function LocalizedLink({ href, children, ...props }: LinkProps & { children?: ReactNode; className?: string; 'aria-label'?: string }) {
  const localized = useLocalizedPath();
  return <Link href={typeof href === 'string' && href.startsWith('/') ? localized(href) : href} {...props}>{children}</Link>;
}
