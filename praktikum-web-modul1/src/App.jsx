// src/App.jsx
import React from "react";
import KartuProyek from "./KartuProyek";

function App() {
  // Data proyek. Ganti isinya dengan proyek milikmu sendiri.
  const daftarProyek = [
    {
      id: 1,
      judul: "NOPAT",
      deskripsi:
        "Aplikasi untuk melakukan kegiatan menonton bersama di SMKN 4 Bandung.",
      teknologi: ["Figma", "Adobe Illustrator", "Adobe Photoshop"],
      linkGithub: "https://github.cx",
    },
    {
      id: 2,
      judul: "Showcase Portofolio Mini",
      deskripsi:
        "Menampilkan hasil pekerjaan yang sudah dikerjakan.",
      teknologi: ["React", "Vite", "CSS"],
      linkGithub: "https://github.com/bianugra/PraktekWeb2026-C-243040072",
    },
    {
      id: 3,
      judul: "Aplikasi Catatan Harian",
      deskripsi:
        "Catat kegiatan harian, tandai yang sudah selesai, dan hapus catatan yang tidak diperlukan.",
      teknologi: ["JavaScript", "React", "HTML"],
      linkGithub: "https://github.com/username/catatan-harian",
    },
    {
      id: 4,
      judul: "Dashboard Data Mahasiswa",
      deskripsi:
        "Halaman ringkasan data mahasiswa per angkatan dengan tabel yang mudah dibaca.",
      teknologi: ["PostgreSQL", "Node.js", "React"],
      linkGithub: "https://github.com/username/dashboard-mahasiswa",
    },
  ];

  return (
    <div
      style={{
        maxWidth: "960px",
        margin: "0 auto",
        padding: "40px 24px",
        fontFamily: "Arial, sans-serif",
        backgroundColor: "#F4F6F8",
        minHeight: "100vh",
        boxSizing: "border-box",
      }}
    >
      <header style={{ marginBottom: "32px" }}>
        <h1 style={{ color: "#1B365D", margin: "0 0 8px 0" }}>
          Showcase Portofolio Mini
        </h1>
        <p style={{ color: "#555", margin: 0, fontSize: "15px" }}>
          Kumpulan proyek yang pernah saya kerjakan selama kuliah.
        </p>
      </header>

      {/* Grid responsif: kolom menyesuaikan lebar layar */}
      <main
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "20px",
        }}
      >
        {daftarProyek.map((proyek) => (
          <KartuProyek
            key={proyek.id}
            judul={proyek.judul}
            deskripsi={proyek.deskripsi}
            teknologi={proyek.teknologi}
            linkGithub={proyek.linkGithub}
          />
        ))}
      </main>
    </div>
  );
}

export default App;
