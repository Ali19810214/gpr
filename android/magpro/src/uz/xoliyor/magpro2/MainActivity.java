package uz.xoliyor.magpro2;

import android.Manifest;
import android.app.Activity;
import android.content.*;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.os.Bundle;
import android.print.*;
import android.util.Base64;
import android.view.*;
import android.webkit.*;
import android.widget.Toast;
import java.io.*;
import java.security.SecureRandom;
import java.util.*;

/** MAGPRO: siteyi açar (internet yoksa içindeki kopyayı), telefonun manyetometresini ona verir, AR ve bilgisayar yayınını başlatır. */
public class MainActivity extends Activity implements Olcer.Dinle {
    static final String SURUM = "8", HOST = "ali19810214.github.io", KOK = "https://" + HOST + "/gpr/", SAYFA = KOK + "magpro_gibi.html";
    private static final int KAYDET = 1, AC = 2, KONUM = 3;
    private WebView web; private Olcer olcer; private boolean yerel, onde; private byte[] bekleyen; private ValueCallback<Uri[]> dosyaCb; private GeolocationPermissions.Callback konumCb; private String konumO;

    @Override protected void onCreate(Bundle b) {
        super.onCreate(b); getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON); getWindow().setStatusBarColor(0xff0b1220); getWindow().setNavigationBarColor(0xff0b1220);
        olcer = Olcer.al(this); web = new WebView(this); web.setBackgroundColor(0xff0b1220); setContentView(web);
        WebSettings s = web.getSettings(); s.setJavaScriptEnabled(true); s.setDomStorageEnabled(true); s.setDatabaseEnabled(true); s.setGeolocationEnabled(true); s.setMediaPlaybackRequiresUserGesture(false); s.setAllowFileAccess(false); s.setAllowContentAccess(true); s.setTextZoom(100);
        web.addJavascriptInterface(new Kopru(), "Android"); web.setWebViewClient(new Istemci()); web.setWebChromeClient(new Krom());
        web.loadUrl(adres(getIntent()));
    }
    // magpro://plan?p=… (QR'dan gelen çekim alanı)
    private static String plan(Intent i) { Uri u = i == null ? null : i.getData(); if (u == null || !u.isHierarchical() || !"plan".equals(u.getHost())) return null; String p = u.getQueryParameter("p"); return p != null && p.matches("[gslk][0-9a-z_.\\-]{5,150}") ? p : null; }
    private static String adres(Intent i) { String p = plan(i); return p == null ? SAYFA : SAYFA + "?p=" + p; }
    @Override protected void onNewIntent(Intent i) { super.onNewIntent(i); String p = plan(i); if (p != null) web.evaluateJavascript("(window.UCEK&&UCEK.planAl)?(UCEK.planAl('" + p + "'),1):0", null); }
    @Override protected void onResume() { super.onResume(); onde = true; olcer.dinle = this; olcer.ac(); web.onResume(); web.evaluateJavascript("window.MAGPRO_DON&&MAGPRO_DON()", null); if (!olcer.sunucu.agAcik()) stopService(new Intent(this, Servis.class)); }
    @Override protected void onPause() { if (onde) { onde = false; if (olcer.dinle == this) olcer.dinle = null; olcer.kapat(); } super.onPause(); }
    @Override protected void onDestroy() { web.destroy(); super.onDestroy(); }
    @Override public void onBackPressed() { web.evaluateJavascript("(window.MAGPRO_GERI&&MAGPRO_GERI())?1:0", new ValueCallback<String>() { public void onReceiveValue(String v) { if ("1".equals(v)) return; if (web.canGoBack()) web.goBack(); else MainActivity.super.onBackPressed(); } }); }
    public void olcum(final float x, final float y, final float z) { web.evaluateJavascript(String.format(Locale.US, "window.MAGPRO_SENS&&MAGPRO_SENS(%.3f,%.3f,%.3f)", x, y, z), null); }
    private void yazi(String s) { Toast.makeText(this, s, Toast.LENGTH_LONG).show(); }

    private final class Istemci extends WebViewClient {
        @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) { Uri u = r.getUrl(); if (!yerel || !HOST.equals(u.getHost()) || u.getPath() == null || !u.getPath().startsWith("/gpr/")) return null; String ad = u.getPath().substring(5); if (!ad.matches("[A-Za-z0-9_.-]{1,60}")) return null; try { InputStream i = olcer.dosya(ad); if (i == null) return null; String t = Sunucu.tip(ad); int k = t.indexOf(';'); return new WebResourceResponse(k > 0 ? t.substring(0, k) : t, k > 0 ? "UTF-8" : null, i); } catch (IOException e) { return null; } }
        @Override public void onReceivedError(WebView v, WebResourceRequest r, WebResourceError e) { if (r.isForMainFrame() && !yerel && HOST.equals(r.getUrl().getHost())) { yerel = true; v.loadUrl(SAYFA); } }
        @Override public boolean shouldOverrideUrlLoading(WebView v, String url) {
            Uri u = Uri.parse(url); if ("https".equals(u.getScheme()) && HOST.equals(u.getHost())) { if (u.getPath() == null || !u.getPath().endsWith(".apk")) return false; }
            try { if (url.startsWith("intent:")) { Intent i = Intent.parseUri(url, Intent.URI_INTENT_SCHEME); i.addCategory(Intent.CATEGORY_BROWSABLE); i.setComponent(null); i.setSelector(null); startActivity(i); } else if ("https".equals(u.getScheme()) || "http".equals(u.getScheme()) || "geo".equals(u.getScheme()) || "tel".equals(u.getScheme())) startActivity(new Intent(Intent.ACTION_VIEW, u)); } catch (Exception e) { yazi("Açılamadı"); }
            return true; }
    }
    private final class Krom extends WebChromeClient {
        @Override public void onGeolocationPermissionsShowPrompt(String o, GeolocationPermissions.Callback cb) { if (!("https://" + HOST).equals(o.replaceAll("/$", ""))) { cb.invoke(o, false, false); return; } if (checkSelfPermission(Manifest.permission.ACCESS_FINE_LOCATION) == PackageManager.PERMISSION_GRANTED) { cb.invoke(o, true, false); return; } konumCb = cb; konumO = o; requestPermissions(new String[]{Manifest.permission.ACCESS_FINE_LOCATION, Manifest.permission.ACCESS_COARSE_LOCATION}, KONUM); }
        @Override public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> cb, FileChooserParams p) { if (dosyaCb != null) dosyaCb.onReceiveValue(null); dosyaCb = cb; Intent i = new Intent(Intent.ACTION_OPEN_DOCUMENT); i.addCategory(Intent.CATEGORY_OPENABLE); i.setType("*/*"); i.putExtra(Intent.EXTRA_ALLOW_MULTIPLE, p.getMode() == FileChooserParams.MODE_OPEN_MULTIPLE); try { startActivityForResult(i, AC); } catch (Exception e) { dosyaCb = null; return false; } return true; }
    }
    @Override public void onRequestPermissionsResult(int k, String[] p, int[] r) { if (k == KONUM && konumCb != null) { boolean v = false; for (int q : r) v |= q == PackageManager.PERMISSION_GRANTED; konumCb.invoke(konumO, v, false); konumCb = null; } }
    @Override protected void onActivityResult(int k, int s, Intent d) {
        if (k == AC && dosyaCb != null) { Uri[] L = null; if (s == RESULT_OK && d != null) { if (d.getClipData() != null) { L = new Uri[d.getClipData().getItemCount()]; for (int i = 0; i < L.length; i++) L[i] = d.getClipData().getItemAt(i).getUri(); } else if (d.getData() != null) L = new Uri[]{d.getData()}; } dosyaCb.onReceiveValue(L); dosyaCb = null; }
        if (k == KAYDET && bekleyen != null) { if (s == RESULT_OK && d != null && d.getData() != null) try { OutputStream o = getContentResolver().openOutputStream(d.getData()); o.write(bekleyen); o.close(); yazi("Kaydedildi ✓"); } catch (Exception e) { yazi("Kaydedilemedi: " + e.getMessage()); } bekleyen = null; }
    }
    private void sor(final String ad, final String tip, final byte[] g) { runOnUiThread(new Runnable() { public void run() { bekleyen = g; Intent i = new Intent(Intent.ACTION_CREATE_DOCUMENT); i.addCategory(Intent.CATEGORY_OPENABLE); i.setType(tip == null || tip.isEmpty() ? "application/octet-stream" : tip); i.putExtra(Intent.EXTRA_TITLE, ad); try { startActivityForResult(i, KAYDET); } catch (Exception e) { yazi("Kaydetme penceresi açılamadı"); } } }); }

    private final class Kopru {
        @JavascriptInterface public String surum() { return SURUM; }
        @JavascriptInterface public boolean magVar() { return olcer.sensor != null; }
        @JavascriptInterface public void saveFile(String ad, String v) { try { sor(ad, ad.endsWith(".csv") ? "text/csv" : ad.endsWith(".json") ? "application/json" : "text/plain", v.getBytes("UTF-8")); } catch (UnsupportedEncodingException e) { } }
        @JavascriptInterface public void saveBase64(String ad, String v, String tip) { sor(ad, tip, Base64.decode(v, Base64.DEFAULT)); }
        @JavascriptInterface public void yazdir() { runOnUiThread(new Runnable() { public void run() { ((PrintManager) getSystemService(PRINT_SERVICE)).print("MAGPRO rapor", web.createPrintDocumentAdapter("MAGPRO_rapor"), new PrintAttributes.Builder().build()); } }); }
        @JavascriptInterface public void dosyaKoy(String ad, String metin) { try { olcer.dosyaKoy(ad, metin); } catch (IOException e) { } }
        @JavascriptInterface public String arKayitlar() { return olcer.kayitlar(); }
        @JavascriptInterface public void arSil(String ad) { olcer.sil(ad); }
        @JavascriptInterface public String arAc(int n, double L, double a, boolean zig) {
            try { olcer.sunucu.icAc(); } catch (IOException e) { return "Telefon içi bağlantı açılamadı: " + e.getMessage(); }
            final Uri u = Uri.parse(String.format(Locale.US, "http://localhost:%d/magpro_ar.html?k=%s&n=%d&L=%.2f&a=%.2f&yol=%s", Sunucu.IC, olcer.sunucu.icKod, n, L, a, zig ? "z" : "p"));
            runOnUiThread(new Runnable() { public void run() { Servis.baslat(MainActivity.this); Intent i = new Intent(Intent.ACTION_VIEW, u).setPackage("com.android.chrome"); try { startActivity(i); } catch (ActivityNotFoundException e) { yazi("AR için telefonda Chrome gerekli"); } } });
            return ""; }
        @JavascriptInterface public String yayinAc() { String ip = Sunucu.adres(); if (ip == null) return "{\"hata\":\"Wi-Fi yok. Telefonu ve bilgisayarı aynı Wi-Fi'ye bağlayın ya da telefonun erişim noktasını açın.\"}"; String kod = String.format(Locale.US, "%06d", new SecureRandom().nextInt(1000000)); try { olcer.sunucu.agAc(kod); } catch (IOException e) { return "{\"hata\":\"Yayın açılamadı\"}"; } runOnUiThread(new Runnable() { public void run() { Servis.baslat(MainActivity.this); } }); return "{\"adres\":\"http://" + ip + ":" + Sunucu.AG + "\",\"kod\":\"" + kod + "\"}"; }
        @JavascriptInterface public void yayinKapat() { olcer.sunucu.agKapat(); stopService(new Intent(MainActivity.this, Servis.class)); }
        @JavascriptInterface public int yayinSay() { return olcer.sunucu.agAcik() ? olcer.sunucu.agIzleyen() : -1; }
        @JavascriptInterface public void yayinDurum(String json) { if (olcer.sunucu.agAcik()) olcer.sunucu.durum(json); }
    }
}
