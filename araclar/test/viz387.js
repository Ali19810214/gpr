// s387 mineral testi denemesi: node araclar/test/viz387.js
const fs=require("fs"),path=require("path"),k=path.join(__dirname,"../..");global.window=undefined;
(0,eval)(fs.readFileSync(k+"/dipol.js","utf8"));const A=require(k+"/viz_hesap.js");
let hata=0;const ok=(a,b)=>{console.log(a?"✅":"❌",b);if(!a)hata++;};
let s=7;const r=()=>{s=s*16807%2147483647;return s/2147483647-.5};
const izg=f=>{const w=20,h=20,V=new Float64Array(w*h);for(let y=0;y<h;y++)for(let x=0;x<w;x++)V[y*w+x]=f(x,y);return {w,h,dx:.3,dy:.3,x0:0,y0:0,V,tur:"gr4"};};
const o={yontem:"biz",toprak:A.TOPRAK[0],yuk:0};
const M=A.mineralTest(izg((x,y)=>100+60*Math.exp(-((x-10)**2+(y-10)**2)/6)+(x==4&&y==15?45:0)+r()*2),o,3).L;
ok(M.length===2&&M[0].durum==="yerinde","geniş cisim 3 yumuşatmada yerinde kalır: "+M.map(t=>t.durum));
ok(M[1]&&M[1].durum==="kayboldu","tek noktalık sıçrama kaybolur");
ok(A.mineralTest(izg(()=>100+r()*2),o,3).L.length===0,"düz gürültülü alanda iz yok");
process.exit(hata?1:0);
