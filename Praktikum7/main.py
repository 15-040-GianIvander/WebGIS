from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
from database import get_pool, close_pool
from routers import auth, fasilitas

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup: Buka koneksi database
    await get_pool()
    print("Database connected")
    yield
    # Shutdown: Tutup koneksi
    await close_pool()
    print("Database disconnected")

# 1. INISIALISASI CUKUP SATU KALI DI SINI
app = FastAPI(
    title="ITERA WebGIS API",
    description="API Spasial untuk Tugas Praktikum Pertemuan 7",
    version="1.0.0",
    lifespan=lifespan
)

# 2. TAMBAHKAN CORS MIDDLEWARE
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # Mengizinkan semua alamat (termasuk localhost:5173/5174)
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 3. REGISTRASI ROUTER
app.include_router(auth.router)
app.include_router(fasilitas.router)

@app.get("/")
def read_root():
    return {"message": "Welcome to WebGIS API ITERA"}