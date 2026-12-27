import { SUDUT, TITIK_TUR } from './tataLetak.js';
import { el } from './alat.js';

/**
 * Membaca perintah di belakang tanda # pada alamat, misalnya "#shot:Teras tamu*".
 * shot: foto diam tanpa tombol; tur: mulai berjalan di sebuah ruang.
 * Akhiran: * malam, ! mobil di luar, ^ nomor stop kontak, ~ tanpa garasi, + semua terbuka.
 */
export class ModeFoto {
  constructor(tagar) {
    const teks = decodeURIComponent(tagar.slice(1));
    this.aktif = teks.startsWith('shot:');
    this.tanda = new Set(teks.match(/[*!^~+]/g));
    this.tujuan = teks.replace('shot:', '').replace(/[*!^~+]/g, '');
  }

  get sudut() { return this.tujuan in SUDUT ? this.tujuan : null; }
  get tempatTur() {
    const tempat = this.tujuan.replace('tur:', '');
    return this.tujuan.startsWith('tur:') && tempat in TITIK_TUR ? tempat : null;
  }

  terapkan({ rumah, panel, tur }) {
    if (this.aktif) document.body.classList.add('shot');
    if (this.tanda.has('~')) panel.aturGarasi(false);
    if (this.tanda.has('*')) panel.aturMalam(true);
    panel.lihat(this.sudut ?? (innerWidth < 700 ? 'Depan' : 'Depan kanan'));
    if (this.aktif) {
      el('sk').checked = this.tanda.has('^');
      el('lb').checked = this.tujuan.includes('Denah') && !this.tanda.has('^');
    }
    if (this.tanda.has('+')) rumah.setelLangsung(rumah.benda.filter(b => b.ikutBukaSemua), true);
    if (this.tanda.has('!')) { rumah.setelLangsung([rumah.mobil, rumah.mobil.pintu], true); panel.perbaruiMobil(); }
    if (this.tempatTur) tur.mulai(this.tempatTur);
  }
}
