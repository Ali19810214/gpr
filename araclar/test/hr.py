exec(open('/home/claude/gpr/araclar/test/ar.py').read().split("if __name__")[0])
import urllib.parse
OV={'yol':[{'type':'way','tags':{'highway':'primary','name':'Test yolu'},'geometry':[{'lat':LA-.004,'lon':LO-.01},{'lat':LA,'lon':LO},{'lat':LA+.004,'lon':LO+.01}]},{'type':'node','lat':LA+.002,'lon':LO-.004,'tags':{'place':'village','name':'Köy'}}],'tar':[{'type':'node','lat':LA-.002,'lon':LO+.003,'tags':{'historic':'archaeological_site','name':'Eski tepe'}}],'bina':[{'type':'way','tags':{'building':'yes'},'geometry':[{'lat':LA,'lon':LO+.001},{'lat':LA,'lon':LO+.002},{'lat':LA-.001,'lon':LO+.002},{'lat':LA,'lon':LO+.001}]}]}
def rota4(r):
    u=r.request.url;hd={'Access-Control-Allow-Origin':'*'}
    if 'overpass' in u:
        q=urllib.parse.unquote(u);k='yol' if 'railway' in q else 'tar' if 'historic' in q else 'bina' if 'building' in q else 'x';return r.fulfill(json={'elements':OV.get(k,[])},headers=hd)
    if 'open-meteo' in u:
        n=u.count('%2C') and 12;h={'time':[f'2026-12-{31}T{i:02d}:00' if i<24 else f'2027-01-0{1+(i-24)//24}T{(i-24)%24:02d}:00' for i in range(96)]}
        for k,v in dict(temperature_2m=5.5,relative_humidity_2m=60,precipitation=.2,snowfall=0,snow_depth=.1,cloud_cover=70,wind_speed_10m=6,wind_direction_10m=270,wind_gusts_10m=11,soil_temperature_6cm=4,soil_moisture_3_to_9cm=.25).items(): h[k]=[v]*96
        return r.fulfill(json=[{'hourly':h}]*12,headers=hd)
    m=re.search(r'(opentopomap|openstreetmap\.org|cyclosm|cartocdn|World_Topo_Map|World_Street|nakarte)[^?]*?/(\d+)/(\d+)/(\d+)',u)
    if m: return r.fulfill(body=karo(*map(int,m.groups()[1:])),content_type='image/jpeg',headers=hd)
    return rota3(r)
if __name__=='__main__':
  Image.new('RGB',(400,300),(200,60,60)).save('/tmp/harita.png');open('/tmp/a.gpx','w').write(f'<gpx><wpt lat="{LA}" lon="{LO}"><name>Kazı</name></wpt><trk><trkseg><trkpt lat="{LA}" lon="{LO}"/><trkpt lat="{LA+.003}" lon="{LO+.004}"/></trkseg></trk></gpx>')
  for f,w,h in [('uydu_tek',1366,680),('orbitra_gibi',412,880),('foto_renk',412,880)]:
    p=sayfa(f+f'.html?lat={LA}&lon={LO}&z=15',w,h,w<800);p.route('**/*',rota4);p.wait_for_timeout(2500);p.evaluate("([f,la,lo])=>{const uy=typeof H!=='undefined'&&H&&H.yenile?H:null;if(uy){uy.lat=la;uy.lon=lo;uy.z=15;uy.yenile();return}(f=='uydu_tek'?UTEK.har:har).setView([la,lo],15,{animate:false})}",[f,LA,LO])
    p.evaluate("()=>[...document.querySelectorAll('button')].filter(b=>b.textContent.trim()=='🧭 Araçlar')[0].click()");p.wait_for_function("()=>window.ARAC&&ARAC.acik()");print(f,'acilis',bekle(p));p.screenshot(path=f'/home/claude/t/k_{f}_1.png')
    if f=='uydu_tek': p.click('#arP .als [data-a=hep]')
    p.click('#arP [data-t=topo]');print(' topo',bekle(p))
    for u in ['es','tar','bina','ruz','hava']: p.click(f'#arP [data-u={u}]')
    print(' katman',bekle(p));p.screenshot(path=f'/home/claude/t/k_{f}_2.png')
    for kb in ['guc','ara']: p.click(f'#arP [data-kb={kb}]');print(' ',kb,bekle(p));p.screenshot(path=f'/home/claude/t/k_{f}_{kb}.png')
    p.set_input_files('#arP input[type=file]','/tmp/a.gpx');p.wait_for_timeout(500);bekle(p);p.set_input_files('#arP input[type=file]','/tmp/harita.png');p.wait_for_timeout(500);bekle(p);p.evaluate(f"()=>{{ARAC.dokun({LA+.003},{LO-.004})}}");p.evaluate(f"()=>{{ARAC.dokun({LA-.002},{LO+.001})}}");bekle(p);print(' kendi',p.evaluate("()=>ARACH.durum().KH.map(k=>[k.ad,k.a&&k.a.map(v=>+v.toFixed(6)),k.V&&k.V.length])"));p.screenshot(path=f'/home/claude/t/k_{f}_3.png')
    p.evaluate("()=>ARAC.sekme('uyd')");p.wait_for_timeout(300);p.evaluate("()=>ARAC.kapat()");print(' hata',p.hata,p.evaluate("()=>document.querySelectorAll('.leaflet-arac-pane img').length"));p.context.close()
  B.close()
