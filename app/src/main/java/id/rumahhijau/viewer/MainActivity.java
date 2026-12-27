package id.rumahhijau.viewer;

import android.app.Activity;
import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.view.WindowManager;
import android.window.OnBackInvokedDispatcher;

/** Layar tunggal aplikasi: merangkai tampilan rumah, bingkai aman, dan tombol kembali. */
public class MainActivity extends Activity {
    private TampilanRumah rumah;
    private TombolKembali tombolKembali;

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        rumah = new TampilanRumah(this);
        tombolKembali = new TombolKembali(this, rumah);
        setContentView(new BingkaiAman(this, rumah));
        rumah.buka();
        if (Build.VERSION.SDK_INT >= 33) {
            getOnBackInvokedDispatcher().registerOnBackInvokedCallback(
                    OnBackInvokedDispatcher.PRIORITY_DEFAULT, tombolKembali::tekan);
        }
    }

    /** Untuk Android 12 ke bawah. */
    @Override
    @SuppressWarnings("deprecation")
    public void onBackPressed() {
        tombolKembali.tekan();
    }

    @Override
    @SuppressWarnings("deprecation")
    public void onWindowFocusChanged(boolean fokus) {
        super.onWindowFocusChanged(fokus);
        if (!fokus) return;
        getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY
                | View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
                | View.SYSTEM_UI_FLAG_LAYOUT_STABLE | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
                | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
    }

    @Override
    protected void onPause() {
        super.onPause();
        rumah.onPause();
    }

    @Override
    protected void onResume() {
        super.onResume();
        rumah.onResume();
    }

    @Override
    protected void onDestroy() {
        rumah.destroy();
        super.onDestroy();
    }
}
