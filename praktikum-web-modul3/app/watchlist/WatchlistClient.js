'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import MovieCard from '../components/MovieCard';
import { readWatchlist } from '../components/WatchlistButton';

export default function WatchlistClient({ allMovies }) {
  const [ids, setIds] = useState([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setIds(readWatchlist());
    setLoaded(true);

    const onUpdate = (e) => {
      const list = Array.isArray(e.detail) ? e.detail : readWatchlist();
      setIds(list);
    };
    window.addEventListener('cineglass-watchlist-updated', onUpdate);
    return () => window.removeEventListener('cineglass-watchlist-updated', onUpdate);
  }, []);

  const savedMovies = useMemo(
    () => allMovies.filter((m) => ids.includes(m.id)),
    [allMovies, ids]
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
      <section
        className="liquid-glass-strong"
        style={{
          borderRadius: '28px',
          padding: '28px 32px',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '16px',
        }}
      >
        <div>
          <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--accent-orange)', letterSpacing: '0.08em' }}>
            YOUR PERSONAL QUEUE
          </span>
          <h1 style={{ fontSize: '2.1rem', fontWeight: 800, letterSpacing: '-0.02em', marginTop: '4px' }}>
            Watchlist
          </h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: '6px' }}>
            Simpan film dan anime favoritmu untuk ditonton nanti. Tersimpan otomatis di browser.
          </p>
        </div>

        <div className="liquid-glass" style={{ padding: '12px 20px', borderRadius: '20px', textAlign: 'right' }}>
          <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--accent-orange)' }}>
            {loaded ? savedMovies.length : '—'}
          </div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Saved Titles</div>
        </div>
      </section>

      {!loaded ? (
        <div className="liquid-glass" style={{ borderRadius: '24px', padding: '40px', textAlign: 'center', color: 'var(--text-secondary)' }}>
          Memuat Watchlist...
        </div>
      ) : savedMovies.length === 0 ? (
        <div className="liquid-glass" style={{ borderRadius: '24px', padding: '56px 24px', textAlign: 'center' }}>
          <h2 style={{ fontSize: '1.35rem', marginBottom: '10px' }}>Watchlist kamu masih kosong</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '22px' }}>
            Klik ikon bintang pada kartu film mana saja untuk menambahkannya ke Watchlist.
          </p>
          <Link
            href="/"
            className="liquid-pill liquid-pill-active"
            style={{ padding: '11px 24px', fontWeight: 700, display: 'inline-block' }}
          >
            Jelajahi Film
          </Link>
        </div>
      ) : (
        <div className="movie-grid">
          {savedMovies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </div>
  );
}
