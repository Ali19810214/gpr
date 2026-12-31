import sys,io,http.server,threading,functools,re,json
from PIL import Image
from playwright.sync_api import sync_playwright
im=Image.open('/home/claude/t/foto.png').convert('RGB');src=im.crop((60,40,400,380)).resize((768,768))
def karo(z,x,y):
    c=src.crop(((x%3)*256,(y%3)*256,(x%3)*256+256,(y%3)*256+256));b=io.BytesIO();c.save(b,'JPEG',quality=92);return b.getvalue()
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8899),functools.partial(H,directory='/home/claude/gpr'));threading.Thread(target=srv.serve_forever,daemon=True).start()
def rota(r):
    u=r.request.url
    if '127.0.0.1' in u: return r.continue_()
    m=re.search(r'World_Imagery/MapServer/tile/(\d+)/(\d+)/(\d+)',u)
    hd={'Access-Control-Allow-Origin':'*'}
    if m: z,y,x=map(int,m.groups()); return r.fulfill(body=karo(z,x,y),content_type='image/jpeg',headers=hd)
    if 'virtualearth' in u:
        q=re.search(r'a([0-3]+)\.',u).group(1);x=y=0
        for c in q: x=x*2+(int(c)&1);y=y*2+(int(c)>>1)
        return r.fulfill(body=karo(len(q),x,y),content_type='image/jpeg',headers=hd)
    r.abort()
P=sync_playwright().start();B=P.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--use-fake-ui-for-media-stream','--use-fake-device-for-media-stream','--use-file-for-fake-video-capture=/home/claude/t/cam.mjpeg'])
def sayfa(u,w=1440,h=860,mob=False):
    c=B.new_context(viewport={'width':w,'height':h},service_workers='block',has_touch=mob,device_scale_factor=2 if mob else 1);p=c.new_page();p.hata=[];p.on('pageerror',lambda e:p.hata.append(str(e)[:200]));p.route('**/*',rota);p.goto('http://127.0.0.1:8899/'+u);return p
