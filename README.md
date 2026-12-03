# Dapur Kopi

Katalog kopi, minuman non-kopi, dan camilan dengan pilihan varian, favorit, keranjang, dan draf pesanan WhatsApp. Dibuat dengan HTML, CSS, dan JavaScript. Keranjang serta favorit tersimpan di browser. Catatan pesanan hanya tersimpan selama halaman terbuka.

## Coba di komputer

Jalankan `python3 -m http.server 8080` di direktori repo, lalu buka <http://localhost:8080>.

## Ubah katalog

Edit `menu.js` untuk mengatur nama, harga dasar dan tambahan (rupiah), opsi, serta ketersediaan. Setel `available: false` untuk menandai produk habis. Letakkan foto WebP di `assets/` sesuai nilai `image`. Menu, harga, dan ilustrasi minuman pada versi awal adalah contoh.

## Jam, lokasi, dan media sosial

Atur `shop.hours` di `menu.js` dengan satu jadwal untuk setiap hari dan jam 24 jam (`HH:mm`). Status buka mengikuti `Asia/Jayapura` (WIT), bukan zona waktu perangkat pengunjung. Untuk hari libur, kosongkan jam `open` dan `close` pada jadwal hari tersebut. Ganti `shop.location.lat` dan `shop.location.lng` untuk memperbarui pin Google Maps, lalu edit `shop.location.label` dan `shop.socials` dengan informasi kedai.

## WhatsApp dan hosting

GitHub Pages dipakai untuk demo. Mode demo membuka WhatsApp dengan draf berlabel demo tanpa menentukan penerima. Pilih chat dengan nomor sendiri untuk uji coba. Salin draf jika perangkat tidak bisa membuka WhatsApp.

Untuk menerima pesanan nyata, host file statis ini di hosting produksi seperti Coolify. Isi `shop.whatsapp` dengan nomor WhatsApp bisnis yang diawali `628`, lalu setel `shop.demo` ke `false`. Browser akan membuka WhatsApp dengan pesan yang sudah terisi. Pelanggan mengirim pesannya sendiri dan toko mengonfirmasi pesanan via chat.

## Deploy demo

Aktifkan **Settings > Pages > Deploy from a branch**, pilih **main** dan **/(root)**. Semua URL aset relatif sehingga katalog dapat berjalan pada subpath repo.
