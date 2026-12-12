import imageio_ffmpeg, subprocess, numpy as np
FF = imageio_ffmpeg.get_ffmpeg_exe(); SR = 8000
def load(f):
    raw = subprocess.run([FF,'-loglevel','error','-i',f,'-f','s16le','-ac','2','-ar',str(SR),'-'],capture_output=True,check=True).stdout
    return np.frombuffer(raw,np.int16).reshape(-1,2).astype(np.float32)/32768
def vad(ch, fr=0.02, db=-38, hang=0.25, minlen=0.12):
    n = int(fr*SR); k = len(ch)//n
    e = 20*np.log10(np.sqrt((ch[:k*n].reshape(k,n)**2).mean(1))+1e-9)
    on = e > db; segs=[]; s=None
    for i,v in enumerate(on):
        if v and s is None: s=i
        if not v and s is not None: segs.append([s*fr,i*fr]); s=None
    if s is not None: segs.append([s*fr,k*fr])
    out=[]
    for a,b in segs:
        if out and a-out[-1][1] < hang: out[-1][1]=b
        else: out.append([a,b])
    return [(round(a,2),round(b,2)) for a,b in out if b-a>=minlen]
