import { Suspense } from 'react';
import './globals.css';
import Navbar from './components/Navbar';

export const metadata = {
  title: 'NOPAT — Movie & Anime Catalog (Modul 4)',
  description:
    'Tugas Terstruktur Modul 4: Katalog Film Liquid Glass dengan Route Handlers API & Data Fetching.',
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
                <strong style={{ color: 'var(--text-primary)' }}>NOPAT</strong> — Praktikum Web 2026
                &middot; Modul 4 &middot; NIM 243040072
              </div>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', fontSize: '0.8rem' }}>
                <span>Server Component</span>
                <span>&middot;</span>
                <span>Route Handlers (/api/movies)</span>
                <span>&middot;</span>
                <span>loading.js &amp; error.js</span>
                <span>&middot;</span>
                <span>Liquid Glass UI</span>
              </div>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
