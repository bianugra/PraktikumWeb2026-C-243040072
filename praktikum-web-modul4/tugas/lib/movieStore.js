import { CATEGORIES, MOVIES } from './moviesData';

export { CATEGORIES };

const DEFAULT_POSTER =
  'https://m.media-amazon.com/images/M/MV5BNzQzOTk3OTAtNDQ0Zi00ZTVkLWI0MTEtMDllZjNkYzNjNTc4L2ltYWdlXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_SX500.jpg';

const dataAwal = MOVIES.map((m, idx) => ({
  id: idx + 1,
  slug: m.id,
  title: m.title,
  year: m.year,
  duration: m.duration,
  rating: m.rating,
  category: m.category,
  director: m.director,
  cast: m.cast || ['—'],
  tagline: m.tagline || `${m.director} · ${m.year}`,
  quality: m.quality || '1080p',
  watchlist: Boolean(m.featured),
  poster: m.poster || DEFAULT_POSTER,
  synopsis: m.synopsis || `Film ${m.title} (${m.year}) di katalog NOPAT.`,
}));

if (!globalThis.movieCatalogStore || globalThis.movieCatalogStore.length <= 10) {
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
