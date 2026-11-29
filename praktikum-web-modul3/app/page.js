import { Suspense } from 'react';
import { MOVIES } from './data/movies';
import HomeCatalogClient from './components/HomeCatalogClient';

export default function HomePage() {
  return (
    <Suspense fallback={<div className="liquid-glass" style={{ borderRadius: '28px', padding: '32px' }}>Loading CineGlass...</div>}>
      <HomeCatalogClient movies={MOVIES} />
    </Suspense>
  );
}
