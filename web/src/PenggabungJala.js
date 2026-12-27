import * as T from 'three';

const BENING = new Set(['kaca', 'air']);
const PIJAR = { lampu: '#ffcf70', api: '#3c8cff', plafon: '#4a4a47' };

/** Menggabungkan bentuk yang bahannya sejenis supaya kartu grafis menerima lebih sedikit perintah. */
export class PenggabungJala {
  #kelompok = new Map();
  #bahan = new Map();

  constructor(bidangPotong) { this.bidangPotong = bidangPotong; }

  /** Menambah satu bentuk. Bentuk dengan kunci dan bahan yang sama menjadi satu jala. */
  tambah(kunci, p, isi, info) {
    const sifat = PenggabungJala.#sifat(p), penuh = `${kunci}|${JSON.stringify(sifat)}`;
    if (!this.#kelompok.has(penuh)) this.#kelompok.set(penuh, { sifat, info, isi: [] });
    this.#kelompok.get(penuh).isi.push({ titik: PenggabungJala.#baca(isi), warna: new T.Color(p.c) });
  }

  /** Mengeluarkan semua jala yang sudah digabung: [{ jala, info }]. */
  *ambil() {
    for (const { sifat, info, isi } of this.#kelompok.values()) {
      const jala = new T.Mesh(PenggabungJala.#gabung(isi), this.#ambilBahan(sifat));
      jala.castShadow = sifat.bayangan;
      jala.receiveShadow = true;
      yield { jala, info };
    }
    this.#kelompok.clear();
  }

  /** Bidang potong membuat gambar lebih berat, jadi hanya dipasang saat dipakai. */
  aturPotong(aktif) {
    for (const [kunci, bahan] of this.#bahan) {
      const bidang = aktif && !JSON.parse(kunci).taman ? [this.bidangPotong] : null;
      if (!!bahan.clippingPlanes === !!bidang) continue;
      bahan.clippingPlanes = bidang;
      bahan.needsUpdate = true;
    }
  }

  static #sifat(p) {
    const bening = BENING.has(p.m);
    return {
      bening,
      bayangan: !bening && p.m !== 'rumput',
      pijar: PIJAR[p.m] ?? (p.m.startsWith('tv_') ? p.c : '#000'),
      taman: p.l === 'taman',
    };
  }

  static #baca(isi) { return new Float32Array(Uint8Array.from(atob(isi), c => c.charCodeAt(0)).buffer); }

  static #gabung(isi) {
    const panjang = isi.reduce((n, i) => n + i.titik.length, 0);
    const titik = new Float32Array(panjang), warna = new Float32Array(panjang);
    let ke = 0;
    for (const i of isi) {
      titik.set(i.titik, ke);
      for (let k = 0; k < i.titik.length; k += 3) i.warna.toArray(warna, ke + k);
      ke += i.titik.length;
    }
    const bentuk = new T.BufferGeometry();
    bentuk.setAttribute('position', new T.BufferAttribute(titik, 3));
    bentuk.setAttribute('color', new T.BufferAttribute(warna, 3));
    bentuk.computeVertexNormals();
    return bentuk;
  }

  #ambilBahan(sifat) {
    const kunci = JSON.stringify(sifat);
    if (!this.#bahan.has(kunci)) {
      this.#bahan.set(kunci, new T.MeshLambertMaterial({
        vertexColors: true,
        emissive: sifat.pijar,
        transparent: sifat.bening,
        opacity: sifat.bening ? .42 : 1,
        side: T.DoubleSide,
      }));
    }
    return this.#bahan.get(kunci);
  }
}
