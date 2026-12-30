import subprocess,numpy as np,sys
def run(vneg,amp,topo='nin',rs=0,tag='x',cyc=70,vos=0.5e-3,tau=100e-6):
    T=2.222e-3
    # hedef: bobine seri emk, darbe bitince baslar
    inp = f"Rs x p {max(rs,0.01)}\nRg n c 1k\nCg c 0 10u" if topo=='nin' else "Rp p 0 1\nRg n x 1k"
    net=f"""pi
.model D4148 D(IS=2.52e-9 RS=0.568 N=1.752 CJO=4p TT=20n)
.model DBE D(IS=1e-15 N=1 RS=30)
.model DBV D(IS=1e-12 BV=200 IBV=1m CJO=600p TT=100n)
.model SWM SW(RON=0.5 ROFF=10MEG VT=2.5 VH=0.5)
.model DR D(IS=1e-14 N=0.05)
V12 v12 0 12.3
Vp vp 0 5
Vn vn 0 {vneg}
Vg g 0 PULSE(0 5 100u 0.2u 0.2u 100u {T})
S1 v12 d g 0 SWM
Dm d v12 DBV
L1 d e1 350u
Rl e1 e2 2.8
Bt e2 0 V = -{amp}*V(env)
Cenv env 0 1n
Renv env 0 {tau/1e-9}
Senv env one g 0 SWE
.model SWE SW(RON=10 ROFF=1000MEG VT=2.5 VH=0.5)
Vone one 0 1
Rd d 0 390
R1 d x 1k
D1 x 0 D4148
D2 0 x D4148
{inp}
Rf n out 1MEG
Da p n DBE
Db n p DBE
Ibn n 0 0.5u
Ibp p 0 0.5u
Vos p pp {vos}
* yukseltec: GBW 10MHz, A0=1e5, cikis sinirli (iki raydan 1.5 V)
Gm 0 m pp n 1
Rm m 0 1e5
Cm m 0 {1/(2*np.pi*10e6)}
Dh m hh DR
Dl ll m DR
Vh hh 0 {5-1.5}
Vl ll 0 {vneg+1.5 if vneg+1.5<3 else 3}
Eo o1 0 m 0 1
Ro o1 out 50
Ra out a 10k
Rb a vp 9.7k
Dc1 a vp D4148
Dc2 0 a D4148
.options reltol=1e-4 abstol=1e-12 vntol=1e-7 method=gear
.tran 1u {cyc*T} {(cyc-3)*T} 1u uic
.control
run
linearize v(a) v(out) v(x) v(n)
wrdata {tag}.txt v(a) v(out) v(x) v(n)
.endc
.end
"""
    open(tag+'.cir','w').write(net)
    r=subprocess.run(['ngspice','-b',tag+'.cir'],capture_output=True,text=True)
    try: z=np.loadtxt(tag+'.txt')
    except Exception: print(r.stdout[-800:],r.stderr[-800:]);raise
    t=z[:,0]; t0=(cyc-2)*T+200e-6
    return [ (np.interp(t0+x*1e-6,t,z[:,1]),np.interp(t0+x*1e-6,t,z[:,3])) for x in (14,27,37,52,67,100,150)]
if __name__=='__main__':
    X=(14,27,37,52,67,100,150);print('A0 sayisi (0-1023), darbe bitiminden us:',X)
    for name,kw in [('ESKI -5V TAM',dict(vneg=-5)),('BIZIM KAYIT -0.45V',dict(vneg=-.45)),('9V PIL',dict(vneg=-9)),('9V+22k',dict(vneg=-9,rs=22e3)),('-5V+22k',dict(vneg=-5,rs=22e3))]:
        base=run(amp=0,tag='b',**kw);print('\n',name,'bos A0:',[round(b[0]*204.6) for b in base],'cikis V',[round(b[1],2) for b in base])
        for a in (20e-6,200e-6,2e-3):
            q=run(amp=a,tag='q',**kw);print('  hedef %6.0f uV ->fark'%(a*1e6),[round((b[0]-c[0])*204.6,1) for b,c in zip(base,q)])
