// Isi nomor bisnis berformat 628… saat memasang versi produksi.
export const shop = {
  name: 'Dapur Kopi',
  whatsapp: '',
  demo: true,
  timeZone: 'Asia/Jayapura',
  timeZoneLabel: 'WIT',
  hours: [
    { label: 'Senin–Kamis', days: ['Mon', 'Tue', 'Wed', 'Thu'], open: '09:00', close: '21:00' },
    { label: 'Jumat–Sabtu', days: ['Fri', 'Sat'], open: '09:00', close: '22:00' },
    { label: 'Minggu', days: ['Sun'], open: '10:00', close: '21:00' },
  ],
  location: { label: 'Merauke, Papua Selatan · Titik contoh', lat: -8.4932, lng: 140.403 },
  socials: [
    { label: 'Instagram', url: 'https://example.com/?sosmed=instagram' },
    { label: 'TikTok', url: 'https://example.com/?sosmed=tiktok' },
    { label: 'Facebook', url: 'https://example.com/?sosmed=facebook' },
  ],
};

const serving = { name: 'Penyajian', choices: [{ label: 'Dingin', extra: 0 }, { label: 'Panas', extra: 0 }] };
const size = { name: 'Ukuran', choices: [{ label: 'Reguler', extra: 0 }, { label: 'Besar', extra: 5000 }] };
const sweetness = {
  name: 'Kemanisan',
  choices: [
    { label: 'Normal', extra: 0 },
    { label: 'Kurang manis', extra: 0 },
    { label: 'Tanpa gula tambahan', extra: 0 },
  ],
};
const extraShot = {
  name: 'Tambahan',
  choices: [{ label: 'Tanpa tambahan', extra: 0 }, { label: 'Ekstra espresso', extra: 5000 }],
};

const milkCoffee = [serving, size, sweetness, extraShot];
const milkDrink = [serving, size, sweetness];
const icedDrink = [size, sweetness];

export const menu = [
  {
    id: 'kopi-gula-aren', name: 'Kopi Susu Gula Aren', category: 'coffee',
    description: 'Espresso, susu segar, dan gula aren yang harum.',
    image: 'kopi', price: 24000, available: true, options: milkCoffee,
  },
  {
    id: 'americano', name: 'Americano', category: 'coffee',
    description: 'Espresso dengan air, ringan dan tetap kuat.',
    image: 'americano', price: 19000, available: true, options: [serving, size, extraShot],
  },
  {
    id: 'cappuccino', name: 'Cappuccino', category: 'coffee',
    description: 'Espresso panas dengan susu dan busa lembut.',
    image: 'cappuccino', price: 26000, available: true, options: [size, extraShot],
  },
  {
    id: 'caramel-latte', name: 'Caramel Latte', category: 'coffee',
    description: 'Espresso dan susu dengan karamel wangi.',
    image: 'caramel', price: 29000, available: true, options: milkCoffee,
  },
  {
    id: 'vanilla-latte', name: 'Vanilla Latte', category: 'coffee',
    description: 'Latte lembut dengan sentuhan vanila.',
    image: 'vanilla', price: 28000, available: true, options: milkCoffee,
  },
  {
    id: 'cold-brew', name: 'Cold Brew', category: 'coffee',
    description: 'Kopi seduh dingin dengan rasa bersih dan halus.',
    image: 'cold-brew', price: 27000, available: true, options: icedDrink,
  },
  {
    id: 'matcha-latte', name: 'Matcha Latte', category: 'other',
    description: 'Matcha yang lembut dengan susu segar.',
    image: 'matcha', price: 28000, available: true, options: milkDrink,
  },
  {
    id: 'dark-chocolate', name: 'Dark Chocolate', category: 'other',
    description: 'Cokelat pekat dengan susu dan sentuhan kakao.',
    image: 'chocolate', price: 25000, available: true, options: milkDrink,
  },
  {
    id: 'strawberry-milk', name: 'Strawberry Milk', category: 'other',
    description: 'Susu dingin dengan saus stroberi.',
    image: 'strawberry', price: 26000, available: true, options: icedDrink,
  },
  {
    id: 'thai-tea', name: 'Thai Milk Tea', category: 'other',
    description: 'Teh Thailand dengan susu dan es.',
    image: 'thai-tea', price: 22000, available: true, options: icedDrink,
  },
  {
    id: 'lemon-tea', name: 'Iced Lemon Tea', category: 'other',
    description: 'Teh dingin dengan lemon segar.',
    image: 'lemon-tea', price: 18000, available: true, options: icedDrink,
  },
  {
    id: 'croissant', name: 'Butter Croissant', category: 'snack',
    description: 'Pastri mentega berlapis yang renyah.',
    image: 'croissant', price: 21000, available: true, options: [],
  },
  {
    id: 'roti-bakar', name: 'Roti Bakar Cokelat Keju', category: 'snack',
    description: 'Roti panggang dengan cokelat dan keju parut.',
    image: 'roti-bakar', price: 23000, available: true,
    options: [{ name: 'Tambahan', choices: [{ label: 'Standar', extra: 0 }, { label: 'Ekstra keju', extra: 4000 }] }],
  },
  {
    id: 'kentang-goreng', name: 'Kentang Goreng', category: 'snack',
    description: 'Kentang goreng renyah dengan pilihan saus.',
    image: 'kentang', price: 19000, available: true,
    options: [{ name: 'Saus', choices: [{ label: 'Saus tomat', extra: 0 }, { label: 'Sambal', extra: 0 }] }],
  },
  {
    id: 'pisang-goreng', name: 'Pisang Goreng', category: 'snack',
    description: 'Pisang goreng hangat dengan lapisan renyah.',
    image: 'pisang', price: 18000, available: true,
    options: [{ name: 'Tambahan', choices: [{ label: 'Standar', extra: 0 }, { label: 'Cokelat dan keju', extra: 5000 }] }],
  },
];
