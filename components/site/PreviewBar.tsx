'use client';

import { usePathname } from 'next/navigation';

/** Shown to an editor looking at unpublished changes (app/api/preview). In English, like the admin. */
export function PreviewBar() {
  const path = usePathname();
  return (
    <aside className="pv" dir="ltr" lang="en" aria-label="Preview">
      <span>Preview: visitors do not see these changes yet</span>
      {/* A plain link: it must reach the server, never be prefetched. */}
      {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
      <a href={`/api/preview/exit?to=${encodeURIComponent(path)}`}>Exit preview</a>
    </aside>
  );
}
