import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getMovieById, getRelatedMovies, MOVIES } from '../../data/movies';
import WatchlistButton from '../../components/WatchlistButton';
import MovieCard from '../../components/MovieCard';

export async function generateStaticParams() {
  return MOVIES.map((movie) => ({ id: movie.id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const movie = getMovieById(id);
  if (!movie) {
    return { title: 'Movie Not Found — CineGlass' };
  }
  return {
    title: `${movie.title} (${movie.year}) — CineGlass`,
    description: movie.synopsis,
  };
}

export default async function MovieDetailPage({ params }) {
  const { id } = await params;
  const movie = getMovieById(id);

  if (!movie) {
    notFound();
  }

  const related = getRelatedMovies(movie, 4);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '36px' }}>
      {/* Breadcrumb */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
        <Link href="/" className="liquid-pill" style={{ padding: '6px 14px', fontWeight: 600 }}>
          ← Back to Home
        </Link>
        <span>/</span>
        <Link href={`/category/${movie.category}`} style={{ textTransform: 'capitalize', color: 'var(--accent-orange)', fontWeight: 600 }}>
          {movie.category}
        </Link>
        <span>/</span>
        <span style={{ color: '#fff', fontWeight: 600 }}>{movie.title}</span>
      </div>

      {/* Liquid Glass Hero Detail Card */}
      <section
        className="liquid-glass-strong"
        style={{
          borderRadius: '32px',
          padding: '32px',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '32px',
          alignItems: 'center',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <img
            src={movie.poster}
            alt={movie.title}
            style={{
              width: '100%',
              maxWidth: '300px',
              aspectRatio: '2 / 2.9',
              objectFit: 'cover',
              borderRadius: '22px',
              boxShadow: '0 24px 52px rgba(0, 0, 0, 0.6)',
              border: '1px solid rgba(255, 255, 255, 0.22)',
            }}
          />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center' }}>
            <span
              style={{
                padding: '5px 12px',
                borderRadius: '9999px',
                background: 'rgba(255, 138, 30, 0.18)',
                border: '1px solid rgba(255, 138, 30, 0.45)',
                color: '#ffb067',
                fontSize: '0.78rem',
                fontWeight: 700,
                textTransform: 'uppercase',
              }}
            >
              {movie.category}
            </span>
            <span
              style={{
                padding: '5px 12px',
                borderRadius: '9999px',
                background: 'rgba(255, 255, 255, 0.1)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                fontSize: '0.78rem',
                fontWeight: 700,
              }}
            >
              {movie.quality}
            </span>
            <span style={{ color: '#fbbf24', fontWeight: 800, fontSize: '0.95rem' }}>
              ★ {movie.rating.toFixed(1)} / 10
            </span>
          </div>

          <h1 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.08 }}>
            {movie.title}
          </h1>

          <p style={{ fontSize: '1.05rem', fontStyle: 'italic', color: 'var(--accent-orange)' }}>
            &ldquo;{movie.tagline}&rdquo;
          </p>

          <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', lineHeight: 1.65 }}>
            {movie.synopsis}
          </p>

          {/* Metadata Pills */}
          <div
            className="liquid-glass"
            style={{
              borderRadius: '20px',
              padding: '16px 20px',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
              gap: '14px',
            }}
          >
            <div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>RELEASE YEAR</div>
              <div style={{ fontWeight: 700, marginTop: '2px' }}>{movie.year}</div>
            </div>
            <div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>DURATION</div>
              <div style={{ fontWeight: 700, marginTop: '2px' }}>{movie.duration}</div>
            </div>
            <div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>DIRECTOR</div>
              <div style={{ fontWeight: 700, marginTop: '2px' }}>{movie.director}</div>
            </div>
          </div>

          <div>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 700, marginBottom: '8px' }}>
              STARRING CAST
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {movie.cast.map((actor) => (
                <span
                  key={actor}
                  className="liquid-pill"
                  style={{ padding: '6px 14px', fontSize: '0.84rem', fontWeight: 600 }}
                >
                  {actor}
                </span>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '6px' }}>
            <WatchlistButton movieId={movie.id} />
            <Link
              href={`/category/${movie.category}`}
              className="liquid-pill"
              style={{ padding: '12px 22px', fontSize: '0.95rem', fontWeight: 700, display: 'inline-flex', alignItems: 'center' }}
            >
              More in {movie.category}
            </Link>
          </div>
        </div>
      </section>

      {/* Related Movies */}
      <section>
        <div className="section-header">
          <h2 className="section-title">
            <span className="section-underline">You Might Also Like</span>
          </h2>
        </div>
        <div className="movie-grid">
          {related.map((item) => (
            <MovieCard key={item.id} movie={item} />
          ))}
        </div>
      </section>
    </div>
  );
}
