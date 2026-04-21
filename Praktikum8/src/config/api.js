import axios from 'axios'

// Membuat instance axios dengan konfigurasi default
const api = axios.create({
  baseURL: 'http://localhost:8000/api', // Alamat backend FastAPI
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
})

export default api