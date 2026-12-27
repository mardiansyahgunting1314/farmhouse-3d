import * as T from 'three';
import { buatBenda, Kipas, Mobil } from './Benda.js';
import { buatGerakan } from './Gerakan.js';

const TANPA_POTONG = 99;

/** Bentuk 3D rumah beserta lapisan dan semua benda yang bisa dibuka. */
export class ModelRumah {
  #bidangPotong = new T.Plane(new T.Vector3(0, -1, 0), TANPA_POTONG);
  #bagian = [];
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

    for (const p of data.parts) this.#lapis(p.l).add(this.#buatJala(p, p.p));
    for (const i of data.it) this.#tambahBagian(i);
    this.terapkanPose();
    this.perbaruiPenghalang();
  }

  #lapis(nama) {
    if (!this.lapisan[nama]) this.akar.add(this.lapisan[nama] = new T.Group());
    return this.lapisan[nama];
  }

  #buatJala(p, isi) {
    const bita = Uint8Array.from(atob(isi), c => c.charCodeAt(0));
    const bentuk = new T.BufferGeometry();
    bentuk.setAttribute('position', new T.BufferAttribute(new Float32Array(bita.buffer), 3));
    bentuk.computeVertexNormals();
    const jala = new T.Mesh(bentuk, this.#buatBahan(p));
    jala.castShadow = !jala.material.transparent && p.m !== 'rumput';
    jala.receiveShadow = true;
    return jala;
  }

  #buatBahan(p) {
    const bening = p.m === 'kaca' || p.m === 'air', cermin = p.m === 'cermin';
    const pijar = { lampu: '#ffcf70', api: '#3c8cff', plafon: '#4a4a47' }[p.m] ?? (p.m.startsWith('tv_') ? p.c : '#000');
    return new T.MeshStandardMaterial({
      color: p.c,
      emissive: pijar,
      roughness: bening ? .08 : cermin ? .12 : .85,
      metalness: bening ? .1 : cermin ? .25 : 0,
      transparent: bening,
      opacity: bening ? .42 : 1,
      side: T.DoubleSide,
      clippingPlanes: p.l === 'taman' ? [] : [this.#bidangPotong],
    });
  }

  #tambahBagian(i) {
    const jala = this.#buatJala(i, i.d), benda = this.benda[i.g];
    jala.position.set(...i.p);
    jala.userData.benda = benda;
    this.#lapis(i.l).add(jala);
    const kipas = this.benda[i.mv];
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
    for (const b of this.#bagian) b.gerakan.detak(dt, b.benda.kemajuan);
  }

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

  potong(tinggi) { this.#bidangPotong.constant = tinggi ?? TANPA_POTONG; }

  /** Benda yang ditunjuk pada titik layar (-1 sampai 1), atau null. */
  tunjuk(x, y, jauh) {
    this.#sinar.setFromCamera(new T.Vector2(x, y), this.adegan.kamera);
    this.#sinar.far = jauh;
    const kena = this.#sinar.intersectObjects(this.akar.children, true)
      .find(k => k.object.visible && k.object.parent.visible && k.point.y <= this.#bidangPotong.constant);
    const benda = kena?.object.userData.benda;
    return benda?.bisaDipakai ? benda : null;
  }
}
