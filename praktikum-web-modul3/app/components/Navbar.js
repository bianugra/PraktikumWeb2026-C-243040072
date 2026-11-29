'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useState } from 'react';
import ThemeToggleButton from './ThemeToggle';

const NAV_ITEMS = [
  { href: '/',          label: 'Home',      icon: 'home'  },
  { href: '/watchlist', label: 'Watchlist', icon: 'star'  },
  { href: '/category',  label: 'Category',  icon: 'grid'  },
  { href: '/setting',   label: 'Setting',   icon: 'gear'  },
];

function Icon({ t }) {
  const s = { width:16, height:16, viewBox:'0 0 24 24', fill:'none', stroke:'currentColor', strokeWidth:'2.2', strokeLinecap:'round', strokeLinejoin:'round' };
  if (t==='home') return <svg {...s}><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 001 1h4v-6h4v6h4a1 1 0 001-1V9.5"/></svg>;
  if (t==='star') return <svg {...s}><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>;
  if (t==='grid') return <svg {...s}><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>;
  return <svg {...s}><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9c.26.604.852.997 1.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/></svg>;
}

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [q, setQ] = useState('');

  const submit = (e) => {
    e.preventDefault();
    router.push(q.trim() ? `/?q=${encodeURIComponent(q.trim())}` : '/');
  };

  return (
    <header className="navbar-wrap">
      <nav className="navbar-inner glass-strong" aria-label="Primary Navigation">
        <Link href="/" className="brand">
          <span className="brand-orb">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="#fff"><polygon points="7 5 20 12 7 19 7 5"/></svg>
          </span>
          CineGlass
        </Link>

        <div className="nav-links">
          {NAV_ITEMS.map(({ href, label, icon }) => {
            const active = href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`);
            return (
              <Link key={href} href={href} className={`nav-link${active ? ' nav-link-active' : ''}`}>
                <Icon t={icon} />{label}
              </Link>
            );
          })}
        </div>

        <div className="nav-right">
          <form onSubmit={submit} className="search-wrap" role="search">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="2.2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
            <input
              type="search"
              value={q}
              onChange={e => setQ(e.target.value)}
              placeholder="Search Movie..."
              className="search-input"
              aria-label="Search Movie"
            />
          </form>
          <ThemeToggleButton />
          <Link href="/setting" className="avatar" title="Profile">BN</Link>
        </div>
      </nav>
    </header>
  );
}
