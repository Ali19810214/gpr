/* Yeraltı 4D modülü (Claude, 27.11.2026) — internetsiz, kütüphanesiz. GPR + Proton + GR-4 · 4D Normal + 4D Pro */
(function(){
'use strict';
const PALS=[
 {n:'Termal',bg:'#07070a',panel:'#121016',line:'#2a2230',muted:'#a0909a',accent:'#ff7a1a',glow:'rgba(255,122,26,.4)',
  cs:[[0,'#000004'],[.15,'#1b0c41'],[.35,'#6a176e'],[.55,'#bb3754'],[.72,'#f1711f'],[.88,'#fcb519'],[1,'#fcffa4']],L:{ambient:.45,diffuse:.9,specular:.6,roughness:.35,fresnel:.4},op:.6,c:4},
 {n:'Rainbow',bg:'#05080c',panel:'#0d131b',line:'#1d2a38',muted:'#8fa3b8',accent:'#3ddc84',glow:'rgba(61,220,132,.4)',
  cs:[[0,'#30123b'],[.12,'#4662d7'],[.28,'#36aaf9'],[.42,'#1ae4b6'],[.56,'#72fe5e'],[.7,'#c7ef34'],[.82,'#fbb938'],[.92,'#f56918'],[1,'#c42503']],L:{ambient:.5,diffuse:.8,specular:.9,roughness:.3,fresnel:.5},op:.5,c:5},
 {n:'Rainbow 2',bg:'#04040c',panel:'#0c0c1c',line:'#22224a',muted:'#9a9ac8',accent:'#ff2e88',glow:'rgba(255,46,136,.45)',
  cs:[[0,'#0b0033'],[.14,'#2a00ff'],[.28,'#0090ff'],[.42,'#00f0c8'],[.56,'#40ff20'],[.7,'#ffee00'],[.82,'#ff8800'],[.92,'#ff0044'],[1,'#ff9ad5']],L:{ambient:.55,diffuse:.75,specular:1.3,roughness:.18,fresnel:.8},op:.55,c:5},
 {n:'Neon',bg:'#03040a',panel:'#0a0d1a',line:'#1c2340',muted:'#8b93c0',accent:'#00e5ff',glow:'rgba(0,229,255,.45)',
  cs:[[0,'#03040a'],[.2,'#1a0b4a'],[.4,'#5b1fd1'],[.6,'#d11fd1'],[.8,'#ff3d9a'],[.9,'#00e5ff'],[1,'#e8ffff']],L:{ambient:.6,diffuse:.7,specular:1.4,roughness:.15,fresnel:.9},op:.55,c:4},
 {n:'Altın',bg:'#0a0805',panel:'#15110b',line:'#30271a',muted:'#b3a184',accent:'#f2c14e',glow:'rgba(242,193,78,.4)',
  cs:[[0,'#0a0805'],[.2,'#2b1d0e'],[.4,'#6b3f17'],[.6,'#b06a24'],[.78,'#e3a43a'],[.9,'#f7d774'],[1,'#fff6d6']],L:{ambient:.35,diffuse:.85,specular:1.8,roughness:.12,fresnel:.6},op:.7,c:3},
 {n:'Proton Küre',bg:'#050a08',panel:'#0c1512',line:'#1e322b',muted:'#8fb0a4',accent:'#ff3b30',glow:'rgba(255,59,48,.45)',
  cs:[[0,'#001a66'],[.2,'#0050ff'],[.38,'#00c0ff'],[.52,'#00e060'],[.66,'#c8f000'],[.8,'#ffd000'],[.9,'#ff6000'],[1,'#ff0000']],L:{ambient:.5,diffuse:.85,specular:1,roughness:.25,fresnel:.5},op:.55,c:4},
 {n:'Buz',bg:'#04070c',panel:'#0b1220',line:'#1a2a44',muted:'#90a8c8',accent:'#7fd4ff',glow:'rgba(127,212,255,.45)',
  cs:[[0,'#020610'],[.25,'#0a2a5c'],[.5,'#1d6fc4'],[.7,'#4fb3ff'],[.85,'#a6e4ff'],[1,'#ffffff']],L:{ambient:.55,diffuse:.7,specular:1.6,roughness:.1,fresnel:1},op:.6,c:4},
 {n:'Lav',bg:'#0a0404',panel:'#170b0a',line:'#3a1a16',muted:'#c09a92',accent:'#ff4d1a',glow:'rgba(255,77,26,.45)',
  cs:[[0,'#0a0404'],[.25,'#4a0a05'],[.45,'#9c1a08'],[.62,'#e0400a'],[.78,'#ff8c1a'],[.9,'#ffd166'],[1,'#fffbe0']],L:{ambient:.4,diffuse:.9,specular:1.1,roughness:.22,fresnel:.6},op:.65,c:4}
];

const median=a=>{const b=Float64Array.from(a).sort();return b.length?b[b.length>>1]:0};
function pct(a,p){const b=Float64Array.from(a).sort();return b[Math.min(b.length-1,Math.floor(p/100*b.length))]}
function movMean(arr,w){const n=arr.length,o=new Float32Array(n),h=w>>1;let c=new Float64Array(n+1);for(let i=0;i<n;i++)c[i+1]=c[i]+arr[i];
  for(let i=0;i<n;i++){const a=Math.max(0,i-h),b=Math.min(n,i+h+1);o[i]=(c[b]-c[a])/(b-a)}return o}
function ibm2f(u){if(!u)return 0;const s=u>>>31?-1:1,e=(u>>>24)&0x7f,m=(u&0xffffff)/16777216;return s*m*Math.pow(16,e-64)}

/* ---------- SGY okuma ---------- */
function parseSgy(buf,name){
  const dv=new DataView(buf);let le=false;
  let ns=dv.getInt16(3220,false),fmt=dv.getInt16(3224,false);
  if(!(ns>0&&ns<20000&&fmt>0&&fmt<20)){le=true;ns=dv.getInt16(3220,true);fmt=dv.getInt16(3224,true)}
  const bps={1:4,2:4,3:2,5:4,8:1}[fmt]||2;
  const n=Math.floor((buf.byteLength-3600)/(240+ns*bps));
  if(!(ns>0&&n>2))throw new Error(name+': SGY başlığı okunamadı');
  let dtRaw=dv.getInt16(3216,!le?false:true);
  let win=(name.match(/(\d+)\s*ns/i)||[])[1];
  let dt=win?(+win/ns):(ns*dtRaw/1000>5&&ns*dtRaw/1000<3000?dtRaw/1000:dtRaw/1e3);
  const tr=[];
  for(let i=0;i<n;i++){const o=3600+i*(240+ns*bps)+240,t=new Float32Array(ns);
    for(let s=0;s<ns;s++){const p=o+s*bps;
      t[s]=fmt===3?dv.getInt16(p,le):fmt===2?dv.getInt32(p,le):fmt===5?dv.getFloat32(p,le):fmt===8?dv.getInt8(p):ibm2f(dv.getUint32(p,le))}
    tr.push(t)}
  return {tr,ns,n,dt,name}
}
/* tek hattı işle → NZ x NY envelope. opt.F = yüzey filtreleri */
function procLine(L,opt,NZ,NYfull,frac){const NY=Math.max(2,Math.round(NYfull*(frac||1)));
  const F=Object.assign({align:'direct',gap:0,mute:0,ring:0,badtr:false,lat:1,vstripe:false},opt.F||{});
  const {ns,n,dt}=L;const tr=L.tr.map(t=>Float32Array.from(t)); // asıl veriyi bozma
  const ww=Math.max(9,Math.round(10/dt)|1);
  tr.forEach(t=>{const m=movMean(t,ww);for(let s=0;s<ns;s++)t[s]-=m[s]});
  // 1) yüzey takibi: direkt dalga ya da (cihaz havadaysa / halı-tahta üstündeyse) zemin yansıması
  const lim=Math.min(ns,Math.round(25/dt));
  const pk=tr.map(t=>{let b=0,bi=3;for(let s=3;s<lim;s++){const a=Math.abs(t[s]);if(a>b){b=a;bi=s}}return bi});
  let pick=pk;
  if(F.align==='ground'&&F.gap>0){const gs=Math.max(3,Math.round(2*(F.gap/100)/0.3/dt)+3);
    pick=tr.map((t,i)=>{const d=Math.abs(t[pk[i]]);let b=0,bi=pk[i];for(let s=pk[i]+3;s<Math.min(ns,pk[i]+gs);s++){const a=Math.abs(t[s]);if(a>b){b=a;bi=s}}return b>=0.25*d?bi:pk[i]})}
  const maxSh=F.align==='none'?0:F.align==='ground'?Math.round(2*(F.gap/100)/0.3/dt)+12:12;
  const pks=movMean(Float32Array.from(pick),15), t0=Math.round(median(pick));
  const zs=Math.min(ns-t0-1,Number.isFinite(opt.zmax)?Math.round(2*opt.zmax/opt.v/dt):1e9);
  const A=[];for(let i=0;i<n;i++){const sh=Math.max(-maxSh,Math.min(maxSh,Math.round(pks[i]-t0)));const a=new Float32Array(zs);
    for(let s=0;s<zs;s++){const q=Math.min(ns-1,Math.max(0,t0+s+sh));a[s]=tr[i][q]}A.push(a)}
  // 2) bozuk iz (zıplama, cihaz kalkması): enerjisi aşırı farklı izleri komşularla değiştir
  if(F.badtr){const en=A.map(a=>{let s=0;for(const x of a)s+=x*x;return Math.sqrt(s/a.length)});const md=median(en),mad=median(en.map(x=>Math.abs(x-md)))||1e-9;
    const bad=en.map(x=>Math.abs(x-md)>4*mad*1.4826);
    for(let i=0;i<n;i++)if(bad[i]){let a=i-1,b=i+1;while(a>=0&&bad[a])a--;while(b<n&&bad[b])b++;
      for(let s=0;s<zs;s++){const va=a>=0?A[a][s]:null,vb=b<n?A[b][s]:null;A[i][s]=va!=null&&vb!=null?(va+vb)/2:(va!=null?va:(vb!=null?vb:0))}}}
  // 3) kayan arka plan kaldırma
  const bw=Math.max(11,Math.round(n/opt.len*1.0));
  for(let s=0;s<zs;s++){const row=new Float32Array(n);for(let i=0;i<n;i++)row[i]=A[i][s];const m=movMean(row,bw);for(let i=0;i<n;i++)A[i][s]-=m[i]}
  // 4) çınlama / çoklu yansıma bastırma (tahta, halı, beton altı): baskın yatay bileşenleri çıkar
  for(let r=0;r<F.ring;r++){let u=new Float64Array(zs);for(let s=0;s<zs;s++)u[s]=Math.sin(s*0.37+r)+1e-3;
    for(let it=0;it<10;it++){const w=new Float64Array(zs);for(const a of A){let d=0;for(let s=0;s<zs;s++)d+=a[s]*u[s];for(let s=0;s<zs;s++)w[s]+=d*a[s]}
      let nn=0;for(let s=0;s<zs;s++)nn+=w[s]*w[s];nn=Math.sqrt(nn)||1;for(let s=0;s<zs;s++)u[s]=w[s]/nn}
    for(const a of A){let d=0;for(let s=0;s<zs;s++)d+=a[s]*u[s];for(let s=0;s<zs;s++)a[s]-=d*u[s]}}
  // 5) üst katmanı sustur (halı, tahta kalınlığı, hava boşluğu kalıntısı)
  if(F.mute>0){const ms=Math.min(zs,Math.round(2*(F.mute/100)/opt.v/dt)),tp=Math.max(2,Math.round(ms*0.3));
    for(const a of A)for(let s=0;s<Math.min(zs,ms+tp);s++)a[s]*=s<ms?0:(s-ms)/tp}
  // 6) dikey şerit (iz boyu çınlama) bastırma
  if(F.vstripe){const st=Math.min(zs-1,Math.round(zs*0.1));const lv=A.map(a=>{const v=[];for(let s=st;s<zs;s++)v.push(Math.abs(a[s]));return median(v)});const ml=median(lv)||1;
    A.forEach((a,i)=>{const f=Math.max(1,lv[i]/ml);if(f>1)for(let s=0;s<zs;s++)a[s]/=f})}
  const ew=Math.max(3,Math.round(1.5/dt));
  let E=A.map(a=>{const sq=a.map(x=>x*x);const m=movMean(sq,ew);return m.map((x,s)=>Math.sqrt(x)*(s*dt+2))});
  // 7) yanal medyan (çim, engebe kaynaklı iz-iz oynama)
  if(F.lat>1){const h=F.lat>>1,E2=E.map(a=>new Float32Array(a.length)),buf=[];
    for(let s=0;s<zs;s++)for(let i=0;i<n;i++){buf.length=0;for(let k=Math.max(0,i-h);k<=Math.min(n-1,i+h);k++)buf.push(E[k][s]);buf.sort((x,y)=>x-y);E2[i][s]=buf[buf.length>>1]}E=E2}
  const G=new Float32Array(NZ*NY);
  for(let j=0;j<NY;j++){const i0=Math.floor(j*n/NY),i1=Math.max(i0+1,Math.floor((j+1)*n/NY));
    for(let k=0;k<NZ;k++){const s0=Math.floor(k*zs/NZ),s1=Math.max(s0+1,Math.floor((k+1)*zs/NZ));let sum=0,c=0;
      for(let i=i0;i<i1;i++)for(let s=s0;s<s1;s++){sum+=E[i][s];c++}G[j*NZ+k]=sum/c}}
  if(NY<NYfull){const FF=new Float32Array(NZ*NYfull);FF.set(G);return {G:FF,zmax:zs*dt*opt.v/2}}
  return {G,zmax:zs*dt*opt.v/2}
}
function buildGprCube(lines,opt){
  const NZ=50,NY=60;let zmaxReal=opt.zmax;
  const nmax=Math.max(...lines.map(L=>L.n));let Ls=lines.map(L=>{const r=procLine(L,opt,NZ,NY,opt.vary?L.n/nmax:1);zmaxReal=Math.min(zmaxReal,r.zmax);return r.G});
  if(opt.pat==='zig')Ls=Ls.map((G,i)=>{if(i%2===0)return G;const o=new Float32Array(G.length);for(let j=0;j<NY;j++)for(let k=0;k<NZ;k++)o[j*NZ+k]=G[(NY-1-j)*NZ+k];return o});
  if(opt.start==='right')Ls.reverse();
  const m=Ls.length,nx=m>1?2*m-1:1,raw=new Float32Array(nx*NY*NZ);
  for(let i=0;i<nx;i++){const f=i/2,a=Math.floor(f),b=Math.min(m-1,a+1),w=f-a;
    for(let j=0;j<NY;j++)for(let k=0;k<NZ;k++)raw[((i*NY)+j)*NZ+k]=Ls[a][j*NZ+k]*(1-w)+Ls[b][j*NZ+k]*w}
  for(let k=0;k<NZ;k++){const v=[];for(let i=0;i<nx;i++)for(let j=0;j<NY;j++)v.push(raw[((i*NY)+j)*NZ+k]);const md=median(v)+1e-9;
    for(let i=0;i<nx;i++)for(let j=0;j<NY;j++)raw[((i*NY)+j)*NZ+k]/=md}
  return finish(raw,{nx,ny:NY,nz:NZ,xmax:(m-1)*opt.sp||0.4,ymax:opt.len,zmax:zmaxReal,
    xl:'genişlik m ('+(opt.start==='right'?'sağ→sol':'1. hat→son hat')+')',yl:'mesafe m',zl:'derinlik m',info:m+' hat · '+opt.len+' m · '+opt.sp+' m ara · '+(opt.pat==='zig'?'zigzag':'paralel')})
}
function finish(raw,meta){
  const hi=pct(raw,99.7),lo=pct(raw,20);const d=new Array(raw.length);
  for(let i=0;i<raw.length;i++){d[i]=Math.max(0,Math.min(99,Math.round((raw[i]-lo)/(hi-lo+1e-9)*99)))}
  return Object.assign(meta,{data:d})
}
/* ---------- Proton okuma ---------- */
function buildProtonCube(text,opt){
  const pts=[];for(const line of text.split(/\r?\n/)){const p=line.trim().split(/[\s,;]+/).map(Number);if(p.length>=4&&p.slice(0,4).every(Number.isFinite))pts.push(p.slice(0,4))}
  if(pts.length<20)throw new Error('Dosyada X Y Z Değer satırı bulunamadı ('+pts.length+' satır)');
  const rr=pts.map(p=>Math.hypot(p[0],p[1],p[2]));const rm=rr.reduce((a,b)=>a+b,0)/rr.length;
  if(rm>0&&rr.every(r=>Math.abs(r-rm)/rm<0.02))return buildSphere(pts,rm,opt);
  const R=+opt.res;const ext=c=>{let a=Infinity,b=-Infinity;for(const p of pts){a=Math.min(a,p[c]);b=Math.max(b,p[c])}return [a,b]};
  const ex=[ext(0),ext(1),ext(2)];
  const zNeg=ex[2][1]<=0;
  const N=[R,R,Math.max(12,Math.round(R*0.8))];
  const sum=new Float64Array(N[0]*N[1]*N[2]),cnt=new Uint16Array(sum.length);
  const ix=(v,c)=>Math.min(N[c]-1,Math.max(0,Math.floor((v-ex[c][0])/(ex[c][1]-ex[c][0]+1e-12)*N[c])));
  for(const p of pts){let val=opt.abs==='abs'?Math.abs(p[3]):p[3];
    let kz=ix(p[2],2);kz=zNeg?(N[2]-1-kz):kz; // derinlik aşağı
    const q=((ix(p[0],0)*N[1])+ix(p[1],1))*N[2]+kz;sum[q]+=val;cnt[q]++}
  let raw=new Float32Array(sum.length),fill=new Uint8Array(sum.length);
  for(let i=0;i<raw.length;i++)if(cnt[i]){raw[i]=sum[i]/cnt[i];fill[i]=1}
  const known=[];for(let i=0;i<raw.length;i++)if(fill[i])known.push(raw[i]);const base=pct(known,5);
  for(let i=0;i<raw.length;i++)if(!fill[i])raw[i]=NaN;
  for(let it=0;it<4;it++){const nr=raw.slice();for(let a=0;a<N[0];a++)for(let b=0;b<N[1];b++)for(let c=0;c<N[2];c++){const q=((a*N[1])+b)*N[2]+c;if(!Number.isNaN(raw[q]))continue;
    let s=0,k=0;for(const [da,db,dc] of [[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]]){const A=a+da,B=b+db,C=c+dc;if(A<0||B<0||C<0||A>=N[0]||B>=N[1]||C>=N[2])continue;const v=raw[((A*N[1])+B)*N[2]+C];if(!Number.isNaN(v)){s+=v;k++}}
    if(k)nr[q]=s/k}raw=nr}
  for(let i=0;i<raw.length;i++)if(Number.isNaN(raw[i]))raw[i]=base;
  const zr=Math.max(Math.abs(ex[2][0]),Math.abs(ex[2][1]))-Math.min(Math.abs(ex[2][0]),Math.abs(ex[2][1]));
  return finish(raw,{nx:N[0],ny:N[1],nz:N[2],xmax:ex[0][1]-ex[0][0],ymax:ex[1][1]-ex[1][0],zmax:zr||1,xl:'X',yl:'Y',zl:'Z (derinlik)',info:'Proton · '+pts.length+' nokta'})
}

function buildSphere(pts,R,opt){
  const x=pts.map(p=>p[0]/R),y=pts.map(p=>p[1]/R),z=pts.map(p=>p[2]/R);
  const az=pts.map(p=>Math.atan2(p[1],p[0])*180/Math.PI),el=z.map(v=>Math.asin(Math.max(-1,Math.min(1,v)))*180/Math.PI);
  const C={sphere:true,x,y,z,az,el,vals:pts.map(p=>p[3]),abs:opt.abs,ref:null,sky:true,nz:50,ny:60,zmax:2,ymax:360,npts:pts.length};
  sphereCalc(C);return C}
function sphereCalc(C){const vals=C.vals;let q;const vis=(arr)=>C.sky?arr.filter((_,i)=>C.el[i]<=-3):arr; // renk ölçeği sadece görünen (ufkun altı) noktalardan
  if(C.ref!=null){const w=vals.map(v=>v-C.ref),m=pct(vis(w).map(Math.abs),99.5)||1;q=w.map(v=>Math.max(0,Math.min(99,Math.round(50+49*v/m))))}
  else{const med=median(vis(vals));const w=C.abs==='abs'?vals.map(v=>Math.abs(v-med)):vals;const lo=pct(vis(w),C.abs==='abs'?5:1),hi=pct(vis(w),99.5);q=w.map(v=>Math.max(0,Math.min(99,Math.round((v-lo)/(hi-lo+1e-9)*99))))}
  const NA=90,NE=45,S=new Float64Array(NA*NE),K=new Uint16Array(NA*NE);
  for(let i=0;i<q.length;i++){const a=Math.min(NA-1,Math.floor((C.az[i]+180)/360*NA)),e=Math.min(NE-1,Math.floor((C.el[i]+90)/180*NE));S[e*NA+a]+=q[i];K[e*NA+a]++}
  let M=[...S].map((s,i)=>K[i]?s/K[i]:NaN);
  for(let it=0;it<6;it++){M=M.map((v,i)=>{if(!Number.isNaN(v))return v;const a=i%NA,e=(i/NA)|0;let s=0,k=0;
    for(const [da,de] of [[1,0],[-1,0],[0,1],[0,-1]]){const A=(a+da+NA)%NA,E=e+de;if(E<0||E>=NE)continue;const u=M[E*NA+A];if(!Number.isNaN(u)){s+=u;k++}}return k?s/k:NaN})}
  C.map=[];for(let e=0;e<NE;e++)C.map.push(M.slice(e*NA,(e+1)*NA).map(v=>Number.isNaN(v)?0:Math.round(v)));
  C.q=q;C.qRaw=null;C.mapRaw=null;sphereInfo(C)}
function sphereInfo(C){const q=C.q,sc=v=>C.ref!=null?Math.abs(v-50):v;let mi=-1;
  for(let i=0;i<q.length;i++){if(C.sky&&C.el[i]>-3)continue;if(mi<0||sc(q[i])>sc(q[mi]))mi=i}
  if(mi<0)mi=0;C.peak={az:C.az[mi],el:C.el[mi],v:C.vals[mi],high:C.ref==null||q[mi]>=50};
  C.info='Proton küre · '+C.npts+' nokta · en güçlü yön'+(C.sky?' (ufkun altı)':'')+': azimut '+C.peak.az.toFixed(0)+'°, '+(C.peak.el<0?'aşağı '+(-C.peak.el).toFixed(0)+'°':'yukarı '+C.peak.el.toFixed(0)+'°')+(C.ref!=null?' · referans '+C.ref.toFixed(1):'')}

/* ---------- Voxler tarzı katmanlar (sadece 4D Pro) ---------- */
const VOX_PALS=[
 {n:'Geology',cs:[[0,'#1d3b6e'],[.2,'#3f7fbf'],[.38,'#8fc6b0'],[.52,'#e8e2a0'],[.66,'#d9a35c'],[.8,'#a8552f'],[1,'#5c1f14']]},
 {n:'Terrain',cs:[[0,'#333399'],[.15,'#0294fa'],[.25,'#00cc66'],[.5,'#ffff99'],[.75,'#80604a'],[1,'#ffffff']]},
 {n:'Blue-Red',cs:[[0,'#08306b'],[.25,'#4292c6'],[.5,'#f7f7f7'],[.75,'#ef6548'],[1,'#7f0000']]},
 {n:'ChromaDepth',cs:[[0,'#2a00ff'],[.25,'#00b4ff'],[.5,'#00ff40'],[.75,'#ffd000'],[1,'#ff0000']]},
 {n:'Spectral',cs:[[0,'#5e4fa2'],[.2,'#3288bd'],[.35,'#66c2a5'],[.5,'#e6f598'],[.65,'#fee08b'],[.8,'#f46d43'],[1,'#9e0142']]},
 {n:'Hot',cs:[[0,'#000000'],[.35,'#e60000'],[.7,'#ffd200'],[1,'#ffffff']]},
 {n:'Ocean',cs:[[0,'#001020'],[.3,'#00407a'],[.6,'#0090b0'],[.85,'#70e0d0'],[1,'#f0fff8']]},
 {n:'Grayscale',cs:[[0,'#000000'],[1,'#ffffff']]}
].map(p=>Object.assign({bg:'#08090c',panel:'#111419',line:'#262c36',muted:'#9aa3b2',accent:'#4fb3ff',glow:'rgba(79,179,255,.4)'},p));

const LY={pts:false,iso:true,isoV:55,isoOp:0.9,isoCol:'depth',isoFine:false,vol:false,volOp:0.35,
  xs:false,xsP:0.5,ys:false,ysP:0.5,zs:true,ob:false,obA:35,obP:0.5,clip:false,clipAx:'y',clipP:0.5,clipFlip:false,
  con:true,conN:6,bar:true,rev:false};
let ISO=null; // önbellek

/* izoyüzey: marching tetrahedra (tablosuz, kesin) */
function isoMesh(C,level,ds){const {nx,ny,nz,data}=C,v=(i,j,k)=>data[((i*ny)+j)*nz+k];
  const I=[],J=[],K=[];for(let i=0;i<nx;i++)I.push(i);for(let j=0;j<ny;j+=ds)J.push(j);if(J[J.length-1]!==ny-1)J.push(ny-1);for(let k=0;k<nz;k+=ds)K.push(k);if(K[K.length-1]!==nz-1)K.push(nz-1);
  const tets=[[0,5,1,6],[0,1,2,6],[0,2,3,6],[0,3,7,6],[0,7,4,6],[0,4,5,6]];
  const off=[[0,0,0],[1,0,0],[1,1,0],[0,1,0],[0,0,1],[1,0,1],[1,1,1],[0,1,1]];
  const tris=[];const P=new Array(8),V=new Array(8);
  const lerp=(a,b)=>{const t=(level-V[a])/((V[b]-V[a])||1e-9);return [P[a][0]+(P[b][0]-P[a][0])*t,P[a][1]+(P[b][1]-P[a][1])*t,P[a][2]+(P[b][2]-P[a][2])*t]};
  for(let a=0;a<I.length-1;a++)for(let b=0;b<J.length-1;b++)for(let c=0;c<K.length-1;c++){
    let mn=1e9,mx=-1e9;
    for(let n=0;n<8;n++){const ii=a+off[n][0],jj=b+off[n][1],kk=c+off[n][2];const i=I[Math.min(ii,I.length-1)],j=J[Math.min(jj,J.length-1)],k=K[Math.min(kk,K.length-1)];
      P[n]=[i,j,k];V[n]=v(i,j,k);if(V[n]<mn)mn=V[n];if(V[n]>mx)mx=V[n]}
    if(mx<level||mn>=level)continue;
    for(const t of tets){const ins=t.filter(n=>V[n]>=level),out=t.filter(n=>V[n]<level);
      if(ins.length===1)tris.push([lerp(ins[0],out[0]),lerp(ins[0],out[1]),lerp(ins[0],out[2])]);
      else if(ins.length===3)tris.push([lerp(out[0],ins[0]),lerp(out[0],ins[1]),lerp(out[0],ins[2])]);
      else if(ins.length===2){const p1=lerp(ins[0],out[0]),p2=lerp(ins[0],out[1]),p3=lerp(ins[1],out[1]),p4=lerp(ins[1],out[0]);tris.push([p1,p2,p3],[p1,p3,p4])}}}
  return tris}
/* üç doğrusal örnekleme (ızgara koordinatında) */
function samp(C,i,j,k){const {nx,ny,nz,data}=C;if(i<0||j<0||k<0||i>nx-1||j>ny-1||k>nz-1)return null;
  const i0=Math.min(nx-2,Math.floor(i)),j0=Math.min(ny-2,Math.floor(j)),k0=Math.min(nz-2,Math.floor(k));
  if(nx<2)return data[(Math.round(j)*nz)+Math.round(k)];
  const fi=i-i0,fj=j-j0,fk=k-k0,g=(a,b,c)=>data[(((i0+a)*ny)+(j0+b))*nz+(k0+c)];let s=0;
  for(const a of [0,1])for(const b of [0,1])for(const c of [0,1])s+=g(a,b,c)*(a?fi:1-fi)*(b?fj:1-fj)*(c?fk:1-fk);return s}
/* kontur: marching squares; G[r][c], dönüş [[c1,r1,c2,r2],...] */
function contours(G,level){const R=G.length,Cc=G[0].length,seg=[];
  for(let r=0;r<R-1;r++)for(let c=0;c<Cc-1;c++){const a=G[r][c],b=G[r][c+1],cc=G[r+1][c+1],d=G[r+1][c];
    const idx=(a>=level?8:0)|(b>=level?4:0)|(cc>=level?2:0)|(d>=level?1:0);if(idx===0||idx===15)continue;
    const T=[c+(level-a)/((b-a)||1e-9),r],Rr=[c+1,r+(level-b)/((cc-b)||1e-9)],B=[c+(level-d)/((cc-d)||1e-9),r+1],L=[c,r+(level-a)/((d-a)||1e-9)];
    const add=(p,q)=>seg.push([p[0],p[1],q[0],q[1]]);
    switch(idx){case 1:case 14:add(L,B);break;case 2:case 13:add(B,Rr);break;case 3:case 12:add(L,Rr);break;case 4:case 11:add(T,Rr);break;
      case 5:add(L,T);add(B,Rr);break;case 6:case 9:add(T,B);break;case 7:case 8:add(L,T);break;case 10:add(T,Rr);add(L,B);break}}
  return seg}
function rot(x,y,z){const cy=Math.cos(yaw),sy=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch);const X=x*cy-y*sy,Y0=x*sy+y*cy;return [X,Y0*sp+z*cp,Y0*cp-z*sp]}
function rgb(v){const c=LUT[Math.max(0,Math.min(99,v|0))];return c}
function shadeCol(v,sh){const c=rgb(v);return 'rgb('+Math.min(255,c[0]*sh|0)+','+Math.min(255,c[1]*sh|0)+','+Math.min(255,c[2]*sh|0)+')'}

function drawPro(g,w,h,d,c2){
  const {nx,ny,nz,xmax,ymax,zmax,data}=C;
  const M=Math.max(xmax||0.4,ymax,zmax),sx=(xmax||0.4)/M,sy=ymax/M,sz=zmax/M;
  const W=(i,j,k)=>[(nx>1?i/(nx-1):0.5)*2*sx-sx,j/(ny-1)*2*sy-sy,sz-k/(nz-1)*2*sz];
  const fr=(i,j,k)=>[nx>1?i/(nx-1):0.5,j/(ny-1),k/(nz-1)];
  const kd=reveal.kind==='dep'?reveal.k:+q('#y4dep').value;
  const keep=(i,j,k)=>{if(reveal.kind==='dep'&&k>reveal.k+0.5)return false;if(reveal.kind==='walk'&&j>reveal.k+0.5)return false;
    if(LY.clip){const f=fr(i,j,k)[{x:0,y:1,z:2}[LY.clipAx]];if(LY.clipFlip?f<LY.clipP:f>LY.clipP)return false}return true};
  const S=Math.min(w,h)*0.36*zoom;const pr=(x,y,z)=>{const r=rot(x,y,z),f=3.2/(3.2+r[2]);return [w/2+r[0]*S*f,h/2-r[1]*S*f+h*0.04,r[2],f]};
  const prims=[];// [derinlik, tür, ...]
  const quad=(c4,v,alpha)=>{const p=c4.map(c=>pr(...W(...c)));prims.push([(p[0][2]+p[1][2]+p[2][2]+p[3][2])/4,0,p,v,alpha])};
  // kutu
  g.strokeStyle=P.line;g.lineWidth=d;const cn=[];for(const a of [0,1])for(const b of [0,1])for(const c of [0,1])cn.push(pr(a?sx:-sx,b?sy:-sy,c?sz:-sz));
  for(const [a,b] of [[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]]){g.beginPath();g.moveTo(cn[a][0],cn[a][1]);g.lineTo(cn[b][0],cn[b][1]);g.stroke()}
  g.fillStyle=P.muted;g.font=(12*d)+'px Segoe UI';const lab=(t,x,y,z)=>{const p=pr(x,y,z);g.fillText(t,p[0],p[1])};
  lab('başlangıç',0,-sy*1.12,sz);lab('son ('+ymax.toFixed(1)+' m)',0,sy*1.12,sz);lab('0 m',sx*1.1,-sy,sz);lab(zmax.toFixed(1)+' m',sx*1.1,-sy,-sz);
  // Z kesit
  if(LY.zs&&reveal.kind!=='walk'){for(let i=0;i<Math.max(1,nx-1);i++)for(let j=0;j<ny-1;j++){const i2=Math.min(nx-1,i+1);if(!keep(i,j,kd))continue;quad([[i,j,kd],[i2,j,kd],[i2,j+1,kd],[i,j+1,kd]],data[((i*ny)+j)*nz+kd],.8)}}
  // X kesit
  if(LY.xs&&nx>1){const i=Math.round(LY.xsP*(nx-1));for(let j=0;j<ny-1;j++)for(let k=0;k<nz-1;k++){if(!keep(i,j,k))continue;quad([[i,j,k],[i,j+1,k],[i,j+1,k+1],[i,j,k+1]],data[((i*ny)+j)*nz+k],.85)}}
  // Y kesit
  if(LY.ys){const j=Math.round(LY.ysP*(ny-1));for(let i=0;i<Math.max(1,nx-1);i++)for(let k=0;k<nz-1;k++){const i2=Math.min(nx-1,i+1);if(!keep(i,j,k))continue;quad([[i,j,k],[i2,j,k],[i2,j,k+1],[i,j,k+1]],data[((i*ny)+j)*nz+k],.85)}}
  // eğik kesit: X boyunca, Y-Z düzleminde açılı
  if(LY.ob){const A=LY.obA*Math.PI/180,N=36,cj=LY.obP*(ny-1),ck=(nz-1)/2,Lr=Math.hypot(ny,nz)/2;const pt=(u,t)=>[u*(nx-1),cj+Math.cos(A)*t,ck+Math.sin(A)*t];
    for(let a=0;a<(nx>1?8:1);a++)for(let b=0;b<N;b++){const u0=a/8,u1=(a+1)/8,t0=-Lr+2*Lr*b/N,t1=-Lr+2*Lr*(b+1)/N;const cs=[pt(u0,t0),pt(u1,t0),pt(u1,t1),pt(u0,t1)];
      const m=pt((u0+u1)/2,(t0+t1)/2),v=samp(C,m[0],m[1],m[2]);if(v==null||!keep(...m))continue;if(cs.some(c=>c[1]<0||c[1]>ny-1||c[2]<0||c[2]>nz-1))continue;quad(cs,v,.88)}}
  // hacim boyama
  if(LY.vol){const lo=12;for(let i=0;i<nx;i++)for(let j=0;j<ny;j++)for(let k=0;k<nz;k++){const v=data[((i*ny)+j)*nz+k];if(v<lo||!keep(i,j,k))continue;const p=pr(...W(i,j,k));prims.push([p[2],2,p,v,LY.volOp*Math.pow((v-lo)/(99-lo),1.4)])}}
  // noktalar
  const thr=+q('#y4thr').value;
  if(LY.pts){for(let i=0;i<nx;i++)for(let j=0;j<ny;j++)for(let k=0;k<nz;k++){const v=data[((i*ny)+j)*nz+k];if(v<thr||!keep(i,j,k))continue;const p=pr(...W(i,j,k));prims.push([p[2],3,p,v,.9])}}
  // izoyüzey
  if(LY.iso){const ds=LY.isoFine?1:2,key=LY.isoV+'|'+ds+'|'+C.ver;if(!ISO||ISO.key!==key){ISO={key,t:isoMesh(C,LY.isoV,ds)}}
    const Lx=0.35,Lyy=0.55,Lz=-0.76;
    for(const t of ISO.t){const m=[(t[0][0]+t[1][0]+t[2][0])/3,(t[0][1]+t[1][1]+t[2][1])/3,(t[0][2]+t[1][2]+t[2][2])/3];if(!keep(...m))continue;
      const wv=t.map(c=>W(...c)),p=wv.map(c=>pr(...c));
      const e1=[wv[1][0]-wv[0][0],wv[1][1]-wv[0][1],wv[1][2]-wv[0][2]],e2=[wv[2][0]-wv[0][0],wv[2][1]-wv[0][1],wv[2][2]-wv[0][2]];
      let n=[e1[1]*e2[2]-e1[2]*e2[1],e1[2]*e2[0]-e1[0]*e2[2],e1[0]*e2[1]-e1[1]*e2[0]];const nl=Math.hypot(...n)||1;n=rot(n[0]/nl,n[1]/nl,n[2]/nl);
      const dif=Math.abs(n[0]*Lx+n[1]*Lyy+n[2]*Lz),spec=Math.pow(dif,24)*0.6,sh=0.38+0.72*dif+spec;
      const col=LY.isoCol==='depth'?Math.round(99-m[2]/(nz-1)*99):LY.isoCol==='height'?Math.round(m[1]/(ny-1)*99):LY.isoV;
      prims.push([(p[0][2]+p[1][2]+p[2][2])/3,1,p,col,LY.isoOp,sh])}}
  prims.sort((a,b)=>b[0]-a[0]);
  const base=S*2*sy/ny*0.9;
  for(const r of prims){const p=r[2];
    if(r[1]===0||r[1]===1){g.globalAlpha=r[4];g.fillStyle=r[1]===1?shadeCol(r[3],r[5]):shadeCol(r[3],1);g.beginPath();g.moveTo(p[0][0],p[0][1]);for(let n=1;n<p.length;n++)g.lineTo(p[n][0],p[n][1]);g.closePath();g.fill();
      if(r[1]===1){g.strokeStyle=g.fillStyle;g.lineWidth=0.6;g.stroke()}}
    else if(r[1]===2){const s=base*p[3]*2.2;g.globalAlpha=r[4];g.fillStyle=shadeCol(r[3],1);g.fillRect(p[0]-s/2,p[1]-s/2,s,s)}
    else{g.globalAlpha=r[4];g.fillStyle=shadeCol(r[3],1);g.beginPath();g.arc(p[0],p[1],Math.max(1.2*d,base*p[3]*(0.6+r[3]/160)),0,6.283);g.fill()}}
  g.globalAlpha=1;
  // Z kesitte kontur
  if(LY.con&&LY.zs&&reveal.kind!=='walk'){const G=[];for(let j=0;j<ny;j++){const row=[];for(let i=0;i<nx;i++)row.push(data[((i*ny)+j)*nz+kd]);G.push(row)}
    g.strokeStyle='rgba(255,255,255,.75)';g.lineWidth=1.1*d;g.beginPath();
    for(let n=1;n<=LY.conN;n++){const lv=99*n/(LY.conN+1);for(const s of contours(G,lv)){if(!keep(s[0],s[1],kd))continue;const a=pr(...W(s[0],s[1],kd)),b=pr(...W(s[2],s[3],kd));g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1])}}g.stroke()}
  if(C.mark){const m=C.mark,pp=pr((nx>1?m[0]/xmax:0.5)*2*sx-sx,m[1]/ymax*2*sy-sy,sz-(-m[2])/zmax*2*sz);g.strokeStyle='#fff';g.lineWidth=2*d;g.beginPath();g.arc(pp[0],pp[1],7*d,0,6.283);g.stroke()}
  if(LY.bar)colorbar(g,w,h,d);
  q('#y4depv').textContent=reveal.kind==='walk'?'mesafe '+(reveal.k/(ny-1)*ymax).toFixed(1)+' m':(kd/(nz-1)*zmax).toFixed(2)+' m';
  q('#y4note').textContent=(VIEW==='nice'?'Güzel görünüm yumuşatılmıştır; kazmadan önce Ham ile kontrol et. ':'')+(LY.iso?'İzoyüzey: '+ISO.t.length+' üçgen.':'');
  // sağ panel: Z kesit + kontur
  const [w2,h2]=fit(c2),g2=c2.getContext('2d');g2.fillStyle=P.panel;g2.fillRect(0,0,w2,h2);
  const im=new ImageData(nx,ny);for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const c=LUT[data[((i*ny)+j)*nz+kd]],o=((ny-1-j)*nx+i)*4;im.data[o]=c[0];im.data[o+1]=c[1];im.data[o+2]=c[2];im.data[o+3]=255}
  heat(g2,w2,h2,d,im,'genişlik (1. hat → son hat)','başlangıçtan mesafe, m',[0,ymax]);
  if(LY.con){const G=[];for(let j=0;j<ny;j++){const row=[];for(let i=0;i<nx;i++)row.push(data[((i*ny)+j)*nz+kd]);G.push(row)};conOn2d(g2,w2,h2,d,G,nx,ny,true)}
  if(LY.xs&&nx>1){const L=46*d,B=34*d,R=10*d,T=10*d,x=L+(w2-L-R)*(LY.xsP*(nx-1)+0.5)/nx;g2.strokeStyle='#fff';g2.setLineDash([5*d,4*d]);g2.beginPath();g2.moveTo(x,T);g2.lineTo(x,h2-B);g2.stroke();g2.setLineDash([])}
  if(LY.ys){const L=46*d,B=34*d,R=10*d,T=10*d,y=h2-B-(h2-B-T)*(LY.ysP*(ny-1)+0.5)/ny;g2.strokeStyle='#fff';g2.setLineDash([5*d,4*d]);g2.beginPath();g2.moveTo(L,y);g2.lineTo(w2-R,y);g2.stroke();g2.setLineDash([])}
}
function conOn2d(g2,w2,h2,d,G,cols,rows,flipY){const L=46*d,B=34*d,R=10*d,T=10*d,cw=(w2-L-R)/cols,ch=(h2-T-B)/rows;
  g2.strokeStyle='rgba(255,255,255,.8)';g2.lineWidth=1.1*d;g2.beginPath();
  for(let n=1;n<=LY.conN;n++){const lv=99*n/(LY.conN+1);for(const s of contours(G,lv)){const X=c=>L+(c+0.5)*cw,Y=r=>flipY?h2-B-(r+0.5)*ch:T+(r+0.5)*ch;g2.moveTo(X(s[0]),Y(s[1]));g2.lineTo(X(s[2]),Y(s[3]))}}g2.stroke()}
function colorbar(g,w,h,d){const x=w-26*d,y0=h*0.18,y1=h*0.82;for(let i=0;i<100;i++){const c=LUT[i];g.fillStyle='rgb('+c+')';const y=y1-(y1-y0)*(i+1)/100;g.fillRect(x,y,12*d,(y1-y0)/100+1)}
  g.strokeStyle=P.line;g.strokeRect(x,y0,12*d,y1-y0);g.fillStyle=P.muted;g.font=(11*d)+'px Segoe UI';g.textAlign='right';g.fillText('güçlü',x-4*d,y0+8*d);g.fillText('zayıf',x-4*d,y1);g.textAlign='start'}

function layerHTML(){return `
 <div class="y4d-pn" id="y4lay">
  <div class="y4d-r"><b style="color:var(--ya)">VOXLER KATMANLARI</b>
   <label><input type="checkbox" id="L-iso"> İzoyüzey</label>
   <label>değer <input type="range" id="L-isoV" min="10" max="95" value="55"><span class="v" id="L-isoVv">55</span></label>
   <label>opaklık <input type="range" id="L-isoOp" min="0.2" max="1" step="0.05" value="0.9"></label>
   <label>renk <select id="L-isoCol"><option value="depth">Derinliğe göre</option><option value="height">Mesafeye göre</option><option value="one">Tek renk (değer)</option></select></label>
   <label><input type="checkbox" id="L-isoFine"> İnce ağ</label>
  </div>
  <div class="y4d-r">
   <label><input type="checkbox" id="L-vol"> Hacim boyama</label>
   <label>opaklık <input type="range" id="L-volOp" min="0.05" max="0.8" step="0.05" value="0.35"></label>
   <label><input type="checkbox" id="L-pts"> Noktalar (eşik)</label>
   <label><input type="checkbox" id="L-con"> Kontur</label>
   <label>seviye <input type="range" id="L-conN" min="2" max="12" value="6"><span class="v" id="L-conNv">6</span></label>
   <label><input type="checkbox" id="L-bar"> Renk çubuğu</label>
   <label><input type="checkbox" id="L-rev"> Renkleri ters çevir</label>
  </div>
  <div class="y4d-r">
   <label><input type="checkbox" id="L-zs"> Z kesit (derinlik)</label>
   <label><input type="checkbox" id="L-xs"> X kesit</label><input type="range" id="L-xsP" min="0" max="1" step="0.01" value="0.5">
   <label><input type="checkbox" id="L-ys"> Y kesit</label><input type="range" id="L-ysP" min="0" max="1" step="0.01" value="0.5">
  </div>
  <div class="y4d-r">
   <label><input type="checkbox" id="L-ob"> Eğik kesit</label>
   <label>açı <input type="range" id="L-obA" min="-80" max="80" value="35"><span class="v" id="L-obAv">35°</span></label>
   <label>yer <input type="range" id="L-obP" min="0" max="1" step="0.01" value="0.5"></label>
   <label><input type="checkbox" id="L-clip"> Kesme düzlemi</label>
   <label>eksen <select id="L-clipAx"><option value="x">X (genişlik)</option><option value="y" selected>Y (mesafe)</option><option value="z">Z (derinlik)</option></select></label>
   <input type="range" id="L-clipP" min="0" max="1" step="0.01" value="0.5">
   <label><input type="checkbox" id="L-clipFlip"> Diğer taraf</label>
  </div>
 </div>`}
function wireLayers(){
  for(const k of Object.keys(LY)){const el=q('#L-'+k);if(!el)continue;
    if(el.type==='checkbox')el.checked=!!LY[k];else el.value=LY[k];
    const ev=el.type==='range'?'input':'change';
    el.addEventListener(ev,()=>{LY[k]=el.type==='checkbox'?el.checked:(el.tagName==='SELECT'?el.value:+el.value);
      const vv=q('#L-'+k+'v');if(vv)vv.textContent=el.value+(k==='obA'?'°':'');
      if(k==='rev')setPal(P);else if(k==='isoV'&&el.type==='range'){clearTimeout(wireLayers.t);wireLayers.t=setTimeout(draw,120)}else draw()})}}

/* ---------- hiperbolden hız (v) tahmini ---------- */
function estVel(lines,len,vary){const vs=[];for(let v=0.06;v<=0.1601;v+=0.005)vs.push(+v.toFixed(3));const score=vs.map(()=>0);
  const nmax=Math.max(...lines.map(L=>L.n));
  for(const L of lines){const {tr,ns,n,dt}=L;const step=Math.max(1,Math.floor(n/160)),NT=Math.floor(n/step);
    const lineLen=len*(vary?n/nmax:1),dx=lineLen/NT;const sStep=Math.max(1,Math.round(0.4/dt)),Smax=Math.min(ns,Math.round(60/dt));const NS=Math.floor(Smax/sStep);
    // alt örnekle + dewow + arka plan kaldır
    const A=[];for(let a=0;a<NT;a++){const t=tr[a*step],r=new Float32Array(NS);for(let s=0;s<NS;s++)r[s]=t[s*sStep];A.push(r)}
    for(const r of A){const m=movMean(r,Math.max(5,Math.round(10/(dt*sStep))|1));for(let s=0;s<NS;s++)r[s]-=m[s]}
    for(let s=0;s<NS;s++){let m=0;for(const r of A)m+=r[s];m/=NT;for(const r of A)r[s]-=m}
    const dts=dt*sStep;let t0=0,b=0;for(let s=0;s<Math.min(NS,Math.round(25/dts));s++){let e=0;for(const r of A)e+=Math.abs(r[s]);if(e>b){b=e;t0=s}}
    const ap=Math.round(0.8/dx);
    vs.forEach((v,vi)=>{let s2=0,s4=0;
      for(let x0=ap;x0<NT-ap;x0+=2)for(let s0=t0+3;s0<NS-2;s0+=2){const tz=(s0-t0)*dts,z=v*tz/2;let sum=0,c=0;
        for(let x=x0-ap;x<=x0+ap;x++){const off=(x-x0)*dx,tt=2*Math.sqrt(z*z+off*off)/v,si=t0+Math.round(tt/dts);if(si>=NS)break;sum+=A[x][si];c++}
        if(c>2){const m=sum/c;s2+=m*m;s4+=m*m*m*m}}
      score[vi]+=s2>0?s4/(s2*s2):0})}
  let bi=0;score.forEach((s,i)=>{if(s>score[bi])bi=i});const sorted=score.slice().sort((a,b)=>a-b),med=sorted[sorted.length>>1];
  const ratio=score[bi]/(med||1);const edge=bi===0||bi===vs.length-1;
  return {v:vs[bi],ratio,conf:edge?'düşük (sınırda)':ratio>1.25?'yüksek':ratio>1.1?'orta':'düşük',vs,score}}
function velFromLines(lines,len,vary){const per=lines.map(l=>{const r=estVel([l],len,vary);return {name:l.name,v:r.v,ok:!r.conf.startsWith('düşük')}});
  const good=per.filter(p=>p.ok).map(p=>p.v).sort((a,b)=>a-b);if(good.length<2)return {v:null,per,conf:'yok',txt:'Hiperbol bulunamadı (temiz hiperbol yok).'};
  const med=good[good.length>>1],q1=good[Math.floor(good.length*0.25)],q3=good[Math.min(good.length-1,Math.floor(good.length*0.75))],sp=(q3-q1)/med;
  const rg=(good[good.length-1]-good[0])/med;const conf=good.length>=4&&rg<0.15?'yüksek':good.length>=3&&rg<0.3?'orta':'düşük';
  return {v:med,per,conf,txt:'Hiperbolden v ≈ '+med.toFixed(3)+' m/ns ('+good.length+'/'+lines.length+' hatta hiperbol bulundu, aralık '+good[0].toFixed(3)+'–'+good[good.length-1].toFixed(3)+', güven: '+conf+')'}}

/* ---------- GR-4 (Groundtech) ızgara verisi: CSV (x,y,z,c) ve Surfer GRD (DSAA) ---------- */
function parseGr4(text,name,opt){
  const t=text.replace(/^﻿/,'');
  let X=[],Y=[],V=[],grid=null;
  if(/^\s*DSAA/.test(t)){const nums=t.trim().split(/\s+/).slice(1).map(Number);
    const nx=nums[0],ny=nums[1],x0=nums[2],x1=nums[3],y0=nums[4],y1=nums[5],z=nums.slice(8,8+nx*ny);
    if(!(nx>1&&ny>1)||z.length<nx*ny)throw new Error(name+': GRD okunamadı');
    grid={nx,ny,x0,x1,y0,y1,v:[]};for(let r=0;r<ny;r++)grid.v.push(z.slice(r*nx,(r+1)*nx).map(v=>v>1e30?NaN:v))}
  else if(/^\s*DSRB/.test(t)||/^\s*DSBB/.test(t))throw new Error('İkili (binary) GRD: Surfer\'da “ASCII GRD” olarak kaydet ya da CSV kullan');
  else{const lines=t.split(/\r?\n/).filter(l=>l.trim());const head=lines[0].toLowerCase().split(/[,;\t ]+/);
    const hasHead=head.some(h=>isNaN(+h));let ix=0,iy=1,iv=head.length>=4?3:2;
    if(hasHead){ix=head.indexOf('x');iy=head.indexOf('y');const want=opt.col||'c';iv=head.indexOf(want);if(iv<0)iv=head.indexOf('c');if(iv<0)iv=head.length-1;if(ix<0)ix=0;if(iy<0)iy=1}
    for(const l of lines.slice(hasHead?1:0)){const p=l.split(/[,;\t ]+/).map(Number);if(p.length>Math.max(ix,iy,iv)&&[p[ix],p[iy],p[iv]].every(Number.isFinite)){X.push(p[ix]);Y.push(p[iy]);V.push(p[iv])}}
    if(V.length<4)throw new Error(name+': x,y,değer satırı bulunamadı');
    const ux=[...new Set(X)].sort((a,b)=>a-b),uy=[...new Set(Y)].sort((a,b)=>a-b);
    grid={nx:ux.length,ny:uy.length,x0:ux[0],x1:ux[ux.length-1],y0:uy[0],y1:uy[uy.length-1],v:uy.map(()=>ux.map(()=>NaN))};
    const mx=new Map(ux.map((v,i)=>[v,i])),my=new Map(uy.map((v,i)=>[v,i]));for(let i=0;i<V.length;i++)grid.v[my.get(Y[i])][mx.get(X[i])]=V[i]}
  // boşlukları komşu ortalamasıyla doldur
  for(let it=0;it<5;it++)grid.v=grid.v.map((row,r)=>row.map((v,c)=>{if(!Number.isNaN(v))return v;let s=0,k=0;for(const [dr,dc] of [[1,0],[-1,0],[0,1],[0,-1]]){const u=(grid.v[r+dr]||[])[c+dc];if(u!=null&&!Number.isNaN(u)){s+=u;k++}}return k?s/k:NaN}));
  const all=grid.v.flat().filter(v=>!Number.isNaN(v));const md=median(all);grid.v=grid.v.map(r=>r.map(v=>Number.isNaN(v)?md:v));
  // koordinat birimi: tamsayı sıra numarasıysa nokta aralığıyla metreye çevir
  const intCoords=[grid.x0,grid.x1,grid.y0,grid.y1].every(v=>Math.abs(v-Math.round(v))<1e-9)&&(grid.x1-grid.x0)===grid.nx-1&&(grid.y1-grid.y0)===grid.ny-1;
  const sp=+opt.sp||0.3;const W=intCoords?(grid.nx-1)*sp:(grid.x1-grid.x0),H=intCoords?(grid.ny-1)*sp:(grid.y1-grid.y0);
  return {gr4:true,nz:50,ny:60,raw2:grid.v,gnx:grid.nx,gny:grid.ny,W,H,spUsed:intCoords?sp:null,name,
    info:'GR-4 · '+grid.nx+'×'+grid.ny+' nokta · '+W.toFixed(2)+' × '+H.toFixed(2)+' m'+(intCoords?' ('+sp+' m aralık)':' (dosyadaki koordinatlar)')+' · '+name}
}
function gauss2(G,s){if(s<=0)return G.map(r=>r.slice());const R=G.length,Cn=G[0].length,a=Float64Array.from(G.flat());
  const rows=[],cols=[];for(let r=0;r<R;r++)rows.push(r*Cn);for(let c=0;c<Cn;c++)cols.push(c);blur1(a,Cn,1,rows,s);blur1(a,R,Cn,cols,s);
  const o=[];for(let r=0;r<R;r++)o.push(Array.from(a.slice(r*Cn,(r+1)*Cn)));return o}
function detrend(G){const R=G.length,Cn=G[0].length;let n=0,sx=0,sy=0,sz=0,sxx=0,syy=0,sxy=0,sxz=0,syz=0;
  for(let r=0;r<R;r++)for(let c=0;c<Cn;c++){const z=G[r][c];n++;sx+=c;sy+=r;sz+=z;sxx+=c*c;syy+=r*r;sxy+=c*r;sxz+=c*z;syz+=r*z}
  const A=[[sxx,sxy,sx],[sxy,syy,sy],[sx,sy,n]],b=[sxz,syz,sz];
  const det=m=>m[0][0]*(m[1][1]*m[2][2]-m[1][2]*m[2][1])-m[0][1]*(m[1][0]*m[2][2]-m[1][2]*m[2][0])+m[0][2]*(m[1][0]*m[2][1]-m[1][1]*m[2][0]);
  const D=det(A)||1e-12,sol=[0,1,2].map(i=>det(A.map((row,ri)=>row.map((v,ci)=>ci===i?b[ri]:v)))/D);
  return {G:G.map((row,r)=>row.map((z,c)=>z-(sol[0]*c+sol[1]*r+sol[2]))),tr:sol}}
function bicubic(G,f){if(f<=1)return G.map(r=>r.slice());const R=G.length,Cn=G[0].length,R2=(R-1)*f+1,C2=(Cn-1)*f+1;
  const at=(r,c)=>G[Math.max(0,Math.min(R-1,r))][Math.max(0,Math.min(Cn-1,c))];
  const cub=(p0,p1,p2,p3,t)=>p1+0.5*t*(p2-p0+t*(2*p0-5*p1+4*p2-p3+t*(3*(p1-p2)+p3-p0)));
  const o=[];for(let r=0;r<R2;r++){const y=r/f,y0=Math.floor(y),ty=y-y0,row=[];for(let c=0;c<C2;c++){const x=c/f,x0=Math.floor(x),tx=x-x0;const col=[-1,0,1,2].map(k=>cub(at(y0+k,x0-1),at(y0+k,x0),at(y0+k,x0+1),at(y0+k,x0+2),tx));row.push(cub(col[0],col[1],col[2],col[3],ty))}o.push(row)}return o}
const G4={cells:true,trend:true,smo:0.4,interp:4,con:1.0,sign:'both',surf:true,anomK:2.0};
function procGr4(){const raw=C.raw2;let G=raw.map(r=>r.slice()),tr=null;
  if(C.gref!=null){G=G.map(r=>r.map(v=>v-C.gref))}else if(G4.trend){const d=detrend(G);G=d.G;tr=d.tr}else{const m=median(G.flat());G=G.map(r=>r.map(v=>v-m))}
  const Gs=gauss2(G,G4.smo);
  const flat=G.flat(),mu=flat.reduce((s,v)=>s+v,0)/flat.length,sd=Math.sqrt(flat.reduce((s,v)=>s+(v-mu)*(v-mu),0)/flat.length)||1;
  // anomaliler: yerel tepe/çukur, |değer| > anomK·σ yarısı
  const A=[];const R=G.length,Cn=G[0].length;
  for(let r=0;r<R;r++)for(let c=0;c<Cn;c++){const v=G[r][c];let mx=true,mn=true;
    for(let dr=-1;dr<=1;dr++)for(let dc=-1;dc<=1;dc++){if(!dr&&!dc)continue;const u=(G[r+dr]||[])[c+dc];if(u==null)continue;if(u>=v)mx=false;if(u<=v)mn=false}
    if((mx&&v>0)||(mn&&v<0)){const z=v/sd;if(Math.abs(z)>=G4.anomK*0.75)A.push({r,c,v,z,raw:raw[r][c],type:v>0?'yüksek':'düşük'})}}
  const LET='ABCDEFGHIJKLMNOPQRSTUVWXYZ';A.forEach(a=>a.cell=(a.c<26?LET[a.c]:'X'+(a.c+1))+(a.r+1));
  A.sort((a,b)=>Math.abs(b.z)-Math.abs(a.z));
  const U=bicubic(Gs,G4.interp);
  let lo,hi;if(G4.sign==='abs'){const m=U.flat().map(Math.abs);lo=0;hi=pct(m,99.5)}else{const m=U.flat().map(Math.abs);hi=pct(m,99.5);lo=-hi}
  const D=U.map(r=>r.map(v=>{const x=G4.sign==='abs'?Math.abs(v):v;let t=Math.max(0,Math.min(1,(x-lo)/((hi-lo)||1)));
    if(G4.sign==='abs')t=Math.pow(t,G4.con);else t=0.5+Math.sign(t-0.5)*Math.pow(Math.abs(t-0.5)/0.5,G4.con)*0.5;return Math.round(t*99)}));
  C.g=D;C.anom=A;C.sd=sd;C.tr=tr}
function drawGr4(g,w,h,d,c2){procGr4();const D=C.g,R=D.length,Cn=D[0].length,{W,H}=C;
  const M=Math.max(W,H)||1,sx=W/M,sy=H/M,hz=0.2;
  const S=Math.min(w,h)*0.27*zoom;const pr=(x,y,z)=>{const r=rot(x,y,z),f=3.2/(3.2+r[2]);return [w/2+r[0]*S*f,h/2-r[1]*S*f+h*0.04,r[2]]};
  const Wp=(c,r,v)=>[c/(Cn-1)*2*sx-sx,r/(R-1)*2*sy-sy,G4.surf?(v/99-0.5)*2*hz:0];
  const thrK=reveal.kind==='dep'?99-reveal.k/49*99:-1; // eşik taraması
  const prims=[];
  for(let r=0;r<R-1;r++){if(reveal.kind==='walk'&&r/(R-1)>reveal.k/59)continue;for(let c=0;c<Cn-1;c++){
    const vs=[D[r][c],D[r][c+1],D[r+1][c+1],D[r+1][c]],vm=(vs[0]+vs[1]+vs[2]+vs[3])/4;
    const wp=[Wp(c,r,vs[0]),Wp(c+1,r,vs[1]),Wp(c+1,r+1,vs[2]),Wp(c,r+1,vs[3])],p=wp.map(q=>pr(...q));
    let sh=1;if(G4.surf){const e1=[wp[1][0]-wp[0][0],wp[1][1]-wp[0][1],wp[1][2]-wp[0][2]],e2=[wp[3][0]-wp[0][0],wp[3][1]-wp[0][1],wp[3][2]-wp[0][2]];
      let n=[e1[1]*e2[2]-e1[2]*e2[1],e1[2]*e2[0]-e1[0]*e2[2],e1[0]*e2[1]-e1[1]*e2[0]];const nl=Math.hypot(...n)||1;n=rot(n[0]/nl,n[1]/nl,n[2]/nl);sh=0.45+0.7*Math.abs(n[0]*0.35+n[1]*0.55-n[2]*0.76)}
    const dim=thrK>=0&&vm<thrK;prims.push([(p[0][2]+p[2][2])/2,p,vm,dim?0.18:1,sh])}}
  prims.sort((a,b)=>b[0]-a[0]);
  for(const q of prims){g.globalAlpha=q[3];g.fillStyle=shadeCol(q[2],q[4]);g.beginPath();g.moveTo(q[1][0][0],q[1][0][1]);for(let n=1;n<4;n++)g.lineTo(q[1][n][0],q[1][n][1]);g.closePath();g.fill();g.strokeStyle=g.fillStyle;g.lineWidth=0.5;g.stroke()}
  g.globalAlpha=1;
  // anomali işaretleri
  g.font=(12*d)+'px Segoe UI';C.anom.forEach((a,i)=>{const rr=a.r/(C.raw2.length-1)*(R-1),cc=a.c/(C.raw2[0].length-1)*(Cn-1);const v=D[Math.round(rr)][Math.round(cc)];const p=pr(...Wp(cc,rr,v));
    g.strokeStyle=a.v>0?'#fff':'#9cf';g.lineWidth=2*d;g.beginPath();g.arc(p[0],p[1],6*d,0,6.283);g.stroke();g.fillStyle='#fff';g.fillText(String(i+1),p[0]+8*d,p[1]-6*d)});
  g.fillStyle=P.muted;const lab=(t,x,y)=>{const p=pr(x,y,G4.surf?-hz:0);g.fillText(t,p[0],p[1])};lab('başlangıç (sol alt)',-sx,-sy*1.15);lab(W.toFixed(1)+' m',sx,-sy*1.15);lab(H.toFixed(1)+' m',-sx*1.25,sy);
  if(typeof LY!=='undefined'&&LY.bar||!PRO)colorbar(g,w,h,d);
  q('#y4depv').textContent=reveal.kind==='dep'?'eşik '+Math.round(thrK):reveal.kind==='walk'?'hat '+Math.round(reveal.k/59*(C.raw2.length-1)+1):'tümü';
  // sağ: düz harita + kontur + anomaliler
  const [w2,h2]=fit(c2),g2=c2.getContext('2d');g2.fillStyle=P.panel;g2.fillRect(0,0,w2,h2);
  const im=new ImageData(Cn,R);for(let r=0;r<R;r++)for(let c=0;c<Cn;c++){const cc=LUT[D[r][c]],o=((R-1-r)*Cn+c)*4;im.data[o]=cc[0];im.data[o+1]=cc[1];im.data[o+2]=cc[2];im.data[o+3]=255}
  heat(g2,w2,h2,d,im,'doğu–batı (x), m: 0 → '+W.toFixed(1),'kuzey–güney (y), m',[0,H]);
  if(!PRO||LY.con){const L=46*d,B=34*d,Rr=10*d,T=10*d,cw=(w2-L-Rr)/Cn,ch=(h2-T-B)/R;g2.strokeStyle='rgba(255,255,255,.75)';g2.lineWidth=1*d;g2.beginPath();
    const N=PRO?LY.conN:6;for(let n=1;n<=N;n++)for(const s of contours(D,99*n/(N+1))){g2.moveTo(L+(s[0]+.5)*cw,h2-B-(s[1]+.5)*ch);g2.lineTo(L+(s[2]+.5)*cw,h2-B-(s[3]+.5)*ch)}g2.stroke()}
  if(G4.cells&&C.raw2.length<=25&&C.raw2[0].length<=25){const L=46*d,B=34*d,Rr=10*d,T=10*d,gr=C.raw2.length,gc=C.raw2[0].length,cw=(w2-L-Rr)/gc,ch=(h2-T-B)/gr,LET='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    g2.fillStyle=P.panel;g2.fillRect(0,h2-B+1,w2,B);g2.fillRect(0,0,L-1,h2);
    g2.strokeStyle='rgba(255,255,255,.35)';g2.lineWidth=1;for(let c=0;c<=gc;c++){g2.beginPath();g2.moveTo(L+c*cw,T);g2.lineTo(L+c*cw,h2-B);g2.stroke()}for(let r=0;r<=gr;r++){g2.beginPath();g2.moveTo(L,T+r*ch);g2.lineTo(w2-Rr,T+r*ch);g2.stroke()}
    g2.textAlign='center';g2.textBaseline='middle';const fs=Math.max(9*d,Math.min(cw,ch)*0.3);g2.font='600 '+fs+'px Segoe UI';
    for(let r=0;r<gr;r++)for(let c=0;c<gc;c++){const x=L+(c+.5)*cw,y=h2-B-(r+.5)*ch,v=C.raw2[r][c],t=String(Math.round(v*10)/10);g2.fillStyle='rgba(0,0,0,.55)';g2.fillText(t,x+1,y+1);g2.fillStyle='#fff';g2.fillText(t,x,y)}
    g2.fillStyle=P.muted;g2.font=(12*d)+'px Segoe UI';for(let c=0;c<gc;c++)g2.fillText(c<26?LET[c]:String(c+1),L+(c+.5)*cw,h2-B+12*d);for(let r=0;r<gr;r++)g2.fillText(String(r+1),L-14*d,h2-B-(r+.5)*ch);
    g2.textAlign='start';g2.textBaseline='alphabetic'}
  {const L=46*d,B=34*d,Rr=10*d,T=10*d,gr=C.raw2.length,gc=C.raw2[0].length;g2.font=(12*d)+'px Segoe UI';
    C.anom.forEach((a,i)=>{const x=L+(a.c/(gc-1)*(Cn-1)+.5)*(w2-L-Rr)/Cn,y=h2-B-(a.r/(gr-1)*(R-1)+.5)*(h2-T-B)/R;g2.strokeStyle=a.v>0?'#ff3b30':'#4fb3ff';g2.lineWidth=3*d;g2.beginPath();g2.arc(x,y,Math.min((w2-L-Rr)/gc,(h2-T-B)/gr)*0.48,0,6.283);g2.stroke();g2.fillStyle='#fff';g2.fillText(String(i+1),x+8*d,y-6*d)})}
  // liste
  const sp=C.W/(C.raw2[0].length-1),spy=C.H/(C.raw2.length-1);
  q('#y4anom').hidden=false;q('#y4anom').innerHTML='<div><b>Anomaliler ('+C.anom.length+')</b> — '+(C.gref!=null?'referans değer '+C.gref+' alındı, sapmalar ona göre':'trend '+(G4.trend?'kaldırıldı':'kaldırılmadı'))+', σ = '+C.sd.toFixed(2)+' birim. Güç = σ katı (2 ve üstü belirgin, 1,5–2 zayıf). Tek noktalık tepeler de aranır (yumuşatılmamış veride).<br>'+
    (C.anom.length?C.anom.map((a,i)=>`${i+1}. <b>${a.cell}</b> · ${a.type} · x ${(a.c*sp).toFixed(2)} m, y ${(a.r*spy).toFixed(2)} m · ham değer ${a.raw}${C.gref!=null?' (referanstan '+(a.raw-C.gref>0?'+':'')+(Math.round((a.raw-C.gref)*10)/10)+')':''} · güç ${Math.abs(a.z).toFixed(1)}σ${+Math.abs(a.z).toFixed(1)<2?' (zayıf)':''}<br>&nbsp;&nbsp;&nbsp;↳ kazı: sol alt köşeden <b>${(a.r*spy).toFixed(2)} m ileri (y), ${(a.c*sp).toFixed(2)} m sağa (x)</b>`).join('<br>'):'Seçili eşikte anomali yok.')+'</div>'}

/* ---------- güzelleştirme (Pro) ---------- */
function blur1(a,n,stride,bases,sig){if(sig<=0)return;const r=Math.ceil(sig*2.5),w=[];for(let i=-r;i<=r;i++)w.push(Math.exp(-i*i/(2*sig*sig)));
  const tmp=new Float64Array(n);for(const b of bases){for(let i=0;i<n;i++)tmp[i]=a[b+i*stride];
    for(let i=0;i<n;i++){let s=0,c=0;for(let k=-r;k<=r;k++){const j=i+k;if(j<0||j>=n)continue;s+=tmp[j]*w[k+r];c+=w[k+r]}a[b+i*stride]=s/c}}}
function niceCube(C,sg,g){const {nx,ny,nz}=C;const a=Float64Array.from(C.raw);
  if(sg>0){const bx=[],by=[],bz=[];for(let j=0;j<ny;j++)for(let k=0;k<nz;k++)bx.push(j*nz+k);
    for(let i=0;i<nx;i++)for(let k=0;k<nz;k++)by.push(i*ny*nz+k);for(let i=0;i<nx;i++)for(let j=0;j<ny;j++)bz.push((i*ny+j)*nz);
    blur1(a,nx,ny*nz,bx,sg*Math.min(1,nx/15));blur1(a,ny,nz,by,sg);blur1(a,nz,1,bz,sg)}
  let mx=0;for(const v of a)mx=Math.max(mx,v);return Array.from(a,v=>Math.round(99*Math.pow(Math.max(0,v)/(mx||1),g)))}
function niceSphere(C,sg,g){const NA=90,NE=45;const a=Float64Array.from(C.mapRaw.flat());
  if(sg>0){const w3=new Float64Array(NE*NA*3);for(let e=0;e<NE;e++)for(let x=0;x<NA*3;x++)w3[e*NA*3+x]=a[e*NA+(x%NA)];
    const r3=[];for(let e=0;e<NE;e++)r3.push(e*NA*3);blur1(w3,NA*3,1,r3,sg*1.5);
    for(let e=0;e<NE;e++)for(let x=0;x<NA;x++)a[e*NA+x]=w3[e*NA*3+NA+x];const cols=[];for(let x=0;x<NA;x++)cols.push(x);blur1(a,NE,NA,cols,sg*1.2)}
  let mx=0;for(const v of a)mx=Math.max(mx,v);const m=Array.from(a,v=>99*Math.pow(Math.max(0,v)/(mx||1),g));
  C.map=[];for(let e=0;e<NE;e++)C.map.push(m.slice(e*NA,(e+1)*NA).map(Math.round));
  C.q=C.az.map((az,i)=>C.map[Math.min(NE-1,Math.floor((C.el[i]+90)/180*NE))][Math.min(NA-1,Math.floor((az+180)/360*NA))])}

/* ---------- renk tablosu ---------- */
function hex(h){h=h.replace('#','');return [parseInt(h.substr(0,2),16),parseInt(h.substr(2,2),16),parseInt(h.substr(4,2),16)]}
function lut(cs){const o=[];for(let i=0;i<100;i++){const t=i/99;let a=cs[0],b=cs[cs.length-1];for(let k=0;k<cs.length-1;k++)if(t>=cs[k][0]&&t<=cs[k+1][0]){a=cs[k];b=cs[k+1];break}
  const f=(t-a[0])/((b[0]-a[0])||1),A=hex(a[1]),B=hex(b[1]);o.push([0,1,2].map(c=>Math.round(A[c]+(B[c]-A[c])*f)))}return o}

/* ---------- arayüz ---------- */
const CSS=`
.y4d-btns{position:fixed;right:14px;bottom:14px;z-index:99990;display:flex;gap:8px;font-family:"Segoe UI",system-ui,sans-serif}
.y4d-btns button{font:700 15px "Segoe UI",system-ui,sans-serif;border:0;border-radius:10px;padding:10px 14px;cursor:pointer;color:#0a0a10;box-shadow:0 4px 18px rgba(0,0,0,.45)}
.y4d-btns.alt{right:auto;left:50%;transform:translateX(-50%);bottom:120px}
.y4d-btns .n{background:linear-gradient(90deg,#36aaf9,#72fe5e)} .y4d-btns .p{background:linear-gradient(90deg,#ff2e88,#ffee00)}
.y4d-ov{position:fixed;inset:0;z-index:99999;background:var(--yb);color:#eef1f6;font:15px "Segoe UI",system-ui,sans-serif;overflow:auto;--yb:#07070a;--yp:#121016;--yl:#2a2230;--ym:#a0909a;--ya:#ff7a1a}
.y4d-ov *{box-sizing:border-box}
.y4d-w{max-width:1500px;margin:0 auto;padding:12px 16px 30px;display:grid;gap:10px}
.y4d-h{display:flex;align-items:center;gap:12px;flex-wrap:wrap}
.y4d-h h1{margin:0;font-size:24px;letter-spacing:.03em} .y4d-h h1 b{color:var(--ya)}
.y4d-h .i{color:var(--ym);font:12px Consolas,monospace;flex:1;min-width:0;overflow-wrap:anywhere}
.y4d-x{font:700 15px inherit;background:transparent;color:#eef1f6;border:1px solid var(--yl);border-radius:8px;padding:8px 14px;cursor:pointer}
.y4d-pn{background:var(--yp);border:1px solid var(--yl);border-radius:12px;padding:10px;display:grid;gap:8px;min-width:0}
.y4d-r{display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center}
.y4d-ov label{display:flex;align-items:center;gap:6px;font-weight:600;min-width:0}
.y4d-ov input[type=number],.y4d-ov select{font:13px Consolas,monospace;background:var(--yb);color:#eef1f6;border:1px solid var(--yl);border-radius:7px;padding:6px;width:90px}
.y4d-ov select{width:auto}
.y4d-ov input[type=range]{accent-color:var(--ya);width:150px}
.y4d-ov .v{font:12px Consolas,monospace;color:var(--ya);min-width:70px}
.y4d-b{font:700 14px "Segoe UI",sans-serif;background:var(--ya);color:var(--yb);border:0;border-radius:9px;padding:8px 14px;cursor:pointer}
.y4d-g{font:600 14px "Segoe UI",sans-serif;background:var(--yb);color:var(--ym);border:1px solid var(--yl);border-radius:8px;padding:7px 11px;cursor:pointer}
.y4d-g[aria-pressed=true]{color:#fff;border-color:var(--ya);box-shadow:0 0 12px color-mix(in srgb,var(--ya) 50%,transparent)}
.y4d-pal{display:flex;gap:6px;overflow-x:auto}
.y4d-pal button{flex:0 0 auto;display:grid;gap:4px;min-width:86px;text-align:left}
.y4d-pal i{display:block;height:8px;border-radius:4px}
.y4d-vw{display:grid;grid-template-columns:1.5fr 1fr;gap:10px}
@media (max-width:900px){.y4d-vw{grid-template-columns:1fr}
 .y4d-w{padding-bottom:84px}
 .y4d-w>.y4d-vw{order:2}.y4d-w>#y4anom{order:3}.y4d-w>.y4d-home{order:1}.y4d-w>.y4d-pn{order:4}.y4d-w>.y4d-h{order:0}.y4d-w>p.y4d-m{order:5}
 .y4d-vw canvas{height:min(58vh,520px)}
 .y4d-nav{display:grid!important}}
.y4d-nav{display:none;position:fixed;left:0;right:0;bottom:0;z-index:100000;grid-template-columns:repeat(3,1fr);gap:6px;padding:8px max(10px,env(safe-area-inset-left,0px)) calc(8px + env(safe-area-inset-bottom,0px));background:var(--yp);border-top:1px solid var(--yl)}
.y4d-nav button{font:700 15px "Segoe UI",sans-serif;background:var(--yb);color:#fff;border:1px solid var(--yl);border-radius:10px;padding:10px 4px;cursor:pointer}
.y4d-vw canvas{touch-action:none}
.y4d-vw canvas{width:100%;height:min(66vh,620px);display:block;border-radius:10px;background:var(--yp);border:1px solid var(--yl);touch-action:none}
.y4d-m{color:var(--ym);font-size:13px;margin:0}
.y4d-m.e{color:#ff6b6b}
.y4d-file{border:1.5px dashed var(--ya);border-radius:9px;padding:8px 12px;cursor:pointer;font-weight:700}
.y4d-file input{display:none}
.y4d-home{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
.y4d-home button{font:inherit;color:#fff;border:1px solid var(--yl);border-radius:14px;padding:16px 10px;cursor:pointer;display:grid;gap:4px;text-align:center;background:linear-gradient(160deg,var(--yp),var(--yb));box-shadow:inset 0 1px 0 rgba(255,255,255,.06)}
.y4d-home b{font-size:20px;letter-spacing:.06em;color:var(--ya)} .y4d-home span{font-size:12px;color:var(--ym)}
`;
const ALLP=PALS.concat(VOX_PALS);
let ui=null,PRO=false,P=PALS[2],LUT=lut(P.cs),C=null,VIEW='nice',mode='dep',timer=null,step=0;
let yaw=-0.75,pitch=0.45,zoom=1.35,reveal={kind:'none',k:0};
const q=s=>ui.querySelector(s);
function store(k,v){try{localStorage.setItem(k,v)}catch(e){}} function load(k){try{return localStorage.getItem(k)}catch(e){return null}}

function build(){
  const st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);
  ui=document.createElement('div');ui.className='y4d-ov';ui.hidden=true;ui.innerHTML=`
<div class="y4d-w">
 <div class="y4d-h"><svg viewBox="0 0 64 64" width="44" height="44" aria-hidden="true"><defs><linearGradient id="y4lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff2e88"/><stop offset=".5" stop-color="#ffee00"/><stop offset="1" stop-color="#00e5ff"/></linearGradient></defs><rect x="2" y="2" width="60" height="60" rx="14" fill="#10121a" stroke="url(#y4lg)" stroke-width="3"/><path d="M10 22h44M10 32h44M10 42h44" stroke="#2a3346" stroke-width="2"/><path d="M12 44 C22 44 24 20 32 20 C40 20 42 44 52 44" fill="none" stroke="url(#y4lg)" stroke-width="4" stroke-linecap="round"/><circle cx="32" cy="34" r="5" fill="#ffee00"/></svg><h1>Yeraltı <b id="y4t">4D</b></h1><span class="i" id="y4i">Dosya seç: GPR .sgy (birden fazla) ya da Proton .dat</span><button class="y4d-x" id="y4x" type="button">✕ Kapat</button></div>
 <div class="y4d-home" id="y4home">
  <button type="button" data-k="y4gf"><b>GPR</b><span>Tork .sgy hatları</span></button>
  <button type="button" data-k="y4pf"><b>PROTON</b><span>.dat küre çekimi</span></button>
  <button type="button" data-k="y4rf"><b>GR-4</b><span>.csv / .grd ızgara</span></button>
 </div>
 <div class="y4d-pn">
  <div class="y4d-r">
   <label class="y4d-file">📂 GPR .sgy dosyaları<input id="y4gf" type="file" multiple></label>
   <label class="y4d-file">📁 Klasör seç (ayarları addan okur)<input id="y4gd" type="file" webkitdirectory directory multiple></label>
   <label>Desen <select id="y4pat"><option value="par">Paralel</option><option value="zig">Zigzag</option></select></label>
   <label>Başlangıç <select id="y4st"><option value="left">Sol alttan</option><option value="right">Sağ alttan</option></select></label>
   <label>Hat m <input id="y4len" type="number" step="0.5" value="5"></label>
   <label>Uzunluk <select id="y4lm"><option value="same">Hepsi aynı</option><option value="var">Farklı (iz sayısına göre)</option></select></label>
   <label>Aralık m <input id="y4sp" type="number" step="0.05" value="0.4"></label>
   <label>Zemin <select id="y4soil"><option value="auto">Otomatik (hiperbolden)</option><option value="0.15">Kuru kum (0,15)</option><option value="0.12">Kuru toprak (0,12)</option><option value="0.09" selected>Nemli toprak (0,09)</option><option value="0.07">Islak toprak / kil (0,07)</option><option value="0.10">Beton (0,10)</option><option value="0.11">Asfalt (0,11)</option><option value="0.13">Taşlık / çakıl (0,13)</option><option value="">Elle gir</option></select></label>
   <label>v m/ns <input id="y4v" type="number" step="0.005" value="0.09"></label>
   <label>Derinlik <select id="y4zm"><option value="auto">Cihazın aldığı kadar</option><option value="man">Elle (m)</option></select><input id="y4z" type="number" step="0.5" value="" placeholder="oto" disabled></label>
   <button class="y4d-b" id="y4gr" type="button">GPR → 4D</button>
  </div>
  <div class="y4d-r"><b style="color:var(--ya)">YÜZEY</b>
   <label>Neyin üstünden çektin? <select id="y4surf">
    <option value="duz">Düz toprak</option><option value="cim">Çim / ot</option><option value="hali">Halı / kilim</option><option value="tahta">Tahta zemin / parke</option>
    <option value="beton">Beton / asfalt / fayans</option><option value="tas">Taşlık / engebeli / eğimli</option><option value="hava">Cihaz yerden kalkık (havada)</option><option value="elle">Elle ayarla</option></select></label>
   <label>Yüzey takibi <select id="F-align"><option value="direct">Direkt dalga</option><option value="ground">Zemin yansıması (boşluklu)</option><option value="none">Kapalı</option></select></label>
   <label>Boşluk cm <input id="F-gap" type="number" min="0" max="60" step="1" value="0"></label>
   <label>Üstü sustur cm <input id="F-mute" type="number" min="0" max="50" step="1" value="0"></label>
   <label>Çınlama bastır <select id="F-ring"><option value="0">Kapalı</option><option value="1">Hafif</option><option value="2">Orta</option><option value="3">Güçlü</option><option value="4">Çok güçlü</option></select></label>
   <label>Yanal düzeltme <select id="F-lat"><option value="1">Kapalı</option><option value="3">Hafif</option><option value="5">Orta</option><option value="9">Güçlü</option></select></label>
   <label><input type="checkbox" id="F-badtr"> Bozuk izleri düzelt</label>
   <label><input type="checkbox" id="F-vstripe"> Dikey şerit bastır</label>
  </div>
  <div class="y4d-r">
   <label class="y4d-file">📂 Proton .dat<input id="y4pf" type="file"></label>
   <label>Değer <select id="y4abs"><option value="abs">Sapma (yüksek+düşük)</option><option value="raw">Olduğu gibi</option></select></label>
   <button class="y4d-b" id="y4pr" type="button">Proton → 4D</button>
  </div>
  <div class="y4d-r">
   <label class="y4d-file">📂 GR-4 .csv / .grd<input id="y4rf" type="file"></label>
   <label>Nokta aralığı m <input id="y4rsp" type="number" step="0.05" value="0.3"></label>
   <label>Sütun <select id="y4rcol"><option value="c">c (ham ölçüm)</option><option value="z">z (sapma)</option></select></label>
   <button class="y4d-b" id="y4rr" type="button">GR-4 → 4D</button>
  </div>
  <div class="y4d-r" id="y4g4" hidden><b style="color:var(--ya)">GR-4 FİLTRELERİ</b>
   <label><input type="checkbox" id="G-trend" checked> Trend kaldır (eğim)</label>
   <label>Yumuşatma <input type="range" id="G-smo" min="0" max="3" step="0.1" value="0.4"><span class="v" id="G-smov">0.4</span></label>
   <label>Ara doldurma <select id="G-interp"><option value="1">Yok</option><option value="2">×2</option><option value="4" selected>×4</option><option value="8">×8</option></select></label>
   <label>Kontrast <input type="range" id="G-con" min="0.4" max="2.5" step="0.1" value="1"><span class="v" id="G-conv">1</span></label>
   <label>Değer <select id="G-sign"><option value="both">Yüksek + düşük ayrı renk</option><option value="abs">Sapma (ikisi aynı)</option></select></label>
   <label><input type="checkbox" id="G-surf" checked> 3D yüzey</label>
   <label><input type="checkbox" id="G-cells" checked> Hücre değerleri (A1…)</label>
   <label>Anomali eşiği <input type="range" id="G-anomK" min="1" max="6" step="0.5" value="2"><span class="v" id="G-anomKv">2</span></label>
  </div>
  <div class="y4d-r"><p class="y4d-m" id="y4msg"></p></div>
  <div class="y4d-r" id="y4tools" hidden><b style="color:var(--ya)">ARAÇLAR</b>
   <button class="y4d-g" id="y4ref" type="button" aria-pressed="false">📍 Referans seç (haritaya dokun)</button>
   <button class="y4d-g" id="y4refx" type="button">Referansı kaldır</button>
   <label id="y4skyl"><input type="checkbox" id="y4sky" checked> Gökyüzünü gizle (ufkun üstü)</label>
   <label id="y4cmpl"><input type="checkbox" id="y4cmp" checked> Pusula</label>
  </div>
 </div>
 <div class="y4d-pn">
  <div class="y4d-pal" id="y4pal"></div>
  <div class="y4d-r">
   <button class="y4d-g" id="y4m-dep" type="button" aria-pressed="true">Derinlik</button>
   <button class="y4d-g" id="y4m-walk" type="button" aria-pressed="false">Yürüyüş</button>
   <button class="y4d-g" id="y4m-spin" type="button" aria-pressed="false">Döner</button>
   <button class="y4d-b" id="y4play" type="button">▶ 4D BAŞLAT</button>
   <label>Derinlik <input id="y4dep" type="range" min="0" max="49" value="49"><span class="v" id="y4depv">–</span></label>
   <label>Eşik <input id="y4thr" type="range" min="10" max="95" value="45"><span class="v" id="y4thrv">45</span></label>
  </div>
  <div class="y4d-r" id="y4pro">
   <button class="y4d-g" id="y4raw" type="button" aria-pressed="false">Ham</button>
   <button class="y4d-g" id="y4nice" type="button" aria-pressed="true">Güzel</button>
   <label>Yumuşatma <input id="y4smo" type="range" min="0" max="4" step="0.5" value="1.5"><span class="v" id="y4smov">1.5</span></label>
   <label>Kontrast <input id="y4con" type="range" min="1" max="2.6" step="0.1" value="1.6"><span class="v" id="y4conv">1.6</span></label>
   <label><input id="y4glow" type="checkbox" checked> Parlama</label>
  </div>
 </div>`+layerHTML()+`
 <div class="y4d-vw"><canvas id="y4c3"></canvas><canvas id="y4c2"></canvas></div>
 <div class="y4d-pn y4d-m" id="y4anom" hidden style="line-height:1.6;font-size:14px"></div>
 <div class="y4d-nav"><button type="button" id="y4n-v">👁 Görüntü</button><button type="button" id="y4n-a">📋 Hedefler</button><button type="button" id="y4n-s">⚙ Ayarlar</button></div>
 <p class="y4d-m">Sol: fareyle sürükle = döndür, tekerlek = yakınlaştır. Sağ: seçili derinlikte üstten kesit (Proton kürede düz harita). <span id="y4note"></span></p>
</div>`;
  document.body.appendChild(ui);
  const pb=q('#y4pal');ALLP.forEach((p,i)=>{const b=document.createElement('button');b.type='button';b.className='y4d-g';b.id='y4p'+i;
    b.innerHTML=p.n+'<i style="background:linear-gradient(90deg,'+p.cs.map(c=>c[1]+' '+c[0]*100+'%').join(',')+')"></i>';b.onclick=()=>setPal(p);pb.appendChild(b)});
  q('#y4x').onclick=()=>{stopAnim();ui.hidden=true;document.body.style.overflow=''};
  ['dep','walk','spin'].forEach(m=>q('#y4m-'+m).onclick=()=>{mode=m;['dep','walk','spin'].forEach(x=>q('#y4m-'+x).setAttribute('aria-pressed',x===m));if(timer){stopAnim();startAnim()}});
  q('#y4play').onclick=()=>timer?stopAnim():startAnim();
  q('#y4dep').oninput=()=>{stopAnim();reveal={kind:'dep',k:+q('#y4dep').value};draw()};
  q('#y4thr').oninput=()=>{q('#y4thrv').textContent=q('#y4thr').value;draw()};
  q('#y4raw').onclick=()=>setView('raw');q('#y4nice').onclick=()=>setView('nice');
  for(const id of ['smo','con']){q('#y4'+id).oninput=()=>q('#y4'+id+'v').textContent=q('#y4'+id).value;q('#y4'+id).onchange=()=>{applyView();draw()}}
  q('#y4glow').onchange=draw;
  wireLayers();wireGr4();q('#y4gd').onchange=folderPick;q('#y4gf').onchange=()=>{FOLDER=[];if(q('#y4gf').files.length)runGpr()};ui.querySelectorAll('.y4d-home button').forEach(b=>b.onclick=()=>q('#'+b.dataset.k).click());q('#y4n-v').onclick=()=>q('#y4c3').scrollIntoView({behavior:'smooth',block:'start'});q('#y4n-a').onclick=()=>{const a=q('#y4anom');(a.hidden?q('#y4c2'):a).scrollIntoView({behavior:'smooth',block:'start'})};q('#y4n-s').onclick=()=>ui.querySelector('.y4d-w>.y4d-pn').scrollIntoView({behavior:'smooth',block:'start'});q('#y4ref').onclick=()=>{REFMODE=!REFMODE;q('#y4ref').setAttribute('aria-pressed',REFMODE);msg(REFMODE?'Sağdaki haritada temiz (boş) bir yere dokun: o nokta referans olur.':'')};
  q('#y4refx').onclick=()=>{if(!C)return;REFMODE=false;q('#y4ref').setAttribute('aria-pressed','false');if(C.gr4)C.gref=null;if(C.sphere){C.ref=null;sphereCalc(C);applyView()}draw();msg('Referans kaldırıldı.')};
  q('#y4sky').onchange=()=>{if(C&&C.sphere){C.sky=q('#y4sky').checked;sphereCalc(C);applyView();q('#y4i').textContent=C.info;draw()}};q('#y4cmp').onchange=draw;
  q('#y4rr').onclick=runGr4;q('#y4surf').onchange=()=>setSurf(q('#y4surf').value);ui.querySelectorAll('[id^=F-]').forEach(el=>el.addEventListener('change',()=>{q('#y4surf').value='elle'}));{const s=load('y4d_surf');if(s&&SURF[s]){q('#y4surf').value=s;setSurf(s)}else setSurf('duz')}q('#y4soil').onchange=()=>{const v=q('#y4soil').value;if(v&&v!=='auto')q('#y4v').value=v;q('#y4v').disabled=!!v};q('#y4v').disabled=true;q('#y4zm').onchange=()=>{q('#y4z').disabled=q('#y4zm').value==='auto';if(q('#y4zm').value==='auto')q('#y4z').value=''};q('#y4rf').addEventListener('change',runGr4);q('#y4pf').addEventListener('change',runPro);q('#y4gr').onclick=runGpr;q('#y4pr').onclick=runPro;
  const c3=q('#y4c3');let drag=null;const pts=new Map();
  c3.addEventListener('pointerdown',e=>{c3.setPointerCapture(e.pointerId);pts.set(e.pointerId,[e.clientX,e.clientY]);drag=[e.clientX,e.clientY]});
  c3.addEventListener('pointermove',e=>{if(!pts.has(e.pointerId))return;const prev=pts.get(e.pointerId);pts.set(e.pointerId,[e.clientX,e.clientY]);
    if(pts.size===2){const [a,b]=[...pts.values()];const d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(c3._pd)zoom=Math.max(.4,Math.min(4,zoom*d/c3._pd));c3._pd=d}
    else{yaw+=(e.clientX-prev[0])*0.01;pitch=Math.max(-1.45,Math.min(1.45,pitch+(e.clientY-prev[1])*0.01))}draw()});
  const up=e=>{pts.delete(e.pointerId);c3._pd=0};c3.addEventListener('pointerup',up);c3.addEventListener('pointercancel',up);
  const c2=q('#y4c2'),p2=new Map();let last2=0;
  const k2=()=>Math.min(2,window.devicePixelRatio||1);
  const zoomAt=(f,cx,cy)=>{const ns=Math.max(1,Math.min(8,Z2.s*f)),r=ns/Z2.s;Z2.x=cx-(cx-Z2.x)*r;Z2.y=cy-(cy-Z2.y)*r;Z2.s=ns;if(Z2.s===1){Z2.x=0;Z2.y=0}draw()};
  c2.addEventListener('pointerdown',e=>{if(REFMODE&&C&&(C.gr4||C.sphere)){const d=k2(),w2=c2.width,h2=c2.height,L=46*d,B=34*d,R=10*d,T=10*d;
      const px=(e.offsetX*d-Z2.x)/Z2.s,py=(e.offsetY*d-Z2.y)/Z2.s,fx=(px-L)/(w2-L-R),fy=(h2-B-py)/(h2-T-B);
      if(fx>=0&&fx<=1&&fy>=0&&fy<=1){if(C.gr4){const gr=C.raw2.length,gc=C.raw2[0].length,cc=Math.min(gc-1,Math.floor(fx*gc)),rr=Math.min(gr-1,Math.floor(fy*gr));C.gref=C.raw2[rr][cc];msg('Referans: '+String.fromCharCode(65+cc)+(rr+1)+' = '+C.gref)}
        else{const az=-180+360*fx,el=-90+180*fy;let bi=0,bd=1e9;for(let i=0;i<C.az.length;i++){let da=Math.abs(C.az[i]-az);if(da>180)da=360-da;const dd=da*da+(C.el[i]-el)**2;if(dd<bd){bd=dd;bi=i}}
          const near=[];for(let i=0;i<C.az.length;i++){let da=Math.abs(C.az[i]-C.az[bi]);if(da>180)da=360-da;if(da*da+(C.el[i]-C.el[bi])**2<36)near.push(C.vals[i])}C.ref=median(near);sphereCalc(C);applyView();q('#y4i').textContent=C.info;msg('Referans: azimut '+C.az[bi].toFixed(0)+'°, yükseklik '+C.el[bi].toFixed(0)+'° = '+C.ref.toFixed(1))}
        REFMODE=false;q('#y4ref').setAttribute('aria-pressed','false');draw()}return}c2.setPointerCapture(e.pointerId);p2.set(e.pointerId,[e.offsetX*k2(),e.offsetY*k2()]);const t=Date.now();if(t-last2<300&&p2.size===1){Z2.s=1;Z2.x=0;Z2.y=0;draw()}last2=t});
  c2.addEventListener('pointermove',e=>{if(!p2.has(e.pointerId))return;const prev=p2.get(e.pointerId),cur=[e.offsetX*k2(),e.offsetY*k2()];p2.set(e.pointerId,cur);
    if(p2.size===2){const [a,b]=[...p2.values()];const dd=Math.hypot(a[0]-b[0],a[1]-b[1]);if(c2._pd)zoomAt(dd/c2._pd,(a[0]+b[0])/2,(a[1]+b[1])/2);c2._pd=dd}
    else if(Z2.s>1){Z2.x+=cur[0]-prev[0];Z2.y+=cur[1]-prev[1];draw()}});
  const up2=e=>{p2.delete(e.pointerId);c2._pd=0};c2.addEventListener('pointerup',up2);c2.addEventListener('pointercancel',up2);
  c2.addEventListener('wheel',e=>{e.preventDefault();zoomAt(e.deltaY<0?1.15:0.87,e.offsetX*k2(),e.offsetY*k2())},{passive:false});
  let last3=0;c3.addEventListener('pointerdown',()=>{const t=Date.now();if(t-last3<300){zoom=1.35;yaw=-0.75;pitch=0.45;draw()}last3=t});
  c3.addEventListener('wheel',e=>{e.preventDefault();zoom=Math.max(.4,Math.min(4,zoom*(e.deltaY<0?1.1:0.9)));draw()},{passive:false});
  window.addEventListener('resize',()=>{if(!ui.hidden)draw()});
  const sp=load('y4d_pal');const f=ALLP.find(p=>p.n===sp);if(f)P=f;
}
function setPal(p){P=p;LUT=lut(LY.rev?p.cs.map(c=>[1-c[0],c[1]]).reverse():p.cs);store('y4d_pal',p.n);const s=ui.style;s.setProperty('--yb',p.bg);s.setProperty('--yp',p.panel);s.setProperty('--yl',p.line);s.setProperty('--ym',p.muted);s.setProperty('--ya',p.accent);
  ALLP.forEach((x,i)=>q('#y4p'+i).setAttribute('aria-pressed',x===p));draw()}
function setView(v){VIEW=v;q('#y4raw').setAttribute('aria-pressed',v==='raw');q('#y4nice').setAttribute('aria-pressed',v==='nice');applyView();draw()}
function applyView(){if(!C||C.gr4)return;C.ver=(C.ver||0)+1;setTimeout(gprTargets,0);const nice=PRO&&VIEW==='nice',sg=+q('#y4smo').value,g=+q('#y4con').value;
  if(C.sphere){if(!C.qRaw){C.qRaw=C.q;C.mapRaw=C.map}if(nice)niceSphere(C,sg,g);else{C.q=C.qRaw;C.map=C.mapRaw}}
  else{if(!C.raw)C.raw=C.data.slice();C.data=nice?niceCube(C,sg,g):C.raw.slice()}}
function msg(t,e){const m=q('#y4msg');m.textContent=t;m.className='y4d-m'+(e?' e':'')}
function setCube(c){stopAnim();C=c;REFMODE=false;Z2.s=1;Z2.x=0;Z2.y=0;if(window.innerWidth<=900)setTimeout(()=>q('#y4c3').scrollIntoView({behavior:'smooth',block:'start'}),60);q('#y4g4').hidden=!C.gr4;q('#y4tools').hidden=!(C.gr4||C.sphere);q('#y4skyl').hidden=q('#y4cmpl').hidden=!C.sphere;q('#y4ref').setAttribute('aria-pressed','false');if(C.sphere){C.sky=q('#y4sky').checked;sphereCalc(C)}q('#y4anom').hidden=!C.gr4&&(C.sphere||!C.data);reveal={kind:'none',k:0};q('#y4dep').max=(C.nz||50)-1;q('#y4dep').value=(C.nz||50)-1;q('#y4i').textContent=C.info;applyView();draw()}
let FOLDER=[];
function folderPick(){const all=[...q('#y4gd').files];FOLDER=all.filter(f=>/\.(sgy|segy)$/i.test(f.name));
  if(!FOLDER.length){FOLDER=[];return msg('Bu klasörde .sgy dosyası yok.',1)}
  const dir=(all[0].webkitRelativePath||'').split('/').slice(0,-1).join(' ')||'';const nm=(dir+' '+FOLDER.map(f=>f.name).join(' ')).toUpperCase();const notes=[];
  const L=nm.match(/(\d+(?:[.,]\d+)?)\s*(?:M|METRE|METR)(?![A-ZÇĞİÖŞÜ])/);if(L){q('#y4len').value=L[1].replace(',','.');notes.push('hat '+q('#y4len').value+' m')}
  const A=nm.match(/(\d+(?:[.,]\d+)?)\s*(?:CM)\s*(?:ARA|ARALIK)?/);if(A){q('#y4sp').value=(+A[1].replace(',','.')/100).toString();notes.push('aralık '+q('#y4sp').value+' m')}
  if(/ZIG/.test(nm)){q('#y4pat').value='zig';notes.push('zigzag')}else if(/PARAL/.test(nm)){q('#y4pat').value='par';notes.push('paralel')}
  if(/SA[GĞ]\s*(ALT|ÜST|UST|DAN|TAN)|RIGHT/.test(nm)){q('#y4st').value='right';notes.push('sağdan')}
  const H=nm.match(/(\d+)\s*HAT/);notes.unshift(FOLDER.length+' hat'+(H&&+H[1]!==FOLDER.length?' (adda '+H[1]+' yazıyor!)':''));
  msg('Klasör: '+(dir||'?')+' → '+notes.join(', ')+(L?'':'. Uzunluk adda yok, elle gir.')+' Kontrol et, sonra GPR → 4D.')}
const natural=(a,b)=>a.name.localeCompare(b.name,undefined,{numeric:true});
async function runGpr(){const pick=(FOLDER.length?FOLDER:[...q('#y4gf').files]);const fs=pick.filter(f=>/\.(sgy|segy)$/i.test(f.name)).sort(natural);if(pick.length&&!fs.length)return msg('Seçilen dosyalar .sgy değil ('+pick.map(f=>f.name).join(', ')+').',1);if(!fs.length)return msg('Önce .sgy dosyalarını seç.',1);msg('İşleniyor…');await new Promise(r=>setTimeout(r,30));
  try{const L=[];for(const f of fs)L.push(parseSgy(await f.arrayBuffer(),f.name));let vnote='';
    if(q('#y4soil').value==='auto'){msg('Hiperboller aranıyor (hız)…');await new Promise(r=>setTimeout(r,30));const r=velFromLines(L,+q('#y4len').value||5,q('#y4lm').value==='var');
      if(r.v&&r.conf!=='düşük'){q('#y4v').value=r.v.toFixed(3);vnote=' · '+r.txt}else{q('#y4v').value='0.09';vnote=' · '+r.txt+' → güvenilir değil, nemli toprak (0,09) kullanıldı; zemini elle seçmen daha doğru.'}}
    setCube(buildGprCube(L,{pat:q('#y4pat').value,start:q('#y4st').value,len:+q('#y4len').value||5,sp:+q('#y4sp').value||0.4,v:+q('#y4v').value||0.09,zmax:q('#y4zm').value==='auto'?Infinity:(+q('#y4z').value||Infinity),vary:q('#y4lm').value==='var',F:readF()}));
    C.sp=+q('#y4sp').value||0.4;C.start=q('#y4st').value;gprTargets();
    if(q('#y4zm').value==='auto')q('#y4z').value=C.zmax.toFixed(2);
    msg((vnote?vnote.slice(3)+'\n':'')+'Hazır: '+L.length+' hat ('+fs.map(f=>f.name).join(', ')+')')}catch(e){msg('Hata: '+e.message,1)}}
async function runPro(){const f=q('#y4pf').files[0];if(!f)return msg('Önce Proton dosyasını seç.',1);msg('İşleniyor…');await new Promise(r=>setTimeout(r,30));
  try{setCube(buildProtonCube(await f.text(),{abs:q('#y4abs').value,res:28}));msg('Hazır: '+f.name)}catch(e){msg('Hata: '+e.message,1)}}
async function runGr4(){const f=q('#y4rf').files[0];if(!f)return msg('Önce GR-4 dosyasını seç.',1);
  try{setCube(parseGr4(await f.text(),f.name,{sp:q('#y4rsp').value,col:q('#y4rcol').value}));msg('Hazır: '+f.name)}catch(e){msg('Hata: '+e.message,1)}}
function wireGr4(){for(const k of Object.keys(G4)){const el=q('#G-'+k);if(!el)continue;const ev=el.type==='range'?'input':'change';
  el.addEventListener(ev,()=>{G4[k]=el.type==='checkbox'?el.checked:(k==='sign'?el.value:+el.value);const vv=q('#G-'+k+'v');if(vv)vv.textContent=el.value;draw()})}}
function gprTargets(){if(!C||C.gr4||C.sphere||!C.data)return;const {nx,ny,nz,xmax,ymax,zmax}=C,data=C.raw||C.data,el=q('#y4anom');
  const v=(i,j,k)=>data[((i*ny)+j)*nz+k];const k0=Math.max(2,Math.round(nz*0.15/zmax),Math.round(nz*((+q('#F-mute').value||0)/100+0.1)/zmax));
  // her vokselin 3x3x3 ortalaması (tek nokta parazitini ve doygunluk eşitliklerini ayırır)
  const S=new Float32Array(nx*ny*nz);
  for(let i=0;i<nx;i++)for(let j=0;j<ny;j++)for(let k=0;k<nz;k++){let s=0,c=0;for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)for(let d=-1;d<=1;d++){const ii=i+a,jj=j+b,kk=k+d;if(ii<0||jj<0||kk<0||ii>=nx||jj>=ny||kk>=nz)continue;s+=v(ii,jj,kk);c++}S[((i*ny)+j)*nz+k]=s/c}
  const sv=(i,j,k)=>S[((i*ny)+j)*nz+k];const all=[];
  for(let i=0;i<nx;i++)for(let j=0;j<ny;j++)for(let k=k0+1;k<nz-1;k++){const x=sv(i,j,k);if(x>=45&&x>=sv(i,j,k-1)&&x>=sv(i,j,k+1))all.push([x,i,j,k])} // derinlikte de tepe olmalı (yüzey dalgasının kuyruğu sayılmaz)
  all.sort((a,b)=>b[0]-a[0]);const keep=[],skipped=[];
  for(const [x,i,j,k] of all){if(skipped.some(t=>Math.abs(t[0]-i)<=2&&Math.abs(t[1]-j)<=4))continue;if(keep.some(t=>Math.abs(t.i-i)<=2&&Math.abs(t.j-j)<=4))continue; // aynı sütun = aynı hedef (metal altı çınlama)
    let top=k;while(top>k0&&sv(i,j,top-1)>=0.6*x)top--;if(top<=k0+1){skipped.push([i,j]);continue} // yüzeyden kesintisiz inen şerit = zıplama/çınlama, hedef değil
    keep.push({i,j,k:top,kp:k,x:Math.round(x)});if(keep.length>=12)break}
  C.targets=keep;
  el.hidden=false;el.innerHTML='<div><b>Hedefler ('+keep.length+')</b> — ham veriden (yumuşatmasız), en güçlüden zayıfa. Derinlik = hedefin üst yüzü (altındaki çınlama sayılmaz); zaman × v ÷ 2, v = '+q('#y4v').value+' m/ns. Zemin hızı yanlışsa derinlik de kayar. Kazmadan önce aynı yeri birkaç hatta kontrol et.'+(skipped.length?' Yüzeyden aşağı kesintisiz inen '+skipped.length+' şerit (cihaz zıplaması/çınlama) hedef sayılmadı.':'')+'<br>'+
    (keep.length?keep.map((t,n)=>{const z=t.k/(nz-1)*zmax,h=nx>1?(t.i/2+1):1,hs=Number.isInteger(h)?h+'. hat':Math.floor(h)+'–'+Math.ceil(h)+'. hat arası';
      return `${n+1}. <b>${hs}</b> · başlangıçtan ${(t.j/(ny-1)*ymax).toFixed(2)} m · derinlik <b>${z.toFixed(2)} m (${Math.round(z*100)} cm)</b> · güç ${t.x}${t.x<60?' (zayıf)':''}<br>&nbsp;&nbsp;&nbsp;↳ kazı: 1. hattın başından <b>${(t.j/(ny-1)*ymax).toFixed(2)} m ileri, ${((h-1)*(C.sp||0.4)).toFixed(2)} m ${C.start==='right'?'sola':'sağa'}</b>, ${Math.round(z*100)} cm kaz`}).join('<br>'):'Belirgin hedef yok.')+'</div>'}
const SURF={duz:{align:'direct',gap:0,mute:0,ring:1,lat:1,badtr:true,vstripe:false},cim:{align:'direct',gap:0,mute:0,ring:1,lat:3,badtr:true,vstripe:true},
  hali:{align:'ground',gap:5,mute:3,ring:2,lat:1,badtr:true,vstripe:true},tahta:{align:'ground',gap:10,mute:8,ring:3,lat:3,badtr:true,vstripe:true},
  beton:{align:'direct',gap:0,mute:5,ring:2,lat:1,badtr:true,vstripe:false},tas:{align:'ground',gap:15,mute:0,ring:1,lat:5,badtr:true,vstripe:true},
  hava:{align:'ground',gap:30,mute:0,ring:2,lat:3,badtr:true,vstripe:true}};
function setSurf(k){const p=SURF[k];if(!p)return;for(const f of Object.keys(p)){const el=q('#F-'+f);if(el.type==='checkbox')el.checked=p[f];else el.value=p[f]}store('y4d_surf',k)}
function readF(){return {align:q('#F-align').value,gap:+q('#F-gap').value||0,mute:+q('#F-mute').value||0,ring:+q('#F-ring').value||0,lat:+q('#F-lat').value||1,badtr:q('#F-badtr').checked,vstripe:q('#F-vstripe').checked}}
function stopAnim(){clearInterval(timer);timer=null;if(ui)q('#y4play').textContent='▶ 4D BAŞLAT'}
function startAnim(){if(!C)return;q('#y4play').textContent='■ DURDUR';step=0;const nz=C.nz||50,ny=C.ny||60;
  timer=setInterval(()=>{if(mode==='walk'){reveal={kind:'walk',k:Math.min(step%(ny+8),ny-1)}}
    else{const k=Math.min(step%(nz+6),nz-1);q('#y4dep').value=k;reveal={kind:'dep',k}}
    if(mode==='spin')yaw+=0.05;step++;draw()},mode==='spin'?110:170)}

/* ---------- çizim (kütüphanesiz, internetsiz) ---------- */
const Z2={s:1,x:0,y:0};let REFMODE=false;
function fit(cv){const r=cv.getBoundingClientRect(),d=Math.min(2,window.devicePixelRatio||1);const w=Math.max(200,r.width*d|0),h=Math.max(200,r.height*d|0);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
  if(cv.id==='y4c2'){const g=cv.getContext('2d');g.setTransform(1,0,0,1,0,0);g.fillStyle=P.panel;g.fillRect(0,0,w,h);g.setTransform(Z2.s,0,0,Z2.s,Z2.x,Z2.y)}
  return [w,h,d]}
function proj(x,y,z,w,h){const cy=Math.cos(yaw),sy=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch);
  const X=x*cy-y*sy,Y0=x*sy+y*cy; // yaw (z ekseni), pitch (x ekseni)
  const yy=Y0*sp+z*cp, dd=Y0*cp-z*sp; const s=Math.min(w,h)*0.36*zoom, f=3.2/(3.2+dd);
  return [w/2+X*s*f, h/2-yy*s*f+h*0.04, dd, f]}
function rgba(v,a){const c=LUT[Math.max(0,Math.min(99,v|0))];return 'rgba('+c[0]+','+c[1]+','+c[2]+','+a+')'}
function draw(){if(!ui||ui.hidden)return;const c3=q('#y4c3'),c2=q('#y4c2');const [w,h,d]=fit(c3);const g=c3.getContext('2d');
  g.fillStyle=P.panel;g.fillRect(0,0,w,h);
  if(!C){g.fillStyle=P.muted;g.font=(16*d)+'px Segoe UI';g.textAlign='center';g.fillText('GPR ya da Proton dosyası seç',w/2,h/2);clear2(c2);return}
  if(C.gr4)return drawGr4(g,w,h,d,c2);
  if(C.sphere)return drawSphere(g,w,h,d,c2);
  if(PRO)return drawPro(g,w,h,d,c2);
  const {nx,ny,nz,xmax,ymax,zmax,data}=C,thr=+q('#y4thr').value,glow=PRO&&VIEW==='nice'&&q('#y4glow').checked;
  const M=Math.max(xmax||0.4,ymax,zmax),sx=(xmax||0.4)/M,sy=ymax/M,sz=zmax/M;
  const W=(i,j,k)=>[(nx>1?i/(nx-1):0.5)*2*sx-sx,j/(ny-1)*2*sy-sy,sz-k/(nz-1)*2*sz];
  // kutu
  g.strokeStyle=P.line;g.lineWidth=1*d;const cn=[];for(const a of [0,1])for(const b of [0,1])for(const c of [0,1])cn.push(proj(a?sx:-sx,b?sy:-sy,c?sz:-sz,w,h));
  for(const [a,b] of [[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]]){g.beginPath();g.moveTo(cn[a][0],cn[a][1]);g.lineTo(cn[b][0],cn[b][1]);g.stroke()}
  g.fillStyle=P.muted;g.font=(12*d)+'px Segoe UI';
  const lab=(t,x,y,z)=>{const p=proj(x,y,z,w,h);g.fillText(t,p[0],p[1])};
  lab('başlangıç',0,-sy*1.12,sz);lab('son ('+ymax.toFixed(1)+' m)',0,sy*1.12,sz);lab('0 m',sx*1.1,-sy,sz);lab(zmax.toFixed(1)+' m',sx*1.1,-sy,-sz);lab(C.xl?'genişlik':'',0,-sy*1.25,sz);
  // katman
  const kd=reveal.kind==='dep'?reveal.k:+q('#y4dep').value;
  if(reveal.kind!=='walk'){const zl=sz-kd/(nz-1)*2*sz;g.globalAlpha=.55;
    for(let i=0;i<nx-1||i===0&&nx===1;i++)for(let j=0;j<ny-1;j++){const v=data[((i*ny)+j)*nz+kd];const a=W(i,j,kd),b=W(Math.min(nx-1,i+1),j,kd),c=W(Math.min(nx-1,i+1),j+1,kd),e=W(i,j+1,kd);
      const P1=proj(a[0],a[1],zl,w,h),P2=proj(b[0],b[1],zl,w,h),P3=proj(c[0],c[1],zl,w,h),P4=proj(e[0],e[1],zl,w,h);
      g.fillStyle=rgba(v,1);g.beginPath();g.moveTo(P1[0],P1[1]);g.lineTo(P2[0],P2[1]);g.lineTo(P3[0],P3[1]);g.lineTo(P4[0],P4[1]);g.closePath();g.fill();if(nx===1)break}
    g.globalAlpha=1}
  // vokseller
  const L=[];for(let i=0;i<nx;i++)for(let j=0;j<ny;j++)for(let k=0;k<nz;k++){const v=data[((i*ny)+j)*nz+k];if(v<thr)continue;
    if(reveal.kind==='dep'&&k>reveal.k)continue;if(reveal.kind==='walk'&&j>reveal.k)continue;const p=W(i,j,k),pp=proj(p[0],p[1],p[2],w,h);L.push([pp[2],pp[0],pp[1],pp[3],v])}
  L.sort((a,b)=>b[0]-a[0]);const base=Math.min(w,h)*0.36*zoom*2*sy/ny*0.9;
  if(glow){g.globalCompositeOperation='lighter';for(const p of L){if(p[4]<thr+15)continue;const r=base*p[3]*2.6;const gr=g.createRadialGradient(p[1],p[2],0,p[1],p[2],r);gr.addColorStop(0,rgba(p[4],.35));gr.addColorStop(1,rgba(p[4],0));g.fillStyle=gr;g.fillRect(p[1]-r,p[2]-r,2*r,2*r)}g.globalCompositeOperation='source-over'}
  for(const p of L){const r=Math.max(1.2*d,base*p[3]*(0.6+p[4]/160));g.fillStyle=rgba(p[4],glow?.95:.85);g.beginPath();g.arc(p[1],p[2],r,0,6.283);g.fill()}
  if(C.mark){const m=C.mark,pp=proj((nx>1?m[0]/xmax:0.5)*2*sx-sx,m[1]/ymax*2*sy-sy,sz-(-m[2])/zmax*2*sz,w,h);g.strokeStyle='#fff';g.lineWidth=2*d;g.beginPath();g.arc(pp[0],pp[1],7*d,0,6.283);g.stroke()}
  q('#y4depv').textContent=reveal.kind==='walk'?'mesafe '+(reveal.k/(ny-1)*ymax).toFixed(1)+' m':(kd/(nz-1)*zmax).toFixed(2)+' m';
  q('#y4note').textContent=VIEW==='nice'&&PRO?'Güzel görünüm yumuşatılmıştır; kazmadan önce Ham ile kontrol et.':'';
  // kesit
  const [w2,h2]=fit(c2),g2=c2.getContext('2d');g2.fillStyle=P.panel;g2.fillRect(0,0,w2,h2);
  const im=new ImageData(nx,ny);for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const v=data[((i*ny)+j)*nz+kd],c=LUT[v],o=((ny-1-j)*nx+i)*4;im.data[o]=c[0];im.data[o+1]=c[1];im.data[o+2]=c[2];im.data[o+3]=255}
  heat(g2,w2,h2,d,im,'genişlik (1. hat → son hat)','başlangıçtan mesafe, m',[0,ymax])}
function heat(g2,w2,h2,d,im,xl,yl,yr){const t=document.createElement('canvas');t.width=im.width;t.height=im.height;t.getContext('2d').putImageData(im,0,0);
  const L=46*d,B=34*d,R=10*d,T=10*d;g2.imageSmoothingEnabled=true;g2.imageSmoothingQuality='high';g2.drawImage(t,L,T,w2-L-R,h2-T-B);
  g2.fillStyle=P.muted;g2.font=(12*d)+'px Segoe UI';g2.textAlign='center';g2.fillText(xl,(L+w2-R)/2,h2-10*d);
  g2.save();g2.translate(14*d,(T+h2-B)/2);g2.rotate(-Math.PI/2);g2.fillText(yl,0,0);g2.restore();
  g2.textAlign='right';for(let s=0;s<=4;s++){const v=yr[0]+(yr[1]-yr[0])*s/4;g2.fillText(v.toFixed(yr[1]>20?0:1),L-4*d,h2-B-(h2-B-T)*s/4+4*d)}}
function clear2(c2){const [w,h]=fit(c2),g=c2.getContext('2d');g.fillStyle=P.panel;g.fillRect(0,0,w,h)}
function drawSphere(g,w,h,d,c2){const thr=+q('#y4thr').value,glow=PRO&&VIEW==='nice'&&q('#y4glow').checked;
  let I=C.q;if(reveal.kind==='dep'){const lim=1-2*reveal.k/49;I=C.q.map((v,i)=>C.z[i]>=lim?v:0)}else if(reveal.kind==='walk'){const lim=-180+360*reveal.k/59;I=C.q.map((v,i)=>C.az[i]<=lim?v:0)}
  const L=[];const ax={x:C.x,y:C.y,z:C.z};for(let i=0;i<I.length;i++){if(PRO&&LY.clip){const f=(ax[LY.clipAx][i]+1)/2;if(LY.clipFlip?f<LY.clipP:f>LY.clipP)continue}const p=proj(C.x[i],C.y[i],C.z[i],w,h);L.push([p[2],p[0],p[1],p[3],I[i],C.el[i]])}L.sort((a,b)=>b[0]-a[0]);
  const base=Math.min(w,h)*0.36*zoom*0.03;
  for(const p of L){const front=p[0]<0.2,sky=C.sky&&p[5]>0;const r=base*p[3]*(p[4]>=thr&&!sky?1.5:1);g.fillStyle=sky?'rgba(120,130,150,'+(front?.35:.12)+')':rgba(p[4],front?.95:.25);g.fillRect(p[1]-r/2,p[2]-r/2,r,r)}
  if(glow){g.globalCompositeOperation='lighter';for(const p of L){if(p[4]<thr+20||p[0]>0.2||(C.sky&&p[5]>0))continue;const r=base*p[3]*3;const gr=g.createRadialGradient(p[1],p[2],0,p[1],p[2],r);gr.addColorStop(0,rgba(p[4],.18));gr.addColorStop(1,rgba(p[4],0));g.fillStyle=gr;g.fillRect(p[1]-r,p[2]-r,2*r,2*r)}g.globalCompositeOperation='source-over'}
  g.strokeStyle=P.muted;g.fillStyle=P.muted;g.lineWidth=1.5*d;g.font=(13*d)+'px Segoe UI';
  for(const [t,a] of [['X',[1.35,0,0]],['Y',[0,1.35,0]],['Z ↑',[0,0,1.35]]]){const o=proj(0,0,0,w,h),p=proj(a[0],a[1],a[2],w,h);g.beginPath();g.moveTo(o[0],o[1]);g.lineTo(p[0],p[1]);g.stroke();g.fillText(t,p[0]+4,p[1])}
  q('#y4depv').textContent=reveal.kind==='walk'?'azimut '+(-180+360*reveal.k/59).toFixed(0)+'°':reveal.kind==='dep'?'yükseklik '+(90-180*reveal.k/49).toFixed(0)+'°':'tümü';
  const [w2,h2]=fit(c2),g2=c2.getContext('2d');g2.fillStyle=P.panel;g2.fillRect(0,0,w2,h2);
  const im=new ImageData(90,45);for(let e=0;e<45;e++)for(let a=0;a<90;a++){const c=LUT[C.map[e][a]|0],o=((44-e)*90+a)*4;im.data[o]=c[0];im.data[o+1]=c[1];im.data[o+2]=c[2];im.data[o+3]=255}
  heat(g2,w2,h2,d,im,'azimut −180° … +180° (X ekseninden)','yükseklik °',[-90,90]);
  if(PRO&&LY.con)conOn2d(g2,w2,h2,d,C.map,90,45,true);if(PRO&&LY.bar)colorbar(g,w,h,d);
  {const L2=46*d,B2=34*d,R2=10*d,T2=10*d,pw=w2-L2-R2,ph=h2-T2-B2;
   if(C.sky){g2.fillStyle='rgba(10,12,18,.82)';g2.fillRect(L2,T2,pw,ph/2);g2.fillStyle='#cfd6e4';g2.font=(12*d)+'px Segoe UI';g2.fillText('gökyüzü (gizli)',L2+8*d,T2+16*d)}
   const px=L2+(C.peak.az+180)/360*pw,py=h2-B2-(C.peak.el+90)/180*ph;g2.strokeStyle='#fff';g2.lineWidth=2.5*d;g2.beginPath();g2.arc(px,py,9*d,0,6.283);g2.stroke();g2.beginPath();g2.moveTo(px-14*d,py);g2.lineTo(px+14*d,py);g2.moveTo(px,py-14*d);g2.lineTo(px,py+14*d);g2.stroke()}
  if(q('#y4cmp').checked){const R=Math.min(w,h)*0.11,cx=R+18*d,cy=R+18*d;g.fillStyle='rgba(0,0,0,.45)';g.beginPath();g.arc(cx,cy,R+8*d,0,6.283);g.fill();
   g.strokeStyle=P.muted;g.lineWidth=1.5*d;g.beginPath();g.arc(cx,cy,R,0,6.283);g.stroke();g.beginPath();g.arc(cx,cy,R*0.5,0,6.283);g.stroke();
   g.fillStyle=P.muted;g.font=(11*d)+'px Segoe UI';g.textAlign='center';g.fillText('0° (X)',cx,cy-R-2*d);g.fillText('90°',cx+R+2*d+8*d,cy+4*d);g.fillText('180°',cx,cy+R+12*d);g.fillText('-90°',cx-R-12*d,cy+4*d);
   const a=C.peak.az*Math.PI/180,rr=R*Math.min(1,Math.max(0.15,Math.cos(C.peak.el*Math.PI/180)));const ex=cx+Math.sin(a)*rr,ey=cy-Math.cos(a)*rr;
   g.strokeStyle=C.peak.high?'#ff3b30':'#4fb3ff';g.lineWidth=3*d;g.beginPath();g.moveTo(cx,cy);g.lineTo(ex,ey);g.stroke();g.beginPath();g.arc(ex,ey,5*d,0,6.283);g.fillStyle=g.strokeStyle;g.fill();
   g.fillStyle='#fff';g.font='600 '+(12*d)+'px Segoe UI';g.fillText('azimut '+C.peak.az.toFixed(0)+'° · '+(C.peak.el<0?'aşağı '+(-C.peak.el).toFixed(0):'yukarı '+C.peak.el.toFixed(0))+'°',cx,cy+R+28*d);g.textAlign='start'}
}

/* ---------- dışa açılan ---------- */
function open(pro){if(!ui)build();PRO=!!pro;if(!C){q('#y4thr').value=PRO?45:65;q('#y4thrv').textContent=q('#y4thr').value}q('#y4t').textContent=PRO?'4D Pro':'4D Normal';q('#y4pro').hidden=!PRO;q('#y4lay').hidden=!PRO;ui.hidden=false;document.body.style.overflow='hidden';setPal(P);applyView();draw()}
function addButtons(){const b=document.createElement('div');b.className='y4d-btns';b.innerHTML='<button class="n" type="button">4D Normal</button><button class="p" type="button">4D Pro</button>';
  if(window.Y4D_POS==='orta')b.classList.add('alt');b.children[0].onclick=()=>open(false);b.children[1].onclick=()=>open(true);document.body.appendChild(b);if(!ui)build()}
window.Yeralti4D={open,setCube:c=>{if(!ui)build();setCube(c)}};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',addButtons);else addButtons();

})();
