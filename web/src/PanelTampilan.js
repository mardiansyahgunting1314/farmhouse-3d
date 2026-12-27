import { el, tombol } from './alat.js';
import { SUDUT, SUDUT_LUAR, TITIK_TUR } from './tataLetak.js';

const UTUH = 6;

/** Panel "Tampilkan", pilihan sudut pandang, dan tombol di bagian bawah layar. */
export class PanelTampilan {
  constructor(app) {
    this.app = app;
    this.potong = el('cut');
    this.lapisan = [...document.querySelectorAll('[data-l]')];
    document.querySelectorAll('#c input').forEach(i => { i.oninput = () => this.terapkan(); });
    el('nt').addEventListener('input', () => this.aturMalam(el('nt').checked));
    el('sk').onchange = () => { if (el('sk').checked) { this.lihat('Denah 3D'); el('lb').checked = false; } };
    el('co').onchange = () => app.pakai(app.rumah.mobil);
    this.#pasangLipat();
    el('tabs').append(
      tombol('Lihat luar', () => this.keLuar(), 'tb'),
      tombol('Lihat dalam', () => this.pilihTab('Lihat dalam'), 'tb'),
      tombol('Jalan di rumah', () => app.tur.mulai('Halaman depan', true), 'go'),
    );
    this.pilihTab('Lihat luar');
  }

  #pasangLipat() {
    const panel = el('c'), kepala = el('cb');
    const lipat = ya => { panel.classList.toggle('tt', ya); kepala.setAttribute('aria-expanded', !ya); };
    kepala.onclick = () => lipat(!panel.classList.contains('tt'));
    kepala.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); kepala.click(); } };
    if (innerWidth < 700 || innerHeight < 500) lipat(true);
  }

  #centang(nama, ya) { this.lapisan.find(i => i.dataset.l === nama).checked = ya; }

  /** Menyamakan lapisan yang terlihat dengan centang di panel. */
  terapkan() {
    const { rumah, adegan } = this.app, garasi = el('gr').checked;
    const dicentang = Object.fromEntries(this.lapisan.map(i => [i.dataset.l, i.checked]));
    for (const [nama, grup] of Object.entries(rumah.lapisan)) {
      if (nama in dicentang) grup.visible = dicentang[nama];
      else if (nama.startsWith('g_')) grup.visible = garasi && (dicentang[nama.slice(2)] ?? true);
      else if (nama.startsWith('n_')) grup.visible = !garasi;
    }
    const tinggi = +this.potong.value, utuh = tinggi >= UTUH;
    rumah.potong(utuh ? null : tinggi);
    el('cv').textContent = utuh ? 'utuh' : `${tinggi.toFixed(1).replace('.', ',')} m`;
    adegan.segarkanBayangan();
  }

  tampilkanSemua() {
    el('gr').checked = true;
    ['atap', 'plafon', 'perabot', 'taman'].forEach(n => this.#centang(n, true));
    this.potong.value = UTUH;
    this.terapkan();
  }

  aturMalam(malam) {
    el('nt').checked = malam;
    this.app.adegan.aturMalam(malam);
  }

  aturGarasi(ada) { el('gr').checked = ada; }

  lihat(nama) {
    const { adegan } = this.app, [posisi, arah, dariAtas = false] = SUDUT[nama];
    adegan.pandang(posisi, arah);
    this.#centang('atap', !dariAtas);
    this.#centang('plafon', !dariAtas);
    this.potong.value = dariAtas ? 2.3 : UTUH;
    adegan.aturLensa(/tamu|Dapur|Kamar|makan|keluarga|Pintu garasi|Dalam/.test(nama) ? 72 : 42);
    if (nama === 'Dari atas') adegan.kamera.position.z += .01;
    el('lb').checked = dariAtas;
    this.terapkan();
    adegan.orbit.update();
    [...el('ch').children].forEach(b => b.classList.toggle('on', b.textContent === nama));
  }

  pilihTab(nama) {
    [...el('tabs').children].forEach(b => b.classList.toggle('on', b.textContent === nama));
    const isi = nama === 'Lihat luar'
      ? SUDUT_LUAR.map(n => tombol(n, () => this.lihat(n)))
      : Object.keys(TITIK_TUR).filter(n => !n.startsWith('Halaman')).map(n => tombol(n, () => this.app.tur.mulai(n)));
    el('ch').replaceChildren(...isi);
  }

  keLuar() {
    this.pilihTab('Lihat luar');
    this.lihat('Depan kanan');
  }

  perbaruiMobil() {
    const diLuar = this.app.rumah.mobil.terbuka;
    el('co').checked = diLuar;
    el('cr').textContent = diLuar ? 'Mobil masuk' : 'Mobil keluar';
  }
}
