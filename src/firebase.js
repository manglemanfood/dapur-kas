// src/firebase.js
// ============================================================
// SETUP FIREBASE:
// 1. Buka https://console.firebase.google.com
// 2. Buat project baru, misal: "dapur-kas-mangleman"
// 3. Tambah Web App di project settings
// 4. Copy konfigurasi ke bawah ini
// 5. Aktifkan Firestore Database (production mode)
// 6. Aktifkan Authentication (Email/Password)
// ============================================================

import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyBx5KKsKO0f61KM82Bk9YoIItND6Rw6gsQ",
  authDomain: "kedai-mangleman.firebaseapp.com",
  projectId: "kedai-mangleman",
  storageBucket: "kedai-mangleman.firebasestorage.app",
  messagingSenderId: "339120552641",
  appId: "1:339120552641:web:4df88381a4af1bdfe5b240",
  measurementId: "G-1BV7X9J6S1"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
export default app;
