# CineGlass — Movie & Anime Catalog (Next.js 16)

Tugas Terstruktur Praktikum Web 2026 (Modul 3) — Katalog Film & Anime versi Web Desktop dengan desain **Liquid Glass** (visionOS / Apple TV+ aesthetic) yang dipadukan dengan struktur & aksen warna dari referensi aplikasi film (*Welcome Back!*, *What's New?*, *Popular Movie*, *Watchlist*, *Category*, *Setting*).

## Checklist Rubrik Penilaian
- **Next.js 16 App Router** (`next@16.4.6`, JavaScript)
- **Root Layout + Active Link (`usePathname`)**: `app/layout.js` + `app/components/Navbar.js` (`'use client'`)
- **Minimal 3 Halaman Statis**:
  1. `/` (`app/page.js`) — Home (Welcome Back!, What's New?, Popular Movie, Search & Filter)
  2. `/watchlist` (`app/watchlist/page.js`) — Watchlist personal tersimpan di `localStorage`
  3. `/category` (`app/category/page.js`) — Direktori kategori film & anime
  4. `/setting` (`app/setting/page.js`) — Pengaturan langganan & preferensi Liquid Glass
- **1 Nested Layout**: `app/category/layout.js` dengan `app/category/CategoryTabs.js` (`usePathname`) yang membungkus `/category` dan `/category/[slug]`
- **1 Dynamic Route `[id]/page.js` (`await params`)**: `app/movies/[id]/page.js` + `generateStaticParams` + `generateMetadata`
- **`not-found.js`**: `app/not-found.js` dan `app/movies/[id]/not-found.js`
- **Client Components (`'use client'`)**: `Navbar.js`, `HomeCatalogClient.js`, `WatchlistButton.js`, `WatchlistClient.js`, `CategoryTabs.js`, `SettingsClient.js`

## Menjalankan Secara Lokal
```bash
npm install
npm run dev
```
Buka `http://localhost:3000`.
