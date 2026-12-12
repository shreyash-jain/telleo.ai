"""Transcribe calls with Gemini and flag PII spans. Usage: python -I transcribe.py OUTDIR file.mp3..."""
import base64, json, sys, urllib.request, pathlib, concurrent.futures as cf
env = pathlib.Path(r"C:/Users/devel/Desktop/Vidyayatan/Vacademy_Backend/vacademy_platform/ai_service/.env.stage").read_text()
KEY = [l.split("=",1)[1].strip() for l in env.splitlines() if l.startswith("GEMINI_API_KEY=")][0]
PROMPT = """This is a recorded phone call between an AI voice agent and a person (caller). Return JSON only, shaped:
{"language": "...", "summary": "2-3 sentence English summary",
 "turns": [{"start": 0.0, "end": 0.0, "who": "agent"|"caller", "text": "verbatim, in the script actually spoken (Devanagari for Hindi words, Latin for English words)", "en": "English translation"}],
 "pii": [{"start": 0.0, "end": 0.0, "type": "phone"|"email"|"digits"|"person_name"|"address"|"other", "text": "what was said"}]}
Timestamps in seconds with one decimal, as precise as possible.
In "pii" list EVERY moment where any of these is spoken, by either side: any phone number or part of one, any email address or part of one (including spelled letters), any sequence of digits (OTP, PIN code, roll number, account number, ID), any person's first or last name (the agent's own name is NOT pii), any street address, house number, school name or locality. Prices, times, dates, class/grade numbers, marks/percentages and durations are NOT pii. Be exhaustive; a missed item is worse than an extra one."""
def go(p, out):
    p = pathlib.Path(p)
    body = {"contents":[{"parts":[{"inline_data":{"mime_type":"audio/mpeg","data":base64.b64encode(p.read_bytes()).decode()}},{"text":PROMPT}]}],
            "generationConfig":{"responseMimeType":"application/json","temperature":0}}
    req = urllib.request.Request("https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-pro:generateContent",
        data=json.dumps(body).encode(), headers={"Content-Type":"application/json","x-goog-api-key":KEY})
    d = json.load(urllib.request.urlopen(req, timeout=600))
    txt = d["candidates"][0]["content"]["parts"][0]["text"]
    (pathlib.Path(out)/(p.stem+".json")).write_text(txt, encoding="utf-8")
    return p.name, len(json.loads(txt)["turns"]), len(json.loads(txt)["pii"])
out = sys.argv[1]; pathlib.Path(out).mkdir(parents=True, exist_ok=True)
with cf.ThreadPoolExecutor(5) as ex:
    for f in cf.as_completed([ex.submit(go, a, out) for a in sys.argv[2:]]):
        try: print(f.result(), flush=True)
        except Exception as e: print("ERR", e, flush=True)
