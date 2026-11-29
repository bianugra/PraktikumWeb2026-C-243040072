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

  useEffect(() => { setSearch(initQ); }, [initQ]);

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
    <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>

      {/* ── WELCOME HEADER (compact, mirip referensi) ── */}
      <section
        className="glass-strong"
        style={{
          borderRadius: 24,
          padding: '22px 26px',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 20,
        }}
      >
        {/* Left: title + subtitle */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <h1 style={{ fontSize: 'clamp(1.6rem, 2.5vw, 2.1rem)', fontWeight: 800, letterSpacing: '-0.03em', color: 'var(--text-primary)', lineHeight: 1.1 }}>
            Welcome Back!
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            Jelajahi koleksi film & anime terkurasi dengan desain Liquid Glass.
          </p>

          {/* Search inline (compact) */}
          <div className="glass" style={{ display: 'flex', alignItems: 'center', gap: 9, padding: '8px 14px', borderRadius: 9999, maxWidth: 360, marginTop: 4 }}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="2.2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
            <input
              type="search" value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search Movie..."
              style={{ background: 'transparent', border: 'none', outline: 'none', fontSize: '0.875rem', color: 'var(--text-primary)', width: '100%' }}
            />
            {search && (
              <button type="button" onClick={() => setSearch('')}
                style={{ background: 'var(--accent-bg)', border: 'none', borderRadius: 9999, padding: '3px 9px', fontSize: '0.72rem', cursor: 'pointer', color: 'var(--accent-dark)', fontWeight: 700 }}>
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Right: Genre filter pills */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, maxWidth: 540 }}>
          {CATEGORIES.map(c => (
            <button key={c.slug} type="button"
              onClick={() => setCat(c.slug)}
              className={`pill${cat === c.slug ? ' pill-active' : ''}`}
              style={{ padding: '7px 14px', fontSize: '0.82rem', color: cat === c.slug ? '#fff' : 'var(--text-secondary)' }}>
              {c.label}
            </button>
          ))}
        </div>
      </section>

      {/* ── EMPTY STATE ── */}
      {filtered.length === 0 && (
        <div className="glass-strong" style={{ borderRadius: 22, padding: '44px 24px', textAlign: 'center' }}>
          <h2 style={{ fontSize: '1.2rem', marginBottom: 8, color: 'var(--text-primary)' }}>Film tidak ditemukan</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: 18 }}>Tidak ada hasil untuk &ldquo;{search}&rdquo;.</p>
          <button type="button" onClick={() => { setSearch(''); setCat('all'); }}
            className="pill pill-active" style={{ padding: '9px 20px' }}>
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
