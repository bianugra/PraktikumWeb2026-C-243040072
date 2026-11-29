'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import MovieCard from '../components/MovieCard';
import { readWL } from '../components/WatchlistButton';

export default function WatchlistClient({ allMovies }) {
  const [ids, setIds] = useState([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setIds(readWL());
    setLoaded(true);
    const h = e => setIds(Array.isArray(e.detail) ? e.detail : readWL());
    window.addEventListener('wl-updated', h);
    return () => window.removeEventListener('wl-updated', h);
  }, []);

  const saved = useMemo(() => allMovies.filter(m => ids.includes(m.id)), [allMovies, ids]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
      <section className="glass-strong" style={{ borderRadius: 28, padding: '28px 32px', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
        <div>
          <span style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--accent)', letterSpacing: '0.08em' }}>YOUR QUEUE</span>
          <h1 style={{ fontSize: '2rem', fontWeight: 800, letterSpacing: '-0.02em', marginTop: 4, color: 'var(--text-primary)' }}>Watchlist</h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: 6 }}>Tersimpan otomatis di browser kamu.</p>
        </div>
        <div className="glass" style={{ padding: '14px 22px', borderRadius: 20, textAlign: 'right' }}>
          <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--accent)' }}>{loaded ? saved.length : '—'}</div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Saved Titles</div>
        </div>
      </section>

      {!loaded ? (
        <div className="glass" style={{ borderRadius: 24, padding: 40, textAlign: 'center', color: 'var(--text-secondary)' }}>Memuat...</div>
      ) : saved.length === 0 ? (
        <div className="glass-strong" style={{ borderRadius: 24, padding: '52px 24px', textAlign: 'center' }}>
          <h2 style={{ fontSize: '1.3rem', marginBottom: 10, color: 'var(--text-primary)' }}>Watchlist kamu kosong</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: 22 }}>Klik ★ pada kartu film untuk menambahkannya.</p>
          <Link href="/" className="pill pill-active" style={{ padding: '11px 24px', display: 'inline-flex' }}>Jelajahi Film</Link>
        </div>
      ) : (
        <div className="movie-grid">{saved.map(m => <MovieCard key={m.id} movie={m} />)}</div>
      )}
    </div>
  );
}
