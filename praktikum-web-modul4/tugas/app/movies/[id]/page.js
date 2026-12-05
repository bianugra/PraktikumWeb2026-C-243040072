import { Suspense } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getSemuaFilm } from '@/lib/movieStore';

async function MovieDetailContent({ params }) {
  const { id } = await params;
  const movie = getSemuaFilm().find((m) => m.id === Number(id));

  if (!movie) {
    notFound();
  }

  return (
    <section
      className="glass-strong"
      style={{
        borderRadius: 24,
        padding: 24,
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
        gap: 24,
        alignItems: 'start',
      }}
    >
      <div
        style={{
          borderRadius: 16,
          overflow: 'hidden',
          maxWidth: 280,
          background: '#CBD5E1',
        }}
      >
        <img src={movie.poster} alt={movie.title} style={{ width: '100%', display: 'block' }} />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <span className="card-cat">{movie.category}</span>
          <span className="pill" style={{ padding: '3px 10px', fontSize: '0.72rem' }}>
            {movie.quality}
          </span>
        </div>

        <h1
          style={{
            fontSize: 'clamp(1.6rem, 2.5vw, 2.2rem)',
            fontWeight: 800,
            color: 'var(--text-primary)',
          }}
        >
          {movie.title}
        </h1>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 14,
            fontSize: '0.86rem',
            color: 'var(--text-secondary)',
          }}
        >
          <span>★ Rating: {movie.rating}</span>
          <span>Tahun: {movie.year}</span>
          <span>Durasi: {movie.duration}</span>
          <span>Sutradara: {movie.director}</span>
        </div>

        <p
          style={{
            fontSize: '0.92rem',
            lineHeight: 1.65,
            color: 'var(--text-secondary)',
            marginTop: 4,
          }}
        >
          {movie.synopsis}
        </p>
      </div>
    </section>
  );
}

export default function MovieDetailPage({ params }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div>
        <Link href="/" className="pill">
          &larr; Kembali ke Katalog
        </Link>
      </div>
      <Suspense
        fallback={
          <div className="glass-strong" style={{ borderRadius: 24, padding: 24 }}>
            Memuat detail film...
          </div>
        }
      >
        <MovieDetailContent params={params} />
      </Suspense>
    </div>
  );
}
