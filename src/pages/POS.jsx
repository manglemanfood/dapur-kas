// src/pages/POS.jsx
import React, { useState, useMemo } from 'react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db, auth } from '../firebase';
import { MENU_ITEMS, MENU_CATEGORIES, formatRupiah } from '../data/menuData';
import toast from 'react-hot-toast';

export default function POS() {
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('SEMUA');
  const [customerName, setCustomerName] = useState('');
  const [keterangan, setKeterangan] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('BCA');
  const [loading, setLoading] = useState(false);
  const [showReceipt, setShowReceipt] = useState(false);
  const [lastOrder, setLastOrder] = useState(null);

  const categories = ['SEMUA', ...MENU_CATEGORIES];

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter(item => {
      const matchSearch = item.nama.toLowerCase().includes(search.toLowerCase());
      const matchCategory = activeCategory === 'SEMUA' || item.kategori === activeCategory;
      return matchSearch && matchCategory;
    });
  }, [search, activeCategory]);

  const addToCart = (item) => {
    setCart(prev => {
      const existing = prev.find(c => c.id === item.id);
      if (existing) {
        return prev.map(c => c.id === item.id ? { ...c, qty: c.qty + 1 } : c);
      }
      return [...prev, { ...item, qty: 1 }];
    });
    toast.success(`${item.nama} ditambahkan`, { duration: 1000 });
  };

  const updateQty = (id, delta) => {
    setCart(prev => {
      const updated = prev.map(c => c.id === id ? { ...c, qty: c.qty + delta } : c);
      return updated.filter(c => c.qty > 0);
    });
  };

  const removeFromCart = (id) => {
    setCart(prev => prev.filter(c => c.id !== id));
  };

  const total = cart.reduce((sum, item) => sum + item.harga * item.qty, 0);
  const totalHpp = cart.reduce((sum, item) => sum + item.hpp * item.qty, 0);
  const totalProfit = total - totalHpp;

  const handleCheckout = async () => {
    if (cart.length === 0) {
      toast.error('Keranjang masih kosong!');
      return;
    }
    setLoading(true);
    try {
      const today = new Date().toISOString().split('T')[0];
      const orderNum = `ORD-${Date.now()}`;

      // Save each cart item as a transaction
      const batch = cart.map(item => ({
        tanggal: today,
        orderNum,
        nama: customerName || 'Pelanggan',
        keterangan: keterangan || '',
        item: item.nama,
        kategori: item.kategori,
        harga: item.harga,
        qty: item.qty,
        total: item.harga * item.qty,
        hpp: item.hpp * item.qty,
        profit: (item.harga - item.hpp) * item.qty,
        tf: paymentMethod,
        status: 'Lunas',
        createdAt: serverTimestamp(),
        uid: auth.currentUser?.uid,
      }));

      for (const trx of batch) {
        await addDoc(collection(db, 'transactions'), trx);
      }

      setLastOrder({ cart: [...cart], total, totalHpp, totalProfit, customerName, keterangan, paymentMethod, orderNum, date: today });
      setShowReceipt(true);
      setCart([]);
      setCustomerName('');
      setKeterangan('');
      toast.success('Transaksi berhasil disimpan! 🎉');
    } catch (err) {
      toast.error('Gagal menyimpan: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  if (showReceipt && lastOrder) {
    return <Receipt order={lastOrder} onClose={() => setShowReceipt(false)} />;
  }

  return (
    <div className="flex gap-4 h-full" style={{ minHeight: 'calc(100vh - 120px)' }}>
      {/* Left: Menu */}
      <div className="flex-1 flex flex-col min-w-0">
        <div className="mb-4">
          <h1 className="text-2xl font-bold text-white mb-4">🛒 POS Kasir</h1>

          {/* Search */}
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="🔍 Cari menu..."
            className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-orange-500 mb-3"
          />

          {/* Categories */}
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                  activeCategory === cat
                    ? 'bg-orange-500 text-white'
                    : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Menu Grid */}
        <div className="flex-1 overflow-y-auto">
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3">
            {filteredItems.map(item => (
              <button
                key={item.id}
                onClick={() => addToCart(item)}
                className="bg-gray-800 hover:bg-gray-750 border border-gray-700 hover:border-orange-500/50 rounded-xl p-4 text-left transition-all duration-200 hover:shadow-lg hover:shadow-orange-500/10 group active:scale-95"
              >
                <div className="text-3xl mb-2 group-hover:scale-110 transition-transform">{item.emoji}</div>
                <div className="text-white text-sm font-medium leading-tight mb-1 line-clamp-2">{item.nama}</div>
                <div className="text-xs text-gray-500 mb-2">{item.kategori}</div>
                <div className="text-orange-400 font-bold text-sm">{formatRupiah(item.harga)}</div>
                {item.hpp > 0 && (
                  <div className="text-xs text-green-500 mt-0.5">
                    Margin: {Math.round(((item.harga - item.hpp) / item.harga) * 100)}%
                  </div>
                )}
              </button>
            ))}
          </div>
          {filteredItems.length === 0 && (
            <div className="text-center py-16 text-gray-500">
              <div className="text-4xl mb-2">🔍</div>
              <div>Menu tidak ditemukan</div>
            </div>
          )}
        </div>
      </div>

      {/* Right: Cart */}
      <div className="w-80 flex-shrink-0 flex flex-col bg-gray-800 rounded-2xl border border-gray-700 overflow-hidden">
        <div className="p-4 border-b border-gray-700">
          <h2 className="font-bold text-white">🛒 Keranjang ({cart.length} item)</h2>
        </div>

        {/* Customer info */}
        <div className="p-4 border-b border-gray-700 space-y-2">
          <input
            value={customerName}
            onChange={e => setCustomerName(e.target.value)}
            placeholder="Nama pelanggan (opsional)"
            className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-sm text-white placeholder-gray-500 focus:outline-none focus:border-orange-500"
          />
          <input
            value={keterangan}
            onChange={e => setKeterangan(e.target.value)}
            placeholder="Keterangan / lokasi (opsional)"
            className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-sm text-white placeholder-gray-500 focus:outline-none focus:border-orange-500"
          />
        </div>

        {/* Cart items */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {cart.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              <div className="text-4xl mb-2">🛒</div>
              <div className="text-sm">Keranjang kosong</div>
              <div className="text-xs mt-1">Pilih menu di sebelah kiri</div>
            </div>
          ) : (
            cart.map(item => (
              <div key={item.id} className="bg-gray-700 rounded-xl p-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-white leading-tight">{item.emoji} {item.nama}</div>
                    <div className="text-xs text-orange-400 mt-1">{formatRupiah(item.harga)} / {item.satuan}</div>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-red-400 hover:text-red-300 text-xs flex-shrink-0"
                  >✕</button>
                </div>
                <div className="flex items-center justify-between mt-2">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateQty(item.id, -1)}
                      className="w-7 h-7 bg-gray-600 hover:bg-gray-500 rounded-lg text-white text-sm font-bold transition-colors"
                    >−</button>
                    <span className="text-white font-bold w-8 text-center">{item.qty}</span>
                    <button
                      onClick={() => updateQty(item.id, 1)}
                      className="w-7 h-7 bg-orange-500 hover:bg-orange-600 rounded-lg text-white text-sm font-bold transition-colors"
                    >+</button>
                  </div>
                  <div className="text-white font-bold text-sm">{formatRupiah(item.harga * item.qty)}</div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Payment */}
        <div className="p-4 border-t border-gray-700 space-y-3">
          <div>
            <label className="text-xs text-gray-400 mb-1 block">Metode Pembayaran</label>
            <div className="grid grid-cols-3 gap-2">
              {['Cash', 'BCA', 'BRI', 'Mandiri', 'Qris', 'Transfer'].map(method => (
                <button
                  key={method}
                  onClick={() => setPaymentMethod(method)}
                  className={`py-2 rounded-lg text-xs font-medium transition-colors ${
                    paymentMethod === method
                      ? 'bg-orange-500 text-white'
                      : 'bg-gray-700 text-gray-400 hover:bg-gray-600'
                  }`}
                >
                  {method}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5 py-2 border-t border-gray-700">
            <div className="flex justify-between text-sm text-gray-400">
              <span>Total HPP</span>
              <span>{formatRupiah(totalHpp)}</span>
            </div>
            <div className="flex justify-between text-sm text-green-400">
              <span>Estimasi Profit</span>
              <span>{formatRupiah(totalProfit)}</span>
            </div>
            <div className="flex justify-between text-lg font-bold text-white pt-1 border-t border-gray-700">
              <span>Total</span>
              <span className="text-orange-400">{formatRupiah(total)}</span>
            </div>
          </div>

          <button
            onClick={handleCheckout}
            disabled={loading || cart.length === 0}
            className="w-full py-4 bg-orange-500 hover:bg-orange-600 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold text-lg rounded-xl transition-colors duration-200 shadow-lg shadow-orange-500/25"
          >
            {loading ? '⏳ Memproses...' : `✅ Bayar ${formatRupiah(total)}`}
          </button>
        </div>
      </div>
    </div>
  );
}

function Receipt({ order, onClose }) {
  const handlePrint = () => window.print();

  return (
    <div className="max-w-md mx-auto">
      <div className="bg-gray-800 rounded-2xl border border-gray-700 overflow-hidden">
        {/* Header */}
        <div className="bg-orange-500 p-6 text-center text-white">
          <div className="text-4xl mb-2">🍽️</div>
          <div className="font-bold text-xl">Dapur Kas Mang Leman</div>
          <div className="text-orange-100 text-sm mt-1">Struk Pembayaran</div>
        </div>

        <div className="p-6 space-y-4">
          {/* Order info */}
          <div className="space-y-2 text-sm">
            <div className="flex justify-between text-gray-400">
              <span>No. Order</span>
              <span className="text-white font-mono">{order.orderNum}</span>
            </div>
            <div className="flex justify-between text-gray-400">
              <span>Tanggal</span>
              <span className="text-white">{new Date().toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
            </div>
            {order.customerName && (
              <div className="flex justify-between text-gray-400">
                <span>Pelanggan</span>
                <span className="text-white">{order.customerName}</span>
              </div>
            )}
            {order.keterangan && (
              <div className="flex justify-between text-gray-400">
                <span>Lokasi</span>
                <span className="text-white">{order.keterangan}</span>
              </div>
            )}
            <div className="flex justify-between text-gray-400">
              <span>Pembayaran</span>
              <span className="text-white">{order.paymentMethod}</span>
            </div>
          </div>

          {/* Items */}
          <div className="border-t border-gray-700 pt-4 space-y-2">
            {order.cart.map(item => (
              <div key={item.id} className="flex justify-between text-sm">
                <div>
                  <span className="text-white">{item.nama}</span>
                  <span className="text-gray-500 ml-2">×{item.qty}</span>
                </div>
                <span className="text-orange-400 font-medium">{formatRupiah(item.harga * item.qty)}</span>
              </div>
            ))}
          </div>

          {/* Total */}
          <div className="border-t border-gray-700 pt-4 space-y-2">
            <div className="flex justify-between text-2xl font-bold text-white">
              <span>TOTAL</span>
              <span className="text-orange-400">{formatRupiah(order.total)}</span>
            </div>
          </div>

          {/* Thank you */}
          <div className="text-center py-4 border-t border-gray-700">
            <div className="text-lg">🙏</div>
            <div className="text-gray-400 text-sm">Terima kasih sudah memesan!</div>
            <div className="text-gray-600 text-xs mt-1">Dapur Kas Mang Leman</div>
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <button
              onClick={handlePrint}
              className="flex-1 py-3 bg-gray-700 hover:bg-gray-600 text-white rounded-xl font-medium transition-colors"
            >
              🖨️ Print
            </button>
            <button
              onClick={onClose}
              className="flex-1 py-3 bg-orange-500 hover:bg-orange-600 text-white rounded-xl font-medium transition-colors"
            >
              ✅ Transaksi Baru
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
