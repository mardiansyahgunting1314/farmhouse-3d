/**
 * Menjaga gerakan tetap lancar: ketajaman gambar diturunkan bila perangkat kewalahan
 * dan dinaikkan lagi bila sanggup.
 */
export class Mutu {
  static #TINGKAT = [.6, .75, .9, 1.1, 1.3, 1.6, 2];
  static #LAMBAT_MS = 24;
  static #CEPAT_MS = 17.5;
  #jumlah = 0;
  #total = 0;
  #lancar = 0;
  #batas;

  /** @param {boolean} ringan true untuk ponsel dan tablet */
  constructor(ringan, terapkan) {
    this.terapkan = terapkan;
    this.#batas = Mutu.#TINGKAT.length - 1;
    while (this.#batas && Mutu.#TINGKAT[this.#batas - 1] >= devicePixelRatio) this.#batas--;
    this.tingkat = ringan ? Math.min(3, this.#batas) : this.#batas;
  }

  get rasio() { return Math.min(devicePixelRatio, Mutu.#TINGKAT[this.tingkat]); }

  /** Dipanggil dengan jarak waktu antara dua gambar yang berurutan. */
  catat(ms) {
    if (ms > 400) return; // aplikasi baru kembali dari latar belakang
    this.#total += ms;
    if (++this.#jumlah < 20) return;
    const rata = this.#total / this.#jumlah;
    this.ulang();
    if (rata > Mutu.#LAMBAT_MS) {
      this.#lancar = 0;
      if (!this.tingkat) return;
      this.#batas = this.tingkat - 1; // jangan naik lagi ke tingkat yang terbukti berat
      this.#ganti(rata > 45 ? Math.max(0, this.tingkat - 2) : this.tingkat - 1);
    } else if (rata < Mutu.#CEPAT_MS && this.tingkat < this.#batas && ++this.#lancar >= 4) {
      this.#lancar = 0;
      this.#ganti(this.tingkat + 1);
    }
  }

  /** Memulai hitungan baru, misalnya setelah gambar berhenti sebentar. */
  ulang() { this.#jumlah = this.#total = 0; }

  #ganti(tingkat) {
    this.tingkat = tingkat;
    this.terapkan();
  }
}
