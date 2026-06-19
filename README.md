# 🍽️ Dapur Kas Mang Leman
### Sistem POS & Laporan Keuangan — Netlify + Firebase

---

## ✨ Fitur

- **🔐 Login** — Autentikasi email/password via Firebase Auth
- **🛒 POS Kasir** — Pilih menu, tambah ke keranjang, checkout, cetak struk
- **📋 Transaksi** — Riwayat transaksi per hari, cari, hapus
- **📈 Laporan Keuangan** — Omset, HPP, Profit, Margin per periode pilihan
- **📊 Dashboard** — Grafik harian, menu terlaris, perbandingan kategori
- **🍽️ Menu & Harga** — Daftar lengkap menu beserta HPP dan margin
- **📥 Import Historis** — Import data penjualan Feb–Jun 2025 ke Firebase

---

## 🚀 Cara Deploy

### LANGKAH 1: Setup Firebase

1. Buka https://console.firebase.google.com
2. Klik **Add project** → beri nama `dapur-kas-mangleman`
3. Matikan Google Analytics (opsional) → **Create project**

**Aktifkan Authentication:**
- Build → Authentication → Get started
- Sign-in method → Email/Password → Enable → Save

**Aktifkan Firestore:**
- Build → Firestore Database → Create database
- Pilih **Start in production mode** → pilih region `asia-southeast2 (Jakarta)` → Enable

**Dapatkan konfigurasi:**
- Project Settings (⚙️) → General → Your apps → Add app (Web `</>`)
- Beri nama: `dapur-kas-web` → Register app
- **Copy konfigurasi firebaseConfig**

### LANGKAH 2: Pasang konfigurasi Firebase

Edit file `src/firebase.js`:

```js
const firebaseConfig = {
  apiKey: "AIzaSy...",          // ← ganti ini
  authDomain: "dapur-kas-mangleman.firebaseapp.com",
  projectId: "dapur-kas-mangleman",
  storageBucket: "dapur-kas-mangleman.appspot.com",
  messagingSenderId: "1234567890",
  appId: "1:1234567890:web:abc123"
};
```

### LANGKAH 3: Buat Firestore Index

Di Firebase Console → Firestore → Indexes → Add index:
- Collection: `transactions`
- Fields: `tanggal` (Ascending), `createdAt` (Descending)

Atau klik link error di browser console saat pertama buka — Firebase auto-generate.

### LANGKAH 4: Deploy ke Netlify

**Via GitHub (Recommended):**
1. Push folder ini ke GitHub repo
2. Buka https://app.netlify.com → Add new site → Import from Git
3. Pilih repo → Build command: `npm run build` → Publish directory: `build`
4. Deploy site!

**Via Netlify CLI:**
```bash
npm install -g netlify-cli
npm install
npm run build
netlify deploy --prod --dir=build
```

**Via Netlify Drop:**
```bash
npm install
npm run build
```
Lalu drag folder `build/` ke https://app.netlify.com/drop

---

## 📦 Struktur Folder

```
dapur-kas/
├── public/
│   └── index.html
├── src/
│   ├── data/
│   │   ├── menuData.js        ← Daftar menu & harga
│   │   └── historicalData.js  ← Data penjualan historis
│   ├── pages/
│   │   ├── Login.jsx
│   │   ├── Dashboard.jsx
│   │   ├── POS.jsx
│   │   ├── Transactions.jsx
│   │   ├── Reports.jsx
│   │   ├── Menu.jsx
│   │   └── SeedData.jsx
│   ├── components/
│   │   └── Layout.jsx
│   ├── firebase.js            ← ⚠️ Edit konfigurasi di sini
│   ├── App.jsx
│   ├── index.js
│   └── index.css
├── netlify.toml
├── tailwind.config.js
├── package.json
└── README.md
```

---

## 💡 Cara Pakai

1. Buka URL Netlify → Login dengan email & password
2. Buat akun pertama di halaman Login (klik "Daftar")
3. Masuk ke menu **📥 Import Data** → import data historis
4. Mulai pakai **🛒 POS** untuk transaksi baru
5. Cek **📊 Dashboard** dan **📈 Laporan** untuk analisis

---

## 🔧 Menambah/Mengubah Menu

Edit `src/data/menuData.js`:

```js
{ 
  id: 'menu_baru',
  nama: 'Menu Baru',
  kategori: 'RICEBOWL',
  harga: 25000,       // harga jual
  hpp: 10000,         // harga pokok produksi
  satuan: 'porsi',
  emoji: '🍚'
},
```

Lalu `npm run build` dan deploy ulang.

---

## 📞 Dukungan

Dibuat untuk **Dapur Kas Mang Leman** — Bogor, Jawa Barat
Data penjualan: Februari — Juni 2025
