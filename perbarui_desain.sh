#!/bin/sh
# Pakai: ./perbarui_desain.sh /lokasi/Rumah_Hijau_3D_Viewer.html
# Menyalin desain 3D terbaru ke aplikasi dan memasang layar intro.
set -e
cd "$(dirname "$0")"
python3 - "$1" app/src/main/assets/index.html <<'P'
import sys
s = open(sys.argv[1], encoding='utf-8').read()
assert s.count('</head>') == 1 and s.count('</body>') == 1, 'Berkas viewer tidak dikenali'
s = s.replace('</head>', '<link rel="stylesheet" href="intro.css"></head>').replace('</body>', '<script src="intro.js"></script></body>')
open(sys.argv[2], 'w', encoding='utf-8').write(s)
P
echo "Desain diperbarui."
