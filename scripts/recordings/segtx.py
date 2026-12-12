"""Split each call into per-speaker utterances (stereo: ch0 caller, ch1 agent) and transcribe each clip.
Usage: python -I segtx.py CALL_ID ...   (reads src/<id>*.mp3, tx/<id>*.json for context; writes seg/<id>.json)"""
import sys, json, glob, io, wave, base64, pathlib, urllib.request, time, concurrent.futures as cf
import numpy as np
sys.path.insert(0, str(pathlib.Path(__file__).parent)); from au import load, SR
env = pathlib.Path(r"C:/Users/devel/Desktop/Vidyayatan/Vacademy_Backend/vacademy_platform/ai_service/.env.stage").read_text()
KEY = [l.split("=",1)[1].strip() for l in env.splitlines() if l.startswith("GEMINI_API_KEY=")][0]

def vad(ch, fr=0.02, hang=0.7, minlen=0.25):
    n = int(fr*SR); k = len(ch)//n
    e = 20*np.log10(np.sqrt((ch[:k*n].reshape(k,n)**2).mean(1))+1e-9)
    th = max(-42, np.percentile(e, 20) + 14)
    segs=[]; s=None
    for i,v in enumerate(e > th):
        if v and s is None: s=i
        if not v and s is not None: segs.append([s*fr,i*fr]); s=None
    if s is not None: segs.append([s*fr,k*fr])
    out=[]
    for a,b in segs:
        if out and a-out[-1][1] < hang: out[-1][1]=b
        else: out.append([a,b])
    return [(round(a,2),round(b,2)) for a,b in out if b-a>=minlen], th

def wav_b64(x):
    b = io.BytesIO(); w = wave.open(b,'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((np.clip(x,-1,1)*32767).astype(np.int16).tobytes()); w.close()
    return base64.b64encode(b.getvalue()).decode()

def ask(x, who, ctx):
    prompt = f"""This is a short clip from one side of a recorded phone call: the speaker is the {who}. The call is in Hindi, English or a mix.
Context of the whole call (for spelling only): {ctx}
Return JSON only: {{"text": "...", "en": "...", "pii": [{{"start": 0.00, "end": 0.00, "type": "name|email|phone|digits|address|school", "said": "..."}}]}}
- "text": verbatim words of THIS clip only, Hindi words in Devanagari, English words in Latin script. Write any personal name as [name], email as [email], phone number as [phone], other digit sequences (ID, OTP, PIN) as [number], address/school/locality as [place].
- "en": English translation of text, keeping the same [..] placeholders.
- "pii": every span in this clip where a person's name, email address (or spelled part of one), phone number (or any part), ID/OTP digits, home address, locality or school name is SPOKEN, with start/end seconds relative to the start of this clip, two decimals, tight around just those words.
- NOT pii: the AI agent's own first name ({AGENTS}), company or product names, prices, times, dates, class/grade, marks, percentages, durations, counts.
- If the clip has no speech, return text "".
"""
    body = {"contents":[{"parts":[{"inline_data":{"mime_type":"audio/wav","data":wav_b64(x)}},{"text":prompt}]}],
            "generationConfig":{"responseMimeType":"application/json","temperature":0}}
    for attempt in range(5):
        try:
            req = urllib.request.Request("https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-pro:generateContent",
                data=json.dumps(body).encode(), headers={"Content-Type":"application/json","x-goog-api-key":KEY})
            d = json.load(urllib.request.urlopen(req, timeout=180))
            r = json.loads(d["candidates"][0]["content"]["parts"][0]["text"])
            if isinstance(r, list): r = r[0]
            return r
        except Exception as e:
            err = e; time.sleep(3*(attempt+1))
    return {"text": "", "en": "", "pii": [], "error": str(err)}

AGENTS = "Vaani, Vani, Shreya, Arushi"
for cid in sys.argv[1:]:
    f = glob.glob(f"src/{cid}*.mp3")[0]
    tx = glob.glob(f"tx/{cid}*.json")
    ctx = ""
    if tx:
        d = json.load(open(tx[0], encoding="utf-8"))
        ctx = d["summary"] + " Names/PII heard in the call: " + ", ".join(sorted({p["text"] for p in d["pii"]}))
    x = load(f)
    jobs = []
    for c, who in ((1, "AI voice agent"), (0, "caller (the person called)")):
        segs, th = vad(x[:, c])
        print(cid, "ch", c, "thresh", round(th,1), "utterances", len(segs), flush=True)
        for a, b in segs:
            a0 = max(0, a-0.15); b0 = min(len(x)/SR, b+0.15)
            jobs.append(dict(ch=c, who="agent" if c==1 else "caller", start=round(a0,2), end=round(b0,2), clip=x[int(a0*SR):int(b0*SR), c]))
    globals()["AGENTS"] = AGENTS
    with cf.ThreadPoolExecutor(10) as ex:
        res = list(ex.map(lambda j: ask(j["clip"], "AI voice agent" if j["ch"]==1 else "caller (the person called)", ctx), jobs))
    out = []
    for j, r in zip(jobs, res):
        j.pop("clip"); j.update(r); out.append(j)
    out.sort(key=lambda j: j["start"])
    pathlib.Path("seg").mkdir(exist_ok=True)
    pathlib.Path(f"seg/{cid}.json").write_text(json.dumps(out, ensure_ascii=False, indent=1), encoding="utf-8")
    print(cid, "done", len(out), "errors", sum(1 for o in out if o.get("error")), flush=True)
