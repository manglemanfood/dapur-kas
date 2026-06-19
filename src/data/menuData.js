// src/data/menuData.js
// Data menu Dapur Kas Mang Leman

export const MENU_CATEGORIES = [
  'LELE', 'AYAM MENTAH', 'AYAM MATANG', 'RICEBOWL', 'MIE',
  'DIMSUM', 'CAMILAN', 'JUICE', 'TUMISAN', 'PUDING', 'LAINNYA'
];

export const MENU_ITEMS = [
  // === LELE ===
  { id: 'lele3', nama: 'Lele 3 Ekor', kategori: 'LELE', harga: 21000, hpp: 14922, satuan: 'porsi', emoji: '🐟' },
  { id: 'lele5', nama: 'Lele 5 Ekor', kategori: 'LELE', harga: 35000, hpp: 24870, satuan: 'porsi', emoji: '🐟' },
  { id: 'telur_puyuh', nama: 'Telur Puyuh', kategori: 'LELE', harga: 15000, hpp: 12829, satuan: 'pack', emoji: '🥚' },

  // === AYAM MENTAH ===
  { id: 'ayam_mayo_mentah', nama: 'Ayam Mayo (Mentah)', kategori: 'AYAM MENTAH', harga: 26000, hpp: 0, satuan: 'porsi', emoji: '🍗' },
  { id: 'ayam_taichan_mentah', nama: 'Ayam Taichan (Mentah)', kategori: 'AYAM MENTAH', harga: 26000, hpp: 0, satuan: 'porsi', emoji: '🍗' },
  { id: 'ayam_teriyaki_mentah', nama: 'Ayam Teriyaki (Mentah)', kategori: 'AYAM MENTAH', harga: 26000, hpp: 0, satuan: 'porsi', emoji: '🍗' },
  { id: 'ayam_daun_jeruk_mentah', nama: 'Ayam Daun Jeruk (Mentah)', kategori: 'AYAM MENTAH', harga: 26000, hpp: 0, satuan: 'porsi', emoji: '🍗' },
  { id: 'steak_ayam_mentah', nama: 'Steak Ayam (Mentah)', kategori: 'AYAM MENTAH', harga: 26000, hpp: 0, satuan: 'porsi', emoji: '🍗' },
  { id: 'karaage_tartar_mentah', nama: 'Karaage Tartar (Mentah)', kategori: 'AYAM MENTAH', harga: 26000, hpp: 0, satuan: 'porsi', emoji: '🍗' },
  { id: 'karaage_teriyaki_mentah', nama: 'Karaage Teriyaki (Mentah)', kategori: 'AYAM MENTAH', harga: 26000, hpp: 0, satuan: 'porsi', emoji: '🍗' },
  { id: 'karaage_salted_egg_mentah', nama: 'Karaage Salted Egg (Mentah)', kategori: 'AYAM MENTAH', harga: 26000, hpp: 0, satuan: 'porsi', emoji: '🍗' },

  // === AYAM MATANG ===
  { id: 'ayam_mayo_matang', nama: 'Ayam Mayo (Matang)', kategori: 'AYAM MATANG', harga: 35000, hpp: 0, satuan: 'porsi', emoji: '🍖' },
  { id: 'ayam_taichan_matang', nama: 'Ayam Taichan (Matang)', kategori: 'AYAM MATANG', harga: 35000, hpp: 0, satuan: 'porsi', emoji: '🍖' },
  { id: 'ayam_teriyaki_matang', nama: 'Ayam Teriyaki (Matang)', kategori: 'AYAM MATANG', harga: 35000, hpp: 0, satuan: 'porsi', emoji: '🍖' },
  { id: 'ayam_daun_jeruk_matang', nama: 'Ayam Daun Jeruk (Matang)', kategori: 'AYAM MATANG', harga: 35000, hpp: 0, satuan: 'porsi', emoji: '🍖' },
  { id: 'steak_ayam_matang', nama: 'Steak Ayam (Matang)', kategori: 'AYAM MATANG', harga: 35000, hpp: 0, satuan: 'porsi', emoji: '🍖' },
  { id: 'karaage_bbq_matang', nama: 'Kaarage BBQ HS (Matang)', kategori: 'AYAM MATANG', harga: 35000, hpp: 0, satuan: 'porsi', emoji: '🍖' },
  { id: 'karaage_tartar_matang', nama: 'Karaage Tartar (Matang)', kategori: 'AYAM MATANG', harga: 35000, hpp: 0, satuan: 'porsi', emoji: '🍖' },

  // === RICEBOWL ===
  { id: 'rb_daun_jeruk', nama: 'Ricebowl Ayam Daun Jeruk', kategori: 'RICEBOWL', harga: 23000, hpp: 8823, satuan: 'porsi', emoji: '🍚' },
  { id: 'rb_teriyaki', nama: 'Ricebowl Teriyaki', kategori: 'RICEBOWL', harga: 23000, hpp: 8823, satuan: 'porsi', emoji: '🍚' },
  { id: 'rb_mayo', nama: 'Ricebowl Ayam Mayo', kategori: 'RICEBOWL', harga: 23000, hpp: 8823, satuan: 'porsi', emoji: '🍚' },
  { id: 'rb_taichan', nama: 'Ricebowl Ayam Taichan', kategori: 'RICEBOWL', harga: 23000, hpp: 8823, satuan: 'porsi', emoji: '🍚' },
  { id: 'rb_steak', nama: 'Ricebowl Steak Ayam', kategori: 'RICEBOWL', harga: 23000, hpp: 8823, satuan: 'porsi', emoji: '🍚' },
  { id: 'rb_salted_egg', nama: 'Ricebowl Salted Egg', kategori: 'RICEBOWL', harga: 23000, hpp: 8823, satuan: 'porsi', emoji: '🍚' },
  { id: 'rb_karaage_tartar', nama: 'Ricebowl Karaage Tartar', kategori: 'RICEBOWL', harga: 23000, hpp: 8823, satuan: 'porsi', emoji: '🍚' },
  { id: 'rb_karaage_mentai', nama: 'Ricebowl Karaage Mentai', kategori: 'RICEBOWL', harga: 23000, hpp: 8823, satuan: 'porsi', emoji: '🍚' },
  { id: 'rb_karaage_teriyaki', nama: 'Ricebowl Karaage Teriyaki', kategori: 'RICEBOWL', harga: 23000, hpp: 8823, satuan: 'porsi', emoji: '🍚' },
  { id: 'rb_karaage_bbq', nama: 'Ricebowl Karaage BBQ HS', kategori: 'RICEBOWL', harga: 23000, hpp: 8823, satuan: 'porsi', emoji: '🍚' },
  { id: 'rb_sambal_matah', nama: 'Ricebowl Ayam Sambal Matah', kategori: 'RICEBOWL', harga: 23000, hpp: 8823, satuan: 'porsi', emoji: '🍚' },
  { id: 'rb_ayam_senyum', nama: 'Rice Bowl Ayam Senyum', kategori: 'RICEBOWL', harga: 23000, hpp: 8823, satuan: 'porsi', emoji: '🍚' },
  { id: 'rb_cumi_lava', nama: 'Ricebowl Baby Cumi Lava', kategori: 'RICEBOWL', harga: 25000, hpp: 8823, satuan: 'porsi', emoji: '🍚' },
  { id: 'rb_petung_gongso', nama: 'RB Petung Mini Gongso', kategori: 'RICEBOWL', harga: 23000, hpp: 8823, satuan: 'porsi', emoji: '🍚' },

  // === MIE ===
  { id: 'mie_hot_lava', nama: 'Hot Lava Chicken Mie', kategori: 'MIE', harga: 15000, hpp: 11824, satuan: 'porsi', emoji: '🍜' },
  { id: 'mie_yamin_manis', nama: 'Mie Ayam Yamin Manis', kategori: 'MIE', harga: 15000, hpp: 11824, satuan: 'porsi', emoji: '🍜' },
  { id: 'mie_teriyaki', nama: 'Mie Ayam Teriyaki', kategori: 'MIE', harga: 15000, hpp: 11824, satuan: 'porsi', emoji: '🍜' },
  { id: 'mie_blackpepper', nama: 'Mie Ayam Blackpepper', kategori: 'MIE', harga: 15000, hpp: 11824, satuan: 'porsi', emoji: '🍜' },
  { id: 'sapo_tahu', nama: 'Sapo Tahu Ayam', kategori: 'MIE', harga: 20000, hpp: 0, satuan: 'porsi', emoji: '🍲' },

  // === DIMSUM ===
  { id: 'dimsum_creamy', nama: 'DIMSUM Creamy', kategori: 'DIMSUM', harga: 20000, hpp: 11000, satuan: 'porsi', emoji: '🥟' },
  { id: 'dimsum_mentai', nama: 'Dimsum Mentai', kategori: 'DIMSUM', harga: 20000, hpp: 11000, satuan: 'porsi', emoji: '🥟' },
  { id: 'dimsum_blackpepper', nama: 'Dimsum Blackpepper', kategori: 'DIMSUM', harga: 20000, hpp: 11000, satuan: 'porsi', emoji: '🥟' },
  { id: 'dimsum_chili_oil', nama: 'Dimsum Chili Oil', kategori: 'DIMSUM', harga: 20000, hpp: 11000, satuan: 'porsi', emoji: '🥟' },

  // === CAMILAN ===
  { id: 'basreng', nama: 'Basreng Pedas Daun Jeruk', kategori: 'CAMILAN', harga: 10000, hpp: 5000, satuan: 'pack', emoji: '🌶️' },
  { id: 'sosis_kriuk', nama: 'Sosis Kriuk Pedas Daun Jeruk', kategori: 'CAMILAN', harga: 10000, hpp: 5000, satuan: 'pack', emoji: '🌶️' },
  { id: 'makaroni', nama: 'Makaroni Pedas Daun Jeruk', kategori: 'CAMILAN', harga: 10000, hpp: 5000, satuan: 'pack', emoji: '🌶️' },
  { id: 'pangsit', nama: 'Pangsit Pedas Daun Jeruk', kategori: 'CAMILAN', harga: 10000, hpp: 5000, satuan: 'pack', emoji: '🌶️' },
  { id: 'cemilan_pedas', nama: 'Cemilan Pedas', kategori: 'CAMILAN', harga: 10000, hpp: 5000, satuan: 'pack', emoji: '🌶️' },
  { id: 'sambal_kecombrang', nama: 'Sambal Kecombrang Sachet', kategori: 'CAMILAN', harga: 5000, hpp: 2000, satuan: 'sachet', emoji: '🫙' },

  // === JUICE ===
  { id: 'jus_mangga', nama: 'Jus Mangga', kategori: 'JUICE', harga: 15000, hpp: 8100, satuan: 'cup', emoji: '🥤' },
  { id: 'jus_kiwi', nama: 'Jus Kiwi', kategori: 'JUICE', harga: 15000, hpp: 9900, satuan: 'cup', emoji: '🥤' },
  { id: 'jus_sunrise', nama: 'Jus SunriseFresh (Guava x Orange)', kategori: 'JUICE', harga: 15000, hpp: 7650, satuan: 'cup', emoji: '🥤' },
  { id: 'jus_sunnyavo', nama: 'Jus SunnyAvo (Avo x Mango)', kategori: 'JUICE', harga: 15000, hpp: 9150, satuan: 'cup', emoji: '🥤' },
  { id: 'jus_sunsetberry', nama: 'Jus SunsetBerry (Mango x Strawberry)', kategori: 'JUICE', harga: 15000, hpp: 8550, satuan: 'cup', emoji: '🥤' },
  { id: 'jeruk_murni', nama: 'Jeruk Murni Botol', kategori: 'JUICE', harga: 15000, hpp: 7000, satuan: 'botol', emoji: '🍊' },

  // === TUMISAN ===
  { id: 'tumis_pokcoy', nama: 'Tumis Pokcoy Tofu', kategori: 'TUMISAN', harga: 20000, hpp: 0, satuan: 'porsi', emoji: '🥬' },
  { id: 'tumis_kailan', nama: 'Tumis Kailan Saus Tiram', kategori: 'TUMISAN', harga: 20000, hpp: 0, satuan: 'porsi', emoji: '🥬' },
  { id: 'tumis_ceciwis', nama: 'Tumis Ceciwis Jamur', kategori: 'TUMISAN', harga: 20000, hpp: 0, satuan: 'porsi', emoji: '🥬' },
  { id: 'tumis_buncis', nama: 'Tumis Buncis Oreg Tempe', kategori: 'TUMISAN', harga: 20000, hpp: 0, satuan: 'porsi', emoji: '🥬' },

  // === PUDING ===
  { id: 'puding_coklat', nama: 'Puding Coklat', kategori: 'PUDING', harga: 10000, hpp: 0, satuan: 'cup', emoji: '🍮' },
  { id: 'cheesecake_choco', nama: 'Cheesecake Choco', kategori: 'PUDING', harga: 15000, hpp: 0, satuan: 'cup', emoji: '🍮' },
  { id: 'cheesecake_matcha', nama: 'Cheesecake Matcha', kategori: 'PUDING', harga: 15000, hpp: 0, satuan: 'cup', emoji: '🍮' },
];

export const formatRupiah = (num) => {
  if (!num && num !== 0) return 'Rp 0';
  return 'Rp ' + Math.round(num).toLocaleString('id-ID');
};

export const parseRupiah = (str) => {
  if (!str) return 0;
  return parseFloat(String(str).replace(/[Rp\s.]/g, '').replace(',', '.')) || 0;
};
