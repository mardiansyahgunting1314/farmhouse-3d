#!/usr/bin/env python3
"""Merangkai folder web/ menjadi satu berkas HTML yang bisa dibuka tanpa internet.

Pakai: python3 bangun_web.py /lokasi/Farmhouse_3D_Viewer.html
Gradle memanggil skrip ini juga, jadi isi APK selalu sama dengan berkas HTML-nya.
"""
import base64
import json
import re
import sys
from pathlib import Path
from typing import Optional


class PembangunWeb:
    JENIS = {'.jpg': 'image/jpeg', '.png': 'image/png', '.js': 'text/javascript'}

    def __init__(self, akar: Path):
        self.akar = akar

    def bangun(self) -> str:
        isi = {
            'ikon': self._data_url(self.akar / 'gambar/ikon.png'),
            'gaya': self._baca('gaya/utama.css') + self._baca('gaya/intro.css'),
            'modul': json.dumps({'imports': self._modul()}),
            'data': self._baca('data/rumah.json'),
        }
        return re.sub(r'\{\{(\w+)\}\}', lambda m: isi[m[1]], self._baca('index.html'))

    def _baca(self, nama: str) -> str:
        return (self.akar / nama).read_text(encoding='utf-8')

    def _data_url(self, berkas: Path, isi: Optional[bytes] = None) -> str:
        kode = base64.b64encode(berkas.read_bytes() if isi is None else isi).decode()
        return f'data:{self.JENIS[berkas.suffix]};base64,{kode}'

    def _modul(self) -> dict:
        """Setiap berkas di src/ menjadi modul "farmhouse/<nama>"."""
        vendor = self.akar / 'vendor'
        modul = {'three': self._data_url(vendor / 'three.module.min.js'), 'oc': self._data_url(vendor / 'OrbitControls.js')}
        for berkas in sorted((self.akar / 'src').glob('*.js')):
            kode = re.sub(r"from '\./", "from 'farmhouse/", berkas.read_text(encoding='utf-8')).replace("import './", "import 'farmhouse/")
            modul[f'farmhouse/{berkas.name}'] = self._data_url(berkas, kode.encode())
        gambar = {g.stem: self._data_url(g) for g in sorted((self.akar / 'gambar').iterdir()) if g.suffix in self.JENIS}
        modul['farmhouse/gambar.js'] = self._data_url(Path('gambar.js'), f'export const GAMBAR = {json.dumps(gambar)};'.encode())
        return modul


if __name__ == '__main__':
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    hasil = Path(sys.argv[1])
    hasil.parent.mkdir(parents=True, exist_ok=True)
    hasil.write_text(PembangunWeb(Path(__file__).resolve().parent / 'web').bangun(), encoding='utf-8')
    print(f'{hasil} ({hasil.stat().st_size // 1024} KB)')
