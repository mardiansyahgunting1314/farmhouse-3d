<img src="app/src/main/assets/ikon.png" width="96" alt="Ikon Farmhouse">

# Farmhouse

Aplikasi Android untuk melihat dan berjalan di dalam desain rumah 6 x 10 m. Semua data ada di dalam aplikasi, jadi tidak perlu internet dan tidak meminta izin apa pun.

## Memasang di ponsel
1. Unduh `apk/Farmhouse.apk` ke ponsel Android 8 atau lebih baru. Bisa juga di tablet Android.
2. Buka berkasnya, lalu izinkan pemasangan dari sumber ini bila diminta.

Kalau rumahnya tidak muncul, perbarui **Android System WebView** dan **Chrome** di Play Store.

## Cara memakai
- **Intro:** penjelasan aplikasi, alasan, konsep, kelebihan dan kekurangan, serta estimasi biaya. Buka lagi lewat tombol **Tentang**.
- **Lihat luar / Lihat dalam:** geser untuk memutar, cubit untuk memperbesar.
- **Jalan di rumah:** lingkaran kiri untuk berjalan, geser layar untuk menoleh, ketuk tulisan di tengah untuk membuka pintu, lemari, atau gorden.
- **Tombol kembali:** keluar dari mode jalan; tekan dua kali untuk menutup aplikasi.

## Memperbarui desain
1. Jalankan `./perbarui_desain.sh /lokasi/Farmhouse_3D_Viewer.html`. Teks intro dan angka biaya diubah di `app/src/main/assets/intro.js`.
2. Naikkan `versionCode` dan `versionName` di `app/build.gradle`.
3. Jalankan `./gradlew assembleRelease` (perlu JDK 17 dan Android SDK 35).

Hasilnya ada di `app/build/outputs/apk/release/`. Supaya bisa memperbarui aplikasi yang sudah terpasang, APK harus ditandatangani dengan kunci yang sama. Kunci (`rumah-hijau.jks` dan `keystore.properties`) sengaja tidak disimpan di repo ini.

## Hak cipta
© 2026 Mardiansyah Gunting ([github.com/mardiansyahgunting1314](https://github.com/mardiansyahgunting1314)). Hak cipta dilindungi.

Tampilan 3D memakai [three.js](https://threejs.org) (lisensi MIT).
