exec(open('/home/claude/t/dene.py').read())
import glob
M=open(sorted(glob.glob('/mnt/user-data/uploads/PROTON BIRLESIK/PROTON_CEKIMLER/*2312*/ham_veri_cihazdan.txt'))[0],encoding='utf-8').read()
p=sayfa('tepegoz_birlesik.html',880,400,True);p.wait_for_timeout(3000)
print('sekmede dugme',p.locator('#sekmeler .lhB').count());p.evaluate("document.querySelector('#sekmeler .lhB').click()")
p.evaluate("m=>{const L=m.split('\\n').map(x=>x.split('\\t')[1]).filter(Boolean);let i=0;window.__z=setInterval(()=>{for(let k=0;k<5;k++)satirGeldi(L[i++%L.length])},50)}",M);p.wait_for_timeout(900)
B="[document.querySelector('#lh [data-i=bas]').textContent,document.querySelector('#lh .ba').textContent,document.querySelector('#lh .re').textContent,LIDARH.durum().N.length,LIDARH.durum().ST.length]"
print('bagli',p.evaluate(B));p.click('#lh [data-i=bas]');p.wait_for_timeout(9000);print('tariyor',p.evaluate(B));p.screenshot(path='/home/claude/t/lh_tel.png')
p.click('#lh [data-a="0,1"]');p.wait_for_timeout(5000);print('adim',p.evaluate(B));p.click('#lh [data-i=bas]');p.evaluate("clearInterval(__z)");n=p.evaluate("LIDARH.durum().N.length")
p.evaluate("navigator.canShare=undefined")
with p.expect_download() as d: p.click('#lh [data-i=kay]')
d.value.save_as('/home/claude/t/lh.zip');import zipfile;z=zipfile.ZipFile('/home/claude/t/lh.zip');print(z.testzip(),[(i.filename,i.file_size) for i in z.infolist()]);print(z.read('0_SONUC.txt').decode()[:500]);print(z.read('lidar_noktalar.csv').decode()[:260])
p.evaluate("LIDARH.yeni()");p.set_input_files('#lh input[type=file]','/home/claude/t/lh.zip');p.wait_for_timeout(1500);print('geri acildi',n,p.evaluate(B),p.hata)
p=sayfa('tepegoz_birlesik.html?lidar=1',412,880,True);p.wait_for_timeout(3000);p.evaluate("m=>LIDARH.metin(m)",M);p.wait_for_timeout(500);p.screenshot(path='/home/claude/t/lh_dik.png');print(p.hata)
