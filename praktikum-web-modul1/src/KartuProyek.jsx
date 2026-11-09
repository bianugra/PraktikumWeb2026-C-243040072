// src/KartuProyek.jsx
import React from "react";

// Komponen ini menerima 4 props lewat destructuring:
// judul, deskripsi, teknologi (array), linkGithub
function KartuProyek({ judul, deskripsi, teknologi, linkGithub }) {
  return (
    <article
      style={{
        backgroundColor: "#FFFFFF",
        border: "1px solid #D0D7DE",
        borderTop: "6px solid #F2B705",
        borderRadius: "8px",
        padding: "20px",
        display: "flex",
        flexDirection: "column",
        gap: "12px",
      }}
    >
      {/* 1. Judul Proyek */}
      <h3 style={{ margin: 0, color: "#1B365D", fontSize: "20px" }}>{judul}</h3>

      {/* 2. Ringkasan Deskripsi */}
      <p
        style={{ margin: 0, color: "#555", fontSize: "14px", lineHeight: 1.6 }}
      >
        {deskripsi}
      </p>

      {/* 3. Tagar Teknologi (hasil perulangan .map()) */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
        {teknologi.map((tag) => (
          <span
            key={tag}
            style={{
              backgroundColor: "#E8EEF6",
              color: "#1B365D",
              padding: "4px 10px",
              borderRadius: "20px",
              fontSize: "12px",
              fontWeight: "bold",
            }}
          >
            #{tag}
          </span>
        ))}
      </div>

      {/* 4. Tombol Tautan Repositori GitHub */}
      <a
        href={linkGithub}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          marginTop: "auto",
          alignSelf: "flex-start",
          backgroundColor: "#1B365D",
          color: "#FFFFFF",
          padding: "10px 18px",
          borderRadius: "6px",
          fontSize: "14px",
          fontWeight: "bold",
          textDecoration: "none",
        }}
      >
        Lihat di GitHub
      </a>
    </article>
  );
}

export default KartuProyek;
