import { Aplikasi } from './Aplikasi.js';

const app = new Aplikasi(JSON.parse(document.getElementById('d').textContent));
app.jalankan();
window.farmhouse = app; // dipakai tombol kembali Android
