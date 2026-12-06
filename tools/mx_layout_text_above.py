from PIL import Image
import numpy as np, sys
from scipy import ndimage as ndi
D='/home/claude/line-stickers/mx-festivity/stickers/'
def parts(src,dil,drop=()):
    im=Image.open(src).convert('RGB');base=np.array(im);a=base.astype(int)
    bg=(a[...,0]>200)&(a[...,1]<90)&(a[...,2]>200);bgc=tuple(int(v) for v in np.median(a[bg],axis=0))
    m=~bg;m[:12]=0;m[-12:]=0;m[:,:12]=0;m[:,-12:]=0
    lab,n=ndi.label(ndi.binary_dilation(m,iterations=dil) if dil else m)
    gold=(a[...,0]>220)&(a[...,1]>150)&(a[...,2]<90)&m
    best=max(range(1,n+1),key=lambda i:(gold&(lab==i)).sum())
    tm=(lab==best)&m
    rm=m&~tm
    for i in drop: rm&=~(lab==i)
    def sp(mask):
        ys,xs=np.where(mask);x0=xs.min();x1=xs.max()+1;y0=ys.min();y1=ys.max()+1
        s=Image.fromarray(base[y0:y1,x0:x1]).convert('RGBA');s.putalpha(Image.fromarray((mask[y0:y1,x0:x1]*255).astype(np.uint8)));return s
    return sp(tm),sp(rm),bgc,im.size
def build(src,dst,dil,drop,tsc,ov,align):
    T,R,bgc,(w,h)=parts(src,dil,drop)
    T=T.resize((int(T.size[0]*tsc),int(T.size[1]*tsc)),Image.NEAREST)
    th=T.size[1];ov=int(th*ov)
    H=th-ov+R.size[1];W=max(R.size[0],T.size[0])
    sc=min(w*0.94/W,h*0.94/H)
    T=T.resize((int(T.size[0]*sc),int(T.size[1]*sc)),Image.NEAREST);R=R.resize((int(R.size[0]*sc),int(R.size[1]*sc)),Image.NEAREST)
    th=T.size[1];ov=int(ov*sc);Hs=th-ov+R.size[1];Ws=max(R.size[0],T.size[0])
    x=(w-Ws)//2;y=(h-Hs)//2
    o=Image.new('RGB',(w,h),bgc)
    rx=x+(Ws-R.size[0])//2
    o.paste(R,(rx,y+th-ov),R)
    tx=x+Ws-T.size[0] if align=='right' else x+(Ws-T.size[0])//2
    o.paste(T,(tx,y),T);o.save(dst);print(dst,'Mx sprite h',R.size[1],'scale',round(sc,2))
if __name__=='__main__':
    build(D+'batch6-raw/old/32-mx-snowball-textright.png','/home/claude/mxprev/t32.png',3,(2,7,8,3,5,6,10,11,9),0.75,0.55,'right')
    build(D+'batch2-raw/old/10-mx-cheers-textright.png','/home/claude/mxprev/t10.png',0,(),0.78,0.30,'center')
    W=Image.new('RGB',(1220,610),'white');W.paste(Image.open('/home/claude/mxprev/t10.png'),(0,5));W.paste(Image.open('/home/claude/mxprev/t32.png'),(620,5));W.save('/home/claude/mxprev/t-both.png')
