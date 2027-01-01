global.window=global;global.document={createElement:()=>({}),head:{appendChild(){}}};
require("/home/claude/gpr/agac.js");require("/home/claude/gpr/kazi_iz.js");const fs=require("fs");
const J=JSON.parse(fs.readFileSync(process.argv[2]+"/a.json"));const F=J.k.map(k=>({t:k,d:new Uint8Array(fs.readFileSync(process.argv[2]+"/"+k+".raw"))}));
console.time("s");console.log(KAZIIZ.bagla(F,J.w,J.h,J.mp).O.map((o,i)=>J.k[i]+":"+o).join(" "));
const r=KAZIIZ.hesap(F,J.w,J.h,J.mp);console.timeEnd("s");console.log(r.gun.join());r.L.forEach((l,i)=>console.log(i+1,l.tur,(l.x|0)+","+(l.y|0),l.e.toFixed(0)+"x"+l.b.toFixed(0),l.puan.toFixed(1),l.z.join(" ")));
