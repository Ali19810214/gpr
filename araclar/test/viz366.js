// 3D VISUALIZER hesap denemesi: node araclar/test/viz366.js
const fs=require("fs"),path=require("path"),k=path.join(__dirname,"../..");global.window=undefined;
(0,eval)(fs.readFileSync(k+"/dipol.js","utf8"));const V=require(k+"/viz_hesap.js");
let hata=0;const ok=(a,b)=>{console.log(a?"✅":"❌",b);if(!a)hata++;};
const r=(()=>{let s=7;return()=>{s=(s*16807)%2147483647;return s/2147483647-.5}})();
const TB=.3,bz=(X,Y,z)=>(2*z*z-X*X-Y*Y)/Math.pow(X*X+Y*Y+z*z,2.5);
function alan(z,g,a=.3,n=14,cx=2.1,cy=1.8){let s="x,y,z,c\n";for(let y=0;y<n;y++)for(let x=0;x<n;x++){const X=x*a-cx,Y=y*a-cy;s+=`${x},${y},0,${(160+(z?80*z**3/2*(bz(X,Y,z)-bz(X,Y,z+TB)):0)+g*r()).toFixed(2)}\n`}return V.metinOku(s,"t.csv",{dx:a,dy:a})}
const o={toprak:V.TOPRAK[0],yontem:"biz",yuk:0};
for(const z of [.6,1,1.5]){const G=alan(z,1),H=V.hedefler(G,o),h=H[0];ok(h&&Math.hypot(h.X-2.1,h.Y-1.8)<.31&&h.derin&&(Math.abs(h.derin.m-z)<.25*z||(h.derin.a<=z&&h.derin.b>=z)),`gömülü cisim ${z} m → ${h?h.X.toFixed(2)+","+h.Y.toFixed(2)+" "+(h.derin?h.derin.m.toFixed(2)+" "+h.derin.nasil:"yok"):"YOK"} (${H.length} hedef)`)}
let yan=0;for(let i=0;i<40;i++)yan+=V.hedefler(alan(0,8),o).filter(h=>!h.zayif).length;ok(yan<=2,`düz gürültülü 40 alanda uydurma hedef: ${yan}`);
{const G=alan(1,1),b=V.bol(G,3);let m=0;for(let y=0;y<G.h;y++)for(let x=0;x<G.w;x++)m=Math.max(m,Math.abs(b.V[y*3*b.w+x*3]-G.V[y*G.w+x]));ok(m<1e-9,"alt bölme ölçülen noktayı değiştirmez")}
{const G=alan(1,.5),B=V.zigzag(G,{eksen:"y"});const C=V.zigzag(B,{eksen:"y"});ok(C.V.every((v,i)=>v===G.V[i])&&B.V.some((v,i)=>v!==G.V[i]),"zigzag düzeltme gidiş dönüş aynı")}
{const G=alan(1,.5);G.V[3*G.w+12]=420;const S=V.sinyal(G,{e1:20,e2:20});ok(S.duzelen===1&&Math.abs(S.V[3*G.w+12]-160)<6,"tek nokta hatası düzelir, gerçek iz kalır ("+S.duzelen+")")}
{const G=alan(1,.5);G.V[20]=NaN;const B=V.yumusat(G);ok(B.V[20]!==B.V[20],"ölçülmeyen nokta doldurulmaz")}
{const dt=.25,hiz=.1,H=[];for(let h=0;h<7;h++){const T=[];for(let i=0;i<100;i++){const a=new Float32Array(256),x=i*.05,R=Math.hypot(x-2.5,(h-3)*.4,1.2),p=(t,A)=>{for(let k=-12;k<=12;k++){const q=Math.round(t/dt)+k,u=(k*dt)*.3*Math.PI;if(q>=0&&q<256)a[q]+=A*(1-2*u*u)*Math.exp(-u*u)}};p(5,900);p(5+2*R/hiz,120/R);for(let q=0;q<256;q++)a[q]+=6*r();T.push(h%2?a:a)}if(h%2)T.reverse();H.push({traces:T,dt,L:4.95})}
 const C=V.hatlarHacim(H,{aralik:.4,hiz,zigzag:true}),m=V.hacimHarita(C,.3,2.6),G={tur:"gpr",w:C.nx,h:C.ny,dx:C.dx,dy:C.dy,x0:0,y0:0,V:m.V,Zd:m.Z},t=V.hedefler(G,o)[0];ok(t&&Math.abs(t.X-1.2)<.05&&Math.abs(t.Y-2.5)<.2&&Math.abs(t.derin.m-1.2)<.15,"GPR 1,20 m hedef → "+(t?[t.X,t.Y,t.derin.m].map(q=>q.toFixed(2)):"YOK"))}
{const H=[];for(let h=0;h<7;h++){const T=[];for(let i=0;i<100;i++){const a=new Float32Array(256);for(let q=0;q<256;q++)a[q]=(q>15&&q<25?900:0)+12*r();T.push(a)}H.push({traces:T,dt:.25,L:5})}const C=V.hatlarHacim(H,{aralik:.4,hiz:.1}),m=V.hacimHarita(C,.3,2.6);const n=V.hedefler({tur:"gpr",w:C.nx,h:C.ny,dx:C.dx,dy:C.dy,x0:0,y0:0,V:m.V,Zd:m.Z},o).length;ok(n===0,"GPR boş alanda hedef: "+n)}
{let s='"X"\t"Y"\t"Z"\t"Data"\n';for(let y=150;y<210;y+=2)for(let e=-50;e<=-4;e+=2){const a=y*Math.PI/180,b=e*Math.PI/180;s+=[-300*Math.cos(b)*Math.cos(a),300*Math.sin(b),300*Math.cos(b)*Math.sin(a),(Math.abs(y-190)<4&&Math.abs(e+20)<4?900:0)+20*r()].map(q=>q.toFixed(4)).join("\t")+"\n"}const G=V.metinOku(s,"p.dat"),h=V.hedefler(G,o)[0];const yn=(G.ortaYon+h.X+360)%360;ok(G.tur==="proton"&&Math.abs(yn-190)<=5&&Math.abs(h.Y+20)<=5,"Proton küresi: yön "+yn+", eğim "+h.Y)}
{const G=V.metinOku(fs.readFileSync(__dirname+"/ESKI_CEKIM_20CM.csv","utf8"),"eski",{dx:.2,dy:.2});console.log("gerçek dosya",G.w,G.h,G.tur,V.hedefler(G,o).map(h=>[h.X.toFixed(1),h.Y.toFixed(1),h.v,h.derin&&h.derin.m.toFixed(2)].join("/")).join("  "))}
process.exit(hata?1:0);
