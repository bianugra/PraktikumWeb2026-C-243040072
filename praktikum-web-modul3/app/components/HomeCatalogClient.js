'use client';

import { useMemo, useState, useEffect } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { CATEGORIES } from '../data/movies';
import MovieCard from './MovieCard';

export default function HomeCatalogClient({ movies }) {
  const sp = useSearchParams();
  const initQ = sp.get('q') || '';
  const [search, setSearch] = useState(initQ);
  const [cat, setCat] = useState('all');

  useEffect(() => {
    setSearch(initQ);
  }, [initQ]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return movies.filter((m) => {
      const catOk = cat === 'all' || m.category === cat;
      const qOk =
        !q ||
        m.title.toLowerCase().includes(q) ||
        m.director?.toLowerCase().includes(q) ||
        m.category.includes(q);
      return catOk && qOk;
    });
  }, [movies, search, cat]);

  const whatsNew = filtered.filter((m) => m.section === 'whats-new');
  const popular = filtered.filter((m) => m.section === 'popular');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 26 }}>
      {/* ── COMPACT WELCOME + SEARCH + CATEGORY BAR ── */}
      <section
        className="glass-strong"
        style={{
          borderRadius: 22,
          padding: '18px 22px',
          display: 'flex',
          flexDirection: 'column',
          gap: 14,
        }}
      >
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 14,
          }}
        >
          <div>
            <h1
              style={{
                fontSize: 'clamp(1.5rem, 2.5vw, 1.95rem)',
                fontWeight: 800,
                letterSpacing: '-0.02em',
                color: 'var(--text-primary)',
                lineHeight: 1.15,
              }}
            >
              Welcome Back!
            </h1>
            <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', marginTop: 2 }}>
              Temukan film &amp; anime favoritmu dengan tampilan Liquid Glass.
            </p>
          </div>

          {/* Search input */}
          <div
            className="glass"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              padding: '8px 14px',
              borderRadius: 9999,
              width: '100%',
              maxWidth: 320,
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="2.2">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search Movie..."
              style={{
                background: 'transparent',
                border: 'none',
                outline: 'none',
                fontSize: '0.88rem',
                color: 'var(--text-primary)',
                width: '100%',
              }}
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                style={{
                  background: 'var(--pill-bg)',
                  border: '1px solid var(--pill-border)',
                  borderRadius: 9999,
                  padding: '2px 9px',
                  fontSize: '0.72rem',
                  cursor: 'pointer',
                  color: 'var(--text-secondary)',
                }}
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Genre pills */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
          {CATEGORIES.map((c) => (
            <button
              key={c.slug}
              type="button"
              onClick={() => setCat(c.slug)}
              className={`pill${cat === c.slug ? ' pill-active' : ''}`}
              style={{ padding: '6px 14px', fontSize: '0.8rem' }}
            >
              {c.label}
            </button>
          ))}
        </div>
      </section>

      {/* ── EMPTY STATE ── */}
      {filtered.length === 0 && (
        <div className="glass-strong" style={{ borderRadius: 22, padding: '42px 24px', textAlign: 'center' }}>
          <h2 style={{ fontSize: '1.2rem', marginBottom: 8, color: 'var(--text-primary)' }}>
            Film tidak ditemukan
          </h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: 18 }}>
            Tidak ada judul yang cocok dengan &ldquo;{search}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearch('');
              setCat('all');
            }}
            className="pill pill-active"
            style={{ padding: '9px 20px' }}
          >
            Reset Filter
          </button>
        </div>
      )}

      {/* ── WHAT'S NEW? ── */}
      {whatsNew.length > 0 && (
        <section>
          <div className="section-head">
            <h2 className="section-title">
              <span>What&apos;s New?</span>
            </h2>
            <Link href="/category" className="see-all">
              See All →
            </Link>
          </div>
          <div className="movie-grid">
            {whatsNew.map((m) => (
              <MovieCard key={m.id} movie={m} />
            ))}
          </div>
        </section>
      )}

      {/* ── POPULAR MOVIE ── */}
      {popular.length > 0 && (
        <section>
          <div className="section-head">
            <h2 className="section-title">
              <span>Popular Movie</span>
            </h2>
            <Link href="/category/anime" className="see-all">
              Anime Picks →
            </Link>
          </div>
          <div className="movie-grid">
            {popular.map((m) => (
              <MovieCard key={m.id} movie={m} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
