"""Redact, trim and encode the website call recordings from src/ + seg/. Writes out/<slug>.mp3 and out/<slug>.json.
Usage: python -I build.py [slug ...]"""
import sys, json, glob, pathlib, subprocess
import numpy as np
sys.path.insert(0, str(pathlib.Path(__file__).parent)); from au import load, SR, FF

PAD = 0.14          # seconds of padding around each spoken PII span
GAP_MAX, GAP_TO = 1.8, 0.9   # silences longer than GAP_MAX (both sides quiet) shrink to GAP_TO

CALLS = json.loads(pathlib.Path("tools/calls.json").read_text(encoding="utf-8"))

def beep(n):
    t = np.arange(n) / SR
    b = 0.10 * np.sin(2*np.pi*1000*t)
    k = min(int(0.012*SR), n//2)
    if k: b[:k] *= np.linspace(0,1,k); b[-k:] *= np.linspace(1,0,k)
    return b.astype(np.float32)

def build(c):
    x = load(glob.glob(f"src/{c['id']}*.mp3")[0]).copy()
    segs = [s for s in json.loads(pathlib.Path(f"seg/{c['id']}.json").read_text(encoding="utf-8")) if (s.get("text") or "").strip()]
    dur = len(x)/SR
    # 1) PII windows, per channel, from the per-clip spans + manual extras
    wins = []
    for s in segs:
        for p in s.get("pii") or []:
            try: a, b = float(p["start"]), float(p["end"])
            except Exception: continue
            wins.append((s["ch"], max(s["start"], s["start"]+a-PAD), min(s["end"], s["start"]+b+PAD), p.get("type"), p.get("said")))
    for ch, a, b, why in c.get("mute", []):
        wins.append((ch, a, b, "manual", why))
    mix = np.zeros(len(x), np.float32)
    clean = x.copy()
    bmask = np.zeros(len(x), bool)
    for ch, a, b, *_ in wins:
        i, j = int(a*SR), int(b*SR)
        chans = [0, 1] if ch == "both" else [ch]
        for cc in chans: clean[i:j, cc] = 0
        bmask[i:j] = True
    mix = clean[:, 0]*c.get("callerGain", 1.0) + clean[:, 1]*c.get("agentGain", 1.0)
    # beeps over every muted window (merged)
    edges = np.flatnonzero(np.diff(np.r_[0, bmask.astype(int), 0]))
    for i, j in zip(edges[::2], edges[1::2]): mix[i:j] += beep(j-i)
    # 2) keep ranges, then shrink long silences inside them
    keep = c.get("keep") or [[0, dur]]
    act = sorted((s["start"]+0.1, s["end"]-0.1) for s in segs)
    pieces = []  # (orig_start, orig_end)
    for ka, kb in keep:
        t = ka
        inside = [(max(a, ka), min(b, kb)) for a, b in act if b > ka and a < kb]
        merged = []
        for a, b in inside:
            if merged and a <= merged[-1][1]: merged[-1][1] = max(merged[-1][1], b)
            else: merged.append([a, b])
        cur = ka
        for a, b in merged:
            if a - cur > GAP_MAX:
                pieces.append((t, cur + GAP_TO/2)); t = a - GAP_TO/2
            cur = max(cur, b)
        if kb - cur > GAP_MAX: kb = cur + GAP_TO/2
        pieces.append((t, kb))
    out, tmap, pos = [], [], 0.0
    gap = np.zeros(int(0.6*SR), np.float32)
    for n, (a, b) in enumerate(pieces):
        seg = mix[int(a*SR):int(b*SR)].copy()
        k = int(0.02*SR); seg[:k] *= np.linspace(0,1,k); seg[-k:] *= np.linspace(1,0,k)
        tmap.append((a, b, pos)); out.append(seg); pos += len(seg)/SR
        if n+1 < len(pieces) and pieces[n+1][0] - b > 30 and c.get("keep"):  # an excerpt jump: short pause
            out.append(gap); pos += len(gap)/SR
    y = np.concatenate(out)
    y = y / max(1e-6, np.abs(y).max()) * 0.89
    def remap(t):
        for a, b, p in tmap:
            if a - 0.25 <= t <= b + 0.05: return round(p + max(0.0, t - a), 2)
        return None
    # 3) transcript turns on the new timeline (merge same-speaker utterances close together)
    turns = []
    for s in segs:
        t = remap(s["start"] + 0.15)
        if t is None: continue
        who = "agent" if s["ch"] == 1 else "caller"
        txt, en = s["text"].strip(), (s.get("en") or "").strip()
        if turns and turns[-1]["who"] == who and s["start"] - turns[-1]["_end"] < 1.2:
            turns[-1]["text"] += " " + txt; turns[-1]["en"] += " " + en; turns[-1]["_end"] = s["end"]
        else:
            turns.append({"who": who, "t": t, "text": txt, "en": en, "_end": s["end"]})
    if c.get("turnsFrom") == "tx":
        tx = json.loads(pathlib.Path(glob.glob(f"tx/{c['id']}*.json")[0]).read_text(encoding="utf-8"))
        turns = []
        for tt in tx["turns"]:
            t = remap(tt["start"])
            if t is None: continue
            turns.append({"who": tt["who"], "t": t, "text": tt["text"].strip(), "en": tt["en"].strip(), "_end": tt["end"]})
    for tr in turns:
        tr.pop("_end")
        if tr["en"] == tr["text"]: tr["en"] = ""
    for fix in c.get("textFix", []):
        for tr in turns:
            tr["text"] = tr["text"].replace(fix[0], fix[1]); tr["en"] = tr["en"].replace(fix[0], fix[1])
    drop = c.get("dropTurns", [])
    turns = [tr for tr in turns if tr["text"] not in drop]
    pathlib.Path("out").mkdir(exist_ok=True)
    raw = (np.clip(y, -1, 1)*32767).astype(np.int16).tobytes()
    subprocess.run([FF, "-y", "-loglevel", "error", "-f", "s16le", "-ar", str(SR), "-ac", "1", "-i", "-",
                    "-af", "highpass=f=90,lowpass=f=3600", "-ar", "16000", "-ac", "1", "-b:a", "32k", f"out/{c['slug']}.mp3"], input=raw, check=True)
    meta = {"slug": c["slug"], "secs": round(len(y)/SR, 1), "turns": turns, "pieces": [[round(a,2), round(b,2), round(p,2)] for a, b, p in tmap],
            "redactions": [{"orig": [round(a,2), round(b,2)], "new": remap(a), "type": ty, "said": said} for ch, a, b, ty, said in wins]}
    pathlib.Path(f"out/{c['slug']}.json").write_text(json.dumps(meta, ensure_ascii=False, indent=1), encoding="utf-8")
    print(c["slug"], meta["secs"], "s,", len(turns), "turns,", len(wins), "redactions")

want = set(sys.argv[1:])
for c in CALLS:
    if not want or c["slug"] in want or c["id"] in want: build(c)
