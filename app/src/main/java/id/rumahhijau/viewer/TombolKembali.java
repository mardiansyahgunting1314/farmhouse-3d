package id.rumahhijau.viewer;

import android.app.Activity;
import android.os.SystemClock;
import android.widget.Toast;

/** Mundur di intro atau keluar dari mode jalan dulu, lalu dua kali tekan untuk menutup aplikasi. */
class TombolKembali {
    private static final long JEDA_MS = 2000;

    private final Activity layar;
    private final TampilanRumah rumah;
    private long tekanTerakhir = -JEDA_MS;

    TombolKembali(Activity layar, TampilanRumah rumah) {
        this.layar = layar;
        this.rumah = rumah;
    }

    void tekan() {
        rumah.mundur(ditangani -> {
            if (!ditangani) tutupBilaDuaKali();
        });
    }

    private void tutupBilaDuaKali() {
        long kini = SystemClock.elapsedRealtime();
        if (kini - tekanTerakhir < JEDA_MS) {
            layar.finish();
            return;
        }
        tekanTerakhir = kini;
        Toast.makeText(layar, R.string.tekan_lagi, Toast.LENGTH_SHORT).show();
    }
}
