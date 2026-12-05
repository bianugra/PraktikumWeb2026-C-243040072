import Link from 'next/link';
import { notFound } from 'next/navigation';

export default async function DiscoverDetailPage({ params }) {
  const { id } = await params;

  const res = await fetch(`https://api.tvmaze.com/shows/${id}`, {
    cache: 'no-store',
  });

  if (res.status === 404) {
    notFound();
  }

  if (!res.ok) {
    throw new Error('Gagal mengambil detail serial dari API publik TVmaze.');
  }

  const show = await res.json();
  const cleanSummary = (show.summary || 'Tidak ada sinopsis tersedia.').replace(
    /<[^>]+>/g,
    ''
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div>
        <Link href="/discover" className="pill">
          &larr; Kembali ke Discover
        </Link>
      </div>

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
          {show.image?.original || show.image?.medium ? (
            <img
              src={show.image.original || show.image.medium}
              alt={show.name}
              style={{ width: '100%', display: 'block' }}
            />
          ) : null}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {(show.genres || ['Series']).map((g) => (
              <span key={g} className="card-cat">
                {g}
              </span>
            ))}
          </div>

          <h1
            style={{
              fontSize: 'clamp(1.6rem, 2.5vw, 2.2rem)',
              fontWeight: 800,
              color: 'var(--text-primary)',
            }}
          >
            {show.name}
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
            <span>★ Rating: {show.rating?.average ?? 'N/A'}</span>
            <span>Rilis: {show.premiered || '—'}</span>
            <span>Durasi: {show.runtime ? `${show.runtime} menit` : '—'}</span>
            <span>Status: {show.status || '—'}</span>
          </div>

          <p
            style={{
              fontSize: '0.92rem',
              lineHeight: 1.65,
              color: 'var(--text-secondary)',
              marginTop: 4,
            }}
          >
            {cleanSummary}
          </p>
        </div>
      </section>
    </div>
  );
}
