import { el, judul, keDunia } from './alat.js';

/** Satu kelompok tulisan yang menempel pada titik di dalam model. */
class KelompokLabel {
  constructor(sakelar, kelas, isi) {
    this.sakelar = sakelar;
    this.label = isi.map(([teks, titik]) => {
      const e = document.createElement('div');
      e.className = kelas;
      e.textContent = teks;
      document.body.append(e);
      return { e, titik };
    });
  }

  perbarui(kamera, boleh) {
    const tampil = boleh && this.sakelar.checked;
    for (const { e, titik } of this.label) {
      const q = titik.clone().project(kamera);
      e.style.display = tampil && q.z < 1 ? '' : 'none';
      e.style.left = `${(q.x + 1) / 2 * innerWidth}px`;
      e.style.top = `${(1 - q.y) / 2 * innerHeight}px`;
    }
  }
}

/** Nama ruang dan nomor stop kontak. */
export class LabelRuang {
  constructor(data) {
    const ruang = [...data.rooms, ['LAUNDRY', 5.1, 10.1, 6.0, 11.2]];
    this.kelompok = [
      new KelompokLabel(el('lb'), 'r', ruang.map(([n, x0, y0, x1, y1]) => [judul(n), keDunia((x0 + x1) / 2, (y0 + y1) / 2, 1.1)])),
      new KelompokLabel(el('sk'), 'r k', data.sk.map(([x, y, z, teks], i) => [`${i + 1} ${teks}`, keDunia(x, y, z)])),
    ];
  }

  perbarui(kamera, boleh) { this.kelompok.forEach(k => k.perbarui(kamera, boleh)); }
}
