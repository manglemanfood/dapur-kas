// src/pages/Transactions.jsx
import React, { useState, useEffect } from 'react';
import { collection, query, where, getDocs, orderBy, deleteDoc, doc } from 'firebase/firestore';
import { db } from '../firebase';
import { formatRupiah } from '../data/menuData';
import toast from 'react-hot-toast';

export default function Transactions() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [date, setDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchTransactions();
  }, [date]);

  const fetchTransactions = async () => {
    setLoading(true);
    try {
      const q = query(
        collection(db, 'transactions'),
        where('tanggal', '==', date),
        orderBy('createdAt', 'desc')
      );
      const snap = await getDocs(q);
      setTransactions(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    } catch (err) {
      // fallback without orderBy if index not set
      try {
        const q2 = query(collection(db, 'transactions'), where('tanggal', '==', date));
        const snap2 = await getDocs(q2);
        setTransactions(snap2.docs.map(d => ({ id: d.id, ...d.data() })).sort((a, b) => (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0)));
      } catch (e) {
        toast.error('Gagal memuat: ' + e.message);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Hapus transaksi ini?')) return;
    try {
      await deleteDoc(doc(db, 'transactions', id));
      setTransactions(prev => prev.filter(t => t.id !== id));
      toast.success('Transaksi dihapus');
    } catch (err) {
      toast.error('Gagal menghapus: ' + err.message);
    }
  };

  const filtered = transactions.filter(t =>
    t.nama?.toLowerCase().includes(search.toLowerCase()) ||
    t.item?.toLowerCase().includes(search.toLowerCase()) ||
    t.keterangan?.toLowerCase().includes(search.toLowerCase())
  );

  const totalOmset = filtered.reduce((s, t) => s + (t.total || 0), 0);
  const totalProfit = filtered.reduce((s, t) => s + (t.profit || 0), 0);

  const changeDate = (delta) => {
    const d = new Date(date);
    d.setDate(d.getDate() + delta);
    setDate(d.toISOString().split('T')[0]);
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <h1 className="text-2xl font-bold text-white">📋 Transaksi</h1>
        <button
          onClick={fetchTransactions}
          className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-xl text-sm transition-colors"
        >
          🔄 Refresh
        </button>
      </div>

      {/* Date navigator */}
      <div className="bg-gray-800 rounded-2xl border border-gray-700 p-4">
        <div className="flex items-center gap-3 flex-wrap">
          <button onClick={() => changeDate(-1)} className="p-2 bg-gray-700 hover:bg-gray-600 rounded-lg text-white transition-colors">‹</button>
          <input
            type="date"
            value={date}
            onChange={e => setDate(e.target.value)}
            className="px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white text-sm focus:outline-none focus:border-orange-500"
          />
          <button onClick={() => changeDate(1)} className="p-2 bg-gray-700 hover:bg-gray-600 rounded-lg text-white transition-colors">›</button>
          <button
            onClick={() => setDate(new Date().toISOString().split('T')[0])}
            className="px-3 py-2 bg-orange-500/20 text-orange-400 hover:bg-orange-500/30 rounded-lg text-sm transition-colors"
          >
            Hari Ini
          </button>
          <div className="ml-auto text-right">
            <div className="text-white font-bold">{formatRupiah(totalOmset)}</div>
            <div className="text-xs text-green-400">Profit: {formatRupiah(totalProfit)}</div>
          </div>
        </div>
      </div>

      {/* Search */}
      <input
        value={search}
        onChange={e => setSearch(e.target.value)}
        placeholder="🔍 Cari nama, item, lokasi..."
        className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-orange-500"
      />

      {/* Summary row */}
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-gray-800 border border-gray-700 rounded-xl p-3 text-center">
          <div className="text-xs text-gray-400">Transaksi</div>
          <div className="text-xl font-bold text-white">{filtered.length}</div>
        </div>
        <div className="bg-orange-500/10 border border-orange-500/30 rounded-xl p-3 text-center">
          <div className="text-xs text-gray-400">Omset</div>
          <div className="text-sm font-bold text-orange-400">{formatRupiah(totalOmset)}</div>
        </div>
        <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-3 text-center">
          <div className="text-xs text-gray-400">Profit</div>
          <div className="text-sm font-bold text-green-400">{formatRupiah(totalProfit)}</div>
        </div>
      </div>

      {/* Transactions list */}
      {loading ? (
        <div className="text-center py-16 text-gray-400">
          <div className="text-4xl mb-2 animate-spin inline-block">⚙️</div>
          <div>Memuat transaksi...</div>
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-16 bg-gray-800 rounded-2xl border border-gray-700">
          <div className="text-4xl mb-2">📭</div>
          <div className="text-gray-400">Tidak ada transaksi</div>
          <div className="text-gray-600 text-sm mt-1">
            {search ? 'Coba kata kunci lain' : 'Belum ada penjualan di tanggal ini'}
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map(trx => (
            <div key={trx.id} className="bg-gray-800 border border-gray-700 rounded-xl p-4 hover:border-gray-600 transition-colors">
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-semibold text-white">{trx.item}</span>
                    {trx.qty > 1 && (
                      <span className="bg-orange-500/20 text-orange-400 px-2 py-0.5 rounded-full text-xs">×{trx.qty}</span>
                    )}
                  </div>
                  <div className="flex items-center gap-3 mt-1.5 flex-wrap">
                    {trx.nama && trx.nama !== 'Pelanggan' && (
                      <span className="text-sm text-gray-400">👤 {trx.nama}</span>
                    )}
                    {trx.keterangan && (
                      <span className="text-sm text-gray-500">📍 {trx.keterangan}</span>
                    )}
                  </div>
                  <div className="flex items-center gap-3 mt-1.5 flex-wrap">
                    <span className="text-xs bg-blue-500/20 text-blue-400 px-2 py-0.5 rounded-full">{trx.tf || 'Cash'}</span>
                    <span className="text-xs bg-green-500/20 text-green-400 px-2 py-0.5 rounded-full">{trx.status || 'Lunas'}</span>
                    {trx.createdAt && (
                      <span className="text-xs text-gray-600">
                        {trx.createdAt.toDate ? trx.createdAt.toDate().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }) : ''}
                      </span>
                    )}
                  </div>
                </div>
                <div className="text-right flex-shrink-0">
                  <div className="font-bold text-orange-400">{formatRupiah(trx.total)}</div>
                  {trx.profit > 0 && (
                    <div className="text-xs text-green-400">+{formatRupiah(trx.profit)}</div>
                  )}
                  {trx.hpp > 0 && (
                    <div className="text-xs text-gray-500">HPP: {formatRupiah(trx.hpp)}</div>
                  )}
                  <button
                    onClick={() => handleDelete(trx.id)}
                    className="text-red-400/50 hover:text-red-400 text-xs mt-1 transition-colors"
                  >
                    Hapus
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
