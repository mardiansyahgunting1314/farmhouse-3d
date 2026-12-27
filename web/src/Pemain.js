import { jepit } from './alat.js';

const JARI_JARI = .2, TINGGI = 1.62, TINGGI_MATA = 1.58, LANGKAH_NAIK = .3;
const JALAN = 2.1, LARI = 3.8, LOMPAT = 3.1, GRAVITASI = 9.8, TANAH = -.45;

/** Orang yang berjalan di dalam rumah: posisi, arah lihat, tabrakan, dan lompatan. */
export class Pemain {
  x = 0; y = 0; z = 0;
  yaw = 0; pitch = 0;
  #kecepatanNaik = 0;
  #diLantai = true;
  #zHalus = 0;

  constructor(rumah) { this.rumah = rumah; }

  get tinggiMata() { return this.#zHalus + TINGGI_MATA; }

  /** Dorongan [dx, dy] supaya keluar dari kotak, atau null bila tidak bersentuhan. */
  static dorongan(x, y, z, kotak) {
    const [x0, y0, z0, x1, y1, z1] = kotak;
    if (z1 <= z + LANGKAH_NAIK || z0 >= z + TINGGI) return null;
    const dx = x - jepit(x, x0, x1), dy = y - jepit(y, y0, y1), kuadrat = dx * dx + dy * dy;
    if (kuadrat >= JARI_JARI * JARI_JARI - 1e-9) return null;
    if (kuadrat > 1e-9) {
      const jarak = Math.sqrt(kuadrat), kurang = JARI_JARI - jarak;
      return [dx / jarak * kurang, dy / jarak * kurang];
    }
    // Titik tengah ada di dalam kotak: keluar lewat sisi terdekat.
    const keluar = [[x0 - x - JARI_JARI, 0], [x1 - x + JARI_JARI, 0], [0, y0 - y - JARI_JARI], [0, y1 - y + JARI_JARI]];
    return keluar.sort((p, q) => Math.abs(p[0] + p[1]) - Math.abs(q[0] + q[1]))[0];
  }

  menyentuh(kotak) { return !!kotak && !!Pemain.dorongan(this.x, this.y, this.z, kotak); }

  lantaiDi(x, y, z) {
    let lantai = TANAH;
    for (const [x0, y0, , x1, y1, z1] of this.rumah.penghalang) {
      if (z1 <= z + LANGKAH_NAIK + 1e-6 && z1 > lantai && x > x0 - .1 && x < x1 + .1 && y > y0 - .1 && y < y1 + .1) lantai = z1;
    }
    return lantai;
  }

  tempatkan([x, y, lihatX, lihatY], z) {
    Object.assign(this, { x, y, yaw: Math.atan2(lihatX - x, lihatY - y), pitch: -.12 });
    this.z = this.#zHalus = this.lantaiDi(x, y, z);
    this.#kecepatanNaik = 0;
    this.#diLantai = true;
  }

  menoleh(dx, dy, peka) {
    this.yaw += dx * peka;
    this.pitch = jepit(this.pitch - dy * peka, -1.45, 1.45);
  }

  /** Bergeser sedikit demi sedikit supaya tidak menembus dinding. */
  geser(dx, dy) {
    const n = Math.max(1, Math.ceil(Math.hypot(dx, dy) / .05));
    for (let i = 0; i < n; i++) {
      const tujuan = this.#bebasTabrakan(this.x + dx / n, this.y + dy / n);
      if (!tujuan) return;
      const [x0, y0, x1, y1] = this.rumah.data.lot;
      this.x = jepit(tujuan[0], x0 + .3, x1 - .3);
      this.y = jepit(tujuan[1], y0 + .3, y1 - .9);
      if (this.#diLantai) this.z = Math.max(this.z, this.lantaiDi(this.x, this.y, this.z));
    }
  }

  #bebasTabrakan(x, y) {
    const kotak = this.rumah.penghalang;
    for (let k = 0; k < 4; k++) {
      let kena = false;
      for (const c of kotak) {
        const d = Pemain.dorongan(x, y, this.z, c);
        if (d) { x += d[0]; y += d[1]; kena = true; }
      }
      if (!kena) break;
    }
    const terjepit = kotak.some(c => { const d = Pemain.dorongan(x, y, this.z, c); return d && Math.hypot(...d) > .02; });
    return terjepit ? null : [x, y];
  }

  /** Satu langkah waktu. masukan: { maju, samping, putar, lari, lompat } */
  perbarui(dt, masukan) {
    this.yaw += masukan.putar * dt * 1.9;
    const panjang = Math.hypot(masukan.maju, masukan.samping);
    if (panjang > .05) {
      const v = (masukan.lari ? LARI : JALAN) * dt / Math.max(1, panjang), s = Math.sin(this.yaw), c = Math.cos(this.yaw);
      this.geser((s * masukan.maju + c * masukan.samping) * v, (c * masukan.maju - s * masukan.samping) * v);
    }
    if (masukan.lompat && this.#diLantai) { this.#kecepatanNaik = LOMPAT; this.#diLantai = false; }
    this.#jatuh(dt);
    this.#zHalus += (this.z - this.#zHalus) * Math.min(1, dt * 14);
  }

  #jatuh(dt) {
    const lantai = this.lantaiDi(this.x, this.y, this.z);
    if (!this.#diLantai) {
      this.#kecepatanNaik -= GRAVITASI * dt;
      this.z += this.#kecepatanNaik * dt;
      if (this.z <= lantai && this.#kecepatanNaik <= 0) { this.z = lantai; this.#diLantai = true; this.#kecepatanNaik = 0; }
    } else if (lantai < this.z - .02) {
      if (this.z - lantai <= LANGKAH_NAIK) this.z = lantai;
      else { this.#diLantai = false; this.#kecepatanNaik = 0; }
    }
  }
}
