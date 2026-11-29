import Link from 'next/link';

export default function GlobalNotFound() {
  return (
    <div className="glass-strong" style={{ maxWidth: 560, margin: '64px auto', borderRadius: 28, padding: '52px 32px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
      <div style={{ fontSize: '4rem', fontWeight: 900, color: 'var(--accent)', lineHeight: 1 }}>404</div>
      <h1 style={{ fontSize: '1.7rem', fontWeight: 800, color: 'var(--text-primary)' }}>Halaman Tidak Ditemukan</h1>
      <p style={{ color: 'var(--text-secondary)', lineHeight: 1.65 }}>Rute yang kamu tuju tidak tersedia di CineGlass.</p>
      <Link href="/" className="pill pill-active" style={{ padding: '11px 24px', marginTop: 8 }}>Back to Home</Link>
    </div>
  );
}
