package id.rumahhijau.viewer;

import android.annotation.SuppressLint;
import android.content.Context;
import android.content.pm.PackageManager;
import android.webkit.WebSettings;
import android.webkit.WebView;

import java.util.function.Consumer;

/** Menampilkan halaman tur 3D dari berkas di dalam aplikasi. Tidak memakai internet. */
@SuppressLint("ViewConstructor")
class TampilanRumah extends WebView {
    private static final String HALAMAN = "file:///android_asset/index.html";
    private static final int WARNA_LANGIT = 0xFFCFE0E6;

    @SuppressLint("SetJavaScriptEnabled")
    TampilanRumah(Context konteks) {
        super(konteks);
        WebSettings s = getSettings();
        s.setJavaScriptEnabled(true);
        s.setTextZoom(100);
        s.setUserAgentString(s.getUserAgentString() + " Farmhouse/" + versi());
        setBackgroundColor(WARNA_LANGIT);
        setWebViewClient(new PengaturHalaman(konteks));
    }

    void buka() {
        loadUrl(HALAMAN);
    }

    /** Meminta halaman mundur satu langkah. Hasil true berarti sudah ditangani halaman. */
    void mundur(Consumer<Boolean> hasil) {
        evaluateJavascript("window.farmhouse ? farmhouse.kembali() : false", r -> hasil.accept("true".equals(r)));
    }

    private String versi() {
        try {
            return getContext().getPackageManager().getPackageInfo(getContext().getPackageName(), 0).versionName;
        } catch (PackageManager.NameNotFoundException e) {
            return "";
        }
    }
}
