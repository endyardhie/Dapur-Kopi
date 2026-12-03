// Ganti nilai ini dengan nomor WhatsApp bisnis, dalam format internasional 628….
// Nomor contoh sengaja tidak bisa dipakai. Gunakan hosting produksi sebelum mengaktifkan pesanan nyata.
export const shop = {
  name: 'Dapur Kopi',
  whatsapp: '6200000000000',
  demo: true,
};

const sizes = [
  { label: 'Reguler', extra: 0 },
  { label: 'Besar', extra: 5000 },
];

const sweetness = [
  { label: 'Normal', extra: 0 },
  { label: 'Kurang manis', extra: 0 },
  { label: 'Tanpa gula tambahan', extra: 0 },
];

export const menu = [
  {
    id: 'kopi-gula-aren',
    name: 'Kopi Susu Gula Aren',
    category: 'coffee',
    description: 'Espresso, susu segar, dan gula aren yang harum.',
    image: 'kopi',
    price: 24000,
    available: true,
    options: [
      { name: 'Penyajian', choices: [{ label: 'Dingin', extra: 0 }, { label: 'Panas', extra: 0 }] },
      { name: 'Ukuran', choices: sizes },
      { name: 'Kemanisan', choices: sweetness },
      { name: 'Tambahan', choices: [{ label: 'Tanpa tambahan', extra: 0 }, { label: 'Ekstra espresso', extra: 5000 }] },
    ],
  },
  {
    id: 'matcha-latte',
    name: 'Matcha Latte',
    category: 'other',
    description: 'Matcha yang lembut dengan susu segar.',
    image: 'matcha',
    price: 28000,
    available: true,
    options: [
      { name: 'Penyajian', choices: [{ label: 'Dingin', extra: 0 }, { label: 'Panas', extra: 0 }] },
      { name: 'Ukuran', choices: sizes },
      { name: 'Kemanisan', choices: sweetness },
    ],
  },
  {
    id: 'dark-chocolate',
    name: 'Dark Chocolate',
    category: 'other',
    description: 'Cokelat pekat dengan susu dan sentuhan kakao.',
    image: 'chocolate',
    price: 25000,
    available: true,
    options: [
      { name: 'Penyajian', choices: [{ label: 'Dingin', extra: 0 }, { label: 'Panas', extra: 0 }] },
      { name: 'Ukuran', choices: sizes },
      { name: 'Kemanisan', choices: sweetness },
    ],
  },
];
