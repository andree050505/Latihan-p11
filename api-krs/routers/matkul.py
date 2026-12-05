from fastapi import APIRouter, HTTPException, Response

from schemas import MatkulIn, MatkulOut

router = APIRouter(prefix="/matkul", tags=["matkul"])

DATA = [
    {"id": 1, "kode": "IF25-22014", "nama": "Pengembangan Aplikasi Web", "sks": 3},
    {"id": 2, "kode": "IF25-22017", "nama": "Pengembangan Aplikasi Mobile", "sks": 3},
    {"id": 3, "kode": "IF25-21099", "nama": "Kerja Praktik", "sks": 2},
]


@router.get("", response_model=list[MatkulOut])
def daftar(sks: int | None = None, batas: int = 6):
    hasil = [m for m in DATA if sks is None or m["sks"] == sks]
    return hasil[:batas]


@router.get("/{kode}", response_model=MatkulOut)
def detail(kode: str):
    for m in DATA:
        if m["kode"] == kode:
            return m
    raise HTTPException(status_code=404, detail="Mata kuliah tidak ditemukan")


@router.post("", response_model=MatkulOut, status_code=201)
def tambah(m: MatkulIn):
    if any(item["kode"] == m.kode for item in DATA):
        raise HTTPException(status_code=409, detail="Kode mata kuliah sudah ada")
    next_id = max((item["id"] for item in DATA), default=0) + 1
    baru = {"id": next_id, **m.model_dump()}
    DATA.append(baru)
    return baru


@router.put("/{kode}", response_model=MatkulOut)
def ubah(kode: str, m: MatkulIn):
    target = None
    for item in DATA:
        if item["kode"] == kode:
            target = item
            break
    if target is None:
        raise HTTPException(status_code=404, detail="Mata kuliah tidak ditemukan")
    if m.kode != kode and any(item["kode"] == m.kode for item in DATA):
        raise HTTPException(status_code=409, detail="Kode mata kuliah sudah digunakan")
    target["kode"] = m.kode
    target["nama"] = m.nama
    target["sks"] = m.sks
    return target


@router.delete("/{kode}", status_code=204)
def hapus(kode: str):
    for idx, item in enumerate(DATA):
        if item["kode"] == kode:
            DATA.pop(idx)
            return Response(status_code=204)
    raise HTTPException(status_code=404, detail="Mata kuliah tidak ditemukan")
