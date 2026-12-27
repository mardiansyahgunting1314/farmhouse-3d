<img src="web/gambar/ikon.png" width="96" alt="Ikon Farmhouse">

# Farmhouse

Aplikasi Android untuk melihat dan berjalan di dalam desain rumah 6 x 10 m. Semua data ada di dalam aplikasi, jadi tidak perlu internet dan tidak meminta izin apa pun.

## Isi rumah
- Dua kamar tidur, ruang keluarga, ruang makan dengan empat kursi, dapur, dan toilet.
- Ruang tamu di teras depan, serta teras belakang.
- Garasi untuk satu mobil dan satu motor, bisa dibangun menyusul.

Perkiraan biaya bangunnya Rp149,7 juta. Garasi sekitar Rp19,8 juta lagi.

## Memasang di ponsel atau tablet
1. Unduh `Farmhouse.apk` dari [halaman rilis](https://github.com/mardiansyahgunting1314/farmhouse-3d/releases/latest). Perlu Android 8 atau lebih baru.
2. Buka berkasnya, lalu izinkan pemasangan dari sumber ini bila diminta.

Kalau rumahnya tidak muncul, perbarui **Android System WebView** dan **Chrome** di Play Store.

## Cara memakai
- **Intro:** penjelasan aplikasi, alasan, konsep, kelebihan dan kekurangan, estimasi biaya, serta kontak. Buka lagi lewat tombol **Tentang**.
- **Lihat luar / Lihat dalam:** geser untuk memutar, cubit untuk memperbesar.
- **Jalan di rumah:** lingkaran kiri untuk berjalan, geser layar ke arah yang ingin dilihat, ketuk tulisan di tengah untuk membuka pintu, lemari, atau gorden. Di komputer: W A S D untuk jalan, mouse untuk melihat, E untuk membuka, Shift untuk lari, Spasi untuk lompat.
- **Tombol kembali:** keluar dari mode jalan; tekan dua kali untuk menutup aplikasi.

## Susunan kode
Kode memakai konsep OOP: setiap kelas mengurus satu tugas.

| Berkas di `web/src/` | Tugas |
|---|---|
| `Aplikasi.js` | Merangkai semua kelas dan menjalankan putaran gambar |
| `Adegan.js` | Kamera, langit, dan cahaya |
| `ModelRumah.js` | Bentuk 3D rumah, lapisan, dan penghalang |
| `Benda.js` | Kelas `Benda` (pintu, jendela, lemari) dengan turunan `Mobil` dan `Kipas` |
| `Gerakan.js` | Kelas `Gerakan` dengan turunan untuk ayun, geser, lipat, dan putar |
| `PenggabungJala.js` | Menggabungkan bentuk sejenis supaya ringan digambar |
| `PetakSinar.js` | Mencari benda di depan mata dengan cepat |
| `Mutu.js` | Menyesuaikan ketajaman gambar dengan kemampuan perangkat |
| `Pemain.js` | Orang yang berjalan: tabrakan, tangga, dan lompatan |
| `Kendali.js` | Papan ketik, mouse, dan layar sentuh |
| `ModeTur.js` | Mode jalan di rumah |
| `PanelTampilan.js` | Panel dan tombol sudut pandang |
| `PetaMini.js`, `LabelRuang.js` | Peta kecil dan nama ruang |
| `ModeFoto.js` | Membuat foto diam dari alamat halaman |
| `Intro.js`, `isiIntro.js` | Layar intro dan teksnya |

| Kelas Java | Tugas |
|---|---|
| `MainActivity` | Layar utama aplikasi |
| `TampilanRumah` | Menampilkan halaman 3D |
| `PengaturHalaman` | Membuka tautan, email, dan telepon |
| `TombolKembali` | Aturan tombol kembali |
| `BingkaiAman` | Jarak dari lubang kamera |

## Memperbarui
1. Ganti data rumah di `web/data/rumah.json`. Teks intro dan angka biaya ada di `web/src/isiIntro.js`.
2. Naikkan `versionCode` dan `versionName` di `app/build.gradle`.
3. Jalankan `./gradlew assembleRelease`. Perlu Python 3, JDK 17, dan Android SDK 35.
4. Unggah APK dari `app/build/outputs/apk/release/` ke rilis baru di GitHub, bukan ke dalam repo.

Untuk membuat satu berkas HTML dengan isi yang sama: `python3 bangun_web.py Farmhouse_3D_Viewer.html`.

Supaya bisa memperbarui aplikasi yang sudah terpasang, APK harus ditandatangani dengan kunci yang sama. Kunci (`rumah-hijau.jks` dan `keystore.properties`) sengaja tidak disimpan di repo ini.

## Kontak dan hak cipta
Dibuat oleh Mardiansyah Gunting: mardiansyahgunting1314@gmail.com, 087897434336, [github.com/mardiansyahgunting1314](https://github.com/mardiansyahgunting1314).

© 2026 Mardiansyah Gunting. Hak cipta dilindungi. Tampilan 3D memakai [three.js](https://threejs.org) (lisensi MIT).
