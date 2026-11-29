import { notFound } from 'next/navigation';
import { CATEGORIES, getMoviesByCategory } from '../../data/movies';
import MovieCard from '../../components/MovieCard';

export async function generateStaticParams() {
  return CATEGORIES.filter((c) => c.slug !== 'all').map((c) => ({ slug: c.slug }));
}

export default async function CategorySlugPage({ params }) {
  const { slug } = await params;
  const category = CATEGORIES.find((c) => c.slug === slug && c.slug !== 'all');

  if (!category) {
    notFound();
  }

  const movies = getMoviesByCategory(slug);

  return (
    <section style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
      <div className="section-header" style={{ marginBottom: 0 }}>
        <div>
          <h2 className="section-title">
            <span className="section-underline">{category.label} ({movies.length})</span>
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginTop: '6px' }}>
            {category.description}
          </p>
        </div>
      </div>

      <div className="movie-grid">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </section>
  );
}
