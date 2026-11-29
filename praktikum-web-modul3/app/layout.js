import { Suspense } from 'react';
import './globals.css';
import Navbar from './components/Navbar';

export const metadata = {
  title: 'CineGlass — Liquid Glass Movie & Anime Catalog',
  description:
    'Web catalog film & anime dengan desain Liquid Glass modern, dibangun menggunakan Next.js 16 App Router.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>
        <div className="ambient-backdrop" aria-hidden="true">
          <div className="ambient-waves" />
        </div>

        <div className="app-shell">
          <Suspense fallback={<div style={{ height: '74px' }} />}>
            <Navbar />
          </Suspense>

          <main className="page-container">{children}</main>

          <footer className="glass-footer">
            <div className="glass-footer-inner liquid-glass">
              <div>
                <strong style={{ color: '#fff' }}>CineGlass</strong> — Praktikum Web 2026 (Modul 3 • Next.js 16)
              </div>
              <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                <span>Root Layout + Active Link</span>
                <span>•</span>
                <span>Nested Layout</span>
                <span>•</span>
                <span>Dynamic Route [id]</span>
              </div>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
