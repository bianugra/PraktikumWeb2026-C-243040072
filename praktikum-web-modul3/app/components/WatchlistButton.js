'use client';

import { useEffect, useState } from 'react';

const STORAGE_KEY = 'cineglass_watchlist';
const DEFAULT_WATCHLIST = ['fight-club', 'kimi-no-nawa', 'dune-part-two'];

export function readWatchlist() {
  if (typeof window === 'undefined') return DEFAULT_WATCHLIST;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_WATCHLIST));
      return DEFAULT_WATCHLIST;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : DEFAULT_WATCHLIST;
  } catch {
    return DEFAULT_WATCHLIST;
  }
}

export function toggleWatchlistId(movieId) {
  const current = readWatchlist();
  const exists = current.includes(movieId);
  const next = exists ? current.filter((id) => id !== movieId) : [...current, movieId];
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  window.dispatchEvent(new CustomEvent('cineglass-watchlist-updated', { detail: next }));
  return !exists;
}

export default function WatchlistButton({ movieId, compact = false }) {
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setSaved(readWatchlist().includes(movieId));
    const onUpdate = (e) => {
      const list = Array.isArray(e.detail) ? e.detail : readWatchlist();
      setSaved(list.includes(movieId));
    };
    window.addEventListener('cineglass-watchlist-updated', onUpdate);
    return () => window.removeEventListener('cineglass-watchlist-updated', onUpdate);
  }, [movieId]);

  const handleClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const nextSaved = toggleWatchlistId(movieId);
    setSaved(nextSaved);
  };

  if (compact) {
    return (
      <button
        type="button"
        onClick={handleClick}
        aria-label={saved ? 'Remove from Watchlist' : 'Add to Watchlist'}
        title={saved ? 'In Watchlist' : 'Add to Watchlist'}
        style={{
          position: 'absolute',
          top: '10px',
          right: '10px',
          width: '34px',
          height: '34px',
          borderRadius: '50%',
          display: 'grid',
          placeItems: 'center',
          cursor: 'pointer',
          border: '1px solid rgba(255,255,255,0.28)',
          background: saved ? 'rgba(249, 115, 22, 0.92)' : 'rgba(10, 14, 22, 0.65)',
          backdropFilter: 'blur(12px)',
          color: '#ffffff',
          transition: 'all 0.2s ease',
        }}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill={saved ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2.2">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`liquid-pill ${saved ? 'liquid-pill-active' : ''}`}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '8px',
        padding: '12px 22px',
        fontSize: '0.95rem',
        fontWeight: 700,
        color: '#ffffff',
        cursor: 'pointer',
      }}
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill={saved ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2.2">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
      <span>{saved ? 'Saved in Watchlist' : 'Add to Watchlist'}</span>
    </button>
  );
}
