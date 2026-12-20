# Panduan Mengaktifkan Versi Online (Firebase)

Versi online menyimpan data toko di Firebase (layanan gratis dari Google). Dengan begitu:

- data bisa dilihat dan diubah dari beberapa HP (misalnya HP ayah dan HP anak),
- data aman walaupun HP hilang atau rusak,
- aplikasi tetap bisa dipakai tanpa sinyal, lalu menyinkronkan diri otomatis begitu ada sinyal.

Lakukan langkah-langkah berikut **sekali saja**, sebaiknya dari laptop. Waktu yang dibutuhkan sekitar 15 menit.

---

## 1. Buat proyek Firebase

1. Buka https://console.firebase.google.com dan masuk dengan akun Google.
2. Klik **Create a project** (atau **Buat proyek**).
3. Beri nama, misalnya `toko-bangunan`, lalu klik **Continue**.
4. Matikan **Google Analytics** (tidak diperlukan), lalu klik **Create project**. Tunggu sampai selesai, lalu klik **Continue**.

## 2. Aktifkan login dengan email & password

1. Di menu kiri, buka **Build → Authentication**, lalu klik **Get started**.
2. Di tab **Sign-in method**, pilih **Email/Password**, aktifkan tombol **Enable** yang pertama, lalu klik **Save**.
3. Buka tab **Users**, lalu klik **Add user** dan buat dua akun:
   - email & password untuk **ayah**
   - email & password untuk **kamu**

   Sebaiknya pakai email asli supaya fitur "Lupa password" bisa dipakai.
4. (Disarankan) Buka tab **Settings → User actions**, lalu **hilangkan centang** pada *Enable create (sign-up)* dan klik **Save**. Dengan begitu, orang lain tidak bisa membuat akun sendiri.

## 3. Buat database Firestore

1. Di menu kiri, buka **Build → Firestore Database**, lalu klik **Create database**.
2. **Location**: pilih `asia-southeast2 (Jakarta)`, lalu klik **Next**.
3. Pilih **Start in production mode**, lalu klik **Create**.
4. Setelah database jadi, buka tab **Rules**.
5. Hapus semua isinya, lalu salin isi file [`firestore.rules`](firestore.rules) dari repo ini.
6. **Ganti** `email-ayah@gmail.com` dan `email-kamu@gmail.com` dengan email yang tadi dibuat di langkah 2, ditulis dengan huruf kecil semua.
7. Klik **Publish**.

## 4. Ambil kode konfigurasi aplikasi

1. Klik ikon ⚙️ di samping **Project Overview** (kiri atas), lalu pilih **Project settings**.
2. Gulir ke bagian **Your apps**, lalu klik ikon **`</>`** (Web).
3. Isi nama aplikasi, misalnya `toko-web`. **Jangan** centang Firebase Hosting. Lalu klik **Register app**.
4. Akan muncul kode seperti ini:

   ```js
   const firebaseConfig = {
     apiKey: "AIza....",
     authDomain: "toko-bangunan-xxxx.firebaseapp.com",
     projectId: "toko-bangunan-xxxx",
     storageBucket: "toko-bangunan-xxxx.firebasestorage.app",
     messagingSenderId: "1234567890",
     appId: "1:1234567890:web:abcdef123456"
   };
   ```

5. **Salin bagian di dalam kurung kurawal `{ ... }`**, lalu:
   - kirim ke Claude agar dipasangkan, **atau**
   - edit sendiri file [`js/firebase-config.js`](js/firebase-config.js) di GitHub, ganti `null` dengan isi tersebut, lalu Commit.

> Kode konfigurasi ini **bukan rahasia** dan aman dipasang di repo publik. Keamanan data diatur oleh aturan di langkah 3: hanya email yang terdaftar yang bisa membaca data.

## 5. Mulai pakai

1. Buka https://pondique.github.io di HP. Kalau versi lama masih muncul, tutup lalu buka lagi aplikasinya.
2. Akan muncul layar **Masuk**. Masukkan email & password ayah.
   - Kalau di HP ayah sudah ada data dari versi offline, data itu otomatis dikirim ke online.
3. Di HP kamu, masuk dengan email & password kamu. Data toko akan terunduh otomatis.
   - Kalau HP kamu sudah berisi data percobaan, pilih **"Pakai data online saja"**.

Ikon di pojok kanan atas menunjukkan status sinkron:

| Ikon | Arti |
|---|---|
| ☁️ | Semua data sudah tersimpan online |
| ⏳ | Sedang mengirim perubahan |
| 📴 | Tidak ada sinyal. Perubahan disimpan di HP dan akan dikirim otomatis nanti |
| ⚠️ | Ada masalah. Ketuk ikon untuk melihat keterangannya |

## Batas gratis

Paket gratis Firebase (Spark) mencakup 50.000 kali baca dan 20.000 kali tulis per hari, serta penyimpanan 1 GB. Aplikasi ini hanya mengambil data yang berubah, jadi pemakaian toko biasa jauh di bawah batas tersebut. Foto bukti transfer diperkecil menjadi sekitar 100–300 KB per foto, sehingga 1 GB cukup untuk ribuan foto. Foto juga hanya diunduh ke HP lain ketika dibuka. Paket gratis tidak memerlukan kartu kredit dan tidak akan pernah menagih biaya.

## Menambah atau mencabut akses

- **Menambah orang** (misalnya karyawan): buat akunnya di Authentication → Users, lalu tambahkan emailnya di Firestore → Rules dan klik Publish.
- **Mencabut akses**: hapus emailnya dari Rules dan klik Publish, lalu hapus atau nonaktifkan akunnya di Authentication → Users.
