'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function WatchlistPage() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  async function muatWatchlist() {
    setLoading(true);
    try {
      const res = await fetch('/api/movies?watchlist=true');
      const json = await res.json();
      setMovies(json.data || []);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    muatWatchlist();
  }, []);

  async function handleRemove(id) {
    await fetch(`/api/movies/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ watchlist: false }),
    });
    muatWatchlist();
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
      <section
        className="glass-strong"
        style={{
          borderRadius: 22,
          padding: '20px 24px',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 14,
        }}
      >
        <div>
          <h1 style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--text-primary)' }}>
            My Watchlist
          </h1>
          <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', marginTop: 4 }}>
            Daftar film tersimpan dari Route Handler{' '}
            <code style={{ color: 'var(--accent)', fontWeight: 700 }}>
              /api/movies?watchlist=true
            </code>
            .
          </p>
        </div>
        <Link href="/" className="pill">
          &larr; Kembali ke Home
        </Link>
      </section>

      {loading ? (
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          Memuat watchlist...
        </p>
      ) : movies.length === 0 ? (
        <div className="glass-strong" style={{ borderRadius: 18, padding: 28, textAlign: 'center' }}>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
            Watchlist kamu masih kosong. Klik ikon ★ pada film di Home untuk menyimpannya.
          </p>
        </div>
      ) : (
        <div className="movie-grid">
          {movies.map((m) => (
            <article key={m.id} className="movie-card glass">
              <div className="poster-wrap">
                <Link href={`/movies/${m.id}`} style={{ display: 'block', height: '100%' }}>
                  <img src={m.poster} alt={m.title} className="poster-img" loading="lazy" />
                </Link>
                <span className="rating-badge">
                  <span className="rating-star">★</span> {m.rating}
                </span>
                <span className="quality-badge">{m.quality}</span>
                <button
                  type="button"
                  onClick={() => handleRemove(m.id)}
                  className="wl-btn-compact"
                  data-saved="true"
                  title="Hapus dari Watchlist"
                >
                  ★
                </button>
              </div>
              <div className="card-body">
                <Link href={`/movies/${m.id}`} className="card-title">
                  {m.title}
                </Link>
                <div className="card-meta">
                  <span>{m.year}</span>
                  <span className="card-cat">{m.category}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
