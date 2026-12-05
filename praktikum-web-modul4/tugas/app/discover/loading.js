export default function LoadingDiscover() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div
        className="glass-strong"
        style={{ borderRadius: 22, padding: '20px 24px' }}
      >
        <p style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-primary)' }}>
          Sedang mengambil data film &amp; serial dari API publik...
        </p>
      </div>

      <div className="movie-grid">
        {[1, 2, 3, 4, 5, 6].map((n) => (
          <div
            key={n}
            className="glass"
            style={{
              borderRadius: 18,
              height: 290,
              opacity: 0.65,
            }}
          />
        ))}
      </div>
    </div>
  );
}
