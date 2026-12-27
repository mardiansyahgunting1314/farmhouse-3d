import { Vector3 } from 'three';

/**
 * Cara satu bagian benda bergerak. Kelas dasar ini diam saja;
 * setiap turunan menimpa terapkan() dengan gerakannya sendiri.
 */
export class Gerakan {
  constructor(jala, data) {
    this.jala = jala;
    this.data = data;
  }

  /** @param {number} t kemajuan 0 (tertutup) sampai 1 (terbuka) */
  terapkan(t) {}

  /** Dipanggil setiap bingkai untuk gerakan yang terus berjalan. true bila ada yang berubah. */
  detak(dt, t) { return false; }

  static halus(t) { return t * t * (3 - 2 * t); }
}

/** Daun pintu, jendela, dan pintu lemari. */
export class GerakAyun extends Gerakan {
  terapkan(t) { this.jala.rotation[this.data.ax] = this.data.v * Gerakan.halus(t); }
}

/** Laci dan jendela geser. */
export class GerakGeser extends Gerakan {
  terapkan(t) { this.jala.position[this.data.ax] = this.data.p[0] + this.data.v * Gerakan.halus(t); }
}

/** Bagian yang baru terlihat setelah dibuka, misalnya gambar TV. */
export class GerakMuncul extends Gerakan {
  terapkan(t) { this.jala.visible = t > .4; }
}

/** Panel sekat lipat yang merapat seperti akordeon. */
export class GerakLipat extends Gerakan {
  constructor(jala, data, sekat) {
    super(jala, data);
    [this.x, this.y, this.lebar] = sekat;
  }

  terapkan(t) {
    const sudut = (22 + 66 * Gerakan.halus(t)) * Math.PI / 180, ke = this.data.i;
    const datar = this.lebar * Math.cos(sudut);
    this.jala.position.set(this.x + datar / 2 + ke * Math.max(datar, .045), this.y + this.lebar * Math.sin(sudut) / 2, 0);
    this.jala.rotation.z = ke % 2 ? -sudut : sudut;
  }
}

/** Mobil keluar lurus lalu turun dari lantai garasi ke halaman. */
export class GerakMobil extends Gerakan {
  terapkan(t) {
    const e = Gerakan.halus(t);
    this.jala.position.y = this.data.v * e;
    this.jala.position.z = -.07 * Math.max(0, (e - .6) / .4);
  }
}

/** Baling-baling kipas. */
export class GerakPutar extends Gerakan {
  #sudut = 0;
  #sumbu = new Vector3(...this.data.ax);

  detak(dt, t) {
    if (t <= 0) return false;
    this.#sudut += dt * 16 * t;
    this.jala.quaternion.setFromAxisAngle(this.#sumbu, this.#sudut);
    return true;
  }
}

const JENIS = { rot: GerakAyun, slide: GerakGeser, show: GerakMuncul, sekat: GerakLipat, car: GerakMobil, spin: GerakPutar };

/** Memilih kelas gerakan yang cocok untuk data sebuah bagian. */
export const buatGerakan = (jala, data, sekat) => new (JENIS[data.k] ?? Gerakan)(jala, data, sekat);
