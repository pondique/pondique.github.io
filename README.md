# Aplikasi Toko Bangunan

Aplikasi web sederhana untuk menggantikan buku catatan toko bangunan. Bisa dibuka di HP lewat browser, dipasang ke layar utama seperti aplikasi biasa, dan tetap jalan tanpa internet.

## Fitur

- **Daftar barang**: nama, kategori, satuan, stok, harga beli dan jual, stok minimum, lokasi (mis. Mobil Box), supplier. Bisa dicari dan difilter, dan barang yang stoknya menipis ditandai.
- **Jual (kasir)**: pilih barang, atur jumlah dan harga (bisa ditawar), beri diskon, catat nama dan kota pembeli, lalu pilih lunas atau belum lunas/DP. Stok berkurang otomatis.
- **Nota**: dikirim lewat WhatsApp atau dicetak. Pembayaran susulan dan pembatalan penjualan juga dicatat di sini.
- **Pesanan pelanggan**: barang yang sudah dibayar pelanggan tapi masih perlu dibelikan. Statusnya *Belum dibelanjakan → Siap diserahkan → Selesai*.
- **Daftar belanja mingguan**: otomatis berisi barang pesanan, dan bisa ditambah barang yang stoknya menipis. Centang barang saat belanja. Setelah *Selesai belanja*, stok bertambah dan harga beli ikut diperbarui.
- **Cek stok mobil box**: hitung ulang stok fisik, lalu koreksi semua sekaligus.
- **Laporan**: omzet, laba kotor, uang diterima, belanja stok, barang terlaris, dan penjualan per kota.
- **Belum lunas (piutang)**: daftar pembeli yang masih berutang.
- **Kirim laporan via WhatsApp**: ringkasan harian untuk anggota keluarga yang ikut memantau.
- **Bukti transfer**: foto langsung pakai kamera atau ambil dari galeri (mis. screenshot kiriman pembeli). Bisa dilampirkan di penjualan, pembayaran susulan, dan pesanan, lalu ditandai 📎 di daftar.
- **Backup & pulihkan** (file `.json`, termasuk foto bukti transfer) serta **impor/ekspor Excel (CSV)**.

## Penyimpanan data

Ada dua mode:

**Mode offline** (bawaan, jika `js/firebase-config.js` berisi `null`): data disimpan **di HP/browser yang dipakai** (IndexedDB), tidak di server.
- Gratis dan tetap bisa dipakai tanpa internet.
- **Buat backup secara rutin** lewat Lainnya → Pengaturan & Backup → *Buat / kirim backup*. Aplikasi akan mengingatkan kalau sudah 7 hari belum backup.
- Untuk memantau dari HP lain, pakai tombol *Kirim laporan via WhatsApp*.

**Mode online** (Firebase): data juga disimpan online. Data bisa dilihat dari beberapa HP, tetap aman walaupun HP hilang, dan tetap bisa dipakai tanpa sinyal karena sinkron otomatis begitu ada sinyal. Hanya email yang diizinkan yang bisa masuk. Cara mengaktifkannya ada di **[SETUP-FIREBASE.md](SETUP-FIREBASE.md)**.

## Memasukkan ratusan barang sekaligus

1. Buka Pengaturan → *Unduh template CSV*.
2. Isi template di Excel atau Google Sheets dengan kolom `nama;kategori;satuan;stok;harga_beli;harga_jual;stok_minimum;lokasi;supplier;catatan`.
3. Simpan sebagai CSV, lalu buka Pengaturan → *Impor barang dari CSV*. Barang yang namanya sudah ada akan diperbarui.

## Memasang di HP

Buka alamat aplikasi di Chrome, lalu ketuk menu ⋮ dan pilih **Tambahkan ke layar utama** / **Instal aplikasi**.

## Teknis

Hanya berisi HTML, CSS, dan JavaScript biasa, tanpa proses build. Semua file langsung disajikan oleh GitHub Pages.

- `index.html`: kerangka halaman
- `js/store.js`: penyimpanan di HP (IndexedDB) dan logika data (stok, penjualan, pesanan, belanja, CSV, backup)
- `js/cloud.js`: sinkron ke Firebase (login email, Firestore, sinkron per catatan dengan penanda waktu server)
- `js/photos.js`: foto bukti transfer (diperkecil ke JPEG, disimpan di IndexedDB; versi online diunggah ke Firestore `toko/utama/photos`)
- `js/firebase-config.js`: konfigurasi Firebase (`null` = mode offline)
- `js/app.js`: tampilan dan navigasi
- `firestore.rules`: aturan keamanan Firestore (daftar email yang diizinkan)
- `vendor/firebase/`: Firebase JS SDK 12.19.0 (compat), disimpan di repo agar bisa dipakai offline
- `sw.js`: service worker untuk mode offline (naikkan versi `CACHE` setiap ada perubahan file)
