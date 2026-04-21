# Praktikum 9: WebGIS Full-Stack (JWT Authentication & CRUD Spatial)

**Nama:** Gian Ivander  
**NIM:** 123140040  
**Mata Kuliah:** Sistem Informasi Geografis  
**Program Studi:** Teknik Informatika, Institut Teknologi Sumatera (ITERA)  

---

## 📌 Deskripsi Proyek
Proyek ini adalah aplikasi **WebGIS Full-Stack** yang mengintegrasikan *backend* menggunakan FastAPI (Python) dan *frontend* menggunakan React (Vite). Aplikasi ini memiliki fitur autentikasi berbasis JSON Web Token (JWT) dan memungkinkan pengguna untuk melakukan operasi CRUD (Create, Read, Update, Delete) pada data spasial berupa fasilitas publik, yang divisualisasikan langsung di atas peta interaktif.

## 🛠️ Teknologi yang Digunakan
**Backend:**
* Python 
* FastAPI & Uvicorn (Web Framework & Server)
* PostgreSQL + PostGIS (Spatial Database)
* Asyncpg (Database Driver)
* Passlib & Bcrypt (Password Hashing)
* PyJWT (Authentication)

**Frontend:**
* React.js (Vite)
* Tailwind CSS v4 (Styling)
* React Leaflet (Map Integration)
* Lucide React (Icons)
* Axios (HTTP Client)

---

## ✨ Fitur Utama
1.  **Autentikasi Pengguna:** Register dan Login menggunakan JWT secara manual tanpa pihak ketiga.
2.  **Peta Interaktif:** Visualisasi titik lokasi (marker) fasilitas publik menggunakan Leaflet dan basemap Carto Voyager.
3.  **Manajemen Fasilitas (CRUD):**
    * Menambahkan fasilitas baru dengan klik koordinat langsung pada peta.
    * Membaca dan menampilkan daftar fasilitas beserta detailnya pada *sidebar* dan *popup marker*.
    * Memperbarui data (nama, jenis, alamat) fasilitas yang ada.
    * Menghapus data fasilitas dari database.
4.  **UI/UX Modern:** Tampilan *dashboard* *split-screen* berkonsep *glassmorphism* dan *clean design* menggunakan Tailwind CSS.

---

## 🚀 Panduan Instalasi dan Penggunaan

### 1. Prasyarat
Pastikan sistem Anda telah terinstal:
* Node.js & npm
* Python 3.10+
* PostgreSQL dengan ekstensi PostGIS aktif.

### 2. Setup Backend (Praktikum 7)
Buka terminal dan arahkan ke folder backend (`Praktikum7`):
```bash
# Buat Virtual Environment
python -m venv venv
```

```bash
# Aktifkan Virtual Environment
# Windows:
venv\Scripts\activate
# Mac/Linux:
source venv/bin/activate
```

```bash
# Install dependencies
pip install fastapi uvicorn asyncpg python-multipart passlib bcrypt==3.2.0 pyjwt
```

```bash
# Jalankan server
uvicorn main:app --reload
Server backend akan berjalan di http://localhost:8000.
```

3. Setup Frontend (Praktikum 8)
Buka terminal baru dan arahkan ke folder frontend (Praktikum8):

```Bash
# Install seluruh dependencies node_modules
npm install
```

```bash
# Jalankan development server
npm run dev
Server frontend akan berjalan di http://localhost:5173. Buka URL tersebut di browser.
```

---

## 📸 Dokumentasi Tampilan Layar (Screenshots)

### 1. Halaman Autentikasi (Login & Register)
> *Tampilan form login dan register dengan efek glassmorphism dan validasi password.*

| Halaman Login | Halaman Register |
| :---: | :---: |
| ![Login](Screenshot/Login.png) | ![Register](Screenshot/Register.png) |

---

### 2. Dashboard Peta Interaktif
> *Tampilan utama WebGIS dengan sidebar list data fasilitas di kiri dan peta Leaflet di kanan.*

![Dashboard Peta](Screenshot/HomePage.png)

---

### 3. Interaksi Popup & Modal Form
> *Tampilan popup saat marker diklik dan tampilan modal form saat ingin menambahkan atau mengedit fasilitas.*

| Popup Marker | Modal Tambah Fasilitas | Modal Edit Fasilitas |
| :---: | :---: | :---: |
| ![Popup Marker](Screenshot/PopupMarker.png) | ![Tambah Fasilitas](Screenshot/AddFasilitas.png) | ![Edit Fasilitas](Screenshot/EditFasilitas.png) |