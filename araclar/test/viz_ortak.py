import sys,threading,http.server,functools,json
from playwright.sync_api import sync_playwright
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8123),functools.partial(H,directory='/home/claude/gpr'));threading.Thread(target=srv.serve_forever,daemon=True).start()
P=sync_playwright().start();B=P.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
def sayfa(u,w=1366,h=768,mob=False,dpr=1):
    c=B.new_context(viewport={'width':w,'height':h},has_touch=mob,is_mobile=mob,device_scale_factor=dpr,service_workers='block',accept_downloads=True);p=c.new_page();p.hata=[]
    p.on('pageerror',lambda e:p.hata.append(str(e)[:300]));p.on('console',lambda m:p.hata.append(m.text[:300]) if m.type=='error' else None);p.goto('http://127.0.0.1:8123/'+u);p.wait_for_timeout(1200);return p
