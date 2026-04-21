from pydantic import BaseModel, Field
from typing import Optional

class FasilitasCreate(BaseModel):
    # Nama minimal 3 karakter [cite: 438, 441]
    nama: str = Field(..., min_length=3)
    jenis: str
    alamat: Optional[str] = None
    # Validasi rentang koordinat [cite: 444, 452]
    longitude: float = Field(..., ge=-180, le=180)
    latitude: float = Field(..., ge=-90, le=90)

class FasilitasUpdate(BaseModel):
    nama: Optional[str] = None
    jenis: Optional[str] = None
    alamat: Optional[str] = None
    longitude: Optional[float] = Field(None, ge=-180, le=180)
    latitude: Optional[float] = Field(None, ge=-90, le=90)

class FasilitasResponse(BaseModel):
    id: int
    nama: str
    jenis: str
    alamat: Optional[str]
    longitude: float
    latitude: float