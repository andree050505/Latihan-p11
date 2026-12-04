"use client";

import { useEffect, useState } from "react";

export default function HalamanKRS() {
  const [data, setData] = useState([]);
  const [galat, setGalat] = useState(null);

  useEffect(() => {
    fetch("http://localhost:8000/matkul")
      .then((r) => {
        if (!r.ok) {
          throw new Error(`HTTP ${r.status}`);
        }
        return r.json();
      })
      .then(setData)
      .catch((err) => {
        console.error(err);
        setGalat(err.message);
      });
  }, []);

  return (
    <main className="container">
      <div className="card">
        <h1>Kartu Rencana Studi (KRS)</h1>
        {galat && <div className="error-box">Gagal memuat data: {galat}</div>}
        <table className="table">
          <thead>
            <tr>
              <th>Kode</th>
              <th>Nama Mata Kuliah</th>
              <th>SKS</th>
            </tr>
          </thead>
          <tbody>
            {data.length === 0 ? (
              <tr>
                <td colSpan={3}>Belum ada data mata kuliah.</td>
              </tr>
            ) : (
              data.map((m) => (
                <tr key={m.kode}>
                  <td>{m.kode}</td>
                  <td>{m.nama}</td>
                  <td>{m.sks}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </main>
  );
}
