import { menu, shop } from './menu.js';

const MAX_QUANTITY = 50;
const CART_KEY = 'dapur-kopi-cart-v1';
const FAVORITES_KEY = 'dapur-kopi-favorites-v1';
const rupiah = new Intl.NumberFormat('id-ID', {
  style: 'currency', currency: 'IDR', maximumFractionDigits: 0,
});
const money = (value) => rupiah.format(value);
const escape = (value) => String(value).replace(/[&<>"']/g, (character) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[character]);

const catalog = new Map(menu.map((product) => [product.id, product]));
const products = document.querySelector('#products');
const search = document.querySelector('#search');
const filters = document.querySelector('.filters');
const filterButtons = [...filters.querySelectorAll('[data-filter]')];
const sheet = document.querySelector('#sheet');
const panel = document.querySelector('#sheet-content');
const toast = document.querySelector('#toast');
const demo = shop.demo || !/^628\d{7,12}$/.test(shop.whatsapp);
const shopClock = new Intl.DateTimeFormat('en-GB', {
  timeZone: shop.timeZone, weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
});
let filter = 'all';
let view = '';
let draft;
let note = '';
let openFrom;
let toastTimer;

function readList(key) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

function saveList(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // The current session still works when browser storage is unavailable.
  }
}

function isValidCartItem(item) {
  const product = catalog.get(item?.id);
  return product?.available && Number.isInteger(item.quantity)
    && item.quantity >= 1 && item.quantity <= MAX_QUANTITY
    && Array.isArray(item.choices) && item.choices.length === product.options.length
    && item.choices.every((choice, index) => Number.isInteger(choice)
      && Boolean(product.options[index].choices[choice]));
}

let cart = readList(CART_KEY).filter(isValidCartItem);
const favorites = new Set(readList(FAVORITES_KEY).filter((id) => catalog.has(id)));

function itemPrice(item) {
  const product = catalog.get(item.id);
  return product.options.reduce((price, group, index) => (
    price + group.choices[item.choices[index]].extra
  ), product.price);
}

function itemChoices(item) {
  const product = catalog.get(item.id);
  return product.options.map((group, index) => group.choices[item.choices[index]].label).join(' · ');
}

function total() {
  return cart.reduce((sum, item) => sum + itemPrice(item) * item.quantity, 0);
}

function updateCart() {
  saveList(CART_KEY, cart);
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  document.querySelectorAll('[data-count]').forEach((element) => {
    element.textContent = count;
  });
  document.querySelector('.cart-button').setAttribute('aria-label', 'Keranjang, ' + count + ' item');
  document.querySelector('#mobile-cart').hidden = count === 0;
  document.querySelector('#mobile-total').textContent = money(total());
}

function formatHours(hours) {
  return hours?.open && hours.close ? hours.open + '–' + hours.close : 'Tutup';
}

function updateHours() {
  const parts = shopClock.formatToParts(new Date());
  const day = parts.find(({ type }) => type === 'weekday').value;
  const hour = parts.find(({ type }) => type === 'hour').value;
  const minute = parts.find(({ type }) => type === 'minute').value;
  const time = hour + ':' + minute;
  const hours = shop.hours.find((entry) => entry.days.includes(day));
  const isOpen = Boolean(hours?.open && hours.close && time >= hours.open && time < hours.close);
  const status = document.querySelector('#hours-status');
  status.textContent = isOpen ? 'Sedang buka' : 'Sedang tutup';
  status.classList.toggle('is-open', isOpen);
  document.querySelector('#today-hours').textContent = hours?.open && hours.close
    ? formatHours(hours) + ' ' + shop.timeZoneLabel : 'Libur';
  document.querySelectorAll('#hours-list > div').forEach((row, index) => {
    row.toggleAttribute('data-today', shop.hours[index] === hours);
  });
}

function showShopInfo() {
  document.querySelector('#hours-zone').textContent = shop.timeZoneLabel;
  if (demo) document.querySelector('#hours-label').textContent += ' · Contoh';
  document.querySelector('#hours-list').innerHTML = shop.hours.map((hours) =>
    '<div><dt>' + escape(hours.label) + '</dt><dd>' + escape(formatHours(hours)) + '</dd></div>'
  ).join('');
  document.querySelector('#location-label').textContent = shop.location.label;
  const coords = shop.location.lat + ',' + shop.location.lng;
  document.querySelector('#maps-link').href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(coords);
  const socialLinks = document.querySelector('#social-links');
  for (const profile of shop.socials) {
    const link = document.createElement('a');
    const brand = profile.label.toLowerCase();
    const icon = ['instagram', 'tiktok', 'facebook'].includes(brand) ? brand : 'link';
    link.href = profile.url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.innerHTML = `<span class="link-icon" data-brand="${icon}"><svg aria-hidden="true"><use href="#icon-${icon}"/></svg></span><span>${escape(profile.label)}</span>`;
    socialLinks.append(link);
  }
  updateHours();
  document.querySelector('#hours-bar').hidden = false;
  document.querySelector('#info-kedai').hidden = false;
  setInterval(updateHours, 15000);
}

function showProducts() {
  const query = search.value.trim().toLocaleLowerCase('id');
  const visible = menu.filter((product) => {
    const matchesFilter = filter === 'all'
      || (filter === 'favorites' ? favorites.has(product.id) : product.category === filter);
    return matchesFilter && (product.name + ' ' + product.description).toLocaleLowerCase('id').includes(query);
  });
  products.innerHTML = visible.map((product) => {
    const favorite = favorites.has(product.id);
    return `
      <article class="product">
        <button class="product-media" type="button" data-action="product" data-id="${escape(product.id)}" aria-label="Lihat ${escape(product.name)}">
          <img src="./assets/${escape(product.image)}.webp" alt="" width="768" height="512" loading="lazy">
        </button>
        <button class="favorite" type="button" data-action="favorite" data-id="${escape(product.id)}" aria-label="Favorit ${escape(product.name)}" aria-pressed="${favorite}">${favorite ? '♥' : '♡'}</button>
        <div class="product-body">
          <h3>${escape(product.name)}</h3><p>${escape(product.description)}</p>
          <div class="product-bottom">
            <strong>${money(product.price)}</strong>
            ${product.available ? `
              <button class="product-cart" type="button" data-action="product" data-id="${escape(product.id)}" aria-label="Pilih ${escape(product.name)}">
                <svg aria-hidden="true"><use href="#icon-cart"/></svg>
              </button>` : '<span class="sold-out">Habis</span>'}
          </div>
        </div>
      </article>`;
  }).join('') || '<p class="empty">' + (filter === 'favorites' && !query ? 'Belum ada menu favorit.' : 'Menu yang dicari tidak ditemukan.') + '</p>';
}

function announce(message) {
  clearTimeout(toastTimer);
  toast.textContent = message;
  toastTimer = setTimeout(() => { toast.textContent = ''; }, 2400);
}

function openSheet(nextView) {
  view = nextView;
  if (!sheet.open) {
    openFrom = document.activeElement;
    sheet.showModal();
  }
  panel.querySelector('#sheet-title')?.focus({ preventScroll: true });
}

function stepper(quantity, action, index = '') {
  return `
    <div class="stepper">
      <button type="button" aria-label="Kurangi jumlah" data-action="${action}" data-index="${index}" data-step="-1" ${quantity === 1 ? 'disabled' : ''}>−</button>
      <output aria-label="Jumlah">${quantity}</output>
      <button type="button" aria-label="Tambah jumlah" data-action="${action}" data-index="${index}" data-step="1" ${quantity === MAX_QUANTITY ? 'disabled' : ''}>+</button>
    </div>`;
}

function showProduct(id, index = null) {
  const product = catalog.get(id);
  if (!product) return;
  const item = cart[index];
  draft = {
    id, index, quantity: item?.quantity ?? 1,
    choices: item ? [...item.choices] : product.options.map(() => 0),
  };
  panel.innerHTML = `
    <div class="sheet-main">
      <img class="sheet-product-image" src="./assets/${escape(product.image)}.webp" alt="">
      <h2 id="sheet-title" tabindex="-1">${escape(product.name)}</h2>
      <p>${escape(product.description)}</p>
      ${product.available ? product.options.map((group, groupIndex) => `
        <fieldset class="options">
          <legend>${escape(group.name)}</legend>
          <div class="choices">
            ${group.choices.map((choice, choiceIndex) => `
              <label class="choice">
                <input type="radio" name="option-${groupIndex}" data-group="${groupIndex}" value="${choiceIndex}" ${draft.choices[groupIndex] === choiceIndex ? 'checked' : ''}>
                ${escape(choice.label)}${choice.extra ? ' +' + money(choice.extra) : ''}
              </label>`).join('')}
          </div>
        </fieldset>`).join('') : '<p>Minuman ini sedang habis.</p>'}
    </div>
    ${product.available ? '<div class="sheet-footer"><div id="draft-stepper"></div><button class="button primary" type="button" data-action="add"></button></div>' : ''}`;
  if (product.available) updateDraft();
  openSheet('product');
}

function updateDraft() {
  const wrapper = panel.querySelector('#draft-stepper');
  if (!wrapper.firstElementChild) wrapper.innerHTML = stepper(draft.quantity, 'draft-step');
  const [minus, plus] = wrapper.querySelectorAll('button');
  minus.disabled = draft.quantity === 1;
  plus.disabled = draft.quantity === MAX_QUANTITY;
  wrapper.querySelector('output').value = draft.quantity;
  panel.querySelector('[data-action="add"]').textContent =
    (draft.index === null ? 'Tambah' : 'Simpan') + ' · ' + money(itemPrice(draft) * draft.quantity);
}

function addDraft() {
  if (!isValidCartItem(draft)) return;
  const { id, choices, quantity, index } = draft;
  const matching = cart.findIndex((item, itemIndex) => itemIndex !== index
    && item.id === id && item.choices.every((choice, group) => choice === choices[group]));
  if (matching >= 0 && cart[matching].quantity + quantity > MAX_QUANTITY) {
    panel.querySelector('#draft-limit')?.remove();
    panel.querySelector('.sheet-main').insertAdjacentHTML('beforeend',
      '<p id="draft-limit" role="alert">Maksimal ' + MAX_QUANTITY + ' item untuk varian ini.</p>');
    panel.querySelector('#draft-limit').scrollIntoView({ block: 'nearest' });
    return;
  }
  if (matching >= 0) {
    cart[matching].quantity += quantity;
    if (index !== null) cart.splice(index, 1);
  } else if (index !== null) {
    cart[index] = { id, choices, quantity };
  } else {
    cart.push({ id, choices, quantity });
  }
  updateCart();
  if (index !== null) showCart();
  else {
    sheet.close();
    announce('Item ditambahkan ke keranjang.');
  }
}

function showCart({ keepPosition = false } = {}) {
  const previousScroll = keepPosition ? panel.querySelector('.sheet-main')?.scrollTop : 0;
  panel.innerHTML = `
    <div class="sheet-main">
      <h2 id="sheet-title" tabindex="-1">Keranjang</h2>
      ${cart.length ? `
        <div class="cart-list">${cart.map((item, index) => `
          <article class="cart-item">
            <div class="cart-row">
              <strong>${escape(catalog.get(item.id).name)}</strong>
              <strong data-line-price>${money(itemPrice(item) * item.quantity)}</strong>
            </div>
            ${item.choices.length ? '<p>' + escape(itemChoices(item)) + '</p>' : ''}
            <div class="cart-tools">
              ${stepper(item.quantity, 'cart-step', index)}
              <div>
                <button type="button" class="text-button" data-action="edit" data-index="${index}">Ubah</button>
                <button type="button" class="text-button" data-action="remove" data-index="${index}">Hapus</button>
              </div>
            </div>
          </article>`).join('')}</div>
        <label class="note" for="order-note">Catatan pesanan (opsional)
          <textarea id="order-note" maxlength="200" placeholder="Contoh: ambil pukul 16.00"></textarea>
        </label>
        <div class="cart-summary"><span>Total pesanan</span><strong id="cart-total">${money(total())}</strong></div>`
        : '<p>Keranjang masih kosong.</p>'}
    </div>
    <div class="sheet-footer">
      ${cart.length ? '<button class="button primary" type="button" data-action="checkout">'
        + (demo ? 'Coba checkout WhatsApp' : 'Lanjut ke WhatsApp') + '</button>'
        : '<button class="button primary" type="button" data-action="close">Lihat menu</button>'}
    </div>`;
  if (cart.length) panel.querySelector('#order-note').value = note;
  openSheet('cart');
  panel.querySelector('.sheet-main').scrollTop = previousScroll || 0;
}

function changeCartQuantity(button) {
  const item = cart[Number(button.dataset.index)];
  item.quantity += Number(button.dataset.step);
  const row = button.closest('.cart-item');
  row.querySelector('output').value = item.quantity;
  row.querySelector('[data-step="-1"]').disabled = item.quantity === 1;
  row.querySelector('[data-step="1"]').disabled = item.quantity === MAX_QUANTITY;
  row.querySelector('[data-line-price]').textContent = money(itemPrice(item) * item.quantity);
  panel.querySelector('#cart-total').textContent = money(total());
  updateCart();
}

function orderText() {
  const lines = cart.map((item) => {
    const name = catalog.get(item.id).name;
    return item.quantity + ' × ' + name + ' — ' + money(itemPrice(item) * item.quantity)
      + (item.choices.length ? '\n   ' + itemChoices(item) : '');
  });
  return [
    ...(demo ? ['PESANAN DEMO · Untuk uji coba', ''] : []),
    'Halo ' + shop.name + ', saya mau pesan:',
    '', ...lines, '', 'Total pesanan: ' + money(total()),
    ...(note.trim() ? ['Catatan: ' + note.trim()] : []),
    '', 'Mohon konfirmasi pesanan dan waktu pengambilan. Terima kasih!',
  ].join('\n');
}

function showCheckout() {
  if (!cart.length) return;
  const text = orderText();
  const url = 'https://wa.me/' + (demo ? '' : shop.whatsapp) + '?text=' + encodeURIComponent(text);
  if (!demo) {
    window.location.assign(url);
    return;
  }
  panel.innerHTML = `
    <div class="sheet-main">
      <h2 id="sheet-title" tabindex="-1">Pratinjau pesanan</h2>
      <p>Draf ini bertanda demo. Buka WhatsApp, lalu pilih chat dengan nomor sendiri untuk mengujinya.</p>
      <pre class="order-preview"></pre>
    </div>
    <div class="sheet-footer preview-footer">
      <button class="button secondary" type="button" data-action="cart">Kembali</button>
      <button class="button secondary" type="button" data-action="copy">Salin draf</button>
      <a class="button primary" id="demo-whatsapp" target="_blank" rel="noopener noreferrer">Buka WhatsApp</a>
    </div>`;
  panel.querySelector('.order-preview').textContent = text;
  panel.querySelector('#demo-whatsapp').href = url;
  openSheet('preview');
}

document.addEventListener('click', async (event) => {
  const filterButton = event.target.closest('button[data-filter]');
  if (filterButton) {
    filter = filterButton.dataset.filter;
    filters.style.setProperty('--active-tab', filterButtons.indexOf(filterButton));
    filterButtons.forEach((button) => {
      button.setAttribute('aria-pressed', button === filterButton);
    });
    showProducts();
    return;
  }
  const button = event.target.closest('button[data-action]');
  if (!button) return;
  const { action, id, index, step } = button.dataset;
  switch (action) {
    case 'product': showProduct(id); break;
    case 'favorite':
      if (favorites.has(id)) favorites.delete(id);
      else favorites.add(id);
      saveList(FAVORITES_KEY, [...favorites]);
      if (filter === 'favorites') {
        showProducts();
        document.querySelector('[data-filter="favorites"]').focus();
      } else {
        button.textContent = favorites.has(id) ? '♥' : '♡';
        button.setAttribute('aria-pressed', favorites.has(id));
      }
      break;
    case 'cart': showCart(); break;
    case 'close':
      if (view === 'product' && draft.index !== null) showCart();
      else sheet.close();
      break;
    case 'draft-step':
      draft.quantity += Number(step);
      updateDraft();
      break;
    case 'add': addDraft(); break;
    case 'edit': showProduct(cart[index].id, Number(index)); break;
    case 'remove':
      cart.splice(Number(index), 1);
      if (!cart.length) note = '';
      updateCart();
      showCart({ keepPosition: true });
      break;
    case 'cart-step': changeCartQuantity(button); break;
    case 'checkout': showCheckout(); break;
    case 'copy':
      try {
        await navigator.clipboard.writeText(orderText());
        button.textContent = 'Pesan disalin';
      } catch {
        const range = document.createRange();
        range.selectNodeContents(panel.querySelector('.order-preview'));
        window.getSelection()?.removeAllRanges();
        window.getSelection()?.addRange(range);
        button.textContent = 'Pilih dan salin teks';
      }
      break;
  }
});

panel.addEventListener('change', (event) => {
  if (view !== 'product' || !event.target.matches('[data-group]')) return;
  draft.choices[Number(event.target.dataset.group)] = Number(event.target.value);
  panel.querySelector('#draft-limit')?.remove();
  updateDraft();
});
panel.addEventListener('input', (event) => {
  if (event.target.id === 'order-note') note = event.target.value;
});
sheet.addEventListener('click', (event) => {
  if (event.target === sheet) sheet.querySelector('.close-button').click();
});
sheet.addEventListener('cancel', (event) => {
  if (view === 'product' && draft.index !== null) {
    event.preventDefault();
    showCart();
  }
});
sheet.addEventListener('close', () => {
  if (openFrom?.isConnected && openFrom.getClientRects().length) openFrom.focus({ preventScroll: true });
  else document.querySelector('.cart-button').focus({ preventScroll: true });
});
search.addEventListener('input', showProducts);

document.querySelector('#demo-label').hidden = !demo;
document.querySelector('#footer-year').textContent = new Date().getFullYear();
showShopInfo();
showProducts();
updateCart();
