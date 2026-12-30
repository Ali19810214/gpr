import re,subprocess
S='/home/claude/gpr/PI_DEDEKTOR/3_KOD/'
mock=r'''
#include <cstdio>
#include <cmath>
#include <cstdint>
#include <cstdlib>
#include <cstring>
#include <random>
using namespace std;
typedef uint8_t byte;
#define F(x) x
#define HIGH 1
#define LOW 0
#define OUTPUT 1
#define INPUT_PULLUP 2
enum{A0=14,A1,A2,A3,A4,A5};
double T=0; int SENSE=512; double amp=0, SIG=1.5; bool SAGIR=false; bool ses=false; long uzun=0; double sesT=0; 
mt19937 g(7); normal_distribution<double> N(0,1);
unsigned long millis(){return T*1000;} unsigned long micros(){T+=4e-6;return (unsigned long)(T*1e6);}
void delay(int m){ if(ses) sesT+=m/1e3; if(ses&&m>=700)uzun++; T+=m/1e3;} void delayMicroseconds(int u){T+=u*1e-6;}
void pinMode(int,int){} void digitalWrite(int p,int v){ if(p==3) ses=v; }
int digitalRead(int){return 1;} int analogRead(int p){return p==A1?SENSE:(p==A3?460:0);}
void tone(int,int){ses=true;} void noTone(int){ses=false;}
struct E_{uint8_t read(int){return 255;} void update(int,int){} template<class X>void get(int,X&x){x=NAN;} template<class X>void put(int,X){}}EEPROM;
struct S_{void begin(long){} template<class X>void print(X){} template<class X>void print(X,int){} template<class X>void println(X){}}Serial;
uint8_t ADCSRA;
int kir(double v){int i=(int)floor(v);return i<0?0:i>1023?1023:i;}
double hum(){return 3*sin(2*M_PI*50*T);}
'''
mainc=r'''
int main(){
 for(int sg=0;sg<2;sg++){SAGIR=sg;uzun=0;T=0;tabanHazir=false;setup();printf("  acilis %s: %ld uzun bip\n",sg?"SAGIR kart":"saglam kart",uzun);}
 SAGIR=false;
 for(double nz:{1.0,2.5}) for(int se:{512,1023}){SENSE=se;SIG=nz;amp=0;
  double t0=T;int al=0;bool o=false;while(T-t0<20){loop();} t0=T; while(T-t0<1800){loop(); if(ses&&!o)al++; o=ses;}
  printf("  gurultu %.1f SENSE %s: 30 dk bos=%d otme | gecis otme%%:",nz,se>600?"SON":"ORTA",al);
  for(double uv:{10.,20.,40.,80.,160.}){int hit=0;for(int k=0;k<200;k++){double c=T+1.0;bool h=false;while(T<c+1.0){double x=(T-c)/0.35;amp=uv*exp(-x*x);loop();if(ses)h=true;}amp=0;double e=T+1.5;while(T<e)loop();hit+=h;}
   printf(" %guV=%d",uv,hit/2);} printf("\n");}
}'''
for n,f in(('2.0.1','PI_RUBEZH_NANO/PI_RUBEZH_NANO.ino'),('2.2','PI_RUBEZH_NANO_2_2/PI_RUBEZH_NANO_2_2.ino')):
    s=open(S+f).read().replace('#include <EEPROM.h>','')
    a=s.index('static inline uint16_t darbeVeOrnek');b=s.index('uint16_t yavasOku')
    s=s[:a]+r'''
double bos(double t){return SAGIR?622:342-(342-254)*exp(-(t-27)/16.0);}
double kaz(double t){return SAGIR?0:(t<40?0.041:0.0535);}
uint16_t darbeVeOrnek(uint8_t gec){T+=(100+gec+80)*1e-6;double q=SAGIR?0.3:SIG,h=hum();
 double t1=gec+2,t2=t1+40; uint16_t e=kir(bos(t1)-amp*kaz(t1)+q*N(g)+h+.5); sonGec=kir(bos(t2)-amp*kaz(t2)+q*N(g)+h+.5); return e;}
'''+s[b:]
    s=s.replace('while (micros() - t0 < (unsigned long)PERIYOT_US * (i + 1)) {}','T=max(T,t0/1e6+PERIYOT_US*1e-6*(i+1));')
    fn='h'+n.replace('.','')+'.cpp';open(fn,'w').write(mock+'void sesCal(float,unsigned long);void cubuk(float);\n'+s+mainc)
    subprocess.run(['g++','-O2','-fpermissive','-w',fn,'-o',fn[:-4]],check=True);print(n);print(subprocess.run(['./'+fn[:-4]],capture_output=True,text=True).stdout)
