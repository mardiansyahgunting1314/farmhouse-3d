import { Adegan } from './Adegan.js';
import { Intro } from './Intro.js';
import { Kendali } from './Kendali.js';
import { LabelRuang } from './LabelRuang.js';
import { ModeFoto } from './ModeFoto.js';
import { ModelRumah } from './ModelRumah.js';
import { ModeTur } from './ModeTur.js';
import { PanelTampilan } from './PanelTampilan.js';
import { Pemain } from './Pemain.js';
import { el } from './alat.js';

/** Merangkai semua bagian dan menjalankan putaran gambar. */
export class Aplikasi {
  #terakhir = performance.now();
  #sudahTampil = false;

  constructor(data) {
    this.foto = new ModeFoto(location.hash);
    if (!this.foto.aktif) this.intro = new Intro(el('tabs'));
    try {
      this.adegan = new Adegan({ ringan: matchMedia('(pointer:coarse)').matches && !this.foto.aktif, foto: this.foto.aktif });
    } catch (galat) {
      el('e').style.display = 'block';
      throw galat;
    }
    this.rumah = new ModelRumah(data, this.adegan);
    this.pemain = new Pemain(this.rumah);
    this.kendali = new Kendali(this.adegan.kanvas);
    this.tur = new ModeTur(this, this.pemain, this.kendali);
    this.panel = new PanelTampilan(this);
    this.label = new LabelRuang(data);
    this.kendali.aturSentuh(matchMedia('(pointer:coarse)').matches);
    this.foto.terapkan(this);
  }

  /** Membuka, menutup, atau memindahkan sebuah benda. */
  pakai(benda) {
    if (!benda) return;
    const alasan = benda.ganti(this.tur.aktif ? this.pemain : null);
    if (alasan) this.tur.pesan(alasan);
    else {
      this.rumah.perbaruiPenghalang();
      this.tur.bidik(true);
    }
    this.panel.perbaruiMobil();
  }

  /** Dipanggil tombol kembali Android. true berarti sudah ditangani di halaman ini. */
  kembali() {
    if (this.intro?.terbuka) return this.intro.mundur();
    if (!this.tur.aktif) return false;
    this.tur.berhenti();
    return true;
  }

  jalankan() { this.#putaran(this.#terakhir); }

  #putaran(kini) {
    const dt = Math.min(.05, Math.max(0, kini - this.#terakhir) / 1000);
    this.#terakhir = kini;
    this.rumah.perbarui(dt);
    if (this.tur.aktif) this.tur.perbarui(dt);
    else this.adegan.perbaruiOrbit();
    // Rumah tertutup layar intro: cukup digambar sekali di awal.
    const tertutup = this.#sudahTampil && this.intro?.terbuka;
    if (!tertutup && this.adegan.gambar(kini, this.rumah.bergerak)) {
      this.#sudahTampil = true;
      this.label.perbarui(this.adegan.kamera, !this.tur.aktif);
    }
    if (this.foto.aktif) this.adegan.bekukan();
    else requestAnimationFrame(t => this.#putaran(t));
  }
}
