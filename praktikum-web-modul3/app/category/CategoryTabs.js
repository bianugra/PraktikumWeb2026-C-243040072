'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { CATEGORIES } from '../data/movies';

export default function CategoryTabs() {
  const pathname = usePathname();

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
      {CATEGORIES.map((cat) => {
        const href = cat.slug === 'all' ? '/category' : `/category/${cat.slug}`;
        const isActive = pathname === href;
        return (
          <Link
            key={cat.slug}
            href={href}
            className={`liquid-pill ${isActive ? 'liquid-pill-active' : ''}`}
            style={{
              padding: '9px 18px',
              fontSize: '0.88rem',
              fontWeight: 700,
              color: isActive ? '#ffffff' : 'var(--text-secondary)',
            }}
          >
            {cat.label}
          </Link>
        );
      })}
    </div>
  );
}
