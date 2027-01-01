global.window=global;global.document={createElement:()=>({}),head:{appendChild(){}}};
require("/home/claude/gpr/agac.js");require("/home/claude/gpr/kazi_iz.js");const fs=require("fs");
const J=JSON.parse(fs.readFileSync(process.argv[2]+"/a.json"));const F=J.k.map(k=>({t:k,d:new Uint8Array(fs.readFileSync(process.argv[2]+"/"+k+".raw"))}));
console.time("s");console.log(KAZIIZ.bagla(F,J.w,J.h,J.mp).O.map((o,i)=>J.k[i]+":"+o).join(" "));
const r=KAZIIZ.hesap(F,J.w,J.h,J.mp);console.timeEnd("s");console.log(r.gun.join());r.L.forEach((l,i)=>console.log(i+1,l.tur,(l.x|0)+","+(l.y|0),l.e.toFixed(0)+"x"+l.b.toFixed(0),l.puan.toFixed(1),l.z.join(" ")));
if(process.argv[3]){const [x0,y0]=process.argv[3].split(",").map(Number),R=KAZIIZ.bagla(F,J.w,J.h,J.mp);F.forEach((f,i)=>{if(!R.O[i])return console.log(f.t,"yok");const e=KAZIIZ.puruz(f,R.O[i],J.w,J.h,J.mp).e;let m=0,p=0;for(let y=y0-20;y<=y0+20;y++)for(let x=x0-20;x<=x0+20;x++){const v=e[y*J.w+x];if(v>m){m=v;p=[x,y]}}console.log(f.t,m.toFixed(1),p+"","ayni",R.ay[i])})}
