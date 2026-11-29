import { Suspense } from 'react';
import './globals.css';
import Navbar from './components/Navbar';

export const metadata = {
  title: 'CineGlass — Movie & Anime Catalog',
  description: 'Katalog film & anime dengan desain Liquid Glass, dibangun dengan Next.js 16 App Router.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>
        <div className="ambient-backdrop" aria-hidden="true">
          <div className="ambient-waves" />
        </div>

        <div className="app-shell">
          <Suspense fallback={<div style={{ height: 70 }} />}>
            <Navbar />
          </Suspense>

          <main className="page-container">{children}</main>

          <footer className="footer-wrap">
            <div className="footer-inner glass">
              <div>
                <strong style={{ color: 'var(--text-primary)' }}>CineGlass</strong> — Praktikum Web 2026 · Modul 3 · NIM 243040072
              </div>
              <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', fontSize: '0.8rem' }}>
                <span>Root Layout</span><span>·</span>
                <span>Active Link</span><span>·</span>
                <span>Nested Layout</span><span>·</span>
                <span>Dynamic Route [id]</span><span>·</span>
                <span>not-found.js</span>
              </div>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
