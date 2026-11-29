import Link from 'next/link';

export default function MovieNotFound() {
  return (
    <div
      className="liquid-glass-strong"
      style={{
        maxWidth: '580px',
        margin: '48px auto',
        borderRadius: '30px',
        padding: '44px 32px',
        textAlign: 'center',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '16px',
      }}
    >
      <div
        style={{
          fontSize: '3.5rem',
          fontWeight: 900,
          color: 'var(--accent-orange)',
          lineHeight: 1,
        }}
      >
        404
      </div>
      <h1 style={{ fontSize: '1.65rem', fontWeight: 800 }}>Film Tidak Ditemukan</h1>
      <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>
        Maaf, ID film yang Anda cari tidak tersedia di katalog CineGlass.
      </p>
      <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
        <Link
          href="/"
          className="liquid-pill liquid-pill-active"
          style={{ padding: '11px 22px', fontWeight: 700 }}
        >
          Kembali ke Home
        </Link>
        <Link
          href="/category"
          className="liquid-pill"
          style={{ padding: '11px 22px', fontWeight: 700 }}
        >
          Lihat Kategori
        </Link>
      </div>
    </div>
  );
}
