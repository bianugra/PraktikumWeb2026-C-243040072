import { NextResponse } from 'next/server';
import { getSemuaFilm, setSemuaFilm } from '@/lib/movieStore';

// GET /api/movies/:id
export async function GET(_request, { params }) {
  const { id } = await params;
  const film = getSemuaFilm().find((m) => m.id === Number(id));

  if (!film) {
    return NextResponse.json(
      { pesan: `Film dengan ID ${id} tidak ditemukan.` },
      { status: 404 }
    );
  }

  return NextResponse.json({ data: film }, { status: 200 });
}

// PATCH /api/movies/:id
export async function PATCH(request, { params }) {
  const { id } = await params;
  const film = getSemuaFilm().find((m) => m.id === Number(id));

  if (!film) {
    return NextResponse.json(
      { pesan: `Film dengan ID ${id} tidak ditemukan.` },
      { status: 404 }
    );
  }

  try {
    const body = await request.json();

    if (typeof body.watchlist === 'boolean') {
      film.watchlist = body.watchlist;
    }

    if (body.rating !== undefined) {
      const r = Number(body.rating);
      if (Number.isNaN(r) || r <= 0 || r > 10) {
        return NextResponse.json(
          { pesan: 'Rating harus berupa angka antara 0.1 hingga 10.' },
          { status: 400 }
        );
      }
      film.rating = Number(r.toFixed(1));
    }

    if (typeof body.title === 'string' && body.title.trim()) {
      film.title = body.title.trim();
    }

    return NextResponse.json(
      { pesan: 'Data film berhasil diperbarui.', data: film },
      { status: 200 }
    );
  } catch {
    return NextResponse.json({ pesan: 'Format JSON tidak valid.' }, { status: 400 });
  }
}

// DELETE /api/movies/:id
export async function DELETE(_request, { params }) {
  const { id } = await params;
  const daftarFilm = getSemuaFilm();
  const ada = daftarFilm.some((m) => m.id === Number(id));

  if (!ada) {
    return NextResponse.json(
      { pesan: `Film dengan ID ${id} tidak ditemukan.` },
      { status: 404 }
    );
  }

  setSemuaFilm(daftarFilm.filter((m) => m.id !== Number(id)));
  return NextResponse.json(
    { pesan: `Film dengan ID ${id} berhasil dihapus.` },
    { status: 200 }
  );
}
