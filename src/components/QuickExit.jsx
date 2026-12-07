'use client';

import { useState } from 'react';
import { DoorOpen } from 'lucide-react';
import { useTranslations } from 'next-intl';

export default function QuickExit() {
  const t = useTranslations('quickExit');
  const [leaving, setLeaving] = useState(false);

  const exit = () => {
    setLeaving(true);
    window.location.href = 'https://www.google.com';
  };

  return (
    <button
      type="button"
      onClick={exit}
      disabled={leaving}
      className="inline-flex items-center gap-2 rounded-full bg-danger px-5 py-2.5 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:scale-105 hover:shadow-lg active:scale-95 disabled:opacity-60"
    >
      <DoorOpen className="h-4 w-4" aria-hidden="true" />
      {t('label')}
    </button>
  );
}
