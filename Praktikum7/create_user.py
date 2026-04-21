import asyncio
from passlib.context import CryptContext
from database import get_pool # Pastiin ini sesuai sama nama fungsi koneksi db lu

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

async def generate_dummy_user():
    # Ini data dummy yang bakal lu pake buat login nanti
    email = "admin@itera.ac.id"
    password = "admin123"
    
    # Proses enkripsi password
    hashed_password = pwd_context.hash(password)
    
    pool = await get_pool()
    async with pool.acquire() as conn:
        try:
            await conn.execute("""
                INSERT INTO users (email, password_hash) 
                VALUES ($1, $2)
            """, email, hashed_password)
            print(f"✅ Mantap! Akun dummy berhasil dibuat.")
            print(f"Email: {email}")
            print(f"Password: {password}")
        except Exception as e:
            print(f"❌ Gagal bikin akun (mungkin email udah ada): {e}")

if __name__ == "__main__":
    asyncio.run(generate_dummy_user())