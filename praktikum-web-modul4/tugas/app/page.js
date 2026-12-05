import { Suspense } from 'react';
import HomeCatalogClient from './components/HomeCatalogClient';

export default function HomePage() {
  return (
    <Suspense fallback={<div style={{ padding: 24 }}>Memuat katalog...</div>}>
      <HomeCatalogClient />
    </Suspense>
  );
}
