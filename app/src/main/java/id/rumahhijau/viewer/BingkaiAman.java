package id.rumahhijau.viewer;

import android.annotation.SuppressLint;
import android.content.Context;
import android.os.Build;
import android.view.DisplayCutout;
import android.view.View;
import android.view.WindowInsets;
import android.widget.FrameLayout;

/** Bingkai yang memberi jarak supaya isinya tidak tertutup lubang kamera. */
@SuppressLint("ViewConstructor")
class BingkaiAman extends FrameLayout {
    BingkaiAman(Context konteks, View isi) {
        super(konteks);
        addView(isi);
    }

    @Override
    public WindowInsets onApplyWindowInsets(WindowInsets inset) {
        if (Build.VERSION.SDK_INT >= 28) {
            DisplayCutout c = inset.getDisplayCutout();
            if (c == null) setPadding(0, 0, 0, 0);
            else setPadding(c.getSafeInsetLeft(), c.getSafeInsetTop(), c.getSafeInsetRight(), c.getSafeInsetBottom());
        }
        return inset;
    }
}
