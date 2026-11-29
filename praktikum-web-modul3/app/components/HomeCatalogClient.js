'use client';

import { useMemo, useState, useEffect } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { CATEGORIES } from '../data/movies';
import MovieCard from './MovieCard';
import WatchlistButton from './WatchlistButton';

export default function HomeCatalogClient({ movies }) {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const [search, setSearch] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState('all');

  useEffect(() => {
    setSearch(initialQuery);
  }, [initialQuery]);

  const spotlight = movies[0];

  const filteredMovies = useMemo(() => {
    const q = search.trim().toLowerCase();
    return movies.filter((m) => {
      const matchCategory = selectedCategory === 'all' || m.category === selectedCategory;
      const matchQuery =
        !q ||
        m.title.toLowerCase().includes(q) ||
        m.director.toLowerCase().includes(q) ||
        m.category.toLowerCase().includes(q);
      return matchCategory && matchQuery;
    });
  }, [movies, search, selectedCategory]);

  const whatsNew = useMemo(
    () => filteredMovies.filter((m) => m.section === 'whats-new'),
    [filteredMovies]
  );

  const popularMovies = useMemo(
    () => filteredMovies.filter((m) => m.section === 'popular'),
    [filteredMovies]
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '36px' }}>
      {/* Welcome Back + Search + Filter Bar */}
      <section
        className="liquid-glass-strong"
        style={{
          borderRadius: '30px',
          padding: '28px 32px',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
          gap: '28px',
          alignItems: 'center',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              width: 'fit-content',
              padding: '6px 14px',
              borderRadius: '9999px',
              background: 'rgba(255, 138, 30, 0.16)',
              border: '1px solid rgba(255, 138, 30, 0.42)',
              color: '#ffb067',
              fontSize: '0.78rem',
              fontWeight: 700,
              letterSpacing: '0.04em',
            }}
          >
            <span>●</span>
            <span>LIQUID GLASS CINEMA</span>
          </div>

          <h1
            style={{
              fontSize: 'clamp(2rem, 3.6vw, 2.85rem)',
              fontWeight: 800,
              letterSpacing: '-0.03em',
              lineHeight: 1.1,
            }}
          >
            Welcome Back!
          </h1>

          <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', lineHeight: 1.6, maxWidth: '540px' }}>
            Temukan film dan anime pilihan dengan antarmuka{' '}
            <strong style={{ color: '#fff' }}>Liquid Glass</strong> yang jernih, responsif, dan nyaman untuk layar desktop.
          </p>

          {/* Inline Search Bar */}
          <div
            className="liquid-glass"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              padding: '10px 16px',
              borderRadius: '9999px',
              maxWidth: '460px',
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.65)" strokeWidth="2.2">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search Movie, Director, or Genre..."
              style={{
                background: 'transparent',
                border: 'none',
                outline: 'none',
                color: '#fff',
                fontSize: '0.95rem',
                width: '100%',
              }}
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                style={{
                  background: 'rgba(255,255,255,0.14)',
                  border: 'none',
                  color: '#fff',
                  borderRadius: '9999px',
                  padding: '4px 10px',
                  fontSize: '0.75rem',
                  cursor: 'pointer',
                }}
              >
                Clear
              </button>
            )}
          </div>

          {/* Genre Filter Pills */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '4px' }}>
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.slug;
              return (
                <button
                  key={cat.slug}
                  type="button"
                  onClick={() => setSelectedCategory(cat.slug)}
                  className={`liquid-pill ${active ? 'liquid-pill-active' : ''}`}
                  style={{
                    padding: '8px 16px',
                    fontSize: '0.84rem',
                    fontWeight: 600,
                    color: active ? '#fff' : 'var(--text-secondary)',
                    cursor: 'pointer',
                  }}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Spotlight Featured Glass Card */}
        {spotlight && (
          <div
            className="liquid-glass"
            style={{
              borderRadius: '24px',
              padding: '18px',
              display: 'flex',
              gap: '18px',
              alignItems: 'center',
              background: 'rgba(255, 255, 255, 0.05)',
            }}
          >
            <Link href={`/movies/${spotlight.id}`} style={{ flexShrink: 0 }}>
              <img
                src={spotlight.poster}
                alt={spotlight.title}
                style={{
                  width: '132px',
                  height: '190px',
                  objectFit: 'cover',
                  borderRadius: '16px',
                  display: 'block',
                  boxShadow: '0 14px 30px rgba(0,0,0,0.45)',
                }}
              />
            </Link>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--accent-orange)', letterSpacing: '0.08em' }}>
                FEATURED TONIGHT
              </span>
              <h2 style={{ fontSize: '1.35rem', fontWeight: 800, lineHeight: 1.2 }}>{spotlight.title}</h2>
              <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                {spotlight.synopsis.slice(0, 105)}...
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '4px' }}>
                <Link
                  href={`/movies/${spotlight.id}`}
                  className="liquid-pill liquid-pill-active"
                  style={{ padding: '9px 18px', fontSize: '0.85rem', fontWeight: 700 }}
                >
                  View Details
                </Link>
                <WatchlistButton movieId={spotlight.id} />
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Empty Search Result State */}
      {filteredMovies.length === 0 ? (
        <div
          className="liquid-glass"
          style={{ borderRadius: '24px', padding: '48px 24px', textAlign: 'center' }}
        >
          <h2 style={{ fontSize: '1.3rem', marginBottom: '8px' }}>Film tidak ditemukan</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '18px' }}>
            Tidak ada judul yang cocok dengan pencarian &ldquo;{search}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearch('');
              setSelectedCategory('all');
            }}
            className="liquid-pill liquid-pill-active"
            style={{ padding: '10px 22px', fontWeight: 700, cursor: 'pointer', color: '#fff' }}
          >
            Reset Filter
          </button>
        </div>
      ) : (
        <>
          {/* Section 1: What's New? (from Reference Image 2) */}
          {whatsNew.length > 0 && (
            <section>
              <div className="section-header">
                <h2 className="section-title">
                  <span className="section-underline">What&apos;s New?</span>
                </h2>
                <Link href="/category" style={{ fontSize: '0.88rem', color: 'var(--accent-orange)', fontWeight: 600 }}>
                  Explore All →
                </Link>
              </div>
              <div className="movie-grid">
                {whatsNew.map((movie) => (
                  <MovieCard key={movie.id} movie={movie} />
                ))}
              </div>
            </section>
          )}

          {/* Section 2: Popular Movie (from Reference Image 2) */}
          {popularMovies.length > 0 && (
            <section>
              <div className="section-header">
                <h2 className="section-title">
                  <span className="section-underline">Popular Movie</span>
                </h2>
                <Link href="/category/anime" style={{ fontSize: '0.88rem', color: 'var(--accent-orange)', fontWeight: 600 }}>
                  Anime Picks →
                </Link>
              </div>
              <div className="movie-grid">
                {popularMovies.map((movie) => (
                  <MovieCard key={movie.id} movie={movie} />
                ))}
              </div>
            </section>
          )}
        </>
      )}
    </div>
  );
}
