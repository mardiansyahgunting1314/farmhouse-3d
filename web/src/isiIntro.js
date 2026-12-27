import { GAMBAR } from './gambar.js';

/** Teks intro dan angka biaya diubah di sini. Setiap halaman: [gambar, isi]. */
export function isiIntro(versi) {
  const hakCipta = `<div class="c">© 2026 Mardiansyah Gunting. Hak cipta dilindungi.<br><a href="https://github.com/mardiansyahgunting1314" target="_blank" rel="noopener">github.com/mardiansyahgunting1314</a>${versi ? `<br>Versi ${versi}` : ''}</div>`;
  const kontak = `<div class="kt"><a href="mailto:mardiansyahgunting1314@gmail.com?subject=Detail%20desain%20Farmhouse"><b>Email</b>mardiansyahgunting1314@gmail.com</a>
      <a href="tel:087897434336"><b>Telepon</b>087897434336</a></div>`;
  return [
    ['intro1', `<div class="l"><img src="${GAMBAR.ikon}" alt=""><div><h2>Farmhouse</h2><span>Dibuat oleh Mardiansyah Gunting</span></div></div>
      <p>Aplikasi ini menampilkan desain rumah 6 x 10 meter dalam bentuk 3D, supaya Anda bisa melihat dan memahami rumahnya sebelum dibangun.</p>
      <dl><dt>Yang bisa Anda lakukan</dt><dd>Berjalan ke semua ruangan, membuka pintu, lemari, dan gorden, memindahkan mobil, serta melihat suasana malam, jalur angin, dan titik stop kontak.</dd>
      <dt>Tanpa internet</dt><dd>Semua isi rumah sudah ada di dalam aplikasi.</dd></dl>${hakCipta}`],
    ['intro6', `<h2>Kenapa rumah ini dibuat?</h2>
      <p>Rumah ini dirancang sebagai rumah pertama untuk keluarga baru di pedesaan Rungan Barat, Kalimantan Tengah.</p>
      <dl><dt>Biayanya terjangkau</dt><dd>Desainnya disederhanakan sampai tahap pertama tidak lebih dari Rp150 juta, sudah termasuk jasa tukang.</dd>
      <dt>Ringkas, tetapi lengkap</dt><dd>Dua kamar tidur, ruang keluarga, ruang makan, dapur, toilet, dan dua teras. Garasi bisa menyusul.</dd>
      <dt>Bisa dikerjakan tukang setempat</dt><dd>Bahan utamanya batako, kayu, dan atap spandek.</dd></dl>`],
    ['intro3', `<h2>Konsep desainnya</h2>
      <dl><dt>American Farmhouse minimalis</dt><dd>Dinding putih bergaris papan, kusen hitam, tiang kayu, dan aksen hijau.</dd>
      <dt>Rumah tropis yang adem</dt><dd>Udara dirancang mengalir zig-zag melewati semua ruangan. Di bawah atap ada lapisan penahan panas.</dd>
      <dt>Tamu cukup di teras</dt><dd>Ruang tamu ada di teras depan, jadi bagian dalam rumah tetap pribadi.</dd>
      <dt>Mengikuti feng shui</dt><dd>Contohnya, pintu toilet tidak menghadap dapur atau meja makan.</dd></dl>`],
    ['intro5', `<h2>Kelebihan dan kekurangan</h2>
      <h3 class="pl">Kelebihan</h3>
      <ul class="pl"><li>Biaya tahap pertama di bawah Rp150 juta, sudah termasuk tukang.</li><li>Dinding batako lebih tahan rayap dan lebih murah dirawat daripada dinding kayu.</li><li>Semua ruangan punya jalur udara, jadi tidak terlalu bergantung pada AC.</li><li>Semua jendela memakai teralis, dan pintu luar berkunci ganda.</li><li>Bisa dibangun bertahap: garasi menyusul.</li></ul>
      <h3 class="mn">Kekurangan</h3>
      <ul class="mn"><li>Ruangannya kecil. Kamar tidurnya 8,3 dan 9,1 m², dan toiletnya hanya satu.</li><li>Ruang tamunya di teras, jadi kurang nyaman saat hujan deras berangin.</li><li>Kisi angin membuat suara antarruang sedikit terdengar.</li><li>Teralisnya mati, jadi saat kebakaran jalan keluar kamar hanya lewat pintu. Pasang pendeteksi asap.</li><li>Lantainya semen halus, dan rangka atap kayu perlu dicek terhadap rayap.</li><li>Dananya pas-pasan. Kalau harga bahan naik 10%, biayanya menjadi sekitar Rp160 juta.</li></ul>`],
    ['intro4', `<h2>Estimasi biaya pembangunan</h2>
      <p class="h">Rp149,7 juta</p><p>Rumah inti, teras belakang, dan jemuran.</p>
      <table><tr><td>Bahan bangunan</td><td>Rp100,9 juta</td></tr><tr><td>Jasa tukang</td><td>Rp44,5 juta</td></tr><tr><td>Cadangan 3%</td><td>Rp4,4 juta</td></tr><tr><td>Garasi, dibangun menyusul</td><td>+ Rp19,8 juta</td></tr></table>
      <p class="k">Belum termasuk tanah, sumur dan pompa, izin bangunan (PBG), pagar, dan perabot. Ini perkiraan harga Desember 2026 yang dibulatkan, bukan penawaran. Struktur wajib diperiksa ahli sebelum dibangun.</p>`],
    ['intro2', `<h2>Perlu detail desainnya?</h2>
      <p>Rumah ini dibuat oleh <b>Mardiansyah Gunting</b>. Kalau Anda perlu gambar kerja, rincian biaya, atau ingin bertanya, silakan hubungi saya.</p>${kontak}${hakCipta}`]
  ];
}
