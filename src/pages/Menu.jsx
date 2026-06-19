// src/pages/Menu.jsx
import React, { useState } from 'react';
import { MENU_ITEMS, MENU_CATEGORIES, formatRupiah } from '../data/menuData';

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('SEMUA');
  const [search, setSearch] = useState('');

  const filtered = MENU_ITEMS.filter(item => {
    const matchSearch = item.nama.toLowerCase().includes(search.toLowerCase());
    const matchCat = activeCategory === 'SEMUA' || item.kategori === activeCategory;
    return matchSearch && matchCat;
  });

  const categories = ['SEMUA', ...MENU_CATEGORIES];

  return (
    <div className="space-y-5">
      <h1 className="text-2xl font-bold text-white">🍽️ Menu & Harga</h1>

      {/* Search & filter */}
      <input
        value={search}
        onChange={e => setSearch(e.target.value)}
        placeholder="🔍 Cari menu..."
        className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-orange-500"
      />
      <div className="flex gap-2 overflow-x-auto pb-1">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
              activeCategory === cat ? 'bg-orange-500 text-white' : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3 text-center">
        <div className="bg-gray-800 border border-gray-700 rounded-xl p-3">
          <div className="text-xl font-bold text-white">{filtered.length}</div>
          <div className="text-xs text-gray-400">Menu</div>
        </div>
        <div className="bg-gray-800 border border-gray-700 rounded-xl p-3">
          <div className="text-xl font-bold text-orange-400">
            {formatRupiah(Math.min(...filtered.map(i => i.harga)))}
          </div>
          <div className="text-xs text-gray-400">Harga Min</div>
        </div>
        <div className="bg-gray-800 border border-gray-700 rounded-xl p-3">
          <div className="text-xl font-bold text-orange-400">
            {formatRupiah(Math.max(...filtered.map(i => i.harga)))}
          </div>
          <div className="text-xs text-gray-400">Harga Max</div>
        </div>
      </div>

      {/* Menu list */}
      <div className="bg-gray-800 rounded-2xl border border-gray-700 overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-gray-400 border-b border-gray-700 bg-gray-750">
              <th className="py-3 px-4 text-left">Menu</th>
              <th className="py-3 px-4 text-left hidden md:table-cell">Kategori</th>
              <th className="py-3 px-4 text-right">Harga Jual</th>
              <th className="py-3 px-4 text-right hidden sm:table-cell">HPP</th>
              <th className="py-3 px-4 text-right hidden sm:table-cell">Margin</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr><td colSpan={5} className="py-10 text-center text-gray-500">Menu tidak ditemukan</td></tr>
            ) : (
              filtered.map(item => {
                const margin = item.hpp > 0 ? ((item.harga - item.hpp) / item.harga * 100).toFixed(0) : null;
                return (
                  <tr key={item.id} className="border-b border-gray-700/50 hover:bg-gray-700/30 transition-colors">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <span className="text-xl">{item.emoji}</span>
                        <div>
                          <div className="text-white font-medium">{item.nama}</div>
                          <div className="text-xs text-gray-500">per {item.satuan}</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4 hidden md:table-cell">
                      <span className="px-2 py-0.5 bg-gray-700 text-gray-300 rounded-full text-xs">{item.kategori}</span>
                    </td>
                    <td className="py-3 px-4 text-right font-bold text-orange-400">{formatRupiah(item.harga)}</td>
                    <td className="py-3 px-4 text-right hidden sm:table-cell text-gray-400">
                      {item.hpp > 0 ? formatRupiah(item.hpp) : <span className="text-gray-600">—</span>}
                    </td>
                    <td className="py-3 px-4 text-right hidden sm:table-cell">
                      {margin ? (
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                          parseInt(margin) >= 30 ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'
                        }`}>
                          {margin}%
                        </span>
                      ) : (
                        <span className="text-gray-600 text-xs">—</span>
                      )}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Info */}
      <div className="bg-blue-500/10 border border-blue-500/30 rounded-xl p-4 text-sm text-blue-300">
        💡 Untuk mengubah harga menu, edit file <code className="bg-blue-500/20 px-1 rounded">src/data/menuData.js</code> lalu deploy ulang ke Netlify.
        Atau hubungi developer untuk fitur manajemen menu via Firebase.
      </div>
    </div>
  );
}
