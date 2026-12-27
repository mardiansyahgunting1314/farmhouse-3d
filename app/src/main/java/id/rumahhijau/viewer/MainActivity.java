package id.rumahhijau.viewer;

import android.app.Activity;
import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.view.WindowManager;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Toast;
import android.window.OnBackInvokedDispatcher;

/** Menampilkan tur 3D rumah dari berkas di dalam aplikasi. Tidak memakai internet. */
public class MainActivity extends Activity {
    private static final String HALAMAN = "file:///android_asset/index.html";
    private WebView web;
    private long kembaliTerakhir;

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        web = new WebView(this);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setTextZoom(100);
        web.setBackgroundColor(0xFFCFE0E6);
        web.setWebViewClient(new WebViewClient() {
            @Override
            public void onPageFinished(WebView v, String url) {
                v.postDelayed(() -> v.evaluateJavascript("typeof window.tur", r -> {
                    if (!"\"object\"".equals(r)) Toast.makeText(MainActivity.this, R.string.webview_lama, Toast.LENGTH_LONG).show();
                }), 8000);
            }
        });
        setContentView(web);
        web.loadUrl(HALAMAN);
        if (Build.VERSION.SDK_INT >= 33) {
            getOnBackInvokedDispatcher().registerOnBackInvokedCallback(OnBackInvokedDispatcher.PRIORITY_DEFAULT, this::kembali);
        }
    }

    /** Tombol kembali: keluar dari mode jalan dulu, lalu dua kali tekan untuk menutup aplikasi. */
    private void kembali() {
        web.evaluateJavascript("(function(){if(document.body.classList.contains('walk')){document.getElementById('wx').click();return true}return false})()", r -> {
            if ("true".equals(r)) return;
            long kini = System.currentTimeMillis();
            if (kini - kembaliTerakhir < 2000) { finish(); return; }
            kembaliTerakhir = kini;
            Toast.makeText(this, R.string.tekan_lagi, Toast.LENGTH_SHORT).show();
        });
    }

    @Override
    @SuppressWarnings("deprecation")
    public void onBackPressed() { kembali(); }

    @Override
    @SuppressWarnings("deprecation")
    public void onWindowFocusChanged(boolean fokus) {
        super.onWindowFocusChanged(fokus);
        if (fokus) getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY
                | View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
                | View.SYSTEM_UI_FLAG_LAYOUT_STABLE | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
    }

    @Override protected void onPause() { super.onPause(); web.onPause(); }
    @Override protected void onResume() { super.onResume(); web.onResume(); }
    @Override protected void onDestroy() { web.destroy(); super.onDestroy(); }
}
