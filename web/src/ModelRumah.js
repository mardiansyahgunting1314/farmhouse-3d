import * as T from 'three';
import { buatBenda, Kipas, Mobil } from './Benda.js';
import { buatGerakan } from './Gerakan.js';
import { PenggabungJala } from './PenggabungJala.js';
import { PetakSinar } from './PetakSinar.js';

const TANPA_POTONG = 99;

/** Bentuk 3D rumah beserta lapisan dan semua benda yang bisa dibuka. */
export class ModelRumah {
  #bidangPotong = new T.Plane(new T.Vector3(0, -1, 0), TANPA_POTONG);
  #penggabung = new PenggabungJala(this.#bidangPotong);
  #bagian = [];
  #petak;
  #sinar = new T.Raycaster();

  constructor(data, adegan) {
    this.data = data;
    this.adegan = adegan;
    this.lapisan = {};
    this.akar = new T.Group();
    this.akar.rotation.x = -Math.PI / 2;
    this.akar.position.set(-3, 0, 5);
    adegan.dunia.add(this.akar);

    this.benda = data.gr.map(buatBenda);
    data.gr.forEach((g, k) => { if (g.pintu !== undefined) this.benda[k].sambungkan(this.benda[g.pintu]); });
    this.mobil = this.benda.find(b => b instanceof Mobil);

    this.#susunBentuk(data);
    this.terapkanPose();
    this.perbaruiPenghalang();
  }

  #lapis(nama) {
    if (!this.lapisan[nama]) this.akar.add(this.lapisan[nama] = new T.Group());
    return this.lapisan[nama];
  }

  #susunBentuk(data) {
    for (const p of data.parts) this.#penggabung.tambah(p.l, p, p.p, { lapisan: p.l });
    const diam = [...this.#penggabung.ambil()].map(({ jala, info }) => {
      this.#lapis(info.lapisan).add(jala);
      return jala;
    });
    for (const { d, m, c, ...gerak } of data.it) this.#penggabung.tambah(JSON.stringify(gerak), { m, c, l: gerak.l }, d, gerak);
    for (const { jala, info } of this.#penggabung.ambil()) this.#tambahBagian(jala, info);
    this.akar.updateMatrixWorld(true);
    this.#petak = new PetakSinar(diam);
  }

  #tambahBagian(jala, i) {
    const benda = this.benda[i.g], kipas = this.benda[i.mv];
    jala.position.set(...i.p);
    jala.userData.benda = benda;
    this.#lapis(i.l).add(jala);
    this.#bagian.push({ jala, benda, asal: i.p, gerakan: buatGerakan(jala, i, this.data.skt), kipas: kipas instanceof Kipas ? kipas : null });
  }

  /** Menyamakan posisi semua bagian dengan kemajuan bendanya. */
  terapkanPose() {
    for (const b of this.#bagian) {
      b.gerakan.terapkan(b.benda.kemajuan);
      if (b.kipas) b.jala.position.set(...b.kipas.geseran.map((g, j) => g + b.asal[j]));
    }
    this.akar.updateMatrixWorld(true);
    this.adegan.segarkanBayangan();
  }

  perbarui(dt) {
    let berubah = false;
    for (const b of this.benda) berubah = b.majukan(dt) || berubah;
    if (berubah) this.terapkanPose();
    for (const b of this.#bagian) if (b.gerakan.detak(dt, b.benda.kemajuan)) this.adegan.mintaGambar();
  }

  get bergerak() { return this.benda.some(b => b.bergerak && b.bolehBergerak()); }

  /** Menyusun ulang kotak penghalang setelah ada benda yang dibuka atau ditutup. */
  perbaruiPenghalang() {
    this.penghalang = [...this.data.col, ...this.benda.map(b => b.penghalang).filter(Boolean)];
  }

  bukaSemua(terbuka) {
    for (const b of this.benda) if (b.ikutBukaSemua) b.terbuka = terbuka;
    this.perbaruiPenghalang();
  }

  /** Langsung ke keadaan tertentu tanpa animasi. */
  setelLangsung(benda, terbuka) {
    for (const b of benda) b.setel(terbuka);
    this.terapkanPose();
    this.perbaruiPenghalang();
  }

  potong(tinggi) {
    this.#bidangPotong.constant = tinggi ?? TANPA_POTONG;
    this.#penggabung.aturPotong(tinggi !== null);
  }

  /** Benda yang ditunjuk pada titik layar (-1 sampai 1), atau null. */
  tunjuk(x, y, jauh) {
    this.#sinar.setFromCamera(new T.Vector2(x, y), this.adegan.kamera);
    this.#sinar.far = jauh;
    const batas = this.#bidangPotong.constant;
    const kena = this.#sinar.intersectObjects(this.#bagian.map(b => b.jala), false)
      .find(k => k.object.visible && k.object.parent.visible && k.point.y <= batas);
    const benda = kena?.object.userData.benda;
    if (!benda?.bisaDipakai) return null;
    this.#sinar.far = kena.distance;
    return this.#petak.terhalang(this.#sinar, batas) ? null : benda;
  }
}
