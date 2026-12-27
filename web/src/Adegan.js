import * as T from 'three';
import { OrbitControls } from 'oc';
import { keDunia } from './alat.js';
import { Mutu } from './Mutu.js';
import { LAMPU_MALAM } from './tataLetak.js';

const JEDA_BAYANGAN = 6, LAMPU_DEKAT = 3;

/** Panggung 3D: penggambar, kamera, langit, tanah, dan cahaya. */
export class Adegan {
  #langit; #matahari; #lampuMalam; #lampuTur;
  #perluGambar = true;
  #perluBayangan = true;
  #sejakBayangan = JEDA_BAYANGAN;
  #gambarTerakhir = null;
  #posisiOrbit = new T.Vector3();
  #arahOrbit = new T.Quaternion();

  /** ringan: ponsel dan tablet. foto: gambar diam, jadi kanvasnya harus bisa disalin. */
  constructor({ ringan = false, foto = false } = {}) {
    this.malam = false;
    this.ringan = ringan;
    this.foto = foto;
    this.mutu = new Mutu(ringan, () => this.sesuaikanUkuran());
    this.penggambar = new T.WebGLRenderer({ antialias: true, preserveDrawingBuffer: foto, powerPreference: 'high-performance' });
    Object.assign(this.penggambar, { toneMapping: T.ACESFilmicToneMapping, toneMappingExposure: 1.05, localClippingEnabled: true });
    Object.assign(this.penggambar.shadowMap, { enabled: true, type: ringan ? T.BasicShadowMap : T.PCFSoftShadowMap, autoUpdate: false });
    document.body.prepend(this.kanvas);

    this.dunia = new T.Scene();
    this.dunia.background = new T.Color('#cfe3ea');
    this.dunia.fog = new T.Fog('#cfe3ea', 45, 110);
    this.kamera = new T.PerspectiveCamera(42, 1, .05, 300);
    this.orbit = new OrbitControls(this.kamera, this.kanvas);
    Object.assign(this.orbit, { enableDamping: true, maxPolarAngle: 1.55, maxDistance: 60 });

    this.#buatCahaya(ringan || foto ? 2048 : 4096);
    this.#buatTanah();
    addEventListener('resize', () => this.sesuaikanUkuran());
    // Gambar ulang setelah aplikasi kembali dari latar belakang.
    document.addEventListener('visibilitychange', () => this.segarkanBayangan());
    this.kanvas.addEventListener('webglcontextrestored', () => this.segarkanBayangan());
    this.sesuaikanUkuran();
  }

  get kanvas() { return this.penggambar.domElement; }

  #buatCahaya(bayangan) {
    this.#langit = new T.HemisphereLight('#f4f8ff', '#d8d4c8', 1.6);
    this.#matahari = new T.DirectionalLight('#fff3da', 2.9);
    this.#matahari.position.set(-9, 15, 14);
    this.#matahari.castShadow = true;
    const b = this.#matahari.shadow;
    b.mapSize.set(bayangan, bayangan);
    Object.assign(b.camera, { left: -18, right: 18, top: 18, bottom: -18, near: 1, far: 50 });
    b.bias = -.0004;
    b.normalBias = .03;
    this.#lampuMalam = LAMPU_MALAM.map(([x, y, z, terang]) => {
      const l = new T.PointLight('#ffc98a', terang, 11, 1.7);
      l.position.copy(keDunia(x, y, z));
      l.visible = false;
      return l;
    });
    this.#lampuTur = new T.PointLight('#fff4e2', 0, 7, 1.4);
    this.#lampuTur.visible = false;
    this.dunia.add(this.#langit, this.#matahari, ...this.#lampuMalam, this.#lampuTur);
  }

  #buatTanah() {
    const tanah = new T.Mesh(new T.CircleGeometry(120, 48), new T.MeshLambertMaterial({ color: '#9dbb78' }));
    tanah.rotation.x = -Math.PI / 2;
    tanah.position.y = -.56;
    tanah.receiveShadow = true;
    this.dunia.add(tanah);
  }

  aturMalam(malam) {
    this.malam = malam;
    this.#lampuMalam.forEach(l => { l.visible = malam; });
    this.#matahari.intensity = malam ? .25 : 2.9;
    this.#matahari.color.set(malam ? '#9db8ff' : '#fff3da');
    this.#langit.intensity = malam ? .28 : 1.6;
    const warna = malam ? '#182638' : '#cfe3ea';
    this.dunia.background.set(warna);
    this.dunia.fog.color.set(warna);
    this.penggambar.toneMappingExposure = malam ? 1.25 : 1.05;
    this.mintaGambar();
  }

  /** Lampu lembut yang mengikuti orang saat berjalan di dalam rumah. */
  aturLampuTur(nyala) {
    this.#lampuTur.visible = nyala;
    this.#lampuTur.intensity = this.malam ? .6 : 2.4;
    if (!nyala) this.#lampuMalam.forEach(l => { l.visible = this.malam; });
    this.mintaGambar();
  }

  /** Di ponsel, hanya lampu malam terdekat yang dihitung saat berjalan. */
  #pilihLampuDekat() {
    if (!this.ringan || !this.malam || !this.#lampuTur.visible) return;
    const jarak = l => l.position.distanceToSquared(this.kamera.position);
    [...this.#lampuMalam].sort((a, b) => jarak(a) - jarak(b)).forEach((l, i) => { l.visible = i < LAMPU_DEKAT; });
  }

  aturLensa(derajat) {
    this.kamera.fov = derajat;
    this.kamera.updateProjectionMatrix();
    this.mintaGambar();
  }

  /** Menempatkan kamera orbit pada posisi dan arah lihat (koordinat denah). */
  pandang(posisi, arah) {
    this.kamera.position.copy(keDunia(...posisi));
    this.orbit.target.copy(keDunia(...arah));
    this.mintaGambar();
  }

  /** Memajukan putaran kamera. Selisih pembulatan yang sangat kecil tidak dianggap gerakan. */
  perbaruiOrbit() {
    this.orbit.update();
    const { position, quaternion } = this.kamera;
    if (position.distanceToSquared(this.#posisiOrbit) < 1e-10 && quaternion.angleTo(this.#arahOrbit) < 1e-5) return;
    this.#posisiOrbit.copy(position);
    this.#arahOrbit.copy(quaternion);
    this.mintaGambar();
  }

  /** Menempatkan kamera pada mata orang yang berjalan. true bila pandangannya berubah. */
  ikutiMata(x, y, z, yaw, pitch) {
    const k = this.kamera, posisi = keDunia(x, y, z), r = k.rotation;
    if (posisi.distanceToSquared(k.position) < 1e-9 && r.x === pitch && r.y === -yaw && r.order === 'YXZ') return false;
    k.position.copy(posisi);
    r.set(pitch, -yaw, 0, 'YXZ');
    k.updateMatrixWorld();
    this.#lampuTur.position.copy(posisi);
    this.#pilihLampuDekat();
    this.mintaGambar();
    return true;
  }

  sesuaikanUkuran() {
    this.penggambar.setPixelRatio(this.foto ? Math.min(devicePixelRatio, 2) : this.mutu.rasio);
    this.penggambar.setSize(innerWidth, innerHeight);
    this.kamera.aspect = innerWidth / innerHeight;
    this.kamera.updateProjectionMatrix();
    this.mintaGambar();
  }

  mintaGambar() { this.#perluGambar = true; }

  segarkanBayangan() {
    this.#perluBayangan = true;
    this.mintaGambar();
  }

  /** Menggambar hanya bila ada yang berubah. true bila layar digambar ulang. */
  gambar(kini, bergerak = false) {
    this.#sejakBayangan++;
    // Selama pintu bergerak bayangan cukup diperbarui sesekali, lalu sekali lagi saat berhenti.
    if (this.#perluBayangan && (!bergerak || this.#sejakBayangan >= JEDA_BAYANGAN)) {
      this.penggambar.shadowMap.needsUpdate = this.#perluGambar = true;
      this.#perluBayangan = false;
      this.#sejakBayangan = 0;
    }
    if (!this.#perluGambar) {
      this.#gambarTerakhir = null;
      this.mutu.ulang();
      return false;
    }
    this.#perluGambar = false;
    if (this.#gambarTerakhir !== null && !this.foto) this.mutu.catat(kini - this.#gambarTerakhir);
    this.#gambarTerakhir = kini;
    this.penggambar.render(this.dunia, this.kamera);
    return true;
  }

  /** Mengganti kanvas dengan gambar diam (dipakai saat membuat foto). */
  bekukan() {
    const foto = new Image();
    foto.style.cssText = 'position:fixed;inset:0;width:100%;height:100%';
    foto.src = this.kanvas.toDataURL('image/png');
    this.kanvas.replaceWith(foto);
  }
}
