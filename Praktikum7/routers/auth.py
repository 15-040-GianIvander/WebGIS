from fastapi import APIRouter, Depends, HTTPException
from fastapi.security import OAuth2PasswordRequestForm
from passlib.context import CryptContext
from pydantic import BaseModel
from utils.auth import create_token
from database import get_pool 

router = APIRouter(prefix="/api/auth", tags=["auth"])
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

# Schema untuk data register
class UserRegister(BaseModel):
    email: str
    password: str

# ENDPOINT 1: REGISTER
@router.post("/register", status_code=201)
async def register(user: UserRegister):
    pool = await get_pool()
    # Enkripsi password sebelum masuk database
    hashed_password = pwd_context.hash(user.password)
    
    async with pool.acquire() as conn:
        try:
            await conn.execute("""
                INSERT INTO users (email, password_hash) 
                VALUES ($1, $2)
            """, user.email, hashed_password)
            return {"message": "Registrasi berhasil! Silakan login."}
        except Exception as e:
            # Error biasanya karena email udah ada di database (UNIQUE constraint)
            raise HTTPException(400, "Email sudah terdaftar atau format salah.")

# ENDPOINT 2: LOGIN
@router.post("/login")
async def login(form: OAuth2PasswordRequestForm = Depends()):
    pool = await get_pool()
    async with pool.acquire() as conn:
        user = await conn.fetchrow("SELECT * FROM users WHERE email = $1", form.username)
        
        if not user or not pwd_context.verify(form.password, user["password_hash"]):
            raise HTTPException(401, "Email atau password salah")
            
        token = create_token({"sub": user["email"]})
        return {"access_token": token, "token_type": "bearer"}