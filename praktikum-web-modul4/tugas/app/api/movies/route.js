import { NextResponse } from 'next/server';
import { getDefaultPoster, getSemuaFilm } from '@/lib/movieStore';

// GET /api/movies, /api/movies?q=dune, /api/movies?category=anime, /api/movies?watchlist=true
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const q = (searchParams.get('q') || '').trim().toLowerCase();
  const category = (searchParams.get('category') || '').trim().toLowerCase();
  const watchlistOnly = searchParams.get('watchlist') === 'true';

  let hasil = getSemuaFilm();

  if (q) {
    hasil = hasil.filter(
      (m) =>
        m.title.toLowerCase().includes(q) ||
        (m.director && m.director.toLowerCase().includes(q))
    );
  }

  if (category && category !== 'all') {
    hasil = hasil.filter((m) => m.category.toLowerCase() === category);
  }

  if (watchlistOnly) {
    hasil = hasil.filter((m) => m.watchlist);
  }

  return NextResponse.json({ total: hasil.length, data: hasil }, { status: 200 });
}

// POST /api/movies untuk menambah film baru
export async function POST(request) {
  try {
    const body = await request.json();
    const title = (body.title || '').trim();
    const category = (body.category || 'drama').trim().toLowerCase();
    const director = (body.director || 'Unknown Director').trim();
    const year = Number(body.year) || new Date().getFullYear();
    const rating = Number(body.rating);
    const quality = (body.quality || '1080p').trim();
    const duration = (body.duration || '2h 0m').trim();
    const poster = (body.poster || '').trim() || getDefaultPoster();
    const synopsis =
      (body.synopsis || '').trim() ||
      `Film ${title} (${year}) — ditambahkan ke katalog NOPAT.`;

    if (!title || Number.isNaN(rating) || rating <= 0 || rating > 10) {
      return NextResponse.json(
        { pesan: 'Judul film dan rating (0.1 - 10) wajib diisi dengan benar.' },
        { status: 400 }
      );
    }

    const daftarFilm = getSemuaFilm();
    const idBaru =
      daftarFilm.length > 0 ? Math.max(...daftarFilm.map((m) => m.id)) + 1 : 1;

    const filmBaru = {
      id: idBaru,
      title,
      year,
      duration,
      rating: Number(rating.toFixed(1)),
      category,
      director,
      quality,
      watchlist: Boolean(body.watchlist),
      poster,
      synopsis,
    };

    daftarFilm.push(filmBaru);

    return NextResponse.json(
      { pesan: 'Film berhasil ditambahkan ke katalog.', data: filmBaru },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ pesan: 'Format JSON tidak valid.' }, { status: 400 });
  }
}
