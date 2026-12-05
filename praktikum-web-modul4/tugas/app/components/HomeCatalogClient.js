'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { CATEGORIES } from '@/lib/movieStore';

export default function HomeCatalogClient() {
  const sp = useSearchParams();
  const initQ = sp.get('q') || '';

  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState(initQ);
  const [cat, setCat] = useState('all');
  const [loading, setLoading] = useState(true);
  const [pesanError, setPesanError] = useState('');

  // State Form Tambah Film (POST /api/movies)
  const [title, setTitle] = useState('');
  const [director, setDirector] = useState('');
  const [year, setYear] = useState('2025');
  const [category, setCategory] = useState('drama');
  const [rating, setRating] = useState('');

  // State Edit Rating (PATCH /api/movies/[id])
  const [editId, setEditId] = useState(null);
  const [ratingEdit, setRatingEdit] = useState('');

  async function muatFilm(kata = search, kategori = cat) {
    setLoading(true);
    setPesanError('');
    try {
      const params = new URLSearchParams();
      if (kata.trim()) params.set('q', kata.trim());
      if (kategori !== 'all') params.set('category', kategori);
      const res = await fetch(`/api/movies?${params.toString()}`);
      if (!res.ok) throw new Error('Gagal memuat daftar film dari API.');
      const json = await res.json();
      setMovies(json.data);
    } catch (err) {
      setPesanError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    setSearch(initQ);
    muatFilm(initQ, cat);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initQ]);

  async function handleTambah(e) {
    e.preventDefault();
    setPesanError('');
    const res = await fetch('/api/movies', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title,
        director,
        year: Number(year),
        category,
        rating: Number(rating),
      }),
    });
    const json = await res.json();
    if (!res.ok) {
      setPesanError(json.pesan || 'Gagal menambahkan film.');
      return;
    }
    setTitle('');
    setDirector('');
    setRating('');
    muatFilm(search, cat);
  }

  async function handleToggleWatchlist(movie) {
    await fetch(`/api/movies/${movie.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ watchlist: !movie.watchlist }),
    });
    muatFilm(search, cat);
  }

  async function handleSimpanRating(id) {
    setPesanError('');
    const res = await fetch(`/api/movies/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ rating: Number(ratingEdit) }),
    });
    const json = await res.json();
    if (!res.ok) {
      setPesanError(json.pesan || 'Gagal memperbarui rating.');
      return;
    }
    setEditId(null);
    setRatingEdit('');
    muatFilm(search, cat);
  }

  async function handleHapus(id) {
    await fetch(`/api/movies/${id}`, { method: 'DELETE' });
    muatFilm(search, cat);
  }

  const totalWatchlist = movies.filter((m) => m.watchlist).length;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
      {/* Welcome + Search + Category Pills */}
      <section
        className="glass-strong"
        style={{
          borderRadius: 22,
          padding: '18px 22px',
          display: 'flex',
          flexDirection: 'column',
          gap: 14,
        }}
      >
        <div
          style={{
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
                fontSize: 'clamp(1.45rem, 2.5vw, 1.9rem)',
                fontWeight: 800,
                letterSpacing: '-0.02em',
                color: 'var(--text-primary)',
                lineHeight: 1.15,
              }}
            >
              Welcome Back!
            </h1>
            <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', marginTop: 3 }}>
              Kelola katalog film &amp; anime NOPAT melalui Route Handler{' '}
              <code style={{ color: 'var(--accent)', fontWeight: 700 }}>/api/movies</code>.
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            <span className="pill">Total: {movies.length} Film</span>
            <span className="pill">Watchlist: {totalWatchlist}</span>
          </div>
        </div>

        {/* Search & Filter */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {CATEGORIES.map((c) => (
              <button
                key={c.slug}
                type="button"
                onClick={() => {
                  setCat(c.slug);
                  muatFilm(search, c.slug);
                }}
                className={`pill${cat === c.slug ? ' pill-active' : ''}`}
              >
                {c.label}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari judul atau sutradara..."
              className="glass-input"
              style={{ width: 220 }}
            />
            <button
              type="button"
              onClick={() => muatFilm(search, cat)}
              className="pill pill-active"
            >
              Cari
            </button>
          </div>
        </div>
      </section>

      {/* Form Tambah Film (POST /api/movies) */}
      <form
        onSubmit={handleTambah}
        className="glass-strong"
        style={{
          borderRadius: 20,
          padding: '16px 20px',
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
        }}
      >
        <div style={{ fontSize: '0.9rem', fontWeight: 800, color: 'var(--text-primary)' }}>
          + Tambah Film Baru (POST /api/movies)
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
            gap: 10,
          }}
        >
          <input
            type="text"
            placeholder="Judul Film (mis. Inception)"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="glass-input"
          />
          <input
            type="text"
            placeholder="Sutradara (mis. Nolan)"
            value={director}
            onChange={(e) => setDirector(e.target.value)}
            className="glass-input"
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="glass-input"
          >
            <option value="drama">Drama</option>
            <option value="anime">Anime</option>
            <option value="sci-fi">Sci-Fi</option>
            <option value="thriller">Thriller</option>
            <option value="action">Action</option>
          </select>
          <input
            type="number"
            placeholder="Tahun (2025)"
            value={year}
            onChange={(e) => setYear(e.target.value)}
            className="glass-input"
          />
          <input
            type="number"
            step="0.1"
            placeholder="Rating (1 - 10)"
            value={rating}
            onChange={(e) => setRating(e.target.value)}
            className="glass-input"
          />
          <button type="submit" className="pill pill-active" style={{ justifyContent: 'center' }}>
            + Simpan Film
          </button>
        </div>
      </form>

      {pesanError && (
        <div
          className="glass-strong"
          style={{
            borderRadius: 14,
            padding: '12px 16px',
            color: '#EF4444',
            fontSize: '0.86rem',
            fontWeight: 600,
          }}
        >
          {pesanError}
        </div>
      )}

      {/* Movie Grid */}
      {loading ? (
        <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
          Memuat data dari /api/movies...
        </p>
      ) : movies.length === 0 ? (
        <div className="glass-strong" style={{ borderRadius: 18, padding: 28, textAlign: 'center' }}>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
            Tidak ada film yang cocok dengan pencarianmu.
          </p>
        </div>
      ) : (
        <div className="movie-grid">
          {movies.map((m) => (
            <article key={m.id} className="movie-card glass">
              <div className="poster-wrap">
                <Link href={`/movies/${m.id}`} style={{ display: 'block', height: '100%' }}>
                  <img src={m.poster} alt={m.title} className="poster-img" loading="lazy" />
                </Link>
                <span className="rating-badge">
                  <span className="rating-star">★</span> {m.rating}
                </span>
                <span className="quality-badge">{m.quality}</span>
                <button
                  type="button"
                  onClick={() => handleToggleWatchlist(m)}
                  className="wl-btn-compact"
                  data-saved={m.watchlist ? 'true' : 'false'}
                  title={m.watchlist ? 'Hapus dari Watchlist' : 'Simpan ke Watchlist'}
                  aria-label="Toggle Watchlist"
                >
                  ★
                </button>
              </div>

              <div className="card-body">
                <Link href={`/movies/${m.id}`} className="card-title">
                  {m.title}
                </Link>
                <div className="card-meta">
                  <span>
                    {m.year} &middot; {m.director}
                  </span>
                  <span className="card-cat">{m.category}</span>
                </div>

                {editId === m.id ? (
                  <div style={{ display: 'flex', gap: 6, marginTop: 6 }}>
                    <input
                      type="number"
                      step="0.1"
                      value={ratingEdit}
                      onChange={(e) => setRatingEdit(e.target.value)}
                      className="glass-input"
                      style={{ padding: '4px 8px', fontSize: '0.78rem' }}
                      placeholder="1-10"
                    />
                    <button
                      type="button"
                      onClick={() => handleSimpanRating(m.id)}
                      className="pill pill-active"
                      style={{ padding: '4px 10px', fontSize: '0.72rem' }}
                    >
                      OK
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setEditId(null);
                        setRatingEdit('');
                      }}
                      className="pill"
                      style={{ padding: '4px 9px', fontSize: '0.72rem' }}
                    >
                      Batal
                    </button>
                  </div>
                ) : (
                  <div style={{ display: 'flex', gap: 6, marginTop: 6, flexWrap: 'wrap' }}>
                    <button
                      type="button"
                      onClick={() => {
                        setEditId(m.id);
                        setRatingEdit(String(m.rating));
                      }}
                      className="pill"
                      style={{ padding: '4px 10px', fontSize: '0.72rem' }}
                    >
                      Edit Rating
                    </button>
                    <button
                      type="button"
                      onClick={() => handleHapus(m.id)}
                      className="pill pill-danger"
                      style={{ padding: '4px 10px', fontSize: '0.72rem' }}
                    >
                      Hapus
                    </button>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
