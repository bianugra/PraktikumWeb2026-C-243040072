import Link from 'next/link';

export default function GlobalNotFound() {
  return (
    <div
      className="liquid-glass-strong"
      style={{
        maxWidth: '580px',
        margin: '56px auto',
        borderRadius: '30px',
        padding: '48px 32px',
        textAlign: 'center',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '16px',
      }}
    >
      <div
        style={{
          fontSize: '4rem',
          fontWeight: 900,
          color: 'var(--accent-orange)',
          lineHeight: 1,
        }}
      >
        404
      </div>
      <h1 style={{ fontSize: '1.75rem', fontWeight: 800 }}>Halaman Tidak Ditemukan</h1>
      <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>
        Rute yang Anda tuju tidak tersedia. Silakan kembali ke beranda CineGlass.
      </p>
      <Link
        href="/"
        className="liquid-pill liquid-pill-active"
        style={{ padding: '11px 24px', fontWeight: 700, marginTop: '8px' }}
      >
        Back to Home
      </Link>
    </div>
  );
}
