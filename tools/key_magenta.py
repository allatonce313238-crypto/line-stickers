import sys,numpy as np
from PIL import Image
from scipy import ndimage as ndi
def key(path):
    im=Image.open(path).convert('RGB');a=np.asarray(im).astype(int)
    d=np.abs(a[...,0]-255)+a[...,1]+np.abs(a[...,2]-255)
    # border-connected background
    loose=d<110
    lab,n=ndi.label(loose)
    border=set(np.unique(np.concatenate([lab[0],lab[-1],lab[:,0],lab[:,-1]])))-{0}
    bg=np.isin(lab,list(border))
    # enclosed pockets: tight magenta only, area>=60px
    tight=(d<45)&~bg
    l2,n2=ndi.label(tight);sz=ndi.sum(tight,l2,range(1,n2+1))
    for i,s in enumerate(sz,1):
        if s>=60: bg|=(l2==i)
    # soft edge: alpha from distance for pixels adjacent to bg
    bgd=ndi.binary_dilation(bg,iterations=2)
    alpha=np.where(bg,0,255).astype(float)
    edge=bgd&~bg
    soft=np.clip((d-40)/90*255,0,255)
    alpha[edge]=np.minimum(255,soft[edge])
    out=np.dstack([a,alpha]).astype(float)
    # decontaminate edge colour: remove magenta contribution
    m=np.array([255,0,255.])
    ea=alpha[edge]/255.
    ea=np.maximum(ea,0.05)[:,None]
    c=(a[edge]-(1-ea)*m)/ea
    out[edge,:3]=np.clip(c,0,255)
    res=Image.fromarray(out.astype(np.uint8),'RGBA')
    b=np.asarray(res).copy();o=b[...,3]==255
    ix=ndi.distance_transform_edt(~o,return_distances=False,return_indices=True)
    sm=(b[...,3]>0)&(b[...,3]<255);b[sm,:3]=b[ix[0],ix[1],:3][sm]
    return Image.fromarray(b,'RGBA')
def fit(im,w,h,margin=10):
    bb=im.getbbox();im=im.crop(bb)
    s=min((w-2*margin)/im.width,(h-2*margin)/im.height)
    im=im.resize((max(2,int(im.width*s)//2*2),max(2,int(im.height*s)//2*2)),Image.LANCZOS)
    c=Image.new('RGBA',(w,h),(0,0,0,0));c.paste(im,((w-im.width)//2,(h-im.height)//2),im);return c
if __name__=='__main__':
    for n in range(1,25):
        k=key(f'/home/claude/nwraw/{n:02d}.png');k.save(f'/home/claude/nwraw/k{n:02d}.png')
        fit(k,370,320).save(f'/home/claude/nw-line-upload/{n:02d}.png')
    fit(key('/home/claude/nwraw/01.png'),240,240,8).save('/home/claude/nw-line-upload/main.png')
    fit(key('/home/claude/nwraw/01.png'),96,74,4).save('/home/claude/nw-line-upload/tab.png')
