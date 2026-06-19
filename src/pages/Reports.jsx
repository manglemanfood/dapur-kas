// src/pages/Reports.jsx
import React, { useState, useEffect, useMemo } from 'react';
import { collection, query, where, getDocs, orderBy } from 'firebase/firestore';
import { db } from '../firebase';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { formatRupiah } from '../data/menuData';

export default function Reports() {
  const [startDate, setStartDate] = useState(() => {
    const d = new Date();
    d.setDate(1);
    return d.toISOString().split('T')[0];
  });
  const [endDate, setEndDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('harian');

  const presets = [
    { label: 'Hari Ini', fn: () => { const t = new Date().toISOString().split('T')[0]; setStartDate(t); setEndDate(t); } },
    { label: 'Kemarin', fn: () => { const t = new Date(); t.setDate(t.getDate()-1); const d = t.toISOString().split('T')[0]; setStartDate(d); setEndDate(d); } },
    { label: '7 Hari', fn: () => { const t = new Date(); t.setDate(t.getDate()-6); setStartDate(t.toISOString().split('T')[0]); setEndDate(new Date().toISOString().split('T')[0]); } },
    { label: 'Bulan Ini', fn: () => { const t = new Date(); const d = new Date(t.getFullYear(), t.getMonth(), 1); setStartDate(d.toISOString().split('T')[0]); setEndDate(t.toISOString().split('T')[0]); } },
    { label: 'Bulan Lalu', fn: () => { const t = new Date(); const s = new Date(t.getFullYear(), t.getMonth()-1, 1); const e = new Date(t.getFullYear(), t.getMonth(), 0); setStartDate(s.toISOString().split('T')[0]); setEndDate(e.toISOString().split('T')[0]); } },
    { label: 'Semua', fn: () => { setStartDate('2025-01-01'); setEndDate(new Date().toISOString().split('T')[0]); } },
  ];

  useEffect(() => {
    fetchTransactions();
  }, [startDate, endDate]);

  const fetchTransactions = async () => {
    setLoading(true);
    try {
      const q = query(
        collection(db, 'transactions'),
        where('tanggal', '>=', startDate),
        where('tanggal', '<=', endDate),
        orderBy('tanggal', 'asc')
      );
      const snap = await getDocs(q);
      setTransactions(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const report = useMemo(() => {
    const totalOmset = transactions.reduce((s, t) => s + (t.total || 0), 0);
    const totalHpp = transactions.reduce((s, t) => s + (t.hpp || 0), 0);
    const totalProfit = transactions.reduce((s, t) => s + (t.profit || 0), 0);
    const marginPct = totalOmset > 0 ? ((totalProfit / totalOmset) * 100).toFixed(1) : 0;

    // Daily breakdown
    const byDate = {};
    transactions.forEach(t => {
      if (!byDate[t.tanggal]) byDate[t.tanggal] = { omset: 0, hpp: 0, profit: 0, count: 0, items: {} };
      byDate[t.tanggal].omset += t.total || 0;
      byDate[t.tanggal].hpp += t.hpp || 0;
      byDate[t.tanggal].profit += t.profit || 0;
      byDate[t.tanggal].count += 1;
      byDate[t.tanggal].items[t.item] = (byDate[t.tanggal].items[t.item] || 0) + (t.qty || 1);
    });
    const dailyData = Object.entries(byDate)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([date, d]) => ({
        date,
        dateLabel: new Date(date).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' }),
        ...d,
        marginPct: d.omset > 0 ? ((d.profit / d.omset) * 100).toFixed(1) : 0,
      }));

    // By item
    const byItem = {};
    transactions.forEach(t => {
      if (!byItem[t.item]) byItem[t.item] = { omset: 0, qty: 0, profit: 0, hpp: 0 };
      byItem[t.item].omset += t.total || 0;
      byItem[t.item].qty += t.qty || 1;
      byItem[t.item].profit += t.profit || 0;
      byItem[t.item].hpp += t.hpp || 0;
    });
    const itemData = Object.entries(byItem)
      .sort(([, a], [, b]) => b.omset - a.omset)
      .map(([name, d]) => ({ name, ...d, margin: d.omset > 0 ? ((d.profit / d.omset) * 100).toFixed(1) : 0 }));

    // Payment breakdown
    const byPayment = {};
    transactions.forEach(t => {
      const p = t.tf || 'Cash';
      if (!byPayment[p]) byPayment[p] = { total: 0, count: 0 };
      byPayment[p].total += t.total || 0;
      byPayment[p].count += 1;
    });

    return { totalOmset, totalHpp, totalProfit, marginPct, dailyData, itemData, byPayment, count: transactions.length };
  }, [transactions]);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-white">📈 Laporan Keuangan</h1>

      {/* Date picker */}
      <div className="bg-gray-800 rounded-2xl border border-gray-700 p-5">
        <div className="flex flex-wrap gap-2 mb-4">
          {presets.map(({ label, fn }) => (
            <button key={label} onClick={fn} className="px-3 py-1.5 bg-gray-700 hover:bg-gray-600 text-sm text-gray-300 rounded-lg transition-colors">
              {label}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-3 flex-wrap">
          <div className="flex items-center gap-2">
            <label className="text-sm text-gray-400 flex-shrink-0">Dari:</label>
            <input
              type="date"
              value={startDate}
              onChange={e => setStartDate(e.target.value)}
              className="px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white text-sm focus:outline-none focus:border-orange-500"
            />
          </div>
          <div className="flex items-center gap-2">
            <label className="text-sm text-gray-400 flex-shrink-0">Sampai:</label>
            <input
              type="date"
              value={endDate}
              onChange={e => setEndDate(e.target.value)}
              className="px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white text-sm focus:outline-none focus:border-orange-500"
            />
          </div>
          <button
            onClick={fetchTransactions}
            className="px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white text-sm rounded-lg transition-colors"
          >
            🔍 Tampilkan
          </button>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-16 text-gray-400">
          <div className="text-4xl mb-2 animate-spin inline-block">⚙️</div>
          <div>Memuat laporan...</div>
        </div>
      ) : (
        <>
          {/* Summary cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-orange-500/10 border border-orange-500/30 rounded-2xl p-5">
              <div className="text-xs text-gray-400 mb-1">Total Omset</div>
              <div className="text-xl font-bold text-orange-400">{formatRupiah(report.totalOmset)}</div>
              <div className="text-xs text-gray-500 mt-1">{report.count} transaksi</div>
            </div>
            <div className="bg-red-500/10 border border-red-500/30 rounded-2xl p-5">
              <div className="text-xs text-gray-400 mb-1">Total HPP</div>
              <div className="text-xl font-bold text-red-400">{formatRupiah(report.totalHpp)}</div>
              <div className="text-xs text-gray-500 mt-1">Harga Pokok Produksi</div>
            </div>
            <div className="bg-green-500/10 border border-green-500/30 rounded-2xl p-5">
              <div className="text-xs text-gray-400 mb-1">Total Profit</div>
              <div className="text-xl font-bold text-green-400">{formatRupiah(report.totalProfit)}</div>
              <div className="text-xs text-gray-500 mt-1">Omset - HPP</div>
            </div>
            <div className="bg-purple-500/10 border border-purple-500/30 rounded-2xl p-5">
              <div className="text-xs text-gray-400 mb-1">Margin Profit</div>
              <div className="text-xl font-bold text-purple-400">{report.marginPct}%</div>
              <div className="text-xs text-gray-500 mt-1">
                {report.dailyData.length > 0 ? `Avg ${formatRupiah(report.totalOmset / report.dailyData.length)}/hari` : '—'}
              </div>
            </div>
          </div>

          {/* Chart */}
          {report.dailyData.length > 0 && (
            <div className="bg-gray-800 rounded-2xl border border-gray-700 p-5">
              <h3 className="font-semibold text-white mb-4">📊 Grafik Harian</h3>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={report.dailyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis dataKey="dateLabel" tick={{ fill: '#9ca3af', fontSize: 11 }} />
                  <YAxis tick={{ fill: '#9ca3af', fontSize: 11 }} tickFormatter={v => `${(v/1000).toFixed(0)}k`} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151', borderRadius: 8 }}
                    formatter={(val, name) => [formatRupiah(val), name === 'omset' ? 'Omset' : name === 'hpp' ? 'HPP' : 'Profit']}
                  />
                  <Bar dataKey="omset" fill="#f97316" radius={[3, 3, 0, 0]} name="omset" />
                  <Bar dataKey="hpp" fill="#ef4444" radius={[3, 3, 0, 0]} name="hpp" />
                  <Bar dataKey="profit" fill="#10b981" radius={[3, 3, 0, 0]} name="profit" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}

          {/* Tabs */}
          <div className="bg-gray-800 rounded-2xl border border-gray-700 overflow-hidden">
            <div className="flex border-b border-gray-700">
              {[
                { id: 'harian', label: '📅 Per Hari' },
                { id: 'produk', label: '🍽️ Per Produk' },
                { id: 'pembayaran', label: '💳 Pembayaran' },
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 py-3 text-sm font-medium transition-colors ${
                    activeTab === tab.id
                      ? 'text-orange-400 border-b-2 border-orange-500'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="p-5">
              {activeTab === 'harian' && (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="text-gray-400 border-b border-gray-700">
                        <th className="py-2 text-left">Tanggal</th>
                        <th className="py-2 text-right">Transaksi</th>
                        <th className="py-2 text-right">Omset</th>
                        <th className="py-2 text-right">HPP</th>
                        <th className="py-2 text-right">Profit</th>
                        <th className="py-2 text-right">Margin</th>
                      </tr>
                    </thead>
                    <tbody>
                      {report.dailyData.length === 0 ? (
                        <tr><td colSpan={6} className="py-8 text-center text-gray-500">Tidak ada data</td></tr>
                      ) : (
                        report.dailyData.map(row => (
                          <tr key={row.date} className="border-b border-gray-700/50 hover:bg-gray-700/30">
                            <td className="py-3 text-white">
                              {new Date(row.date).toLocaleDateString('id-ID', { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' })}
                            </td>
                            <td className="py-3 text-right text-gray-400">{row.count}</td>
                            <td className="py-3 text-right text-orange-400 font-medium">{formatRupiah(row.omset)}</td>
                            <td className="py-3 text-right text-red-400">{formatRupiah(row.hpp)}</td>
                            <td className="py-3 text-right text-green-400 font-medium">{formatRupiah(row.profit)}</td>
                            <td className="py-3 text-right">
                              <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                                parseFloat(row.marginPct) >= 30 ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'
                              }`}>
                                {row.marginPct}%
                              </span>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                    {report.dailyData.length > 0 && (
                      <tfoot>
                        <tr className="border-t-2 border-gray-600">
                          <td className="py-3 font-bold text-white">TOTAL</td>
                          <td className="py-3 text-right font-bold text-gray-400">{report.count}</td>
                          <td className="py-3 text-right font-bold text-orange-400">{formatRupiah(report.totalOmset)}</td>
                          <td className="py-3 text-right font-bold text-red-400">{formatRupiah(report.totalHpp)}</td>
                          <td className="py-3 text-right font-bold text-green-400">{formatRupiah(report.totalProfit)}</td>
                          <td className="py-3 text-right">
                            <span className="px-2 py-0.5 bg-green-500/20 text-green-400 rounded-full text-xs font-bold">
                              {report.marginPct}%
                            </span>
                          </td>
                        </tr>
                      </tfoot>
                    )}
                  </table>
                </div>
              )}

              {activeTab === 'produk' && (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="text-gray-400 border-b border-gray-700">
                        <th className="py-2 text-left">#</th>
                        <th className="py-2 text-left">Produk</th>
                        <th className="py-2 text-right">Qty</th>
                        <th className="py-2 text-right">Omset</th>
                        <th className="py-2 text-right">Profit</th>
                        <th className="py-2 text-right">Margin</th>
                      </tr>
                    </thead>
                    <tbody>
                      {report.itemData.length === 0 ? (
                        <tr><td colSpan={6} className="py-8 text-center text-gray-500">Tidak ada data</td></tr>
                      ) : (
                        report.itemData.map((item, i) => (
                          <tr key={item.name} className="border-b border-gray-700/50 hover:bg-gray-700/30">
                            <td className="py-3 text-gray-500 w-8">{i + 1}</td>
                            <td className="py-3 text-white">{item.name}</td>
                            <td className="py-3 text-right text-gray-400">{item.qty}x</td>
                            <td className="py-3 text-right text-orange-400 font-medium">{formatRupiah(item.omset)}</td>
                            <td className="py-3 text-right text-green-400">{formatRupiah(item.profit)}</td>
                            <td className="py-3 text-right">
                              <span className={`px-2 py-0.5 rounded-full text-xs ${
                                parseFloat(item.margin) >= 30 ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'
                              }`}>
                                {item.margin}%
                              </span>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              )}

              {activeTab === 'pembayaran' && (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {Object.entries(report.byPayment).length === 0 ? (
                    <div className="col-span-full text-center py-8 text-gray-500">Tidak ada data</div>
                  ) : (
                    Object.entries(report.byPayment)
                      .sort(([, a], [, b]) => b.total - a.total)
                      .map(([method, data]) => (
                        <div key={method} className="bg-gray-700 rounded-xl p-4">
                          <div className="text-2xl mb-2">
                            {method === 'Cash' ? '💵' : method === 'BCA' ? '🏦' : method === 'Qris' ? '📱' : '💳'}
                          </div>
                          <div className="font-semibold text-white">{method}</div>
                          <div className="text-orange-400 font-bold mt-1">{formatRupiah(data.total)}</div>
                          <div className="text-xs text-gray-400 mt-0.5">{data.count} transaksi</div>
                        </div>
                      ))
                  )}
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
