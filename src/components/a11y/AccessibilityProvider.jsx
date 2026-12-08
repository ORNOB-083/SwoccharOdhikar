'use client';

import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { useRouter } from '@/i18n/navigation';
import { NAV_ITEMS } from '@/lib/constants';

const STORAGE_KEY = 'swocchar-a11y-settings';

const FONT_SCALE = {
  '-2': '90%',
  '-1': '95%',
  '0': '100%',
  '1': '110%',
  '2': '125%',
};

const DEFAULTS = {
  fontStep: 0,
  highContrast: false,
  highlightLinks: false,
  hideImages: false,
  reduceMotion: false,
  shortcuts: true,
};

function loadSettings() {
  if (typeof window === 'undefined') return DEFAULTS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) return { ...DEFAULTS, ...JSON.parse(raw) };
  } catch {
    // ignore malformed storage
  }
  return DEFAULTS;
}

const A11yContext = createContext(null);

export function useA11y() {
  return useContext(A11yContext);
}

export default function AccessibilityProvider({ children }) {
  // Read persisted settings lazily on the client. The panel that renders
  // them only opens after hydration, so there is no SSR mismatch.
  const [settings, setSettings] = useState(loadSettings);
  const router = useRouter();

  // Apply settings to <html> and persist them
  useEffect(() => {
    const el = document.documentElement;
    el.style.fontSize = FONT_SCALE[settings.fontStep] ?? '100%';
    el.classList.toggle('high-contrast', settings.highContrast);
    el.classList.toggle('highlight-links', settings.highlightLinks);
    el.classList.toggle('hide-images', settings.hideImages);
    el.classList.toggle('reduce-motion', settings.reduceMotion);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch {
      // storage may be unavailable (private mode)
    }
  }, [settings]);

  // Keyboard shortcuts: Ctrl+Alt+1..7 jump to main pages.
  // Uses a modifier combo that does not clash with common browser or
  // screen-reader shortcuts, and can be turned off in the menu.
  useEffect(() => {
    if (!settings.shortcuts) return;
    const onKeyDown = (e) => {
      if (!e.ctrlKey || !e.altKey || e.metaKey || e.shiftKey) return;
      const index = ['1', '2', '3', '4', '5', '6', '7'].indexOf(e.key);
      const item = index >= 0 ? NAV_ITEMS[index] : null;
      if (item) {
        e.preventDefault();
        router.push(item.href);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [settings.shortcuts, router]);

  const update = useCallback((patch) => {
    setSettings((s) => ({ ...s, ...patch }));
  }, []);

  const reset = useCallback(() => {
    setSettings(DEFAULTS);
    document.documentElement.style.fontSize = '';
  }, []);

  return (
    <A11yContext.Provider value={{ settings, update, reset }}>
      {children}
    </A11yContext.Provider>
  );
}
