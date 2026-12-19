# Product Requirements Document (PRD) — Papan Kanban Tugas Mandiri

## 1. Tujuan Produk
Membangun aplikasi manajemen tugas praktikum berbasis React untuk mencatat tugas berprioritas, memfilter status pengerjaan, mencari tugas berdasarkan kata kunci, dan menyimpan data secara otomatis di browser (`localStorage`).

## 2. Pembagian Modul Fitur (Iteratif)

### Iterasi 1: `src/components/TaskForm.jsx` (Fondasi Awal)
- Input teks judul tugas (`title`), wajib diisi, maksimal 60 karakter.
- Dropdown prioritas (`priority`): `"Rendah"`, `"Sedang"`, atau `"Tinggi"`.
- Tombol submit nonaktif (`disabled`) jika judul kosong atau lebih dari 60 karakter.
- Saat dikirim, memanggil prop `onAddTask(newTask)` lalu mengosongkan input.

### Iterasi 2: `src/components/TaskList.jsx` (Fitur Lanjutan)
- Menerima props: `tasks`, `onToggleTask`, dan `onDeleteTask`.
- Menyediakan 3 tombol filter lokal: `"Semua"`, `"Aktif"`, dan `"Selesai"`.
- Menampilkan badge warna prioritas (`Tinggi` merah, `Sedang` kuning, `Rendah` hijau).
- Menampilkan ringkasan jumlah tugas selesai dari total tugas.
- Menampilkan pesan informatif jika daftar tugas pada filter tersebut kosong.

### Iterasi 3: Fitur Pencarian Tugas (*Search Bar*) — Tugas 1
- Menambahkan kolom input pencarian (`searchQuery`) di `src/components/TaskList.jsx`.
- Menyaring daftar tugas secara *real-time* berdasarkan kecocokan kata kunci pada `task.title` (*case-insensitive*), dikombinasikan dengan filter status (`Semua`, `Aktif`, `Selesai`).

## 3. Kontrak Struktur Data (WAJIB DIPATUHI AI & PENGEMBANG)
State array `tasks` di `src/App.jsx` menyimpan objek dengan kunci persis berikut:
```json
{
  "id": 1734230000000,
  "title": "Menyusun dokumen PRD proyek",
  "priority": "Tinggi",
  "completed": false
}
```

## 4. Kriteria Penerimaan (Acceptance Criteria)
1. Pembaruan state array wajib immutable (`[...tasks, newTask]`, `.map()`, `.filter()`).
2. Data `tasks` tersimpan otomatis di `localStorage` dengan kunci `"kanban-mandiri-tasks"`.
3. Proyek lolos `npm run build` tanpa error maupun warning.
