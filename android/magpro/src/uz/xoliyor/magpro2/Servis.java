package uz.xoliyor.magpro2;

import android.app.*;
import android.content.*;
import android.os.*;

/** AR ekranı (Chrome) ya da bilgisayar yayını açıkken ölçümün durmaması için ön plan hizmeti. */
public class Servis extends Service {
    private boolean acti; private PowerManager.WakeLock kilit;
    @Override public IBinder onBind(Intent i) { return null; }
    static void baslat(Context c) { Intent i = new Intent(c, Servis.class); try { Context.class.getMethod("startForegroundService", Intent.class).invoke(c, i); } catch (Exception e) { c.startService(i); } }
    @Override public void onCreate() { super.onCreate(); startForeground(1, bildirim()); }
    @Override public int onStartCommand(Intent i, int f, int id) {
        if (i != null && "dur".equals(i.getAction())) { Olcer.al(this).sunucu.agKapat(); stopSelf(); return START_NOT_STICKY; }
        if (!acti) { acti = true; Olcer.al(this).ac(); kilit = ((PowerManager) getSystemService(POWER_SERVICE)).newWakeLock(PowerManager.PARTIAL_WAKE_LOCK, "magpro:olcum"); kilit.acquire(3 * 3600 * 1000L); }
        return START_NOT_STICKY;
    }
    private Notification bildirim() {
        int F = PendingIntent.FLAG_UPDATE_CURRENT | 0x04000000;   // FLAG_IMMUTABLE
        PendingIntent ac = PendingIntent.getActivity(this, 0, new Intent(this, MainActivity.class), F), dur = PendingIntent.getService(this, 1, new Intent(this, Servis.class).setAction("dur"), F);
        Notification.Builder b = new Notification.Builder(this);
        try { Class<?> k = Class.forName("android.app.NotificationChannel"); Object o = k.getConstructor(String.class, CharSequence.class, int.class).newInstance("olcum", "Ölçüm", 2); NotificationManager.class.getMethod("createNotificationChannel", k).invoke(getSystemService(NOTIFICATION_SERVICE), o); Notification.Builder.class.getMethod("setChannelId", String.class).invoke(b, "olcum"); } catch (Exception e) { }
        return b.setSmallIcon(android.R.drawable.ic_menu_compass).setContentTitle("MAGPRO ölçüyor").setContentText("AR / bilgisayar yayını açık").setContentIntent(ac).setOngoing(true).addAction(android.R.drawable.ic_menu_close_clear_cancel, "Durdur", dur).build();
    }
    @Override public void onDestroy() { if (acti) { acti = false; Olcer.al(this).kapat(); if (kilit != null && kilit.isHeld()) kilit.release(); } super.onDestroy(); }
}
