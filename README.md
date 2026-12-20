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
- **Backup & pulihkan** (file `.json`) serta **impor/ekspor Excel (CSV)**.

## Penyimpanan data

Data disimpan **di HP/browser yang dipakai** (localStorage), tidak di server. Artinya:

- Gratis dan tetap bisa dipakai tanpa internet.
- **Buat backup secara rutin** (menu Lainnya → Pengaturan & Backup → *Buat / kirim backup*), lalu kirim file backupnya ke WhatsApp atau Google Drive. Aplikasi akan mengingatkan kalau sudah 7 hari belum backup.
- Untuk memantau dari HP lain, pakai tombol *Kirim laporan via WhatsApp*. Bisa juga dengan memulihkan file backup di HP lain (datanya hanya salinan, tidak sinkron otomatis).
- Jangan hapus data browser (Clear browsing data / Hapus data situs), karena data toko akan ikut terhapus.

## Memasukkan ratusan barang sekaligus

1. Buka Pengaturan → *Unduh template CSV*.
2. Isi template di Excel atau Google Sheets dengan kolom `nama;kategori;satuan;stok;harga_beli;harga_jual;stok_minimum;lokasi;supplier;catatan`.
3. Simpan sebagai CSV, lalu buka Pengaturan → *Impor barang dari CSV*. Barang yang namanya sudah ada akan diperbarui.

## Memasang di HP

Buka alamat aplikasi di Chrome, lalu ketuk menu ⋮ dan pilih **Tambahkan ke layar utama** / **Instal aplikasi**.

## Teknis

Hanya berisi HTML, CSS, dan JavaScript biasa, tanpa proses build. Semua file langsung disajikan oleh GitHub Pages.

- `index.html`: kerangka halaman
- `js/store.js`: penyimpanan dan logika data (stok, penjualan, pesanan, belanja, CSV, backup)
- `js/app.js`: tampilan dan navigasi
- `sw.js`: service worker untuk mode offline (naikkan versi `CACHE` setiap ada perubahan file)
