import sys,re
js=open(sys.argv[1],encoding='utf-8').read()
for f,pos in ((sys.argv[2],''),(sys.argv[3],'orta')):
    pre="<script>window.Y4D_POS='orta'</script>\n" if pos else ""
    blk="\n<!-- YERALTI 4D (Normal + Pro) BASLA -->\n"+pre+"<script>\n"+js+"\n</script>\n<!-- YERALTI 4D BITIS -->\n"
    s=open(f,encoding='utf-8').read()
    s2,n=re.subn(r"\n<!-- YERALTI 4D \(Normal \+ Pro\) BASLA -->.*?<!-- YERALTI 4D BITIS -->\n",lambda _:blk,s,flags=re.S)
    if n==0:
        i=s.rfind('</body>');s2=s[:i]+blk+s[i:]
    assert s2.count('YERALTI 4D (Normal')==1
    open(f,'w',encoding='utf-8').write(s2);print('guncellendi',f)
