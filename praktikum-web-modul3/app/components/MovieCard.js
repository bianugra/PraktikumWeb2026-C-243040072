import Link from 'next/link';
import WatchlistButton from './WatchlistButton';

export default function MovieCard({ movie }) {
  return (
    <article className="movie-card liquid-glass">
      <div className="movie-poster-wrap">
        <Link href={`/movies/${movie.id}`} style={{ display: 'block', width: '100%', height: '100%' }}>
          <img
            src={movie.poster}
            alt={movie.title}
            className="movie-poster-img"
            loading="lazy"
          />
        </Link>

        <span className="movie-rating-pill">
          <span>★</span>
          <span>{movie.rating.toFixed(1)}</span>
        </span>

        <WatchlistButton movieId={movie.id} compact />

        <span className="movie-quality-pill">{movie.quality}</span>
      </div>

      <Link href={`/movies/${movie.id}`} className="movie-card-body">
        <h3 className="movie-card-title">{movie.title}</h3>
        <div className="movie-card-meta">
          <span style={{ textTransform: 'capitalize' }}>{movie.category}</span>
          <span>
            {movie.year} • {movie.duration}
          </span>
        </div>
      </Link>
    </article>
  );
}
