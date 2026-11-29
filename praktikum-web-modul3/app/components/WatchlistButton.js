'use client';

import { useEffect, useState } from 'react';

const KEY = 'cineglass_wl';
const DEFAULTS = ['fight-club', 'kimi-no-nawa', 'one-piece-film-red'];

export function readWL() {
  if (typeof window === 'undefined') return DEFAULTS;
  try {
    const r = window.localStorage.getItem(KEY);
    if (!r) { window.localStorage.setItem(KEY, JSON.stringify(DEFAULTS)); return DEFAULTS; }
    const p = JSON.parse(r);
    return Array.isArray(p) ? p : DEFAULTS;
  } catch { return DEFAULTS; }
}

export function toggleWL(id) {
  const cur = readWL();
  const next = cur.includes(id) ? cur.filter(x => x !== id) : [...cur, id];
  window.localStorage.setItem(KEY, JSON.stringify(next));
  window.dispatchEvent(new CustomEvent('wl-updated', { detail: next }));
  return !cur.includes(id);
}

export default function WLButton({ movieId, compact = false }) {
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setSaved(readWL().includes(movieId));
    const h = (e) => setSaved((Array.isArray(e.detail) ? e.detail : readWL()).includes(movieId));
    window.addEventListener('wl-updated', h);
    return () => window.removeEventListener('wl-updated', h);
  }, [movieId]);

  const click = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setSaved(toggleWL(movieId));
  };

  if (compact) {
    return (
      <button
        type="button"
        onClick={click}
        data-saved={saved}
        className="wl-btn-compact"
        aria-label={saved ? 'Remove from Watchlist' : 'Add to Watchlist'}
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill={saved ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2.3">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
        </svg>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={click}
      className={`pill ${saved ? 'pill-active' : ''}`}
      style={{ gap: 8 }}
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill={saved ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2.3">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
      </svg>
      {saved ? 'Saved' : 'Watchlist'}
    </button>
  );
}
