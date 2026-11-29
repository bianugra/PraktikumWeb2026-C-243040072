import Link from 'next/link';
import WLButton from './WatchlistButton';

export default function MovieCard({ movie }) {
  return (
    <article className="movie-card glass">
      <div className="poster-wrap">
        <Link href={`/movies/${movie.id}`} style={{ display: 'block', width: '100%', height: '100%' }}>
          <img
            src={movie.poster}
            alt={movie.title}
            className="poster-img"
            loading="lazy"
          />
        </Link>

        <span className="rating-badge">
          <span className="rating-star">★</span>
          {movie.rating.toFixed(1)}
        </span>

        <WLButton movieId={movie.id} compact />

        <span className="quality-badge">{movie.quality}</span>
      </div>

      <Link href={`/movies/${movie.id}`} className="card-body">
        <div className="card-title">{movie.title}</div>
        <div className="card-meta">
          <span className="card-cat">{movie.category}</span>
          <span style={{ fontSize: '0.76rem' }}>{movie.year}</span>
        </div>
      </Link>
    </article>
  );
}
