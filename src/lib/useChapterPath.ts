'use client';

import { usePathname } from 'next/navigation';

/** The current path as curriculum.ts writes it. The static site adds a trailing slash that would never match. */
export function useChapterPath() {
  return usePathname().replace(/(.)\/+$/, '$1');
}
