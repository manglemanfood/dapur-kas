// src/pages/Dashboard.jsx
import React, { useState, useEffect, useMemo } from 'react';
import { collection, query, where, getDocs, orderBy, limit } from 'firebase/firestore';
import { db } from '../firebase';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { formatRupiah } from '../data/menuData';

const COLORS = ['#f97316', '#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899'];

export default function Dashboard() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [period, setPeriod] = useState('30'); // days

  useEffect(() => {
    fetchTransactions();
  }, [period]);

  const fetchTransactions = async () => {
    setLoading(true);
    try {
      const daysAgo = new Date();
      daysAgo.setDate(daysAgo.getDate() - parseInt(period));
      const dateStr = daysAgo.toISOString().split('T')[0];

      const q = query(
        collection(db, 'transactions'),
        where('tanggal', '>=', dateStr),
        orderBy('tanggal', 'desc')
      );
      const snap = await getDocs(q);
      setTransactions(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const stats = useMemo(() => {
    const totalOmset = transactions.reduce((s, t) => s + (t.total || 0), 0);
    const totalHpp = transactions.reduce((s, t) => s + (t.hpp || 0), 0);
    const totalProfit = transactions.reduce((s, t) => s + (t.profit || 0), 0);
    const marginPct = totalOmset > 0 ? (totalProfit / totalOmset * 100).toFixed(1) : 0;

    // Daily chart
    const byDate = {};
    transactions.forEach(t => {
      if (!byDate[t.tanggal]) byDate[t.tanggal] = { omset: 0, profit: 0, count: 0 };
      byDate[t.tanggal].omset += t.total || 0;
      byDate[t.tanggal].profit += t.profit || 0;
      byDate[t.tanggal].count += 1;
    });
    const dailyData = Object.entries(byDate)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([date, d]) => ({
        date: new Date(date).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' }),
        omset: d.omset,
        profit: d.profit,
        count: d.count,
      }));

    // By item
    const byItem = {};
    transactions.forEach(t => {
      if (!byItem[t.item]) byItem[t.item] = { total: 0, qty: 0, profit: 0 };
      byItem[t.item].total += t.total || 0;
      byItem[t.item].qty += t.qty || 1;
      byItem[t.item].profit += t.profit || 0;
    });
    const topItems = Object.entries(byItem)
      .sort(([, a], [, b]) => b.total - a.total)
      .slice(0, 6)
      .map(([name, d]) => ({ name: name.length > 20 ? name.slice(0, 20) + '…' : name, ...d }));

    // By category
    const byCat = {};
    transactions.forEach(t => {
      const cat = t.kategori || 'Lainnya';
      if (!byCat[cat]) byCat[cat] = 0;
      byCat[cat] += t.total || 0;
    });
    const catData = Object.entries(byCat)
      .sort(([, a], [, b]) => b - a)
      .map(([name, value]) => ({ name, value }));

    // Payment methods
    const byPayment = {};
    transactions.forEach(t => {
      const p = t.tf || 'Cash';
      byPayment[p] = (byPayment[p] || 0) + (t.total || 0);
    });

    return { totalOmset, totalHpp, totalProfit, marginPct, dailyData, topItems, catData, byPayment, count: transactions.length };
  }, [transactions]);

  const StatCard = ({ title, value, sub, icon, color = 'orange' }) => {
    const colors = {
      orange: 'border-orange-500/30 bg-orange-500/10 text-orange-400',
      green: 'border-green-500/30 bg-green-500/10 text-green-400',
      blue: 'border-blue-500/30 bg-blue-500/10 text-blue-400',
      purple: 'border-purple-500/30 bg-purple-500/10 text-purple-400',
    };
    return (
      <div className={`rounded-2xl border p-5 ${colors[color]}`}>
        <div className="flex items-start justify-between">
          <div>
            <div className="text-sm text-gray-400 mb-1">{title}</div>
            <div className={`text-2xl font-bold ${color === 'orange' ? 'text-orange-400' : color === 'green' ? 'text-green-400' : color === 'blue' ? 'text-blue-400' : 'text-purple-400'}`}>
              {value}
            </div>
            {sub && <div className="text-xs text-gray-500 mt-1">{sub}</div>}
          </div>
          <div className="text-3xl">{icon}</div>
        </div>
      </div>
    );
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="text-4xl mb-2 animate-spin">⚙️</div>
          <div className="text-gray-400">Memuat data...</div>
        </div>
      </div>
    );
  }

  const today = new Date().toISOString().split('T')[0];
  const todayTrx = transactions.filter(t => t.tanggal === today);
  const todayOmset = todayTrx.reduce((s, t) => s + (t.total || 0), 0);
  const todayProfit = todayTrx.reduce((s, t) => s + (t.profit || 0), 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold text-white">📊 Dashboard</h1>
          <p className="text-gray-400 text-sm mt-1">
            {new Date().toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>
        <div className="flex gap-2">
          {[
            { v: '7', l: '7 Hari' },
            { v: '30', l: '30 Hari' },
            { v: '90', l: '3 Bulan' },
            { v: '365', l: '1 Tahun' },
          ].map(({ v, l }) => (
            <button
              key={v}
              onClick={() => setPeriod(v)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                period === v ? 'bg-orange-500 text-white' : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
              }`}
            >
              {l}
            </button>
          ))}
        </div>
      </div>

      {/* Today quick stats */}
      <div className="bg-gray-800 border border-orange-500/30 rounded-2xl p-5">
        <div className="text-sm text-orange-400 font-medium mb-3">🌟 Hari Ini</div>
        <div className="grid grid-cols-3 gap-4">
          <div>
            <div className="text-2xl font-bold text-white">{formatRupiah(todayOmset)}</div>
            <div className="text-xs text-gray-400">Omset</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-green-400">{formatRupiah(todayProfit)}</div>
            <div className="text-xs text-gray-400">Profit</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-blue-400">{todayTrx.length}</div>
            <div className="text-xs text-gray-400">Transaksi</div>
          </div>
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Omset" value={formatRupiah(stats.totalOmset)} sub={`${stats.count} transaksi`} icon="💰" color="orange" />
        <StatCard title="Total Profit" value={formatRupiah(stats.totalProfit)} sub={`Margin ${stats.marginPct}%`} icon="📈" color="green" />
        <StatCard title="Total HPP" value={formatRupiah(stats.totalHpp)} sub="Harga Pokok Produksi" icon="🏭" color="blue" />
        <StatCard title="Rata-rata/Hari" value={formatRupiah(stats.dailyData.length > 0 ? stats.totalOmset / stats.dailyData.length : 0)} sub={`${stats.dailyData.length} hari aktif`} icon="📅" color="purple" />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Daily chart */}
        <div className="lg:col-span-2 bg-gray-800 rounded-2xl border border-gray-700 p-5">
          <h3 className="font-semibold text-white mb-4">📈 Omset & Profit Harian</h3>
          {stats.dailyData.length === 0 ? (
            <div className="h-48 flex items-center justify-center text-gray-500">Belum ada data</div>
          ) : (
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={stats.dailyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="date" tick={{ fill: '#9ca3af', fontSize: 11 }} />
                <YAxis tick={{ fill: '#9ca3af', fontSize: 11 }} tickFormatter={v => `${(v/1000).toFixed(0)}k`} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151', borderRadius: 8 }}
                  labelStyle={{ color: '#fff' }}
                  formatter={(val, name) => [formatRupiah(val), name === 'omset' ? 'Omset' : 'Profit']}
                />
                <Bar dataKey="omset" fill="#f97316" radius={[4, 4, 0, 0]} name="omset" />
                <Bar dataKey="profit" fill="#10b981" radius={[4, 4, 0, 0]} name="profit" />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>

        {/* Category pie */}
        <div className="bg-gray-800 rounded-2xl border border-gray-700 p-5">
          <h3 className="font-semibold text-white mb-4">🍽️ Per Kategori</h3>
          {stats.catData.length === 0 ? (
            <div className="h-48 flex items-center justify-center text-gray-500">Belum ada data</div>
          ) : (
            <>
              <ResponsiveContainer width="100%" height={180}>
                <PieChart>
                  <Pie data={stats.catData} dataKey="value" cx="50%" cy="50%" outerRadius={70} stroke="none">
                    {stats.catData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                  </Pie>
                  <Tooltip
                    contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151', borderRadius: 8 }}
                    formatter={(val) => [formatRupiah(val)]}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="space-y-1 mt-2">
                {stats.catData.slice(0, 5).map((item, i) => (
                  <div key={item.name} className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: COLORS[i % COLORS.length] }} />
                      <span className="text-gray-400 truncate max-w-[100px]">{item.name}</span>
                    </div>
                    <span className="text-white font-medium">{formatRupiah(item.value)}</span>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Top items */}
      <div className="bg-gray-800 rounded-2xl border border-gray-700 p-5">
        <h3 className="font-semibold text-white mb-4">🏆 Menu Terlaris</h3>
        {stats.topItems.length === 0 ? (
          <div className="text-center py-8 text-gray-500">Belum ada data</div>
        ) : (
          <div className="space-y-3">
            {stats.topItems.map((item, i) => (
              <div key={item.name} className="flex items-center gap-4">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                  i === 0 ? 'bg-yellow-500 text-black' : i === 1 ? 'bg-gray-400 text-black' : i === 2 ? 'bg-orange-700 text-white' : 'bg-gray-700 text-gray-400'
                }`}>
                  {i + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm text-white font-medium truncate">{item.name}</div>
                  <div className="flex items-center gap-4 mt-1">
                    <div className="h-1.5 bg-gray-700 rounded-full flex-1 max-w-32">
                      <div
                        className="h-1.5 bg-orange-500 rounded-full"
                        style={{ width: `${(item.total / stats.topItems[0].total) * 100}%` }}
                      />
                    </div>
                    <span className="text-xs text-gray-400">{item.qty}x terjual</span>
                  </div>
                </div>
                <div className="text-right flex-shrink-0">
                  <div className="text-orange-400 font-semibold text-sm">{formatRupiah(item.total)}</div>
                  <div className="text-green-400 text-xs">+{formatRupiah(item.profit)}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
