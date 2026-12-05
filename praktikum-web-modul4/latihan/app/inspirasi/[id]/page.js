import Link from 'next/link';
import { notFound } from 'next/navigation';

export default async function DetailResepPage({ params }) {
  const { id } = await params;

  const res = await fetch(`https://dummyjson.com/recipes/${id}`, {
    cache: 'no-store',
  });

  if (res.status === 404) {
    notFound();
  }

  if (!res.ok) {
    throw new Error('Gagal mengambil detail resep dari API publik DummyJSON.');
  }

  const resep = await res.json();

  if (!resep || !resep.id) {
    notFound();
  }

  return (
    <section className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <span className="text-xs font-bold uppercase tracking-wide text-stone-500">
            {resep.cuisine} &bull; {resep.difficulty}
          </span>
          <h1 className="mt-1 text-2xl font-bold text-stone-900">{resep.name}</h1>
        </div>
        <Link
          href="/inspirasi"
          className="text-sm font-semibold underline text-stone-800 hover:text-stone-950"
        >
          &larr; Kembali ke Inspirasi Resep
        </Link>
      </div>

      <div className="rounded-xl border border-stone-200 bg-white p-6 shadow-sm space-y-5">
        <div className="flex flex-wrap gap-4 text-xs font-semibold text-stone-600">
          <span>Persiapan: {resep.prepTimeMinutes} menit</span>
          <span>Memasak: {resep.cookTimeMinutes} menit</span>
          <span>Porsi: {resep.servings}</span>
          <span>Rating: {resep.rating}</span>
        </div>

        <div>
          <h2 className="text-base font-bold text-stone-900">Daftar Bahan (Ingredients)</h2>
          <ul className="mt-2 list-disc list-inside space-y-1 text-sm text-stone-700">
            {resep.ingredients?.map((bahan, idx) => (
              <li key={idx}>{bahan}</li>
            ))}
          </ul>
        </div>

        {resep.instructions && resep.instructions.length > 0 && (
          <div>
            <h2 className="text-base font-bold text-stone-900">Langkah Pembuatan</h2>
            <ol className="mt-2 list-decimal list-inside space-y-1.5 text-sm text-stone-700">
              {resep.instructions.map((langkah, idx) => (
                <li key={idx}>{langkah}</li>
              ))}
            </ol>
          </div>
        )}
      </div>
    </section>
  );
}
