import sys
exec(open('/home/claude/t/d5.py').read().split("for f,w,h in")[0])
G="""()=>{let k=document.querySelector('.leaflet-container');if(!k||k.getBoundingClientRect().width<50){k=typeof H!=='undefined'&&H.cer?H.cer:k}if(!k)return 'harita yok';const r=k.getBoundingClientRect();let g=0,n=0;for(let i=1;i<12;i++)for(let j=1;j<12;j++){const x=r.left+r.width*i/12,y=r.top+r.height*j/12;if(x<0||y<0||x>innerWidth||y>innerHeight)continue;n++;const e=document.elementFromPoint(x,y);if(e&&(k.contains(e)))g++}
const t=[...document.querySelectorAll('#isiP.ac .go,#fotoP.ac .go,#isiP.ac .mo')].map(e=>e.scrollWidth-e.clientWidth);return Math.round(r.width)+'x'+Math.round(r.height)+' gorunen '+g+'/'+n+' tasma '+t}"""
for w,h,mob in [(1366,640,0),(1120,560,0),(412,880,1)]:
  for f in ['arazi_tarama','uydu_iz','akinci_gibi','orbitra_gibi','uydu_analiz_gibi','uydu_tek','uzaktan_iz','surfer_oto','foto_renk']:
    try:
        p=sayfa(f+'.html?lat=40.26427&lon=66.992079&ad=x',w,h,bool(mob));p.wait_for_timeout(2200);s=[f,w,'once',p.evaluate(G)]
        for ad in ['Termal','Foto renk']:
            ok=p.evaluate("a=>{const b=[...document.querySelectorAll('button')].filter(b=>b.textContent.trim().endsWith(a)&&b.offsetParent);if(!b.length)return 0;b[0].click();return 1}",ad)
            p.wait_for_timeout(3000);s+=[ad if ok else ad+' DUGME YOK',p.evaluate(G)]
            if w==1366:p.screenshot(path=f'/home/claude/t/g_{f}_{ad[0]}.png')
        print(*s,p.hata or '',flush=True);p.context.close()
    except Exception as e: print(f,w,'HATA',str(e)[:150],flush=True)
