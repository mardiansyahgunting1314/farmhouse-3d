import * as T from 'three';

const LEBAR = 1.5;

/** Membagi bentuk yang diam menjadi petak kecil supaya pencarian benda di depan mata cepat. */
export class PetakSinar {
  #petak = [];

  constructor(jala) { jala.forEach(j => this.#bagi(j)); }

  #bagi(jala) {
    const titik = jala.geometry.attributes.position.array, isi = new Map();
    for (let i = 0; i < titik.length; i += 9) {
      const kunci = [0, 1, 2].map(s => Math.floor((titik[i + s] + titik[i + 3 + s] + titik[i + 6 + s]) / 3 / LEBAR)).join();
      if (!isi.has(kunci)) isi.set(kunci, []);
      isi.get(kunci).push(...titik.subarray(i, i + 9));
    }
    for (const t of isi.values()) {
      const bentuk = new T.BufferGeometry();
      bentuk.setAttribute('position', new T.Float32BufferAttribute(t, 3));
      const petak = new T.Mesh(bentuk, jala.material);
      petak.matrixWorld = jala.matrixWorld;
      this.#petak.push({ petak, lapisan: jala.parent });
    }
  }

  /** Apakah ada bentuk terlihat yang menghalangi sinar? */
  terhalang(sinar, tinggiPotong) {
    return this.#petak.some(({ petak, lapisan }) => lapisan.visible
      && sinar.intersectObject(petak, false).some(k => k.point.y <= tinggiPotong));
  }
}
