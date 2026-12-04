import "./globals.css";

export const metadata = {
  title: "KRS Mahasiswa — Pertemuan 7 & 11",
  description: "Halaman Kartu Rencana Studi terhubung ke API FastAPI",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
