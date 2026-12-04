# Builds img/og.png strictly from the six palette colours read out of site.css :root.
from PIL import Image, ImageDraw, ImageFont
import re, glob
css=open('/tmp/site/css/site.css').read()
P={k:tuple(int(v[i:i+2],16) for i in (1,3,5)) for k,v in re.findall(r'--(coral-\d+):(#[0-9A-Fa-f]{6})',css.split('}')[0])}
W,H=1200,630
im=Image.new('RGB',(W,H),P['coral-900']); d=ImageDraw.Draw(im,'RGBA')
for r in range(430,0,-5):
    d.ellipse([300-r,315-r,300+r,315+r],fill=P['coral-700']+(int(38*(1-r/430)**1.4),))
cx,cy,s=300,315,7.2
Pt=lambda x,y:(cx+(x-32)*s,cy+(y-32)*s)
d.polygon([Pt(32,2),Pt(62,32),Pt(32,62),Pt(2,32)],outline=P['coral-400']+(255,),width=3)
d.line([Pt(32,11),Pt(32,25)],fill=P['coral-100'],width=3)
a=Pt(21,26);b=Pt(43,48);d.pieslice([a[0],a[1]+ (37-37)*s,b[0],b[1]],180,360,fill=P['coral-400'])
d.line([Pt(13,37),Pt(51,37)],fill=P['coral-100'],width=3)
for xa,xb,y,al in [(19,45,42,190),(24,40,46.5,115),(28,36,51,55)]:
    d.line([Pt(xa,y),Pt(xb,y)],fill=P['coral-400']+(al,),width=3)
fp=[p for p in glob.glob('/usr/share/fonts/truetype/**/*.ttf',recursive=True) if 'NotoSerif-Regular' in p or 'GentiumBasic-Regular' in p or 'GenBasR' in p]
sans=[p for p in glob.glob('/usr/share/fonts/truetype/**/*.ttf',recursive=True) if p.endswith('NotoSans-Regular.ttf')]
f1=ImageFont.truetype(fp[0],68); f2=ImageFont.truetype(sans[0],22)
def spaced(x,y,t,f,fill,sp):
    for ch in t:
        d.text((x,y),ch,font=f,fill=fill); x+=d.textlength(ch,font=f)+sp
spaced(560,255,"FIRSTLIGHT",f1,P['coral-100'],14)
spaced(562,350,"DIGITAL CREATIVE STUDIO",f2,P['coral-300'],6)
im.save('/tmp/site/img/og.png',optimize=True); print('og ok',fp[:1])
