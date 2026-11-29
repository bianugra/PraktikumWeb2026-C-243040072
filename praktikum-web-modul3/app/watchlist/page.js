import { MOVIES } from '../data/movies';
import WatchlistClient from './WatchlistClient';

export const metadata = {
  title: 'Watchlist — CineGlass',
  description: 'Daftar film dan anime pilihan yang disimpan di Watchlist Anda.',
};

export default function WatchlistPage() {
  return <WatchlistClient allMovies={MOVIES} />;
}
