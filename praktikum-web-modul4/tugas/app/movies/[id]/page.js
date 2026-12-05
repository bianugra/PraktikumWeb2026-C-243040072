import { Suspense } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getSemuaFilm } from '@/lib/movieStore';
import DetailWatchlistButton from '@/app/components/DetailWatchlistButton';

async function MovieDetailContent({ params }) {
  const { id } = await params;
  const semuaFilm = getSemuaFilm();
  const movie = semuaFilm.find((m) => m.id === Number(id));

  if (!movie) {
    notFound();
  }

  const related = semuaFilm
    .filter((m) => m.category === movie.category && m.id !== movie.id)
    .slice(0, 4);

  const castList = Array.isArray(movie.cast) && movie.cast.length > 0 ? movie.cast : ['—'];
  const tagline = movie.tagline || `${movie.director} · ${movie.year}`;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
      {/* Breadcrumb */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          fontSize: '0.86rem',
          color: 'var(--text-secondary)',
        }}
      >
        <Link href="/" className="pill" style={{ padding: '5px 13px', fontSize: '0.82rem' }}>
          &larr; Home
        </Link>
        <span>/</span>
        <span style={{ color: 'var(--accent)', fontWeight: 600, textTransform: 'capitalize' }}>
          {movie.category}
        </span>
        <span>/</span>
        <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{movie.title}</span>
      </div>

      {/* DETAIL HERO */}
      <section className="glass-strong" style={{ borderRadius: 28, overflow: 'hidden' }}>
        <div
          style={{
            position: 'relative',
            width: '100%',
            height: 420,
            overflow: 'hidden',
            background: '#1A1A2E',
          }}
        >
          <img
            src={movie.poster}
            alt={movie.title}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center 25%',
              filter: 'blur(2px) brightness(0.6)',
              transform: 'scale(1.06)',
              display: 'block',
            }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'flex-start',
              padding: '28px 36px',
              gap: 32,
              zIndex: 2,
            }}
          >
            <img
              src={movie.poster}
              alt={movie.title}
              style={{
                height: 340,
                width: 'auto',
                borderRadius: 18,
                boxShadow: '0 20px 50px rgba(0,0,0,0.65)',
                border: '2px solid rgba(255,255,255,0.2)',
                flexShrink: 0,
              }}
            />
            <div style={{ color: '#fff', display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
                <span
                  style={{
                    padding: '4px 12px',
                    borderRadius: 9999,
                    background: 'rgba(255,255,255,0.18)',
                    backdropFilter: 'blur(10px)',
                    border: '1px solid rgba(255,255,255,0.3)',
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    textTransform: 'capitalize',
                  }}
                >
                  {movie.category}
                </span>
                <span
                  style={{
                    padding: '4px 12px',
                    borderRadius: 9999,
                    background: 'rgba(255,140,0,0.80)',
                    fontSize: '0.78rem',
                    fontWeight: 700,
                  }}
                >
                  {movie.quality}
                </span>
                <span style={{ fontWeight: 800, color: '#FBBF24', fontSize: '0.95rem' }}>
                  ★ {Number(movie.rating).toFixed(1)}
                </span>
              </div>

              <h1
                style={{
                  fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)',
                  fontWeight: 900,
                  letterSpacing: '-0.03em',
                  lineHeight: 1.1,
                  textShadow: '0 2px 12px rgba(0,0,0,0.5)',
                }}
              >
                {movie.title}
              </h1>

              <p style={{ fontStyle: 'italic', color: 'rgba(255,255,255,0.78)', fontSize: '1rem' }}>
                &ldquo;{tagline}&rdquo;
              </p>

              <p style={{ fontSize: '0.88rem', color: 'rgba(255,255,255,0.75)', maxWidth: 460 }}>
                {movie.year} &nbsp;|&nbsp; {movie.duration} &nbsp;|&nbsp; Dir. {movie.director}
              </p>
            </div>
          </div>
          <div
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              height: 120,
              background: 'linear-gradient(to top, rgba(240,242,247,0.95), transparent)',
              zIndex: 1,
            }}
          />
        </div>

        {/* INFO BODY */}
        <div
          style={{
            padding: '24px 32px 28px',
            display: 'flex',
            flexDirection: 'column',
            gap: 20,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              fontSize: '0.9rem',
              color: 'var(--text-secondary)',
              fontWeight: 600,
              flexWrap: 'wrap',
            }}
          >
            <span style={{ color: 'var(--text-primary)', fontWeight: 700 }}>{movie.year}</span>
            <span style={{ color: 'var(--text-muted)' }}>|</span>
            <span
              style={{
                padding: '3px 10px',
                borderRadius: 9999,
                background: 'rgba(255,140,0,0.12)',
                color: 'var(--accent-dark)',
                fontWeight: 700,
                fontSize: '0.82rem',
                textTransform: 'capitalize',
              }}
            >
              {movie.category}
            </span>
            <span style={{ color: 'var(--text-muted)' }}>|</span>
            <span>★ {Number(movie.rating).toFixed(1)} / 10</span>
            <span style={{ color: 'var(--text-muted)' }}>|</span>
            <span>{movie.duration}</span>
          </div>

          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <DetailWatchlistButton movieId={movie.id} initialSaved={movie.watchlist} />
            <Link href="/" className="pill" style={{ padding: '10px 20px' }}>
              &larr; Kembali ke Katalog
            </Link>
          </div>

          <div>
            <h3
              style={{
                fontSize: '0.78rem',
                fontWeight: 700,
                letterSpacing: '0.07em',
                color: 'var(--text-muted)',
                marginBottom: 8,
              }}
            >
              SINOPSIS
            </h3>
            <p
              style={{
                color: 'var(--text-secondary)',
                lineHeight: 1.75,
                fontSize: '0.95rem',
                maxWidth: 760,
              }}
            >
              {movie.synopsis}
            </p>
          </div>

          <div>
            <h3
              style={{
                fontSize: '0.78rem',
                fontWeight: 700,
                letterSpacing: '0.07em',
                color: 'var(--text-muted)',
                marginBottom: 10,
              }}
            >
              PEMAIN
            </h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {castList.map((a) => (
                <span key={a} className="pill" style={{ padding: '5px 13px', fontSize: '0.82rem' }}>
                  {a}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Other Film */}
      {related.length > 0 && (
        <section>
          <div style={{ marginBottom: 14 }}>
            <h2
              style={{
                fontSize: '1.25rem',
                fontWeight: 800,
                color: 'var(--text-primary)',
              }}
            >
              <span style={{ borderBottom: '2.5px solid var(--accent)', paddingBottom: 2 }}>
                Other Film
              </span>
            </h2>
          </div>
          <div className="movie-grid">
            {related.map((m) => (
              <Link key={m.id} href={`/movies/${m.id}`} className="movie-card glass">
                <div className="poster-wrap">
                  <img src={m.poster} alt={m.title} className="poster-img" loading="lazy" />
                  <span className="rating-badge">
                    <span className="rating-star">★</span> {m.rating}
                  </span>
                  <span className="quality-badge">{m.quality}</span>
                </div>
                <div className="card-body">
                  <div className="card-title">{m.title}</div>
                  <div className="card-meta">
                    <span>{m.year}</span>
                    <span className="card-cat">{m.category}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

export default function MovieDetailPage({ params }) {
  return (
    <Suspense
      fallback={
        <div className="glass-strong" style={{ borderRadius: 24, padding: 24 }}>
          Memuat detail film...
        </div>
      }
    >
      <MovieDetailContent params={params} />
    </Suspense>
  );
}
