import { useEffect, useState } from 'react';
import { readJSON, writeJSON } from '../lib/storage';

const KEY = 'jobfinder:theme';

function systemTheme() {
  try {
    return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

export function useTheme() {
  const [theme, setTheme] = useState(() => {
    const stored = readJSON(KEY, null);
    return stored === 'dark' || stored === 'light' ? stored : systemTheme();
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    writeJSON(KEY, theme);
  }, [theme]);

  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'));
  return { theme, toggleTheme };
}
