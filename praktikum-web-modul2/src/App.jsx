//src/App.jsx
import { useState, useEffect } from "react";
import "./App.css";
import Kartu from "./Kartu";
import Penghitung from "./Penghitung";
import FormTugas from "./FormTugas";
import ItemTugas from "./ItemTugas";

function App() {
  // 1. State utama: coba ambil dari localStorage, jika kosong pakai data contoh
  const [daftarTugas, setDaftarTugas] = useState(() => {
    const dataTersimpan = localStorage.getItem("daftar-tugas");
    if (dataTersimpan) {
      return JSON.parse(dataTersimpan); // ubah teks JSON kembali menjadi array
    }
    return [
      { id: 1, judul: "Install Node.js dan Vite", selesai: true },
      { id: 2, judul: "Pelajari useState", selesai: false },
    ];
  });

  // TUGAS 1: state filter ("semua" | "belum" | "selesai")
  const [filter, setFilter] = useState("semua");

  // FITUR TAMBAHAN: state tema ("gelap" | "terang")
  const [tema, setTema] = useState(() => {
    const temaTersimpan = localStorage.getItem("tema");
    if (temaTersimpan) return temaTersimpan;
    return window.matchMedia("(prefers-color-scheme: light)").matches
      ? "terang"
      : "gelap";
  });

  // Efek A: dijalankan SEKALI saat App pertama kali tampil
  useEffect(() => {
    console.log("Aplikasi Daftar Tugas siap digunakan!");
  }, []);

  // Efek B: perbarui judul tab peramban setiap daftarTugas berubah
  useEffect(() => {
    const sisa = daftarTugas.filter((tugas) => !tugas.selesai).length;
    document.title = `(${sisa}) Tugas Belum Selesai`;
  }, [daftarTugas]);

  // Efek C: simpan daftarTugas ke localStorage setiap kali berubah
  useEffect(() => {
    localStorage.setItem("daftar-tugas", JSON.stringify(daftarTugas));
  }, [daftarTugas]);

  // Efek D: terapkan tema ke halaman dan simpan pilihannya
  useEffect(() => {
    document.documentElement.setAttribute("data-tema", tema);
    localStorage.setItem("tema", tema);
  }, [tema]);

  // 2. Menambah tugas: buat array BARU berisi tugas lama + tugas baru
  const tambahTugas = (judul) => {
    const tugasBaru = { id: Date.now(), judul: judul, selesai: false };
    setDaftarTugas([...daftarTugas, tugasBaru]);
  };

  // 3. Mengubah status selesai: salin tugas yang dicentang, biarkan yang lain
  const ubahStatus = (id) => {
    const daftarBaru = daftarTugas.map((tugas) => {
      if (tugas.id === id) {
        return { ...tugas, selesai: !tugas.selesai }; // salinan dengan status dibalik
      }
      return tugas; // tugas lain tidak berubah
    });
    setDaftarTugas(daftarBaru);
  };

  // 4. Menghapus tugas: ambil semua tugas KECUALI yang id-nya sama
  const hapusTugas = (id) => {
    setDaftarTugas(daftarTugas.filter((tugas) => tugas.id !== id));
  };

  // TUGAS 2: hapus semua tugas yang berstatus selesai
  const hapusSelesai = () => {
    setDaftarTugas(daftarTugas.filter((tugas) => !tugas.selesai));
  };

  // 5. Nilai turunan: dihitung dari state, tidak perlu state baru
  const jumlahSelesai = daftarTugas.filter((tugas) => tugas.selesai).length;

  // TUGAS 1: .filter() dijalankan SEBELUM .map()
  const tugasTampil = daftarTugas.filter((tugas) => {
    if (filter === "belum") return !tugas.selesai;
    if (filter === "selesai") return tugas.selesai;
    return true; // "semua"
  });

  const pilihanFilter = [
    { nilai: "semua", label: "Semua" },
    { nilai: "belum", label: "Belum Selesai" },
    { nilai: "selesai", label: "Selesai" },
  ];

  return (
    <div className="wadah">
      <div className="kepala">
        <div>
          <h1 className="judul">Daftar Tugas Praktikum</h1>
          <p className="subjudul">
            Laboratorium Informatika - Modul 2: React Lanjutan
          </p>
        </div>

        {/* Tombol ganti tema: className dinamis menandai pilihan yang aktif */}
        <div className="segmen">
          <button
            className={tema === "terang" ? "segmen-item aktif" : "segmen-item"}
            onClick={() => setTema("terang")}
          >
            Terang
          </button>
          <button
            className={tema === "gelap" ? "segmen-item aktif" : "segmen-item"}
            onClick={() => setTema("gelap")}
          >
            Gelap
          </button>
        </div>
      </div>

      <Penghitung />
      <Kartu judul="Tambah Tugas Baru">
        <FormTugas onTambah={tambahTugas} />
      </Kartu>
      <Kartu judul="Daftar Tugas">
        <p className="ringkasan">
          {jumlahSelesai} dari {daftarTugas.length} tugas selesai
        </p>

        {/* TUGAS 1: tombol filter, tombol aktif memakai className dinamis */}
        <div className="baris baris-filter">
          {pilihanFilter.map((p) => (
            <button
              key={p.nilai}
              className={
                filter === p.nilai
                  ? "tombol tombol-kecil tombol-filter aktif"
                  : "tombol tombol-kecil tombol-filter"
              }
              onClick={() => setFilter(p.nilai)}
            >
              {p.label}
            </button>
          ))}
        </div>

        {/* Conditional rendering dengan ternary: tampilkan pesan jika kosong */}
        {daftarTugas.length === 0 ? (
          <p className="kosong">
            Belum ada tugas. Yuk tambahkan tugas pertamamu!
          </p>
        ) : tugasTampil.length === 0 ? (
          <p className="kosong">Tidak ada tugas pada filter ini.</p>
        ) : (
          <ul className="daftar">
            {tugasTampil.map((tugas) => (
              <ItemTugas
                key={tugas.id}
                tugas={tugas}
                onUbahStatus={ubahStatus}
                onHapus={hapusTugas}
              />
            ))}
          </ul>
        )}

        {/* TUGAS 2: hanya muncul jika ada minimal satu tugas selesai (&&) */}
        {jumlahSelesai > 0 && (
          <button
            className="tombol tombol-merah tombol-kecil tombol-hapus-selesai"
            onClick={hapusSelesai}
          >
            Hapus Semua yang Selesai ({jumlahSelesai})
          </button>
        )}
      </Kartu>
    </div>
  );
}
export default App;