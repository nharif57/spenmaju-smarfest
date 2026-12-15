/**
 * =========================================================================
 * KONFIGURASI FIREBASE — SPENMAJU SMARTFEST (Babak Final)
 * =========================================================================
 * File ini dipakai bersama oleh index.html (layar penonton), admin.html
 * (panel admin utama), dan juri.html (panel juri/penilaian personal).
 *
 * LANGKAH SETUP (lakukan SEKALI saja sebelum acara):
 * 1. Buka https://console.firebase.google.com -> buat project baru
 *    (boleh pakai project Firebase yang sama dengan ARENA57, atau baru).
 * 2. Di dalam project, klik ikon roda gigi -> "Project settings".
 * 3. Scroll ke "Your apps" -> klik ikon web "</>" -> daftarkan app baru
 *    (nama bebas, misal "smartfest-final") -> Firebase akan menampilkan
 *    objek firebaseConfig seperti di bawah ini. SALIN nilainya ke sini.
 * 4. Di menu kiri Firebase Console, buka "Build" -> "Realtime Database"
 *    -> klik "Create Database" -> pilih lokasi "asia-southeast1"
 *    (Singapura, paling dekat ke Indonesia) -> mulai dalam "test mode"
 *    dulu agar cepat jalan (nanti amankan dengan Rules, lihat README).
 * 5. Ganti SEMUA nilai "GANTI_..." di bawah ini dengan nilai asli dari
 *    Firebase Console kamu. Jangan hapus tanda kutip "".
 * =========================================================================
 */

const firebaseConfig = {
  apiKey: "GANTI_DENGAN_API_KEY_ANDA",
  authDomain: "GANTI_PROJECT_ID.firebaseapp.com",
  databaseURL: "https://GANTI_PROJECT_ID-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "GANTI_PROJECT_ID",
  storageBucket: "GANTI_PROJECT_ID.appspot.com",
  messagingSenderId: "GANTI_SENDER_ID",
  appId: "GANTI_APP_ID"
};

// Inisialisasi Firebase (jangan diubah di bawah ini)
firebase.initializeApp(firebaseConfig);
const db = firebase.database();

// Semua data acara ini disimpan di satu "folder" bernama smartfestFinal,
// supaya kalau project Firebase yang sama dipakai untuk acara lain,
// datanya tidak akan tercampur.
const ROOT = db.ref('smartfestFinal');
const REF_META = ROOT.child('meta');
const REF_TEAMS = ROOT.child('teams');
const REF_JUDGES = ROOT.child('judges');
const REF_CRITERIA = ROOT.child('personalCriteria');
const REF_PERSONAL_SCORES = ROOT.child('personalScores');
const REF_LOG = ROOT.child('log');
const REF_BUZZER = REF_META.child('buzzer'); // status bel digital: { open, winner, pressedAt }
