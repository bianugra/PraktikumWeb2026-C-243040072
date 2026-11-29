import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="glass-strong" style={{ maxWidth: 560, margin: '56px auto', borderRadius: 28, padding: '48px 32px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
      <div style={{ fontSize: '3.8rem', fontWeight: 900, color: 'var(--accent)', lineHeight: 1 }}>404</div>
      <h1 style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--text-primary)' }}>Film Tidak Ditemukan</h1>
      <p style={{ color: 'var(--text-secondary)', lineHeight: 1.65 }}>ID film yang kamu cari tidak tersedia di katalog CineGlass.</p>
      <div style={{ display: 'flex', gap: 12, marginTop: 8 }}>
        <Link href="/" className="pill pill-active" style={{ padding: '11px 22px' }}>Kembali ke Home</Link>
        <Link href="/category" className="pill" style={{ padding: '11px 22px' }}>Lihat Kategori</Link>
      </div>
    </div>
  );
}
