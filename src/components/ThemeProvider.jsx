'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { ThemeProvider as NextThemesProvider, useTheme } from 'next-themes';

// Next.js preserves component state for cached layout trees across
// client-side navigations. After a locale switch, a stale next-themes
// state can re-apply an old theme even though localStorage has the
// correct one. This component re-reads storage on every navigation,
// forces the provider state back in sync, and repairs the <html> class.
function ThemeSync() {
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    const stored = window.localStorage.getItem('theme') || 'system';
    if (theme !== stored) setTheme(stored);

    const resolved =
      stored === 'system'
        ? window.matchMedia('(prefers-color-scheme: dark)').matches
          ? 'dark'
          : 'light'
        : stored;
    const el = document.documentElement;
    el.classList.remove('light', 'dark');
    el.classList.add(resolved);
  }, [pathname, theme, setTheme]);

  return null;
}

export default function ThemeProvider({ children }) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      <ThemeSync />
      {children}
    </NextThemesProvider>
  );
}
