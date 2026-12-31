import sys
KOK=sys.argv.pop(1)
s=open('/home/claude/w/dene336.py').read(); i=s.index("F=(sys.argv"); s=s[:i]
s=s.replace("s=open(T+'dene.py').read()","s=open(T+'dene.py').read().replace('/home/claude/gpr',KOK)")
exec(s)
MOD['os']='var'
for w,hh in [(1366,760),(412,880)]:
    p=sayfa('uydu_tek.html',w,hh,w<800);p.route('**/*',r5);p.wait_for_timeout(4500);p.evaluate(GIT,[LA,LO])
    c=p.context.new_cdp_session(p);c.send('Emulation.setCPUThrottlingRate',{'rate':4})
    p.evaluate("()=>{window.LT=[];new PerformanceObserver(l=>l.getEntries().forEach(e=>LT.push(Math.round(e.duration)))).observe({entryTypes:['longtask']})}")
    def ol(ad,js,bek):
        p.evaluate("()=>{LT.length=0;window.T0=performance.now()}");p.evaluate(js)
        try:p.wait_for_function(bek,timeout=60000);t=p.evaluate("()=>Math.round(performance.now()-T0)")
        except Exception as e:t='>60000 '+str(p.evaluate(BIT))[:120]
        p.wait_for_timeout(700);L=p.evaluate("()=>LT.slice()");print(f"{w} {ad:28s} {t} ms · en uzun donma {max(L or [0])} · toplam {sum(L)}",flush=True)
    BT="()=>{const b=document.querySelector('#arP .bi');return b&&b.innerText&&!/iniyor|hesaplan|aranıyor|okunuyor|geliyor|karşılaş|Arşiv/.test(b.innerText)}"
    ol('Panel aç',"()=>[...document.querySelectorAll('button')].filter(b=>b.textContent.trim()=='🧭 Araçlar')[0].click()","()=>window.ARAC&&ARAC.acik()&&document.querySelector('#arP [data-s=har]')")
    p.evaluate("()=>document.querySelector('#arP [data-s=har]').click()");p.wait_for_timeout(300);p.wait_for_function(BT,timeout=60000)
    tk=lambda u:f"()=>document.querySelector('#arP [data-u={u}]').click()"
    p.evaluate("()=>document.querySelector('#arP [data-kb=ara]').click()");p.wait_for_timeout(300);p.wait_for_function(BT,timeout=60000)
    ol('Eğim aç',tk('egim'),BT);ol('Eğim kapat',tk('egim'),BT);ol('Eğim yine aç',tk('egim'),BT);ol('Eş yükselti aç',tk('es'),BT);ol('Çığ aç',tk('cig'),BT);ol('Mezarlık dokusu aç',tk('mzd'),BT);ol('Mezarlık kapat',tk('mzd'),BT)
    if p.query_selector('#arP [data-u=dvr]'):ol('Eski köy aç',tk('dvr'),BT)
    ol('Paneli kapat',"()=>document.querySelector('#arP [data-i=kap]').click()","()=>!ARAC.acik()")
    print('HATA',p.hata);p.context.close()
B.close()
