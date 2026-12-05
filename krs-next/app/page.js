"use client";

import { useCallback, useEffect, useState } from "react";
import FormMatkul from "./FormMatkul";

const API_URL = "http://localhost:8000/matkul";

export default function HalamanKRS() {
  const [data, setData] = useState([]);
  const [galat, setGalat] = useState(null);
  const [filterSks, setFilterSks] = useState("");
  const [editData, setEditData] = useState(null);

  const muatData = useCallback(async () => {
    setGalat(null);
    const query = filterSks ? `?sks=${encodeURIComponent(filterSks)}` : "";
    try {
      const res = await fetch(`${API_URL}${query}`);
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      const json = await res.json();
      setData(json);
    } catch (err) {
      console.error(err);
      setGalat(err.message);
    }
  }, [filterSks]);

  useEffect(() => {
    muatData();
  }, [muatData]);

  async function hapusMatkul(kode) {
    try {
      const res = await fetch(`${API_URL}/${encodeURIComponent(kode)}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        throw new Error(`Gagal menghapus (${res.status})`);
      }
      if (editData?.kode === kode) {
        setEditData(null);
      }
      muatData();
    } catch (err) {
      setGalat(err.message);
    }
  }

  return (
    <main className="container">
      <div className="card">
        <FormMatkul
          onBerhasil={muatData}
          editData={editData}
          onBatalEdit={() => setEditData(null)}
        />
      </div>

      <div className="card">
        <h1>Kartu Rencana Studi (KRS)</h1>

        <div className="form-group">
          <label htmlFor="filter-sks">Filter berdasarkan SKS</label>
          <input
            id="filter-sks"
            type="text"
            value={filterSks}
            onChange={(e) => setFilterSks(e.target.value)}
            placeholder="Kosongkan untuk semua, atau isi angka SKS (mis. 3)"
          />
        </div>

        {galat && <div className="error-box">Gagal memuat data: {galat}</div>}

        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Kode</th>
              <th>Nama Mata Kuliah</th>
              <th>SKS</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {data.length === 0 ? (
              <tr>
                <td colSpan={5}>Belum ada data mata kuliah.</td>
              </tr>
            ) : (
              data.map((m) => (
                <tr key={m.kode}>
                  <td>{m.id}</td>
                  <td>{m.kode}</td>
                  <td>{m.nama}</td>
                  <td>{m.sks}</td>
                  <td>
                    <div className="actions">
                      <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={() => setEditData(m)}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className="btn btn-danger"
                        onClick={() => hapusMatkul(m.kode)}
                      >
                        Hapus
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </main>
  );
}
