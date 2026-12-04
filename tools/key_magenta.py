import sys,numpy as np
from PIL import Image
from scipy import ndimage as ndi
M=np.array([255,0,255.])
def key(path):
    im=Image.open(path).convert('RGB');a=np.asarray(im).astype(float)
    d=np.abs(a[...,0]-255)+a[...,1]+np.abs(a[...,2]-255)
    lab,n=ndi.label(d<110)
    border=set(np.unique(np.concatenate([lab[0],lab[-1],lab[:,0],lab[:,-1]])))-{0}
    bg=np.isin(lab,list(border))
    tight=(d<45)&~bg
    l2,n2=ndi.label(tight);sz=ndi.sum(tight,l2,range(1,n2+1))
    for i,s in enumerate(sz,1):
        if s>=60: bg|=(l2==i)
    alpha=np.where(bg,0.,255.)
    # edge band: within 3px of the removed background
    band=ndi.binary_dilation(bg,iterations=3)&~bg
    # outline colour estimate: dark, not purple-ish pixels in the band
    purple=(a[...,0]>a[...,1]+40)&(a[...,2]>a[...,1]+40)
    dark=band&~purple&(a.sum(-1)<330)
    oc=np.median(a[dark],axis=0) if dark.sum()>50 else np.array([50.,25,20])
    # strongly magenta-tinted, low-green band pixels are outline/background blends: unmix against the outline colour
    mix=band&purple&(a[...,1]<70)
    dist_oc=np.abs(oc-M).sum()
    al=np.clip((d-50)/(dist_oc-50),0,1)*255
    alpha[mix]=np.minimum(255,al[mix])
    out=np.dstack([a,alpha])
    out[mix,:3]=oc
    # remaining band pixels with mild tint: simple despill
    rest=band&~mix&purple
    sp=np.maximum(0,np.minimum(a[...,0],a[...,2])-a[...,1]-30)
    for c in (0,2): out[...,c]=np.where(rest,np.clip(a[...,c]-sp*0.8,0,255),out[...,c])
    res=Image.fromarray(out.astype(np.uint8),'RGBA')
    b=np.asarray(res).copy();o=b[...,3]==255
    ix=ndi.distance_transform_edt(~o,return_distances=False,return_indices=True)
    m=b[...,3]<255;b[m,:3]=b[ix[0],ix[1],:3][m]
    return Image.fromarray(b,'RGBA')
def fit(im,w,h,margin=10):
    bb=im.getbbox();im=im.crop(bb)
    s=min((w-2*margin)/im.width,(h-2*margin)/im.height)
    im=im.resize((max(2,int(im.width*s)//2*2),max(2,int(im.height*s)//2*2)),Image.LANCZOS)
    c=Image.new('RGBA',(w,h),(0,0,0,0));c.paste(im,((w-im.width)//2,(h-im.height)//2),im);return c
def build():
    for n in range(1,25):
        im=Image.open(f'/home/claude/nwraw/{n:02d}.png').convert('RGB')
        im.crop((2,2,im.width-2,im.height-2)).save(f'/home/claude/nwraw/c{n:02d}.png')
        fit(key(f'/home/claude/nwraw/c{n:02d}.png'),370,320).save(f'/home/claude/nw-line-upload/{n:02d}.png')
    k=key('/home/claude/nwraw/c01.png')
    fit(k,240,240,8).save('/home/claude/nw-line-upload/main.png');fit(k,96,74,4).save('/home/claude/nw-line-upload/tab.png')
if __name__=='__main__': build()
