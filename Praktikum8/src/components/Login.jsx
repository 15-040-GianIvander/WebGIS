import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [isLoginMode, setIsLoginMode] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState(''); // State konfirmasi password
  const [showPassword, setShowPassword] = useState(false); // State show/hide password
  const [isLoading, setIsLoading] = useState(false);
  
  const { login, register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validasi konfirmasi password khusus saat mode Register
    if (!isLoginMode && password !== confirmPassword) {
      alert("Password dan Konfirmasi Password tidak cocok!");
      return;
    }

    setIsLoading(true);
    try {
      if (isLoginMode) {
        await login(email, password);
        navigate('/');
      } else {
        await register(email, password);
        alert("Akun berhasil dibuat! Silakan login menggunakan akun tersebut.");
        setIsLoginMode(true);
        setPassword('');
        setConfirmPassword('');
      }
    } catch (err) {
      if (isLoginMode) {
        alert("Login gagal, cek kembali email dan password.");
      } else {
        alert("Registrasi gagal. Email sudah pernah digunakan.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4 font-sans">
      <div className="relative w-full max-w-[340px]">
        
        {/* Kartu Belakang */}
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-2xl transform rotate-[-4deg] translate-x-1 translate-y-2 shadow-lg"></div>
        
        {/* Kartu Depan */}
        <div className="relative bg-white p-10 rounded-2xl shadow-xl w-full flex flex-col z-10 transition-all duration-300">
          
          <h1 className="text-2xl font-bold text-gray-900 mb-8">
            {isLoginMode ? 'Login' : 'Buat Akun'}
          </h1>

          <form onSubmit={handleSubmit} className="flex flex-col">
            {/* Input Email */}
            <div className="mb-6">
              <input
                type="email" required placeholder="Email Address"
                value={email}
                className="w-full border-b border-gray-300 pb-2 text-sm text-gray-700 placeholder-gray-500 focus:outline-none focus:border-cyan-500 transition-colors bg-transparent"
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            {/* Input Password */}
            <div className="mb-6 relative">
              <input
                type={showPassword ? "text" : "password"}
                required placeholder="Password"
                value={password}
                className="w-full border-b border-gray-300 pb-2 pr-8 text-sm text-gray-700 placeholder-gray-500 focus:outline-none focus:border-cyan-500 transition-colors bg-transparent"
                onChange={(e) => setPassword(e.target.value)}
              />
              {/* Tombol Show/Hide Password */}
              <button 
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-0 bottom-2 text-gray-400 hover:text-cyan-600 transition-colors"
              >
                {showPassword ? (
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
                  </svg>
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                )}
              </button>
            </div>

            {/* Input Konfirmasi Password (Hanya Muncul Saat Mode Register) */}
            {!isLoginMode && (
              <div className="mb-6 relative">
                <input
                  type={showPassword ? "text" : "password"}
                  required placeholder="Confirm Password"
                  value={confirmPassword}
                  className="w-full border-b border-gray-300 pb-2 pr-8 text-sm text-gray-700 placeholder-gray-500 focus:outline-none focus:border-cyan-500 transition-colors bg-transparent"
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
              </div>
            )}

            <div className="mb-2 mt-2">
              <button
                type="submit" disabled={isLoading}
                className="bg-[#00bcd4] hover:bg-[#00acc1] text-white text-sm font-medium py-2 px-6 rounded transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isLoading ? '...' : (isLoginMode ? 'Submit' : 'Daftar Sekarang')}
              </button>
            </div>
          </form>

          {/* Toggle Login/Register */}
          <div className="mt-8 pt-6 border-t border-gray-100 text-center">
            <p className="text-xs text-gray-500">
              {isLoginMode ? "Belum punya akun? " : "Sudah punya akun? "}
              <button 
                type="button"
                onClick={() => {
                  setIsLoginMode(!isLoginMode);
                  setEmail('');
                  setPassword('');
                  setConfirmPassword(''); // Reset konfirmasi password saat pindah mode
                  setShowPassword(false); // Reset mata biar ketutup lagi
                }}
                className="text-cyan-600 font-bold hover:underline"
              >
                {isLoginMode ? "Daftar di sini" : "Login di sini"}
              </button>
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}