// src/pages/Login.jsx
import React, { useState } from 'react';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebase';
import toast from 'react-hot-toast';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isRegister, setIsRegister] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (isRegister) {
        await createUserWithEmailAndPassword(auth, email, password);
        toast.success('Akun berhasil dibuat!');
      } else {
        await signInWithEmailAndPassword(auth, email, password);
        toast.success('Login berhasil!');
      }
    } catch (err) {
      const msg = {
        'auth/wrong-password': 'Password salah',
        'auth/user-not-found': 'Email tidak terdaftar',
        'auth/email-already-in-use': 'Email sudah digunakan',
        'auth/weak-password': 'Password minimal 6 karakter',
        'auth/invalid-email': 'Format email tidak valid',
        'auth/invalid-credential': 'Email atau password salah',
      }[err.code] || err.message;
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="text-6xl mb-4">🍽️</div>
          <h1 className="text-3xl font-bold text-orange-400">Dapur Kas</h1>
          <p className="text-gray-400 mt-1">Mang Leman — Sistem Kasir & Laporan</p>
        </div>

        {/* Card */}
        <div className="bg-gray-800 rounded-2xl p-8 border border-gray-700 shadow-2xl">
          <h2 className="text-xl font-semibold text-white mb-6">
            {isRegister ? 'Buat Akun Baru' : 'Masuk ke Sistem'}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm text-gray-400 mb-1">Email</label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="contoh@email.com"
                required
                className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-orange-500 transition-colors"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-400 mb-1">Password</label>
              <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="Minimal 6 karakter"
                required
                className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-orange-500 transition-colors"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-orange-500 hover:bg-orange-600 disabled:opacity-50 text-white font-semibold rounded-xl transition-colors duration-200 mt-2"
            >
              {loading ? '⏳ Memproses...' : isRegister ? '✅ Daftar' : '🔑 Masuk'}
            </button>
          </form>

          <div className="mt-6 text-center text-sm">
            <span className="text-gray-400">
              {isRegister ? 'Sudah punya akun?' : 'Belum punya akun?'}
            </span>{' '}
            <button
              onClick={() => setIsRegister(!isRegister)}
              className="text-orange-400 hover:text-orange-300 font-medium"
            >
              {isRegister ? 'Masuk' : 'Daftar'}
            </button>
          </div>
        </div>

        <p className="text-center text-gray-600 text-xs mt-6">
          Powered by Firebase + Netlify
        </p>
      </div>
    </div>
  );
}
