'use client';

import { useEffect, useState } from 'react';

const THEME_KEY = 'cineglass_theme';

export function getSavedTheme() {
  if (typeof window === 'undefined') return 'light';
  return window.localStorage.getItem(THEME_KEY) === 'dark' ? 'dark' : 'light';
}

export function applyTheme(theme) {
  if (typeof window === 'undefined') return;
  document.documentElement.setAttribute('data-theme', theme);
  window.localStorage.setItem(THEME_KEY, theme);
  window.dispatchEvent(new CustomEvent('cineglass-theme-updated', { detail: theme }));
}

export function useThemeState() {
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    const initial = getSavedTheme();
    setTheme(initial);
    document.documentElement.setAttribute('data-theme', initial);

    const onUpdate = (e) => {
      const next = e.detail === 'dark' ? 'dark' : 'light';
      setTheme(next);
    };
    window.addEventListener('cineglass-theme-updated', onUpdate);
    return () => window.removeEventListener('cineglass-theme-updated', onUpdate);
  }, []);

  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    applyTheme(next);
  };

  return { theme, isDark: theme === 'dark', toggle };
}

export default function ThemeToggleButton() {
  const { isDark, toggle } = useThemeState();

  return (
    <button
      type="button"
      onClick={toggle}
      className="theme-btn"
      aria-label={isDark ? 'Turn Off Dark Mode' : 'Turn On Dark Mode'}
      title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
    >
      {isDark ? (
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
        </svg>
      ) : (
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
        </svg>
      )}
    </button>
  );
}
