'use client';

import { useEffect } from 'react';
import '@/lib/i18n-client.js'; // Initialize i18n globally

export default function I18nProvider({ children }) {
  useEffect(() => {
    // i18n is already initialized by the import above
  }, []);

  return <>{children}</>;
}
