package id.rumahhijau.viewer;

import android.content.ActivityNotFoundException;
import android.content.Context;
import android.content.Intent;
import android.net.Uri;
import android.webkit.WebResourceRequest;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Toast;

import java.util.Map;

/** Meneruskan tautan ke aplikasi yang tepat dan memberi tahu bila WebView terlalu lama. */
class PengaturHalaman extends WebViewClient {
    private static final long BATAS_MUAT_MS = 8000;
    private static final Map<String, String> AKSI_TAUTAN = Map.of(
            "https", Intent.ACTION_VIEW,
            "mailto", Intent.ACTION_SENDTO,
            "tel", Intent.ACTION_DIAL);

    private final Context konteks;

    PengaturHalaman(Context konteks) {
        this.konteks = konteks;
    }

    @Override
    public boolean shouldOverrideUrlLoading(WebView tampilan, WebResourceRequest minta) {
        Uri alamat = minta.getUrl();
        String jenis = String.valueOf(alamat.getScheme());
        String aksi = AKSI_TAUTAN.get(jenis);
        if (aksi == null) return !"file".equals(jenis);
        try {
            konteks.startActivity(new Intent(aksi, alamat));
        } catch (ActivityNotFoundException e) {
            pesan(R.string.tanpa_peramban);
        }
        return true;
    }

    @Override
    public void onPageFinished(WebView tampilan, String alamat) {
        tampilan.postDelayed(() -> tampilan.evaluateJavascript("typeof window.farmhouse", r -> {
            if (!"\"object\"".equals(r)) pesan(R.string.webview_lama);
        }), BATAS_MUAT_MS);
    }

    private void pesan(int teks) {
        Toast.makeText(konteks, teks, Toast.LENGTH_LONG).show();
    }
}
