// src/pages/SeedData.jsx
import React, { useState } from 'react';
import { collection, addDoc, getDocs, query, where } from 'firebase/firestore';
import { db, auth } from '../firebase';
import { HISTORICAL_TRANSACTIONS } from '../data/historicalData';
import { formatRupiah } from '../data/menuData';
import toast from 'react-hot-toast';

export default function SeedData() {
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  const [existingCount, setExistingCount] = useState(null);

  const checkExisting = async () => {
    try {
      const snap = await getDocs(collection(db, 'transactions'));
      setExistingCount(snap.size);
    } catch (err) {
      toast.error('Gagal cek: ' + err.message);
    }
  };

  const importData = async () => {
    if (!window.confirm(`Import ${HISTORICAL_TRANSACTIONS.length} data historis? Data lama TIDAK akan dihapus.`)) return;
    setLoading(true);
    setProgress(0);
    setDone(false);

    try {
      const total = HISTORICAL_TRANSACTIONS.length;
      for (let i = 0; i < total; i++) {
        const trx = HISTORICAL_TRANSACTIONS[i];
        await addDoc(collection(db, 'transactions'), {
          ...trx,
          profit: (trx.total || 0) - (trx.hpp || 0),
          uid: auth.currentUser?.uid,
          isHistorical: true,
          createdAt: { seconds: new Date(trx.tanggal).getTime() / 1000, nanoseconds: 0 },
        });
        setProgress(Math.round(((i + 1) / total) * 100));
      }
      setDone(true);
      toast.success(`✅ ${total} transaksi berhasil diimport!`);
    } catch (err) {
      toast.error('Gagal import: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  // Group historical data by month for preview
  const byMonth = {};
  HISTORICAL_TRANSACTIONS.forEach(t => {
    const m = t.tanggal.slice(0, 7);
    if (!byMonth[m]) byMonth[m] = { count: 0, omset: 0 };
    byMonth[m].count++;
    byMonth[m].omset += t.total || 0;
  });

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold text-white">📥 Import Data Historis</h1>
        <p className="text-gray-400 text-sm mt-1">Import data penjualan dari CSV yang telah dianalisis</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-gray-800 border border-gray-700 rounded-xl p-4 text-center">
          <div className="text-2xl font-bold text-white">{HISTORICAL_TRANSACTIONS.length}</div>
          <div className="text-xs text-gray-400">Data siap import</div>
        </div>
        <div className="bg-gray-800 border border-gray-700 rounded-xl p-4 text-center">
          <div className="text-2xl font-bold text-orange-400">
            {formatRupiah(HISTORICAL_TRANSACTIONS.reduce((s, t) => s + t.total, 0))}
          </div>
          <div className="text-xs text-gray-400">Total Omset</div>
        </div>
        <div className="bg-gray-800 border border-gray-700 rounded-xl p-4 text-center">
          <div className="text-2xl font-bold text-blue-400">{Object.keys(byMonth).length}</div>
          <div className="text-xs text-gray-400">Bulan data</div>
        </div>
      </div>

      {/* Monthly preview */}
      <div className="bg-gray-800 rounded-2xl border border-gray-700 overflow-hidden">
        <div className="p-4 border-b border-gray-700">
          <div className="font-semibold text-white">📅 Preview Data Per Bulan</div>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr className="text-gray-400 border-b border-gray-700">
              <th className="py-2 px-4 text-left">Bulan</th>
              <th className="py-2 px-4 text-right">Transaksi</th>
              <th className="py-2 px-4 text-right">Total Omset</th>
            </tr>
          </thead>
          <tbody>
            {Object.entries(byMonth).sort().map(([month, d]) => (
              <tr key={month} className="border-b border-gray-700/50">
                <td className="py-2.5 px-4 text-white">
                  {new Date(month + '-01').toLocaleDateString('id-ID', { month: 'long', year: 'numeric' })}
                </td>
                <td className="py-2.5 px-4 text-right text-gray-400">{d.count}</td>
                <td className="py-2.5 px-4 text-right text-orange-400 font-medium">{formatRupiah(d.omset)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Check & Import */}
      <div className="bg-gray-800 rounded-2xl border border-gray-700 p-5 space-y-4">
        <div className="flex gap-3">
          <button
            onClick={checkExisting}
            className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white text-sm rounded-xl transition-colors"
          >
            🔍 Cek Data Existing
          </button>
          {existingCount !== null && (
            <div className="flex items-center text-sm text-gray-400">
              Saat ini: <span className="text-white font-bold ml-1">{existingCount} transaksi</span>
            </div>
          )}
        </div>

        {loading ? (
          <div className="space-y-3">
            <div className="flex justify-between text-sm text-gray-400">
              <span>Mengimport data...</span>
              <span>{progress}%</span>
            </div>
            <div className="h-3 bg-gray-700 rounded-full overflow-hidden">
              <div
                className="h-full bg-orange-500 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        ) : done ? (
          <div className="bg-green-500/20 border border-green-500/30 rounded-xl p-4 text-green-400 text-center">
            ✅ Import selesai! Buka Dashboard atau Laporan untuk melihat data.
          </div>
        ) : (
          <button
            onClick={importData}
            className="w-full py-4 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-xl transition-colors"
          >
            📥 Import {HISTORICAL_TRANSACTIONS.length} Transaksi Historis
          </button>
        )}

        <div className="text-xs text-gray-500 bg-gray-700/50 rounded-lg p-3">
          <div className="font-medium text-gray-400 mb-1">⚠️ Catatan:</div>
          <ul className="space-y-1 list-disc list-inside">
            <li>Import hanya dilakukan sekali saja</li>
            <li>Data historis mencakup Februari — Juni 2025</li>
            <li>Jika sudah pernah import, jangan ulangi agar tidak duplikat</li>
            <li>Data bersumber dari file CSV penjualan Lele Leman & Dapur Kas</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
