/* Konfigurasi Firebase untuk versi online.
 * Biarkan null = mode offline (data hanya di HP ini).
 * Untuk mengaktifkan versi online, ganti null dengan isi "firebaseConfig" dari
 * Firebase Console (lihat SETUP-FIREBASE.md), contohnya:
 *
 * window.FIREBASE_CONFIG = {
 *   apiKey: "AIza...",
 *   authDomain: "nama-proyek.firebaseapp.com",
 *   projectId: "nama-proyek",
 *   storageBucket: "nama-proyek.firebasestorage.app",
 *   messagingSenderId: "1234567890",
 *   appId: "1:1234567890:web:abcdef"
 * };
 *
 * Kode ini aman dipasang di repo publik: keamanan data diatur oleh aturan
 * Firestore (firestore.rules), bukan oleh kerahasiaan konfigurasi ini.
 */
window.FIREBASE_CONFIG = window.FIREBASE_CONFIG || null;
