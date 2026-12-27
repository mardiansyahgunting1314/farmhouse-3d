/**
 * Benda yang bisa dibuka atau dinyalakan: pintu, jendela, lemari, laci, lampu, dan lainnya.
 * Mobil dan Kipas mewarisi kelas ini dan menambahkan aturannya sendiri.
 */
export class Benda {
  constructor(data) {
    this.nama = data.n;
    this.ajakanBuka = data.o;
    this.ajakanTutup = data.c;
    this.kotakTertutup = data.col ?? null;
    this.kotakTerbuka = data.col2 ?? null;
    this.kecepatan = data.s || 2;
    this.terbuka = false;
    this.kemajuan = 0;
    /** Benda yang lewat di pintu ini, misalnya mobil di pintu garasi. */
    this.yangLewat = [];
  }

  get bisaDipakai() { return !!this.ajakanBuka; }
  get ajakan() { return `${this.terbuka ? this.ajakanTutup : this.ajakanBuka} ${this.nama}`; }
  get bergerak() { return this.kemajuan !== (this.terbuka ? 1 : 0); }
  /** Ikut tombol "Buka semua"? */
  get ikutBukaSemua() { return this.bisaDipakai; }
  /** Kotak yang menghalangi jalan pada keadaan sekarang, atau null. */
  get penghalang() { return this.terbuka ? this.kotakTerbuka : this.kotakTertutup; }

  /** Alasan benda belum boleh diganti, atau null. orang = null bila tidak sedang berjalan. */
  alasanTolak(orang) {
    for (const lain of this.yangLewat) {
      const alasan = lain.bergerak ? lain.alasanPintuMenunggu(this) : null;
      if (alasan) return alasan;
    }
    return this.alasanTerhalang(orang);
  }

  alasanTerhalang(orang) {
    if (this.terbuka && orang?.menyentuh(this.kotakTertutup)) return 'Mundur sedikit, pintunya belum bisa ditutup';
    if (!this.terbuka && orang?.menyentuh(this.kotakTerbuka)) return 'Mundur sedikit dulu';
    return null;
  }

  /** Membuka atau menutup. Mengembalikan alasan bila ditolak. */
  ganti(orang) {
    const alasan = this.alasanTolak(orang);
    if (!alasan) this.terbuka = !this.terbuka;
    return alasan;
  }

  bolehBergerak() { return true; }

  /** Memajukan animasi. true bila posisinya berubah. */
  majukan(dt) {
    if (!this.bergerak || !this.bolehBergerak()) return false;
    const langkah = dt * this.kecepatan;
    this.kemajuan = this.terbuka ? Math.min(1, this.kemajuan + langkah) : Math.max(0, this.kemajuan - langkah);
    return true;
  }

  /** Langsung ke keadaan akhir tanpa animasi. */
  setel(terbuka) {
    this.terbuka = terbuka;
    this.kemajuan = terbuka ? 1 : 0;
  }
}

/** Benda yang harus melewati sebuah pintu. Pintunya dibuka dulu. */
class BendaLewatPintu extends Benda {
  sambungkan(pintu) {
    this.pintu = pintu;
    pintu.yangLewat.push(this);
  }

  get ikutBukaSemua() { return false; }
  bolehBergerak() { return this.pintu.kemajuan >= 1; }
  alasanPintuMenunggu(pintu) { return null; }

  ganti(orang) {
    const alasan = super.ganti(orang);
    if (!alasan) this.pintu.terbuka = true;
    return alasan;
  }
}

export class Mobil extends BendaLewatPintu {
  constructor(data) {
    super(data);
    this.jalur = data.sw;
  }

  alasanTolak(orang) {
    return orang?.menyentuh(this.jalur) ? 'Minggir dulu dari jalur mobil' : this.alasanTerhalang(orang);
  }

  alasanPintuMenunggu(pintu) { return pintu.terbuka ? 'Tunggu mobilnya berhenti dulu' : null; }
}

/** Kipas beroda yang didorong mengikuti jalur titik demi titik. */
export class Kipas extends BendaLewatPintu {
  constructor(data) {
    super(data);
    this.titik = data.wp;
    this.panjang = this.titik.slice(1).map((q, k) => Math.hypot(q[0] - this.titik[k][0], q[1] - this.titik[k][1]));
  }

  alasanTolak(orang) {
    const tujuan = this.terbuka ? this.kotakTertutup : this.kotakTerbuka;
    return orang?.menyentuh(tujuan) ? 'Mundur sedikit, tempat kipasnya terhalang' : null;
  }

  alasanPintuMenunggu() { return 'Tunggu kipasnya lewat dulu'; }

  /** Pergeseran [x, y, z] pada kemajuan sekarang. */
  get geseran() {
    let sisa = this.kemajuan * this.panjang.reduce((a, b) => a + b), k = 0;
    while (k < this.panjang.length - 1 && sisa > this.panjang[k]) sisa -= this.panjang[k++];
    const f = Math.min(1, sisa / this.panjang[k]), a = this.titik[k], b = this.titik[k + 1];
    return a.map((nilai, j) => nilai + (b[j] - nilai) * f);
  }
}

export const buatBenda = data => new (data.sw ? Mobil : data.wp ? Kipas : Benda)(data);
