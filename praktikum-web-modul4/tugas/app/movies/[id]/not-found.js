import Link from 'next/link';

export default function MovieNotFound() {
  return (
    <div
      className="glass-strong"
      style={{
        borderRadius: 22,
        padding: '36px 24px',
        textAlign: 'center',
        maxWidth: 480,
        margin: '32px auto',
      }}
    >
      <h2 style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--text-primary)' }}>
        Film Tidak Ditemukan (404)
      </h2>
      <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginTop: 8 }}>
        Maaf, data film dengan ID tersebut tidak ada di katalog NOPAT.
      </p>
      <Link href="/" className="pill pill-active" style={{ marginTop: 18 }}>
        Kembali ke Home
      </Link>
    </div>
  );
}
