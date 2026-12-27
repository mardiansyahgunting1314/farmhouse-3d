import * as T from 'three';
import { OrbitControls } from 'oc';
import { keDunia } from './alat.js';
import { LAMPU_MALAM } from './tataLetak.js';

/** Panggung 3D: penggambar, kamera, langit, tanah, dan cahaya. */
export class Adegan {
  #langit; #matahari; #lampuMalam; #lampuTur;

  constructor({ bayangan = 4096 } = {}) {
    this.malam = false;
    this.penggambar = new T.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
    Object.assign(this.penggambar, { toneMapping: T.ACESFilmicToneMapping, toneMappingExposure: 1.05, localClippingEnabled: true });
    Object.assign(this.penggambar.shadowMap, { enabled: true, type: T.PCFSoftShadowMap, autoUpdate: false });
    document.body.prepend(this.kanvas);

    this.dunia = new T.Scene();
    this.dunia.background = new T.Color('#cfe3ea');
    this.dunia.fog = new T.Fog('#cfe3ea', 45, 110);
    this.kamera = new T.PerspectiveCamera(42, 1, .05, 300);
    this.orbit = new OrbitControls(this.kamera, this.kanvas);
    Object.assign(this.orbit, { enableDamping: true, maxPolarAngle: 1.55, maxDistance: 60 });

    this.#buatCahaya(bayangan);
    this.#buatTanah();
    addEventListener('resize', () => this.sesuaikanUkuran());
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
    this.dunia.add(this.#langit, this.#matahari, ...this.#lampuMalam, this.#lampuTur);
  }

  #buatTanah() {
    const tanah = new T.Mesh(new T.CircleGeometry(120, 48), new T.MeshStandardMaterial({ color: '#9dbb78', roughness: 1 }));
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
  }

  /** Lampu lembut yang mengikuti orang saat berjalan di dalam rumah. */
  aturLampuTur(nyala) { this.#lampuTur.intensity = !nyala ? 0 : this.malam ? .6 : 2.4; }

  aturLensa(derajat) {
    this.kamera.fov = derajat;
    this.kamera.updateProjectionMatrix();
  }

  /** Menempatkan kamera orbit pada posisi dan arah lihat (koordinat denah). */
  pandang(posisi, arah) {
    this.kamera.position.copy(keDunia(...posisi));
    this.orbit.target.copy(keDunia(...arah));
  }

  /** Menempatkan kamera pada mata orang yang berjalan. */
  ikutiMata(x, y, z, yaw, pitch) {
    this.kamera.position.copy(keDunia(x, y, z));
    this.kamera.rotation.set(pitch, -yaw, 0, 'YXZ');
    this.kamera.updateMatrixWorld();
    this.#lampuTur.position.copy(this.kamera.position);
  }

  sesuaikanUkuran() {
    this.penggambar.setPixelRatio(Math.min(devicePixelRatio, 2));
    this.penggambar.setSize(innerWidth, innerHeight);
    this.kamera.aspect = innerWidth / innerHeight;
    this.kamera.updateProjectionMatrix();
  }

  segarkanBayangan() { this.penggambar.shadowMap.needsUpdate = true; }

  gambar() { this.penggambar.render(this.dunia, this.kamera); }

  /** Mengganti kanvas dengan gambar diam (dipakai saat membuat foto). */
  bekukan() {
    const foto = new Image();
    foto.style.cssText = 'position:fixed;inset:0;width:100%;height:100%';
    foto.src = this.kanvas.toDataURL('image/png');
    this.kanvas.replaceWith(foto);
  }
}
