import Link from 'next/link';

export default async function DiscoverPage() {
  const res = await fetch('https://api.tvmaze.com/shows?page=0', {
    cache: 'no-store',
  });

  if (!res.ok) {
    throw new Error('Gagal mengambil data serial & film dari API publik TVmaze.');
  }

  const semuaShow = await res.json();
  const daftarShow = semuaShow.slice(0, 12);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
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
          <h1
            style={{
              fontSize: 'clamp(1.4rem, 2.3vw, 1.85rem)',
              fontWeight: 800,
              color: 'var(--text-primary)',
            }}
          >
            Discover Trending (API Publik)
          </h1>
          <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', marginTop: 4 }}>
            Data diambil langsung di Server Component dari API publik gratis{' '}
            <code style={{ color: 'var(--accent)', fontWeight: 700 }}>api.tvmaze.com/shows</code>.
          </p>
        </div>
        <Link href="/" className="pill">
          &larr; Kembali ke Katalog
        </Link>
      </section>

      <div className="movie-grid">
        {daftarShow.map((show) => (
          <Link key={show.id} href={`/discover/${show.id}`} className="movie-card glass">
            <div className="poster-wrap">
              {show.image?.medium ? (
                <img
                  src={show.image.medium}
                  alt={show.name}
                  className="poster-img"
                  loading="lazy"
                />
              ) : (
                <div
                  style={{
                    width: '100%',
                    height: '100%',
                    display: 'grid',
                    placeItems: 'center',
                    color: 'var(--text-muted)',
                    fontSize: '0.8rem',
                  }}
                >
                  No Poster
                </div>
              )}
              <span className="rating-badge">
                <span className="rating-star">★</span>{' '}
                {show.rating?.average ?? 'N/A'}
              </span>
              <span className="quality-badge">PUBLIC API</span>
            </div>

            <div className="card-body">
              <div className="card-title">{show.name}</div>
              <div className="card-meta">
                <span>{show.premiered ? show.premiered.slice(0, 4) : '—'}</span>
                <span className="card-cat">{show.genres?.[0] || 'Series'}</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
