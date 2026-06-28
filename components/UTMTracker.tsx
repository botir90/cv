'use client';

import { useEffect } from 'react';
import { track } from '@vercel/analytics';
import { useSearchParams } from 'next/navigation';

export function UTMTracker() {
  const searchParams = useSearchParams();

  useEffect(() => {
    const source = searchParams.get('from') || searchParams.get('utm_source');
    if (source) {
      track('visitor_source', { source });
      sessionStorage.setItem('visitor_source', source);
    }
  }, [searchParams]);

  return null;
}
