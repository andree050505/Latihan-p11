from fastapi import FastAPI

app = FastAPI(title="API KRS")

DATA = [
    {"kode": "IF25-22014", "nama": "Pengembangan Aplikasi Web", "sks": 3},
    {"kode": "IF25-22017", "nama": "Pengembangan Aplikasi Mobile", "sks": 3},
    {"kode": "IF25-21099", "nama": "Kerja Praktik", "sks": 2},
]


@app.get("/")
def beranda():
    return {"pesan": "API KRS berjalan"}


# TODO 1: Buat endpoint GET /matkul dengan query sks opsional dan batas bawaan 5 + A (A = 1 -> 6)
# TODO 2: Buat endpoint GET /matkul/{kode} yang membalas 404 bila tidak ada
