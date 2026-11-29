'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { CATEGORIES } from '../data/movies';

export default function CategoryTabs() {
  const pathname = usePathname();
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
      {CATEGORIES.map(c => {
        const href = c.slug === 'all' ? '/category' : `/category/${c.slug}`;
        const active = pathname === href;
        return (
          <Link key={c.slug} href={href}
            className={`pill${active ? ' pill-active' : ''}`}
            style={{ padding: '8px 17px', fontSize: '0.86rem', fontWeight: 700, color: active ? '#fff' : 'var(--text-secondary)' }}>
            {c.label}
          </Link>
        );
      })}
    </div>
  );
}
