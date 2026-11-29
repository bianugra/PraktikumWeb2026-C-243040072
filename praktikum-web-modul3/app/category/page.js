import { MOVIES } from '../data/movies';
import MovieCard from '../components/MovieCard';

export default function CategoryIndexPage() {
  return (
    <section>
      <div className="section-header">
        <h2 className="section-title">
          <span className="section-underline">All Movies ({MOVIES.length})</span>
        </h2>
      </div>
      <div className="movie-grid">
        {MOVIES.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </section>
  );
}
