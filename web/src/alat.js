import { Vector3 } from 'three';

/** Mengubah koordinat denah (x kanan, y belakang, z atas, meter) ke koordinat dunia three.js. */
export const keDunia = (x, y, z) => new Vector3(x - 3, z, 5 - y);

export const el = id => document.getElementById(id);

export const jepit = (nilai, min, maks) => Math.max(min, Math.min(maks, nilai));

/** "KAMAR TIDUR 1" menjadi "Kamar Tidur 1". */
export const judul = teks => teks.toLowerCase().replace(/(^|\s)\S/g, c => c.toUpperCase());

export function tombol(teks, aksi, kelas = '') {
  const b = document.createElement('button');
  b.textContent = teks;
  b.onclick = aksi;
  b.className = kelas;
  return b;
}
