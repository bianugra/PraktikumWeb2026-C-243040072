import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getMovieById, getRelatedMovies, MOVIES } from '../../data/movies';
import WLButton from '../../components/WatchlistButton';
import MovieCard from '../../components/MovieCard';

export async function generateStaticParams() {
  return MOVIES.map(m => ({ id: m.id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const movie = getMovieById(id);
  if (!movie) return { title: 'Film Not Found — CineGlass' };
  return {
    title: `${movie.title} (${movie.year}) — CineGlass`,
    description: movie.synopsis,
  };
}

export default async function MovieDetailPage({ params }) {
  const { id } = await params;
  const movie = getMovieById(id);
  if (!movie) notFound();

  const related = getRelatedMovies(movie, 4);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>

      {/* Breadcrumb */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
        <Link href="/" className="pill" style={{ padding: '5px 13px', fontSize: '0.82rem' }}>← Home</Link>
        <span>/</span>
        <Link href={`/category/${movie.category}`} style={{ color: 'var(--accent)', fontWeight: 600, textTransform: 'capitalize' }}>{movie.category}</Link>
        <span>/</span>
        <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{movie.title}</span>
      </div>

      {/* ── DETAIL HERO ── */}
      <section className="glass-strong" style={{ borderRadius: 28, overflow: 'hidden' }}>
        {/* Full-width hero poster */}
        <div style={{ position: 'relative', width: '100%', height: 420, overflow: 'hidden', background: '#1A1A2E' }}>
          <img
            src={movie.poster}
            alt={movie.title}
            style={{
              width: '100%', height: '100%',
              objectFit: 'cover',
              objectPosition: 'center 25%',
              filter: 'blur(2px) brightness(0.6)',
              transform: 'scale(1.06)',
              display: 'block',
            }}
          />
          {/* Sharp poster centered */}
          <div style={{
            position: 'absolute', inset: 0,
            display: 'flex', alignItems: 'center', justifyContent: 'flex-start',
            padding: '28px 36px', gap: 32,
          }}>
            <img
              src={movie.poster}
              alt={movie.title}
              style={{
                height: 340, width: 'auto',
                borderRadius: 18,
                boxShadow: '0 20px 50px rgba(0,0,0,0.65)',
                border: '2px solid rgba(255,255,255,0.2)',
                flexShrink: 0,
              }}
            />
            {/* Info overlay on hero */}
            <div style={{ color: '#fff', display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
                <span style={{ padding: '4px 12px', borderRadius: 9999, background: 'rgba(255,255,255,0.18)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.3)', fontSize: '0.78rem', fontWeight: 700, textTransform: 'capitalize' }}>{movie.category}</span>
                <span style={{ padding: '4px 12px', borderRadius: 9999, background: 'rgba(255,140,0,0.80)', fontSize: '0.78rem', fontWeight: 700 }}>{movie.quality}</span>
                <span style={{ fontWeight: 800, color: '#FBBF24', fontSize: '0.95rem' }}>★ {movie.rating.toFixed(1)}</span>
              </div>
              <h1 style={{ fontSize: 'clamp(1.8rem,3.5vw,2.8rem)', fontWeight: 900, letterSpacing: '-0.03em', lineHeight: 1.1, textShadow: '0 2px 12px rgba(0,0,0,0.5)' }}>
                {movie.title}
              </h1>
              <p style={{ fontStyle: 'italic', color: 'rgba(255,255,255,0.75)', fontSize: '1rem' }}>
                &ldquo;{movie.tagline}&rdquo;
              </p>
              <p style={{ fontSize: '0.88rem', color: 'rgba(255,255,255,0.7)', maxWidth: 460 }}>
                {movie.year} &nbsp;|&nbsp; {movie.duration} &nbsp;|&nbsp; Dir. {movie.director}
              </p>
            </div>
          </div>
          {/* Bottom fade */}
          <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 120, background: 'linear-gradient(to top, rgba(240,242,247,0.95), transparent)' }} />
        </div>

        {/* ── INFO BODY ── */}
        <div style={{ padding: '24px 32px 28px', display: 'flex', flexDirection: 'column', gap: 20 }}>
          {/* Genre + year + rating row (reference style) */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, fontSize: '0.9rem', color: 'var(--text-secondary)', fontWeight: 600, flexWrap: 'wrap' }}>
            <span style={{ color: 'var(--text-primary)', fontWeight: 700 }}>{movie.year}</span>
            <span style={{ color: 'var(--text-muted)' }}>|</span>
            <span style={{ padding: '3px 10px', borderRadius: 9999, background: 'rgba(255,140,0,0.12)', color: 'var(--accent-dark)', fontWeight: 700, fontSize: '0.82rem' }}>
              {movie.category.charAt(0).toUpperCase() + movie.category.slice(1)}
            </span>
            <span style={{ color: 'var(--text-muted)' }}>|</span>
            <span>★ {movie.rating.toFixed(1)} / 10</span>
            <span style={{ color: 'var(--text-muted)' }}>|</span>
            <span>{movie.duration}</span>
          </div>

          {/* Action buttons — mirroring reference Watchlist / Play / Information row */}
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <WLButton movieId={movie.id} />

            <Link href={`/category/${movie.category}`} className="pill" style={{ padding: '10px 20px' }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg>
              More {movie.category}
            </Link>
          </div>

          {/* Synopsis */}
          <div>
            <h3 style={{ fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.07em', color: 'var(--text-muted)', marginBottom: 8 }}>SINOPSIS</h3>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.75, fontSize: '0.95rem', maxWidth: 760 }}>
              {movie.synopsis}
            </p>
          </div>

          {/* Cast */}
          <div>
            <h3 style={{ fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.07em', color: 'var(--text-muted)', marginBottom: 10 }}>PEMAIN</h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {movie.cast.map(a => (
                <span key={a} className="pill" style={{ padding: '5px 13px', fontSize: '0.82rem' }}>{a}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Other Film (reference style) ── */}
      {related.length > 0 && (
        <section>
          <div className="section-head">
            <h2 className="section-title"><span>Other Film</span></h2>
          </div>
          <div className="movie-grid">
            {related.map(m => <MovieCard key={m.id} movie={m} />)}
          </div>
        </section>
      )}
    </div>
  );
}
