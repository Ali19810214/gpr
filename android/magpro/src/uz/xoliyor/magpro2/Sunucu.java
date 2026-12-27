package uz.xoliyor.magpro2;

import java.io.*;
import java.net.*;
import java.util.*;

/**
 * MAGPRO'nun telefon içindeki küçük sunucusu. Android'e bağlı değildir, bilgisayarda da sınanır.
 * IC (yalnız bu telefon, localhost:8770): AR ekranı, /akis ölçüm akışı, /kayit, /durum.
 * AG (Wi-Fi, 8771): yalnız kullanıcı PC YAYIN açınca; 6 haneli kod ister, yalnız izletir, kayıt kabul etmez.
 */
public final class Sunucu {
    public interface Kaynak {
        InputStream dosya(String ad) throws IOException;   // yoksa null
        void kayit(String json);
    }
    public static final int IC = 8770, AG = 8771;
    private static final Set<String> AGDA = new HashSet<String>(Arrays.asList("magpro_pc.html", "magpro_pc.js", "magpro_hesap.js", "magpro-192.png"));
    private final Kaynak kaynak;
    public final String icKod;
    private volatile String agKod;
    private volatile ServerSocket ic, ag;
    private volatile int yanlis;
    private volatile String durum = "{}";
    private final List<Izleyen> izleyen = new ArrayList<Izleyen>();

    private static final class Izleyen {
        final Socket s; final boolean agdan; final ArrayDeque<String> kuyruk = new ArrayDeque<String>(); boolean kapali;
        Izleyen(Socket s, boolean agdan) { this.s = s; this.agdan = agdan; }
        synchronized void koy(String t) { if (kapali) return; if (kuyruk.size() > 200) kuyruk.pollFirst(); kuyruk.addLast(t); notify(); }
        synchronized String al() throws InterruptedException { if (kuyruk.isEmpty() && !kapali) wait(5000); if (kapali) return null; if (kuyruk.isEmpty()) return ": bekle\n\n"; StringBuilder b = new StringBuilder(); while (!kuyruk.isEmpty()) b.append(kuyruk.pollFirst()); return b.toString(); }
        synchronized void kapat() { kapali = true; notify(); try { s.close(); } catch (IOException e) { } }
    }

    public Sunucu(Kaynak k, String kod) { kaynak = k; icKod = kod; }

    public synchronized void icAc() throws IOException { if (ic != null) return; ic = new ServerSocket(); ic.setReuseAddress(true); ic.bind(new InetSocketAddress(InetAddress.getByName("127.0.0.1"), IC)); dinle(ic, false); }
    public synchronized void agAc(String kod) throws IOException { agKapat(); agKod = kod; yanlis = 0; ServerSocket s = new ServerSocket(); s.setReuseAddress(true); s.bind(new InetSocketAddress(AG)); ag = s; dinle(s, true); }
    public synchronized void agKapat() { agKod = null; if (ag != null) { try { ag.close(); } catch (IOException e) { } ag = null; } synchronized (izleyen) { for (Izleyen z : new ArrayList<Izleyen>(izleyen)) if (z.agdan) z.kapat(); } }
    public synchronized void kapat() { agKapat(); if (ic != null) { try { ic.close(); } catch (IOException e) { } ic = null; } synchronized (izleyen) { for (Izleyen z : new ArrayList<Izleyen>(izleyen)) z.kapat(); } }
    public boolean agAcik() { return ag != null; }
    public int agIzleyen() { int n = 0; synchronized (izleyen) { for (Izleyen z : izleyen) if (z.agdan) n++; } return n; }

    public void olcum(float x, float y, float z) { yolla("data: " + String.format(Locale.US, "{\"x\":%.3f,\"y\":%.3f,\"z\":%.3f}", x, y, z) + "\n\n"); }
    public void durum(String json) { if (json.length() > 400000 || json.indexOf('\n') >= 0 || json.indexOf('\r') >= 0) return; durum = json; yolla("event: durum\ndata: " + json + "\n\n"); }
    private void yolla(String t) { synchronized (izleyen) { for (Izleyen z : izleyen) z.koy(t); } }

    private void dinle(final ServerSocket s, final boolean agdan) {
        Thread t = new Thread(new Runnable() { public void run() {
            while (!s.isClosed()) { try { final Socket c = s.accept(); Thread q = new Thread(new Runnable() { public void run() { try { hizmet(c, agdan); } catch (Exception e) { } finally { try { c.close(); } catch (IOException e) { } } } }); q.setDaemon(true); q.start(); } catch (IOException e) { if (s.isClosed()) return; } }
        } });
        t.setDaemon(true); t.start();
    }

    private static String satir(InputStream i) throws IOException { StringBuilder b = new StringBuilder(); int c; while ((c = i.read()) >= 0 && c != '\n') { if (c != '\r') b.append((char) c); if (b.length() > 8192) throw new IOException("uzun"); } return b.toString(); }
    private static void yanit(OutputStream o, String kod, String tip, byte[] g) throws IOException { o.write(("HTTP/1.1 " + kod + "\r\nContent-Type: " + tip + "\r\nContent-Length: " + g.length + "\r\nCache-Control: no-store\r\nX-Content-Type-Options: nosniff\r\nConnection: close\r\n\r\n").getBytes("UTF-8")); o.write(g); o.flush(); }
    private static boolean esit(String a, String b) { if (a == null || b == null || a.length() != b.length()) return false; int f = 0; for (int i = 0; i < a.length(); i++) f |= a.charAt(i) ^ b.charAt(i); return f == 0; }

    private void hizmet(Socket c, boolean agdan) throws Exception {
        c.setSoTimeout(10000); c.setTcpNoDelay(true);
        InputStream in = new BufferedInputStream(c.getInputStream()); OutputStream out = c.getOutputStream();
        String[] ilk = satir(in).split(" "); if (ilk.length < 2) return;
        int boy = 0, say = 0; String host = "", origin = null, s;
        while ((s = satir(in)).length() > 0) { if (++say > 100) return; int k = s.indexOf(':'); if (k < 0) continue; String ad = s.substring(0, k).trim().toLowerCase(Locale.US), v = s.substring(k + 1).trim(); if (ad.equals("content-length")) { try { boy = Integer.parseInt(v); } catch (NumberFormatException e) { return; } } else if (ad.equals("host")) host = v; else if (ad.equals("origin")) origin = v; }
        // başka siteler bu telefonun ölçümünü okuyamasın
        if (!agdan && !host.equals("localhost:" + IC) && !host.equals("127.0.0.1:" + IC)) { yanit(out, "403 Forbidden", "text/plain", new byte[0]); return; }
        if (origin != null && !origin.equals("http://" + host)) { yanit(out, "403 Forbidden", "text/plain", new byte[0]); return; }
        String yol = ilk[1], kod = null; int q = yol.indexOf('?');
        if (q >= 0) { for (String p : yol.substring(q + 1).split("&")) if (p.startsWith("k=")) kod = URLDecoder.decode(p.substring(2), "UTF-8"); yol = yol.substring(0, q); }
        String ad = yol.substring(1); boolean okuma = ilk[0].equals("GET");
        if (ad.isEmpty()) ad = agdan ? "magpro_pc.html" : "magpro_ar.html";
        if (ad.equals("akis") || ad.equals("kayit") || ad.equals("durum")) {
            if (agdan && (!ad.equals("akis") || agKod == null)) { yanit(out, "403 Forbidden", "text/plain", new byte[0]); return; }
            if (!esit(agdan ? agKod : icKod, kod)) { if (agdan && ++yanlis >= 20) agKapat(); yanit(out, "403 Forbidden", "text/plain; charset=utf-8", "kod".getBytes("UTF-8")); return; }
            if (ad.equals("akis")) {
                if (!okuma) return;
                out.write("HTTP/1.1 200 OK\r\nContent-Type: text/event-stream; charset=utf-8\r\nCache-Control: no-store\r\nConnection: keep-alive\r\n\r\n".getBytes("UTF-8"));
                Izleyen z = new Izleyen(c, agdan); z.koy("event: durum\ndata: " + durum + "\n\n");
                synchronized (izleyen) { if (izleyen.size() >= 8) return; izleyen.add(z); }
                try { String t; while ((t = z.al()) != null) { out.write(t.getBytes("UTF-8")); out.flush(); } } finally { synchronized (izleyen) { izleyen.remove(z); } }
                return;
            }
            if (!ilk[0].equals("POST") || boy <= 0 || boy > 2000000) { yanit(out, "400 Bad Request", "text/plain", new byte[0]); return; }
            byte[] g = new byte[boy]; int n = 0; while (n < boy) { int r = in.read(g, n, boy - n); if (r < 0) return; n += r; }
            String m = new String(g, "UTF-8"); if (ad.equals("kayit")) kaynak.kayit(m); else durum(m);
            yanit(out, "200 OK", "text/plain", "ok".getBytes("UTF-8")); return;
        }
        if (!okuma || !ad.matches("[A-Za-z0-9_.-]{1,60}") || ad.contains("..") || agdan && !AGDA.contains(ad)) { yanit(out, "404 Not Found", "text/plain", new byte[0]); return; }
        InputStream d = kaynak.dosya(ad); if (d == null) { yanit(out, "404 Not Found", "text/plain", new byte[0]); return; }
        ByteArrayOutputStream b = new ByteArrayOutputStream(); byte[] t = new byte[16384]; int r; while ((r = d.read(t)) > 0) b.write(t, 0, r); d.close();
        yanit(out, "200 OK", tip(ad), b.toByteArray());
    }
    public static String tip(String ad) { return ad.endsWith(".html") ? "text/html; charset=utf-8" : ad.endsWith(".js") ? "text/javascript; charset=utf-8" : ad.endsWith(".png") ? "image/png" : ad.endsWith(".css") ? "text/css; charset=utf-8" : ad.endsWith(".webmanifest") ? "application/manifest+json" : "application/octet-stream"; }

    /** Telefonun yerel ağ adresi (Wi-Fi ya da telefonun kendi erişim noktası); yoksa null. */
    public static String adres() {
        String iyi = null, diger = null;
        try { for (NetworkInterface n : Collections.list(NetworkInterface.getNetworkInterfaces())) { if (!n.isUp() || n.isLoopback()) continue; String ad = n.getName(); if (ad.startsWith("rmnet") || ad.startsWith("ccmni") || ad.startsWith("tun") || ad.startsWith("ppp")) continue; for (InetAddress a : Collections.list(n.getInetAddresses())) if (a instanceof Inet4Address && a.isSiteLocalAddress()) { if (ad.startsWith("wlan") || ad.startsWith("swlan") || ad.startsWith("ap")) iyi = a.getHostAddress(); else diger = a.getHostAddress(); } } } catch (Exception e) { }
        return iyi != null ? iyi : diger;
    }
}
