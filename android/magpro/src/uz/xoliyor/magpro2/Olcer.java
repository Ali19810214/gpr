package uz.xoliyor.magpro2;

import android.content.Context;
import android.content.res.AssetManager;
import android.hardware.*;
import java.io.*;
import java.security.SecureRandom;
import java.util.*;

/** Tek manyetometre okuyucu: hem uygulama ekranını hem yayını besler. Uygulama boyunca bir tanedir. */
final class Olcer implements SensorEventListener, Sunucu.Kaynak {
    private static Olcer tek;
    static synchronized Olcer al(Context c) { if (tek == null) tek = new Olcer(c.getApplicationContext()); return tek; }
    interface Dinle { void olcum(float x, float y, float z); }

    private final Context c; final SensorManager sm; final Sensor sensor; final Sunucu sunucu; volatile Dinle dinle; private int acik;
    private Olcer(Context c) { this.c = c; sm = (SensorManager) c.getSystemService(Context.SENSOR_SERVICE); sensor = sm.getDefaultSensor(Sensor.TYPE_MAGNETIC_FIELD); sunucu = new Sunucu(this, Long.toHexString(new SecureRandom().nextLong()) + Long.toHexString(new SecureRandom().nextLong())); }
    synchronized void ac() { if (acik++ == 0 && sensor != null) sm.registerListener(this, sensor, 20000); }
    synchronized void kapat() { if (acik > 0 && --acik == 0) sm.unregisterListener(this); }
    public void onSensorChanged(SensorEvent e) { float x = e.values[0], y = e.values[1], z = e.values[2]; Dinle d = dinle; if (d != null) d.olcum(x, y, z); sunucu.olcum(x, y, z); }
    public void onAccuracyChanged(Sensor s, int a) { }

    // siteden inen yeni ekran (8: ana ekran da) varsa o; internet yokken bununla açılır, yoksa uygulamanın içindeki
    static final Set<String> YENI = new HashSet<String>(Arrays.asList("magpro_ar.html", "magpro_ar.js", "magpro_pc.html", "magpro_pc.js", "magpro_hesap.js", "magpro_gibi.html", "magpro_gibi.js", "magpro_uydu.js", "magpro_ek.js", "magpro_yer.js"));
    private File yeniYer() { return new File(c.getFilesDir(), "yeni_" + MainActivity.SURUM); }
    void dosyaKoy(String ad, String metin) throws IOException { if (!YENI.contains(ad) || metin.length() < 200 || metin.length() > 500000) return; File k = yeniYer(); k.mkdirs(); File g = new File(k, ad + ".tmp"); FileOutputStream o = new FileOutputStream(g); o.write(metin.getBytes("UTF-8")); o.close(); g.renameTo(new File(k, ad)); }
    public InputStream dosya(String ad) throws IOException { File f = new File(yeniYer(), ad); if (YENI.contains(ad) && f.exists()) return new FileInputStream(f); try { return c.getAssets().open(ad, AssetManager.ACCESS_STREAMING); } catch (IOException e) { return null; } }

    private File kayitYer() { File f = new File(c.getFilesDir(), "ar"); f.mkdirs(); return f; }
    public synchronized void kayit(String json) { try { FileOutputStream o = new FileOutputStream(new File(kayitYer(), System.currentTimeMillis() + ".json")); o.write(json.getBytes("UTF-8")); o.close(); } catch (IOException e) { } }
    synchronized String kayitlar() { StringBuilder b = new StringBuilder("["); File[] L = kayitYer().listFiles(); if (L != null) { Arrays.sort(L); for (File f : L) try { DataInputStream i = new DataInputStream(new FileInputStream(f)); byte[] g = new byte[(int) f.length()]; i.readFully(g); i.close(); if (b.length() > 1) b.append(','); b.append("{\"dosya\":\"").append(f.getName()).append("\",\"kayit\":").append(new String(g, "UTF-8")).append('}'); } catch (IOException e) { } } return b.append(']').toString(); }
    synchronized void sil(String ad) { if (ad.matches("[0-9]+\\.json")) new File(kayitYer(), ad).delete(); }
}
