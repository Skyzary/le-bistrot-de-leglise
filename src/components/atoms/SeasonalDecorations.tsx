'use client';

import React, { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { themeData } from '@/config/data';

const HalloweenDecorations = dynamic(
  () => import('./HalloweenDecorations').then((mod) => mod.HalloweenDecorations),
  { ssr: false }
);

const NoelDecorations = dynamic(
  () => import('./NoelDecorations').then((mod) => mod.NoelDecorations),
  { ssr: false }
);

export const SeasonalDecorations: React.FC = () => {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (themeData.mode === 'classic') return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof win.requestIdleCallback === 'function') {
      const id = win.requestIdleCallback(() => setReady(true), { timeout: 1500 });
      return () => win.cancelIdleCallback?.(id);
    }

    const timer = window.setTimeout(() => setReady(true), 1000);
    return () => window.clearTimeout(timer);
  }, []);

  if (!ready) return null;

  if (themeData.mode === 'halloween') {
    return <HalloweenDecorations />;
  }
  if (themeData.mode === 'noel') {
    return <NoelDecorations />;
  }
  return null;
};
