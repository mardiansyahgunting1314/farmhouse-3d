# Rumah Hijau 3D

Aplikasi Android untuk melihat dan berjalan di dalam desain rumah 6 x 10 m. Semua data ada di dalam aplikasi, jadi tidak perlu internet dan tidak meminta izin apa pun.

## Memasang di ponsel
1. Unduh `apk/Rumah_Hijau_3D.apk` ke ponsel Android 8 atau lebih baru.
2. Buka berkasnya, lalu izinkan pemasangan dari sumber ini bila diminta.

Kalau rumahnya tidak muncul, perbarui **Android System WebView** dan **Chrome** di Play Store.

## Cara memakai
- **Lihat luar / Lihat dalam:** geser untuk memutar, cubit untuk memperbesar.
- **Jalan di rumah:** lingkaran kiri untuk berjalan, geser layar untuk menoleh, ketuk tulisan di tengah untuk membuka pintu, lemari, atau gorden.
- **Tombol kembali:** keluar dari mode jalan; tekan dua kali untuk menutup aplikasi.

## Memperbarui desain
1. Ganti `app/src/main/assets/index.html` dengan `Rumah_Hijau_3D_Viewer.html` yang baru.
2. Naikkan `versionCode` dan `versionName` di `app/build.gradle`.
3. Jalankan `./gradlew assembleRelease` (perlu JDK 17 dan Android SDK 35).

Hasilnya ada di `app/build/outputs/apk/release/`. Supaya bisa memperbarui aplikasi yang sudah terpasang, APK harus ditandatangani dengan kunci yang sama. Kunci (`rumah-hijau.jks` dan `keystore.properties`) sengaja tidak disimpan di repo ini.
