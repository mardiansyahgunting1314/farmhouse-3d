import { el, jepit } from './alat.js';

/** Membaca papan ketik, mouse, dan layar sentuh, lalu meneruskannya sebagai masukan. */
export class Kendali extends EventTarget {
  #tombol = {};
  #tongkat = { x: 0, y: 0 };
  #seret = null;

  constructor(kanvas) {
    super();
    this.kanvas = kanvas;
    this.aktif = false;
    this.sentuh = false;
    this.#pasangPapanKetik();
    this.#pasangPenunjuk();
    this.#pasangTongkat();
    this.#pasangLompat();
  }

  get terkunci() { return !!document.pointerLockElement; }

  get masukan() {
    const t = this.#tombol, ya = (...kode) => kode.some(k => t[k]) ? 1 : 0;
    return {
      maju: ya('KeyW', 'ArrowUp') - ya('KeyS', 'ArrowDown') - this.#tongkat.y,
      samping: ya('KeyD') - ya('KeyA') + this.#tongkat.x,
      putar: ya('ArrowRight') - ya('ArrowLeft'),
      lari: !!ya('ShiftLeft', 'ShiftRight'),
      lompat: !!ya('Space'),
    };
  }

  tekan(kode, ditekan) { this.#tombol[kode] = ditekan; }

  aturSentuh(sentuh) {
    this.sentuh = sentuh;
    document.body.classList.toggle('touch', sentuh);
    this.#kabari('ubah');
  }

  lepasSemua() {
    this.#tombol = {};
    this.#tongkat = { x: 0, y: 0 };
  }

  kunciMouse() {
    if (this.sentuh) return;
    try { this.kanvas.requestPointerLock()?.catch?.(() => {}); } catch { /* peramban menolak: tetap bisa menyeret */ }
  }

  lepasMouse() { if (this.terkunci) document.exitPointerLock(); }

  #kabari(nama, detail) { this.dispatchEvent(new CustomEvent(nama, { detail })); }

  #pasangPapanKetik() {
    addEventListener('keydown', e => {
      if (!this.aktif || e.target.tagName === 'SELECT' || e.metaKey || e.ctrlKey) return;
      if (!/^(Arrow|Space|Key[WASDE]|Shift)/.test(e.code)) return;
      e.preventDefault();
      if (e.code === 'KeyE' && !e.repeat) this.#kabari('pakai');
      this.tekan(e.code, true);
    });
    addEventListener('keyup', e => this.tekan(e.code, false));
    addEventListener('blur', () => { this.#tombol = {}; });
  }

  #pasangPenunjuk() {
    const k = this.kanvas;
    document.addEventListener('pointerlockchange', () => {
      document.body.classList.toggle('lock', this.terkunci);
      this.#kabari('ubah');
    });
    k.addEventListener('pointerdown', e => {
      if (e.pointerType === 'touch' && !this.sentuh) this.aturSentuh(true);
      this.#seret = { x: e.clientX, y: e.clientY, jarak: 0, id: e.pointerId };
      if (this.aktif && !this.terkunci) try { k.setPointerCapture(e.pointerId); } catch { /* penunjuk sudah lepas */ }
    });
    k.addEventListener('pointermove', e => this.#gerakPenunjuk(e));
    k.addEventListener('pointerup', e => this.#lepasPenunjuk(e));
    k.addEventListener('pointercancel', () => { this.#seret = null; });
  }

  #gerakPenunjuk(e) {
    if (this.terkunci) {
      if (this.aktif) this.#kabari('toleh', { dx: jepit(e.movementX, -150, 150), dy: jepit(e.movementY, -150, 150), peka: .0022 });
      return;
    }
    const s = this.#seret;
    if (s?.id !== e.pointerId) return;
    const dx = e.clientX - s.x, dy = e.clientY - s.y;
    s.jarak += Math.abs(dx) + Math.abs(dy);
    s.x = e.clientX;
    s.y = e.clientY;
    if (this.aktif) this.#kabari('toleh', { dx, dy, peka: .0045 }); // pandangan mengikuti arah jari
  }

  #lepasPenunjuk(e) {
    const s = this.#seret;
    this.#seret = null;
    if (this.terkunci) this.#kabari('pakai');
    else if (s && s.jarak <= 6 && !e.button) this.#kabari('ketuk', { x: e.clientX / innerWidth * 2 - 1, y: 1 - e.clientY / innerHeight * 2 });
  }

  #pasangTongkat() {
    const alas = el('js'), kepala = alas.firstElementChild;
    let dipegang = false;
    const gerak = e => {
      const b = alas.getBoundingClientRect();
      const x = (e.clientX - b.left - b.width / 2) / 44, y = (e.clientY - b.top - b.height / 2) / 44, l = Math.max(1, Math.hypot(x, y));
      this.#tongkat = { x: x / l, y: y / l };
      kepala.style.transform = `translate(${x / l * 36}px,${y / l * 36}px)`;
    };
    alas.onpointerdown = e => { dipegang = true; alas.setPointerCapture(e.pointerId); gerak(e); };
    alas.onpointermove = e => { if (dipegang) gerak(e); };
    alas.onpointerup = alas.onpointercancel = () => { dipegang = false; this.#tongkat = { x: 0, y: 0 }; kepala.style.transform = ''; };
  }

  #pasangLompat() {
    const b = el('jp');
    b.onpointerdown = () => this.tekan('Space', true);
    b.onpointerup = b.onpointercancel = b.onpointerleave = () => this.tekan('Space', false);
  }
}
