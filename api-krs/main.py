from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from routers import matkul

app = FastAPI(title="API KRS")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def beranda():
    return {"pesan": "API KRS berjalan"}


@app.get("/halo/{nama}")
def halo(nama: str):
    return {"pesan": f"Halo, {nama}! Selamat datang di API KRS."}


app.include_router(matkul.router)
