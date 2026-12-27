import { tombol } from './alat.js';
import { GAMBAR } from './gambar.js';
import { isiIntro } from './isiIntro.js';

/** Layar pembuka enam halaman. Bisa dibuka lagi lewat tombol "Tentang". */
export class Intro {
  #ke = 0;

  constructor(tempatTombol) {
    const versi = navigator.userAgent.match(/Farmhouse\/([\d.]+)/)?.[1];
    this.wadah = this.#buatWadah(isiIntro(versi));
    this.halaman = [...this.wadah.querySelectorAll('.s')];
    this.titik = [...this.wadah.querySelectorAll('.d i')];
    this.tombolMundur = this.wadah.querySelector('.b');
    this.tombolMaju = this.wadah.querySelector('.n');
    this.tombolMundur.onclick = () => this.mundur() || this.tutup();
    this.tombolMaju.onclick = () => this.maju() || this.tutup();
    this.#pasangUsapan();
    const tentang = tombol('Tentang', () => this.buka());
    tentang.id = 'tentang';
    tempatTombol.append(tentang);
    document.body.append(this.wadah);
    this.#tampilkan(0);
  }

  get terbuka() { return !this.wadah.hidden; }

  buka() { this.wadah.hidden = false; this.#tampilkan(0); }
  tutup() { this.wadah.hidden = true; }

  /** true bila masih ada halaman berikutnya. */
  maju() { return this.#pindah(1); }
  mundur() { return this.#pindah(-1); }

  #pindah(arah) {
    const tujuan = this.#ke + arah;
    if (!this.halaman[tujuan]) return false;
    this.#tampilkan(tujuan);
    return true;
  }

  #tampilkan(ke) {
    this.#ke = ke;
    for (const daftar of [this.halaman, this.titik]) daftar.forEach((e, i) => e.classList.toggle('on', i === ke));
    this.halaman[ke].querySelector('.i').scrollTop = 0;
    this.tombolMundur.textContent = ke ? 'Kembali' : 'Lewati';
    this.tombolMaju.textContent = ke === this.halaman.length - 1 ? 'Lihat rumah' : 'Lanjut';
  }

  #buatWadah(isi) {
    const wadah = document.createElement('section');
    wadah.id = 'in';
    wadah.setAttribute('role', 'dialog');
    wadah.setAttribute('aria-label', 'Tentang rumah ini');
    wadah.innerHTML = isi.map(([gambar, teks]) => `<div class="s"><div class="g" style="background-image:url(${GAMBAR[gambar]})"></div><div class="i">${teks}</div></div>`).join('')
      + `<nav><button class="b"></button><span class="d">${'<i></i>'.repeat(isi.length)}</span><button class="n"></button></nav>`;
    return wadah;
  }

  #pasangUsapan() {
    let awal = null;
    this.wadah.addEventListener('touchstart', e => { awal = e.touches[0]; }, { passive: true });
    this.wadah.addEventListener('touchend', e => {
      if (!awal) return;
      const dx = e.changedTouches[0].clientX - awal.clientX, dy = e.changedTouches[0].clientY - awal.clientY;
      awal = null;
      if (Math.abs(dx) < 60 || Math.abs(dx) < 1.5 * Math.abs(dy)) return;
      if (dx < 0) this.maju(); else this.mundur();
    });
  }
}
