exec(open('/home/claude/t/d5.py').read().split("for f,w,h in")[0])
import time
Q="JSON.stringify(HEPSI.IF?Object.entries(HEPSI.IF).filter(([k,c])=>c.f.classList.contains('gor')).map(([k,c])=>{let v=null;try{v=HEPSI.PR[k].h&&HEPSI.PR[k].h.al(c.f.contentWindow).map(x=>+x.toFixed(5))}catch(e){v='HATA '+e.message}return [k,c.hz,v]}):0)"
def ses(p,ad):print(ad,p.evaluate(Q),flush=True)
p=sayfa('hepsi.html',1366,640);[p.wait_for_timeout(1000) for _ in range(14)]
ses(p,'ilk 6');p.screenshot(path='/home/claude/t/h_6.png')
p.fill('#ko','40.264270 66.992079');p.click('#git');p.wait_for_timeout(3500);ses(p,'git')
f=p.locator('iframe.gor').nth(0).bounding_box();x=f['x']+150;y=f['y']+120;p.mouse.move(x,y);p.mouse.down();p.mouse.move(x-90,y-40,steps=8);p.mouse.up();p.wait_for_timeout(2500);ses(p,'kaydir')
p.mouse.wheel(0,-240);p.wait_for_timeout(3000);ses(p,'teker')
p.click('#hz button[data-i="0"]')
for _ in range(30):p.wait_for_timeout(1000)
ses(p,'uydu hepsi 9');p.screenshot(path='/home/claude/t/h_9.png')
p.fill('#ko','38.849894, 66.583368');p.click('#git');p.wait_for_timeout(5000);ses(p,'git9')
p.locator('.pb.gor button').first.click();p.wait_for_timeout(1500);p.screenshot(path='/home/claude/t/h_1.png');p.locator('.pb.gor button').first.click();p.wait_for_timeout(500)
p.click('#hz button[data-i="2"]');p.wait_for_timeout(14000);ses(p,'gpr');p.screenshot(path='/home/claude/t/h_g.png');print(p.hata)
p.context.close()
p=sayfa('hepsi.html',412,880,True);p.wait_for_timeout(9000);p.screenshot(path='/home/claude/t/h_m6.png');p.locator('#nS button').nth(1).click();p.wait_for_timeout(2500);p.screenshot(path='/home/claude/t/h_m2.png');print(p.hata)
