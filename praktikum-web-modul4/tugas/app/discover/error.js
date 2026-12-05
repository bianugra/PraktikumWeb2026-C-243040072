'use client';

export default function ErrorDiscover({ error, reset }) {
  return (
    <div
      className="glass-strong"
      style={{
        borderRadius: 22,
        padding: '32px 24px',
        textAlign: 'center',
        maxWidth: 520,
        margin: '24px auto',
      }}
    >
      <h2 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#EF4444' }}>
        Gagal Memuat Data API Publik
      </h2>
      <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginTop: 8 }}>
        {error.message}
      </p>
      <button
        type="button"
        onClick={() => reset()}
        className="pill pill-active"
        style={{ marginTop: 18 }}
      >
        Coba Muat Ulang
      </button>
    </div>
  );
}
