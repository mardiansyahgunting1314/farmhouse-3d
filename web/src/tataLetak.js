/** Sudut pandang kamera: [posisi, arah lihat, dari atas?]. Satuan meter pada denah. */
export const SUDUT = {
  'Depan': [[1.2, -13.5, 2.6], [4.6, 2, 1.5]],
  'Depan kanan': [[17, -9.5, 6.2], [5.2, 2.5, .9]],
  'Halaman belakang': [[13.6, 20.6, 5.4], [3.4, 12.6, .2]],
  'Teras tamu': [[6.4, -3.6, 1.75], [4.2, 1.6, .75]],
  'Teras belakang': [[6.2, 17.2, 2.2], [3.7, 11, .75]],
  'Garasi bengkel': [[13.2, -6.6, 2.7], [7.3, 3.4, .9]],
  'Pintu garasi': [[7.75, 6.9, 1.35], [6, 4.7, .6]],
  'Dari atas': [[4.7, 6.9, 36], [4.7, 7, 0], true],
  'Denah 3D': [[3, -3.8, 15.5], [3, 4.9, 0], true],
  'Dapur': [[3.25, 6.75, 1.95], [5.6, 8.3, .95]],
  'Kamar 1': [[2.72, 2.12, 1.95], [.8, .8, .45]],
  'Ruang makan': [[4.6, 8.1, 1.75], [.8, 6.6, .6]],
  'Ruang keluarga': [[3.2, 5.72, 2.05], [5.0, 3.5, .55]],
  'Dalam garasi': [[6.35, 7.3, 1.5], [8.9, 3.8, .3]],
};

export const SUDUT_LUAR = ['Depan', 'Depan kanan', 'Teras tamu', 'Garasi bengkel', 'Teras belakang', 'Halaman belakang', 'Dari atas', 'Denah 3D'];

/** Titik mulai tur jalan kaki: [x, y, lihat ke x, lihat ke y]. */
export const TITIK_TUR = {
  'Halaman depan': [4.9, -3.7, 4.7, 2],
  'Teras tamu': [4.75, .15, 5.1, 2.3],
  'Ruang makan': [2.9, 7.6, 1.0, 6.5],
  'Ruang keluarga': [4.95, 5.3, 3.8, 3.9],
  'Kamar 1': [2.45, 2.15, .6, .7],
  'Kamar 2': [2.0, 5.3, 1.0, 3.9],
  'Toilet': [1.45, 8.75, .5, 9.6],
  'Wastafel': [2.68, 9.15, 2.1, 9.9],
  'Dapur': [4.2, 6.9, 5.7, 8.5],
  'Laundry': [5.05, 11.45, 5.6, 10.3],
  'Garasi': [6.75, 6.5, 8.9, 4.6],
  'Teras belakang': [4.3, 11.4, 2.5, 10.2],
  'Tempat jemur': [6.95, 11.5, 8.6, 9.8],
  'Halaman belakang': [2.2, 16.6, 4.6, 11],
};

/** Daerah tambahan di luar daftar ruang pada data: [nama, x0, y0, x1, y1]. Yang terakhir menang. */
export const ZONA_AWAL = [['Kamar Tidur 1', 2, 2.3, 2.95, 3.72]];
export const ZONA_AKHIR = [
  ['Laundry', 4.9, 10.1, 6, 11.0],
  ['Garasi', 6, 2.7, 10.5, 8.2],
  ['Teras belakang', 1.9, 10, 6, 12.1],
  ['Halaman belakang', -2.6, 12.9, 11.6, 17.6],
];

/** Lampu malam: [x, y, z, terang]. */
export const LAMPU_MALAM = [[4.5, 1.1, 2.1, 14], [1.5, 1.9, 2.5, 8], [4.6, 6.5, 2.5, 14], [1.4, 7.4, 2.5, 5], [4.2, 11.2, 2.2, 9], [3.4, 15.5, 2.2, 16], [7.8, 5.4, 1.6, 14]];
