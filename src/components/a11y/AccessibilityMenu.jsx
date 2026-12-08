'use client';

import { useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Accessibility, Minus, Plus, RotateCcw, X } from 'lucide-react';
import { useA11y } from './AccessibilityProvider';
import { cn } from '@/lib/utils';

function Toggle({ checked, onChange, label, description }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={cn(
        'flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2 text-left text-sm transition-colors',
        'hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ring',
        checked ? 'text-foreground' : 'text-muted-foreground'
      )}
    >
      <span>
        <span className="block font-medium">{label}</span>
        {description && (
          <span className="mt-0.5 block text-xs text-muted-foreground">{description}</span>
        )}
      </span>
      <span
        aria-hidden="true"
        className={cn(
          'relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors',
          checked ? 'bg-primary' : 'bg-muted-foreground/30'
        )}
      >
        <span
          className={cn(
            'inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform',
            checked ? 'translate-x-6' : 'translate-x-1'
          )}
        />
      </span>
    </button>
  );
}

export default function AccessibilityMenu() {
  const t = useTranslations('a11y');
  const { settings, update, reset } = useA11y();
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const triggerRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const clampStep = (step) => Math.max(-2, Math.min(2, step));

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-label={t('menuLabel')}
        title={t('menuLabel')}
        className={cn(
          'inline-flex h-10 w-10 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground',
          'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
          open && 'bg-muted text-foreground'
        )}
      >
        <Accessibility className="h-5 w-5" aria-hidden="true" />
      </button>

      {open && (
        <div
          role="dialog"
          aria-label={t('panelTitle')}
          className="absolute right-0 top-full z-[60] mt-2 w-80 max-w-[calc(100vw-2rem)] rounded-2xl border border-border bg-card p-4 shadow-xl"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold">{t('panelTitle')}</h2>
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                triggerRef.current?.focus();
              }}
              aria-label={t('close')}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ring"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Font size */}
          <fieldset className="mt-4">
            <legend className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              {t('fontSize')}
            </legend>
            <div className="mt-2 flex items-center gap-2">
              <button
                type="button"
                onClick={() => update({ fontStep: clampStep(settings.fontStep - 1) })}
                disabled={settings.fontStep <= -2}
                aria-label={t('decreaseFont')}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border text-foreground transition-colors hover:bg-muted disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ring"
              >
                <Minus className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => update({ fontStep: 0 })}
                aria-pressed={settings.fontStep === 0}
                className={cn(
                  'inline-flex h-9 flex-1 items-center justify-center rounded-lg border px-3 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ring',
                  settings.fontStep === 0
                    ? 'border-primary bg-primary/10 text-primary'
                    : 'border-border hover:bg-muted'
                )}
              >
                {t('resetFont')}
              </button>
              <button
                type="button"
                onClick={() => update({ fontStep: clampStep(settings.fontStep + 1) })}
                disabled={settings.fontStep >= 2}
                aria-label={t('increaseFont')}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border text-foreground transition-colors hover:bg-muted disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ring"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </fieldset>

          {/* Display modes */}
          <div className="mt-4 space-y-1" role="group" aria-label={t('displayModes')}>
            <Toggle
              checked={settings.highContrast}
              onChange={(v) => update({ highContrast: v })}
              label={t('highContrast')}
              description={t('highContrastDesc')}
            />
            <Toggle
              checked={settings.highlightLinks}
              onChange={(v) => update({ highlightLinks: v })}
              label={t('highlightLinks')}
            />
            <Toggle
              checked={settings.hideImages}
              onChange={(v) => update({ hideImages: v })}
              label={t('hideImages')}
              description={t('hideImagesDesc')}
            />
            <Toggle
              checked={settings.reduceMotion}
              onChange={(v) => update({ reduceMotion: v })}
              label={t('reduceMotion')}
            />
            <Toggle
              checked={settings.shortcuts}
              onChange={(v) => update({ shortcuts: v })}
              label={t('shortcuts')}
              description={t('shortcutsDesc')}
            />
          </div>

          <button
            type="button"
            onClick={reset}
            className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-border px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ring"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            {t('resetAll')}
          </button>
        </div>
      )}
    </div>
  );
}
