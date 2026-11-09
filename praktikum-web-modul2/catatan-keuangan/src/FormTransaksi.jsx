// src/FormTransaksi.jsx - formulir terkendali, melapor ke induk lewat onTambah
import { useState } from "react";

function FormTransaksi({ onTambah }) {
  const [keterangan, setKeterangan] = useState("");
  const [nominal, setNominal] = useState(""); // input selalu berupa teks
  const [jenis, setJenis] = useState("pemasukan");

  const angka = Number(nominal); // ubah teks menjadi angka
  const tidakValid = keterangan.trim() === "" || nominal === "" || angka <= 0;

  const tanganiKirim = (event) => {
    event.preventDefault(); // cegah halaman reload
    if (tidakValid) return;

    onTambah({
      keterangan: keterangan.trim(),
      nominal: angka,
      jenis: jenis,
    });

    setKeterangan("");
    setNominal("");
    setJenis("pemasukan");
  };

  return (
    <form onSubmit={tanganiKirim}>
      <div className="kolom">
        <input
          className="input"
          type="text"
          placeholder="Keterangan (contoh: Uang saku)"
          value={keterangan}
          onChange={(event) => setKeterangan(event.target.value)}
        />
        <input
          className="input"
          type="number"
          placeholder="Nominal (Rp)"
          value={nominal}
          onChange={(event) => setNominal(event.target.value)}
        />
        <select
          className="input"
          value={jenis}
          onChange={(event) => setJenis(event.target.value)}
        >
          <option value="pemasukan">Pemasukan</option>
          <option value="pengeluaran">Pengeluaran</option>
        </select>
        <button className="tombol" type="submit" disabled={tidakValid}>
          Tambah Transaksi
        </button>
      </div>
      {nominal !== "" && angka <= 0 && (
        <p className="galat">Nominal harus lebih besar dari 0.</p>
      )}
    </form>
  );
}

export default FormTransaksi;
