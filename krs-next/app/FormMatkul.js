"use client";

import { useEffect, useState } from "react";

const API_URL = "http://localhost:8000/matkul";

export default function FormMatkul({ onBerhasil, editData, onBatalEdit }) {
  const [kode, setKode] = useState("");
  const [nama, setNama] = useState("");
  const [sks, setSks] = useState("");
  const [galat, setGalat] = useState(null);
  const [galatKolom, setGalatKolom] = useState({});
  const [pesan, setPesan] = useState(null);

  useEffect(() => {
    if (editData) {
      setKode(editData.kode);
      setNama(editData.nama);
      setSks(String(editData.sks));
      setGalat(null);
      setGalatKolom({});
      setPesan(null);
    } else {
      setKode("");
      setNama("");
      setSks("");
      setGalatKolom({});
    }
  }, [editData]);

  function ubahKolom(kolom, setter, value) {
    setter(value);
    if (galatKolom[kolom]) {
      setGalatKolom((prev) => {
        const salinan = { ...prev };
        delete salinan[kolom];
        return salinan;
      });
    }
  }

  async function kirim(e) {
    e.preventDefault();
    setGalat(null);
    setGalatKolom({});
    setPesan(null);

    const nilaiSks = sks.trim() !== "" && !Number.isNaN(Number(sks)) ? Number(sks) : sks;
    const nilai = { kode: kode.trim(), nama: nama.trim(), sks: nilaiSks };

    const isEdit = Boolean(editData);
    const url = isEdit ? `${API_URL}/${encodeURIComponent(editData.kode)}` : API_URL;
    const method = isEdit ? "PUT" : "POST";

    try {
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(nilai),
      });

      if (res.status === 422) {
        const { detail } = await res.json();
        const errorPerKolom = {};
        if (Array.isArray(detail)) {
          for (const item of detail) {
            const kolom = item.loc?.[item.loc.length - 1];
            if (kolom && !errorPerKolom[kolom]) {
              errorPerKolom[kolom] = item.msg;
            }
          }
        }
        setGalatKolom(errorPerKolom);
        setGalat("Validasi gagal (422). Periksa pesan kesalahan pada kolom terkait.");
        return;
      }

      if (res.status === 409) {
        const err = await res.json();
        const pesanDuplikat = err.detail || "Kode mata kuliah sudah ada.";
        setGalatKolom({ kode: pesanDuplikat });
        setGalat(pesanDuplikat);
        return;
      }

      if (!res.ok) {
        setGalat("Gagal menyimpan. Coba lagi.");
        return;
      }

      setPesan(isEdit ? "Mata kuliah berhasil diperbarui." : "Mata kuliah tersimpan.");
      if (!isEdit) {
        setKode("");
        setNama("");
        setSks("");
      } else {
        onBatalEdit?.();
      }
      onBerhasil?.();
    } catch (err) {
      setGalat("Tidak dapat terhubung ke server FastAPI.");
    }
  }

  return (
    <form onSubmit={kirim} noValidate>
      <h2>{editData ? `Edit Mata Kuliah (${editData.kode})` : "Tambah Mata Kuliah"}</h2>

      {galat && <div className="error-box">{galat}</div>}
      {pesan && <div className="success-box">{pesan}</div>}

      <div className="form-group">
        <label htmlFor="kode">Kode Mata Kuliah</label>
        <input
          id="kode"
          type="text"
          value={kode}
          onChange={(e) => ubahKolom("kode", setKode, e.target.value)}
          placeholder="Contoh: IF25-22014"
        />
        {galatKolom.kode && <p className="field-error">{galatKolom.kode}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="nama">Nama Mata Kuliah</label>
        <input
          id="nama"
          type="text"
          value={nama}
          onChange={(e) => ubahKolom("nama", setNama, e.target.value)}
          placeholder="Minimal 3 karakter"
        />
        {galatKolom.nama && <p className="field-error">{galatKolom.nama}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="sks">Jumlah SKS</label>
        <input
          id="sks"
          type="text"
          value={sks}
          onChange={(e) => ubahKolom("sks", setSks, e.target.value)}
          placeholder="1 sampai 6"
        />
        {galatKolom.sks && <p className="field-error">{galatKolom.sks}</p>}
      </div>

      <div className="actions">
        <button type="submit" className="btn btn-primary">
          {editData ? "Simpan Perubahan" : "Tambah Mata Kuliah"}
        </button>
        {editData && (
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => {
              onBatalEdit?.();
              setGalat(null);
              setGalatKolom({});
              setPesan(null);
            }}
          >
            Batal
          </button>
        )}
      </div>
    </form>
  );
}
