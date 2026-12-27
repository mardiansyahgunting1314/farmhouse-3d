import { el, judul } from './alat.js';
import { ZONA_AKHIR, ZONA_AWAL } from './tataLetak.js';

const SKALA = 7.4;

/** Peta kecil di pojok layar yang menunjukkan ruangan dan arah hadap. */
export class PetaMini {
  constructor(data) {
    this.lot = data.lot;
    this.zona = [...ZONA_AWAL, ...data.rooms.map(([nama, ...kotak]) => [judul(nama), ...kotak]), ...ZONA_AKHIR];
    this.pena = el('mm').getContext('2d');
  }

  namaRuang(x, y) {
    // Zona di akhir daftar lebih khusus, jadi dicari dari belakang.
    return [...this.zona].reverse().find(z => this.#didalam(z, x, y))?.[0] ?? 'Halaman';
  }

  #didalam([, x0, y0, x1, y1], x, y) { return x >= x0 && x <= x1 && y >= y0 && y <= y1; }
  #px(x) { return 5 + (x - this.lot[0]) * SKALA; }
  #py(y) { return 179 - (y - this.lot[1]) * SKALA; }

  gambar(pemain, ruang) {
    const p = this.pena;
    p.clearRect(0, 0, 120, 184);
    p.fillStyle = '#cfe0bd';
    p.fillRect(5, 1, 110, 178);
    p.strokeStyle = '#3F5E46';
    p.lineWidth = 1;
    for (const [nama, x0, y0, x1, y1] of this.zona) {
      const kotak = [this.#px(x0), this.#py(y1), (x1 - x0) * SKALA, (y1 - y0) * SKALA];
      p.fillStyle = nama === ruang ? '#F2B880' : '#fff';
      p.fillRect(...kotak);
      p.strokeRect(...kotak);
    }
    p.save();
    p.translate(this.#px(pemain.x), this.#py(pemain.y));
    p.rotate(pemain.yaw);
    p.fillStyle = '#C4622D';
    p.beginPath();
    p.moveTo(0, -7);
    p.lineTo(5, 5);
    p.lineTo(-5, 5);
    p.fill();
    p.restore();
  }
}
