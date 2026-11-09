// src/App.jsx - Catatan Keuangan Mini
import { useState, useEffect } from "react";
import "./App.css";
import Kartu from "./Kartu";
import FormTransaksi from "./FormTransaksi";
import ItemTransaksi from "./ItemTransaksi";

const KUNCI = "catatan-keuangan";

function App() {
  // State utama: dibaca dari localStorage saat pertama tampil
  const [daftarTransaksi, setDaftarTransaksi] = useState(() => {
    try {
      const data = localStorage.getItem(KUNCI);
      return data ? JSON.parse(data) : [];
    } catch {
      return []; // jika isi localStorage rusak
    }
  });

  // useEffect: simpan ke localStorage setiap kali daftarTransaksi berubah
  useEffect(() => {
    localStorage.setItem(KUNCI, JSON.stringify(daftarTransaksi));
  }, [daftarTransaksi]);

  // Menambah: buat array BARU (spread)
  const tambahTransaksi = (data) => {
    const baru = { id: Date.now(), ...data };
    setDaftarTransaksi([...daftarTransaksi, baru]);
  };

  // Menghapus: ambil semua kecuali yang id-nya sama
  const hapusTransaksi = (id) => {
    setDaftarTransaksi(daftarTransaksi.filter((t) => t.id !== id));
  };

  // Nilai turunan: dihitung dari state, TIDAK disimpan sebagai state baru
  const totalPemasukan = daftarTransaksi
    .filter((t) => t.jenis === "pemasukan")
    .reduce((jumlah, t) => jumlah + t.nominal, 0);
  const totalPengeluaran = daftarTransaksi
    .filter((t) => t.jenis === "pengeluaran")
    .reduce((jumlah, t) => jumlah + t.nominal, 0);
  const saldo = totalPemasukan - totalPengeluaran;

  return (
    <div className="wadah">
      <h1 className="judul">Catatan Keuangan Mini</h1>
      <p className="subjudul">Laboratorium Informatika - Modul 2: Tugas 3</p>

      <Kartu judul="Total Saldo">
        <p className={saldo >= 0 ? "saldo hijau" : "saldo merah"}>
          {saldo < 0 ? "-" : ""}Rp {Math.abs(saldo).toLocaleString("id-ID")}
        </p>
        <p className="ringkasan">
          Pemasukan:{" "}
          <span className="hijau">
            Rp {totalPemasukan.toLocaleString("id-ID")}
          </span>
          {" | "}
          Pengeluaran:{" "}
          <span className="merah">
            Rp {totalPengeluaran.toLocaleString("id-ID")}
          </span>
        </p>
      </Kartu>

      <Kartu judul="Tambah Transaksi">
        <FormTransaksi onTambah={tambahTransaksi} />
      </Kartu>

      <Kartu judul="Daftar Transaksi">
        {daftarTransaksi.length === 0 ? (
          <p className="kosong">
            Belum ada transaksi. Yuk catat transaksi pertamamu!
          </p>
        ) : (
          <ul className="daftar">
            {daftarTransaksi.map((t) => (
              <ItemTransaksi
                key={t.id}
                transaksi={t}
                onHapus={hapusTransaksi}
              />
            ))}
          </ul>
        )}
      </Kartu>
    </div>
  );
}

export default App;
