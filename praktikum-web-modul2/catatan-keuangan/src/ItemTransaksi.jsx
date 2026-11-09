// src/ItemTransaksi.jsx - satu baris transaksi
function formatRupiah(angka) {
  return "Rp " + angka.toLocaleString("id-ID");
}

function ItemTransaksi({ transaksi, onHapus }) {
  const pemasukan = transaksi.jenis === "pemasukan";

  return (
    <li className="item">
      <span>{transaksi.keterangan}</span>
      {/* className dinamis: hijau untuk pemasukan, merah untuk pengeluaran */}
      <strong className={pemasukan ? "hijau" : "merah"}>
        {pemasukan ? "+" : "-"} {formatRupiah(transaksi.nominal)}
      </strong>
      <button
        className="tombol tombol-merah tombol-kecil"
        onClick={() => onHapus(transaksi.id)}
      >
        Hapus
      </button>
    </li>
  );
}

export default ItemTransaksi;
