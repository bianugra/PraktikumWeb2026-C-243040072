export const CATEGORIES = [
  { slug: 'all', label: 'All' },
  { slug: 'anime', label: 'Anime' },
  { slug: 'drama', label: 'Drama' },
  { slug: 'sci-fi', label: 'Sci-Fi' },
  { slug: 'thriller', label: 'Thriller' },
  { slug: 'action', label: 'Action' },
];

const DEFAULT_POSTER =
  'https://m.media-amazon.com/images/M/MV5BNzQzOTk3OTAtNDQ0Zi00ZTVkLWI0MTEtMDllZjNkYzNjNTc4L2ltYWdlXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_SX500.jpg';

const dataAwal = [
  {
    id: 1,
    title: 'Fight Club',
    year: 1999,
    duration: '2h 19m',
    rating: 8.8,
    category: 'thriller',
    director: 'David Fincher',
    quality: '4K HDR',
    watchlist: true,
    poster:
      'https://m.media-amazon.com/images/M/MV5BOTgyOGQ1NDItNGU3Ny00MjU3LTg2YWEtNmEyYjBiMjI1Y2M5XkEyXkFqcGc@._V1_SX500.jpg',
    synopsis:
      'Seorang pekerja kantoran yang mengalami insomnia bertemu pembuat sabun karismatik dan membentuk klub pertarungan bawah tanah.',
  },
  {
    id: 2,
    title: 'Whiplash',
    year: 2014,
    duration: '1h 46m',
    rating: 8.5,
    category: 'drama',
    director: 'Damien Chazelle',
    quality: '4K DV',
    watchlist: false,
    poster:
      'https://m.media-amazon.com/images/M/MV5BMDFjOWFkYzktYzhhMC00NmYyLTkwY2EtYjViMDhmNzg0OGFkXkEyXkFqcGc@._V1_SX500.jpg',
    synopsis:
      'Drummer jazz muda berbakat menghadapi pelatih konservatori yang sangat keras demi mengejar kesempurnaan musik.',
  },
  {
    id: 3,
    title: 'Dune: Part Two',
    year: 2024,
    duration: '2h 46m',
    rating: 8.6,
    category: 'sci-fi',
    director: 'Denis Villeneuve',
    quality: 'IMAX 4K',
    watchlist: true,
    poster:
      'https://m.media-amazon.com/images/M/MV5BNTc0YmQxMjEtODI5MC00NjFiLTlkMWUtOGQ5NjFmYWUyZGViXkEyXkFqcGc@._V1_SX500.jpg',
    synopsis:
      'Paul Atreides bersatu dengan bangsa Fremen di gurun Arrakis untuk membalas kehancuran keluarganya.',
  },
  {
    id: 4,
    title: 'Your Name.',
    year: 2016,
    duration: '1h 46m',
    rating: 8.4,
    category: 'anime',
    director: 'Makoto Shinkai',
    quality: '4K HDR',
    watchlist: false,
    poster:
      'https://m.media-amazon.com/images/M/MV5BMTIyNzFjNzItZmQ1MC00NzhjLThmMzYtZjRhN2Y3MmM2OGQyXkEyXkFqcGc@._V1_SX500.jpg',
    synopsis:
      'Dua remaja yang belum pernah bertemu tiba-tiba saling bertukar tubuh secara misterius melalui mimpi.',
  },
  {
    id: 5,
    title: 'Spirited Away',
    year: 2001,
    duration: '2h 5m',
    rating: 8.6,
    category: 'anime',
    director: 'Hayao Miyazaki',
    quality: '1080p',
    watchlist: false,
    poster:
      'https://m.media-amazon.com/images/M/MV5BNTEyNmEwOWUtYzkyOC00ZTQ4LTllZmUtMjk0Y2YwOGUzYjRiXkEyXkFqcGc@._V1_SX500.jpg',
    synopsis:
      'Chihiro tersesat di dunia roh dan harus bekerja di pemandian milik penyihir Yubaba untuk menyelamatkan orang tuanya.',
  },
  {
    id: 6,
    title: 'The Dark Knight',
    year: 2008,
    duration: '2h 32m',
    rating: 9.0,
    category: 'action',
    director: 'Christopher Nolan',
    quality: 'IMAX 4K',
    watchlist: true,
    poster:
      'https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_SX500.jpg',
    synopsis:
      'Batman menghadapi ancaman kekacauan terbesar di Gotham City yang didalangi oleh Joker.',
  },
];

if (!globalThis.movieCatalogStore) {
  globalThis.movieCatalogStore = [...dataAwal];
}

export function getSemuaFilm() {
  return globalThis.movieCatalogStore;
}

export function setSemuaFilm(daftarBaru) {
  globalThis.movieCatalogStore = daftarBaru;
}

export function getDefaultPoster() {
  return DEFAULT_POSTER;
}
