// Layar intro dan halaman Tentang. Teks dan angka biaya diubah di sini.
(() => {
  const versi = (navigator.userAgent.match(/Farmhouse\/([\d.]+)/) || [])[1];
  const hakCipta = `<div class="c">© 2026 Mardiansyah Gunting. Hak cipta dilindungi.<br><a href="https://github.com/mardiansyahgunting1314">github.com/mardiansyahgunting1314</a>${versi ? `<br>Versi ${versi}` : ''}</div>`;
  const kontak = `<div class="kt"><a href="mailto:mardiansyahgunting1314@gmail.com?subject=Detail%20desain%20Farmhouse"><b>Email</b>mardiansyahgunting1314@gmail.com</a>
      <a href="tel:087897434336"><b>Telepon</b>087897434336</a></div>`;
  const halaman = [
    ['intro1.jpg', `<div class="l"><img src="ikon.png" alt=""><div><h2>Farmhouse</h2><span>Dibuat oleh Mardiansyah Gunting</span></div></div>
      <p>Aplikasi ini menampilkan desain rumah 6 x 10 meter dalam bentuk 3D, supaya Anda bisa melihat dan memahami rumahnya sebelum dibangun.</p>
      <dl><dt>Yang bisa Anda lakukan</dt><dd>Berjalan ke semua ruangan, membuka pintu, lemari, dan gorden, memindahkan mobil, serta melihat suasana malam, jalur angin, dan titik stop kontak.</dd>
      <dt>Tanpa internet</dt><dd>Semua isi rumah sudah ada di dalam aplikasi.</dd></dl>${hakCipta}`],
    ['intro6.jpg', `<h2>Kenapa rumah ini dibuat?</h2>
      <p>Rumah ini dirancang sebagai rumah pertama untuk keluarga baru di pedesaan Rungan Barat, Kalimantan Tengah.</p>
      <dl><dt>Biayanya terjangkau</dt><dd>Desainnya disederhanakan sampai tahap pertama tidak lebih dari Rp150 juta, sudah termasuk jasa tukang.</dd>
      <dt>Ringkas, tetapi lengkap</dt><dd>Dua kamar tidur, ruang keluarga, ruang makan, dapur, toilet, dan dua teras. Garasi bisa menyusul.</dd>
      <dt>Bisa dikerjakan tukang setempat</dt><dd>Bahan utamanya batako, kayu, dan atap spandek.</dd></dl>`],
    ['intro3.jpg', `<h2>Konsep desainnya</h2>
      <dl><dt>American Farmhouse minimalis</dt><dd>Dinding putih bergaris papan, kusen hitam, tiang kayu, dan aksen hijau.</dd>
      <dt>Rumah tropis yang adem</dt><dd>Udara dirancang mengalir zig-zag melewati semua ruangan. Di bawah atap ada lapisan penahan panas.</dd>
      <dt>Tamu cukup di teras</dt><dd>Ruang tamu ada di teras depan, jadi bagian dalam rumah tetap pribadi.</dd>
      <dt>Mengikuti feng shui</dt><dd>Contohnya, pintu toilet tidak menghadap dapur atau meja makan.</dd></dl>`],
    ['intro5.jpg', `<h2>Kelebihan dan kekurangan</h2>
      <h3 class="pl">Kelebihan</h3>
      <ul class="pl"><li>Biaya tahap pertama di bawah Rp150 juta, sudah termasuk tukang.</li><li>Dinding batako lebih tahan rayap dan lebih murah dirawat daripada dinding kayu.</li><li>Semua ruangan punya jalur udara, jadi tidak terlalu bergantung pada AC.</li><li>Semua jendela memakai teralis, dan pintu luar berkunci ganda.</li><li>Bisa dibangun bertahap: garasi menyusul.</li></ul>
      <h3 class="mn">Kekurangan</h3>
      <ul class="mn"><li>Ruangannya kecil. Kamar tidurnya 8,3 dan 9,1 m², dan toiletnya hanya satu.</li><li>Ruang tamunya di teras, jadi kurang nyaman saat hujan deras berangin.</li><li>Kisi angin membuat suara antarruang sedikit terdengar.</li><li>Teralisnya mati, jadi saat kebakaran jalan keluar kamar hanya lewat pintu. Pasang pendeteksi asap.</li><li>Lantainya semen halus, dan rangka atap kayu perlu dicek terhadap rayap.</li><li>Dananya pas-pasan. Kalau harga bahan naik 10%, biayanya menjadi sekitar Rp160 juta.</li></ul>`],
    ['intro4.jpg', `<h2>Estimasi biaya pembangunan</h2>
      <p class="h">Rp149,7 juta</p><p>Rumah inti, teras belakang, dan jemuran.</p>
      <table><tr><td>Bahan bangunan</td><td>Rp100,9 juta</td></tr><tr><td>Jasa tukang</td><td>Rp44,5 juta</td></tr><tr><td>Cadangan 3%</td><td>Rp4,4 juta</td></tr><tr><td>Garasi, dibangun menyusul</td><td>+ Rp19,8 juta</td></tr></table>
      <p class="k">Belum termasuk tanah, sumur dan pompa, izin bangunan (PBG), pagar, dan perabot. Ini perkiraan harga Desember 2026 yang dibulatkan, bukan penawaran. Struktur wajib diperiksa ahli sebelum dibangun.</p>`],
    ['intro2.jpg', `<h2>Perlu detail desainnya?</h2>
      <p>Rumah ini dibuat oleh <b>Mardiansyah Gunting</b>. Kalau Anda perlu gambar kerja, rincian biaya, atau ingin bertanya, silakan hubungi saya.</p>${kontak}${hakCipta}`]
  ];
  const el = document.createElement('section');
  el.id = 'in'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', 'Tentang rumah ini');
  el.innerHTML = halaman.map(([g, t]) => `<div class="s"><div class="g" style="background-image:url(${g})"></div><div class="i">${t}</div></div>`).join('')
    + `<nav><button class="b">Lewati</button><span class="d">${halaman.map(() => '<i></i>').join('')}</span><button class="n">Lanjut</button></nav>`;
  document.body.append(el);
  const S = [...el.querySelectorAll('.s')], D = [...el.querySelectorAll('.d i')], b = el.querySelector('.b'), n = el.querySelector('.n');
  let k = 0;
  const ke = x => { k = x; S.forEach((e, i) => e.classList.toggle('on', i == k)); D.forEach((e, i) => e.classList.toggle('on', i == k)); S[k].querySelector('.i').scrollTop = 0;
    b.textContent = k ? 'Kembali' : 'Lewati'; n.textContent = k == S.length - 1 ? 'Lihat rumah' : 'Lanjut'; };
  const tutup = () => { el.hidden = true; };
  b.onclick = () => k ? ke(k - 1) : tutup();
  n.onclick = () => k < S.length - 1 ? ke(k + 1) : tutup();
  let x0 = null;
  el.addEventListener('touchstart', e => { x0 = [e.touches[0].clientX, e.touches[0].clientY]; }, { passive: true });
  el.addEventListener('touchend', e => { if (!x0) return; const dx = e.changedTouches[0].clientX - x0[0], dy = e.changedTouches[0].clientY - x0[1]; x0 = null;
    if (Math.abs(dx) < 60 || Math.abs(dx) < 1.5 * Math.abs(dy)) return; if (dx < 0 && k < S.length - 1) ke(k + 1); if (dx > 0 && k) ke(k - 1); });
  const t = document.createElement('button'); t.textContent = 'Tentang'; t.id = 'tentang'; t.onclick = () => { el.hidden = false; ke(0); };
  document.querySelector('#v .rw').append(t);
  // Dipanggil tombol kembali Android. true = sudah ditangani di halaman ini.
  window.kembaliApp = () => { if (!el.hidden) { if (!k) return false; ke(k - 1); return true; }
    if (document.body.classList.contains('walk')) { document.getElementById('wx').click(); return true; } return false; };
  ke(0);
})();
