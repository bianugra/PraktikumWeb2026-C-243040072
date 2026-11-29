'use client';

import { useMemo, useState, useEffect } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { CATEGORIES } from '../data/movies';
import MovieCard from './MovieCard';
import WLButton from './WatchlistButton';

export default function HomeCatalogClient({ movies }) {
  const sp = useSearchParams();
  const initQ = sp.get('q') || '';
  const [search, setSearch] = useState(initQ);
  const [cat, setCat] = useState('all');

  useEffect(() => { setSearch(initQ); }, [initQ]);

  const spotlight = movies.find(m => m.featured) || movies[0];

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return movies.filter(m => {
      const catOk = cat === 'all' || m.category === cat;
      const qOk = !q || m.title.toLowerCase().includes(q) || m.director?.toLowerCase().includes(q) || m.category.includes(q);
      return catOk && qOk;
    });
  }, [movies, search, cat]);

  const whatsNew = filtered.filter(m => m.section === 'whats-new');
  const popular  = filtered.filter(m => m.section === 'popular');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 36 }}>

      {/* ── HERO BANNER ── */}
      <section
        className="glass-strong"
        style={{
          borderRadius: 28,
          overflow: 'hidden',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(290px,1fr))',
          gap: 0,
          minHeight: 300,
        }}
      >
        {/* Left: Spotlight movie poster */}
        {spotlight && (
          <Link
            href={`/movies/${spotlight.id}`}
            style={{
              position: 'relative',
              overflow: 'hidden',
              minHeight: 280,
              display: 'block',
            }}
          >
            <img
              src={spotlight.poster}
              alt={spotlight.title}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'center top',
                display: 'block',
              }}
            />
            {/* gradient overlay */}
            <div style={{
              position: 'absolute', inset: 0,
              background: 'linear-gradient(to right, rgba(255,255,255,0.0) 0%, rgba(255,255,255,0.65) 100%)',
            }}/>
          </Link>
        )}

        {/* Right: Welcome text + search + filters */}
        <div style={{
          padding: '32px 32px 28px',
          display: 'flex', flexDirection: 'column', gap: 18,
          justifyContent: 'center',
        }}>
          <div>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 7,
              padding: '5px 13px', borderRadius: 9999,
              background: 'rgba(255,140,0,0.12)',
              border: '1px solid rgba(255,140,0,0.3)',
              color: 'var(--accent-dark)',
              fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.07em',
              marginBottom: 10,
            }}>
              <span>●</span> LIQUID GLASS CINEMA
            </div>
            <h1 style={{ fontSize: 'clamp(1.8rem,3.5vw,2.6rem)', fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.1, color: 'var(--text-primary)' }}>
              Welcome Back!
            </h1>
            <p style={{ marginTop: 8, color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.65, maxWidth: 440 }}>
              Jelajahi koleksi film & anime pilihan dengan antarmuka{' '}
              <strong style={{ color: 'var(--accent)' }}>Liquid Glass</strong> yang jernih.
            </p>
          </div>

          {/* Search bar */}
          <div className="glass" style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 16px', borderRadius: 9999, maxWidth: 420 }}>
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="2.2">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>
            </svg>
            <input
              type="search"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search Movie, Director..."
              style={{ background: 'transparent', border: 'none', outline: 'none', fontSize: '0.9rem', color: 'var(--text-primary)', width: '100%' }}
            />
            {search && (
              <button type="button" onClick={() => setSearch('')} style={{ background: 'rgba(200,210,230,0.5)', border: 'none', borderRadius: 9999, padding: '3px 10px', fontSize: '0.75rem', cursor: 'pointer', color: 'var(--text-secondary)' }}>
                Clear
              </button>
            )}
          </div>

          {/* Genre pills */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {CATEGORIES.map(c => (
              <button key={c.slug} type="button"
                onClick={() => setCat(c.slug)}
                className={`pill${cat === c.slug ? ' pill-active' : ''}`}
                style={{ padding: '7px 15px', fontSize: '0.82rem' }}
              >{c.label}</button>
            ))}
          </div>

          {/* Spotlight actions */}
          {spotlight && (
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 4 }}>
              <Link href={`/movies/${spotlight.id}`} className="pill pill-active" style={{ padding: '10px 20px' }}>
                ▶ Watch Detail
              </Link>
              <WLButton movieId={spotlight.id} />
            </div>
          )}
        </div>
      </section>

      {/* ── EMPTY STATE ── */}
      {filtered.length === 0 && (
        <div className="glass-strong" style={{ borderRadius: 24, padding: '48px 24px', textAlign: 'center' }}>
          <h2 style={{ fontSize: '1.25rem', marginBottom: 8, color: 'var(--text-primary)' }}>Film tidak ditemukan</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: 20 }}>Tidak ada judul yang cocok dengan &ldquo;{search}&rdquo;.</p>
          <button type="button" onClick={() => { setSearch(''); setCat('all'); }}
            className="pill pill-active" style={{ padding: '10px 22px' }}>
            Reset Filter
          </button>
        </div>
      )}

      {/* ── WHAT'S NEW? ── */}
      {whatsNew.length > 0 && (
        <section>
          <div className="section-head">
            <h2 className="section-title"><span>What&apos;s New?</span></h2>
            <Link href="/category" className="see-all">See All →</Link>
          </div>
          <div className="movie-grid">
            {whatsNew.map(m => <MovieCard key={m.id} movie={m} />)}
          </div>
        </section>
      )}

      {/* ── POPULAR MOVIE ── */}
      {popular.length > 0 && (
        <section>
          <div className="section-head">
            <h2 className="section-title"><span>Popular Movie</span></h2>
            <Link href="/category/anime" className="see-all">Anime Picks →</Link>
          </div>
          <div className="movie-grid">
            {popular.map(m => <MovieCard key={m.id} movie={m} />)}
          </div>
        </section>
      )}
    </div>
  );
}
