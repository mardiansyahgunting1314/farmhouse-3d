import { el } from './alat.js';
import { PetaMini } from './PetaMini.js';
import { TITIK_TUR } from './tataLetak.js';

const JANGKAUAN = 2.3, JANGKAUAN_KETUK = 2.8, LAMA_PESAN = 1800;

/** Mode jalan kaki: memadukan pemain, kendali, petunjuk di layar, dan peta mini. */
export class ModeTur {
  aktif = false;
  #sasaran = null;
  #pesanSampai = 0;
  #bingkai = 0;
  #perluPeriksa = true;

  constructor(app, pemain, kendali) {
    Object.assign(this, { app, pemain, kendali, peta: new PetaMini(app.rumah.data) });
    this.#pasangTombol();
    kendali.addEventListener('pakai', () => app.pakai(this.#sasaran));
    kendali.addEventListener('toleh', ({ detail: { dx, dy, peka } }) => pemain.menoleh(dx, dy, peka));
    kendali.addEventListener('ketuk', ({ detail: { x, y } }) => this.#ketuk(x, y));
    kendali.addEventListener('ubah', () => this.#petunjuk());
  }

  #pasangTombol() {
    const { app } = this, lepasFokus = aksi => e => { aksi(e.target); e.target.blur(); };
    el('rs').append(...Object.keys(TITIK_TUR).map(n => new Option(n)));
    el('rs').onchange = lepasFokus(pilihan => this.pindahKe(pilihan.value));
    el('wx').onclick = () => this.berhenti();
    el('wn').onclick = lepasFokus(b => {
      app.panel.aturMalam(!app.adegan.malam);
      app.adegan.aturLampuTur(true);
      b.classList.toggle('on', app.adegan.malam);
    });
    el('oa').onclick = lepasFokus(b => this.#bukaSemua(b));
    el('cr').onclick = lepasFokus(() => app.pakai(app.rumah.mobil));
    el('pr').onclick = () => app.pakai(this.#sasaran);
  }

  #ketuk(x, y) {
    const benda = this.app.rumah.tunjuk(x, y, this.aktif ? JANGKAUAN_KETUK : 60);
    if (benda) this.app.pakai(benda);
    else if (this.aktif) this.kendali.kunciMouse();
  }

  #bukaSemua(b) {
    const { rumah } = this.app, buka = b.textContent === 'Buka semua';
    if (!buka && rumah.benda.some(d => d.terbuka && this.pemain.menyentuh(d.kotakTertutup))) {
      this.pesan('Mundur sedikit dari pintu dulu');
      return;
    }
    rumah.bukaSemua(buka);
    b.textContent = buka ? 'Tutup semua' : 'Buka semua';
    this.bidik(true);
  }

  mulai(tempat, kunciMouse = false) {
    const { panel, adegan } = this.app;
    this.aktif = this.kendali.aktif = true;
    adegan.orbit.enabled = false;
    document.body.classList.add('walk');
    panel.tampilkanSemua();
    adegan.aturLensa(innerWidth < innerHeight ? 78 : 70);
    adegan.aturLampuTur(true);
    this.pindahKe(tempat);
    this.#petunjuk();
    if (kunciMouse) this.kendali.kunciMouse();
  }

  berhenti() {
    const { panel, adegan } = this.app;
    this.aktif = this.kendali.aktif = false;
    adegan.orbit.enabled = true;
    this.kendali.lepasMouse();
    this.kendali.lepasSemua();
    document.body.classList.remove('walk');
    adegan.aturLampuTur(false);
    this.#petunjuk();
    panel.keLuar();
  }

  pindahKe(tempat) {
    this.pemain.tempatkan(TITIK_TUR[tempat], this.#tinggiAwal(tempat));
    el('rs').value = tempat;
    this.#perluPeriksa = true;
    this.bidik(true);
  }

  #tinggiAwal(tempat) {
    if (tempat.startsWith('Halaman')) return -.4;
    return { 'Garasi': -.35, 'Teras belakang': -.1, 'Teras tamu': -.05, 'Toilet': -.05 }[tempat] ?? 0;
  }

  /** Pesan singkat di tengah layar. */
  pesan(teks) {
    el('pr').textContent = teks;
    el('pr').classList.add('h');
    this.#pesanSampai = performance.now() + LAMA_PESAN;
    this.#sasaran = undefined; // supaya petunjuk ditulis ulang setelah pesan hilang
  }

  /** Mencari benda di tengah pandangan dan menulis ajakannya. */
  bidik(paksa = false) {
    if (!paksa && performance.now() < this.#pesanSampai) return;
    const benda = this.app.rumah.tunjuk(0, 0, JANGKAUAN);
    if (!paksa && benda === this.#sasaran) return;
    this.#pesanSampai = 0;
    this.#sasaran = benda;
    el('x').classList.toggle('h', !!benda);
    el('pr').classList.toggle('h', !!benda);
    if (!benda) return;
    el('pr').innerHTML = this.kendali.sentuh ? '' : '<b>E</b>';
    el('pr').append(benda.ajakan);
  }

  #petunjuk() {
    el('hp').textContent = !this.aktif
      ? 'Geser untuk memutar, gulir untuk memperbesar. Klik pintu, jendela, atau lemari untuk membukanya, dan klik mobil untuk memindahkannya.'
      : this.kendali.terkunci
        ? 'W A S D jalan, mouse melihat, E membuka, Shift lari, Spasi lompat, Esc melepas mouse.'
        : 'Klik layar untuk mulai. W A S D atau panah untuk jalan, geser mouse untuk melihat, E untuk membuka.';
  }

  perbarui(dt) {
    const p = this.pemain;
    p.perbarui(dt, this.kendali.masukan);
    if (this.app.adegan.ikutiMata(p.x, p.y, p.tinggiMata, p.yaw, p.pitch) || this.app.rumah.bergerak) this.#perluPeriksa = true;
    if (this.#bingkai++ % 5) return;
    if (!this.#perluPeriksa && this.#sasaran !== undefined) return;
    this.#perluPeriksa = false;
    this.ruang = this.peta.namaRuang(p.x, p.y);
    el('rn').textContent = this.ruang;
    this.bidik();
    this.peta.gambar(p, this.ruang);
  }
}
