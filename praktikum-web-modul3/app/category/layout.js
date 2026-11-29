import { Suspense } from 'react';
import CategoryTabs from './CategoryTabs';

export const metadata = {
  title: 'Categories — CineGlass',
  description: 'Jelajahi film dan anime berdasarkan genre di CineGlass.',
};

export default function CategoryLayout({ children }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
      <section
        className="liquid-glass-strong"
        style={{
          borderRadius: '28px',
          padding: '26px 30px',
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
        }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: '12px' }}>
          <div>
            <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--accent-orange)', letterSpacing: '0.08em' }}>
              NESTED LAYOUT • GENRE DIRECTORY
            </span>
            <h1 style={{ fontSize: '2rem', fontWeight: 800, letterSpacing: '-0.02em', marginTop: '4px' }}>
              Browse by Category
            </h1>
          </div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', maxWidth: '420px' }}>
            Pilih kategori untuk memfilter koleksi. Header Liquid Glass ini tetap persisten melalui Nested Layout.
          </p>
        </div>

        <Suspense fallback={<div style={{ height: '42px' }} />}>
          <CategoryTabs />
        </Suspense>
      </section>

      {children}
    </div>
  );
}
