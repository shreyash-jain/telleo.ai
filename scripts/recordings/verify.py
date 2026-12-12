import base64, json, sys, urllib.request, pathlib, concurrent.futures as cf
env = pathlib.Path(r"C:/Users/devel/Desktop/Vidyayatan/Vacademy_Backend/vacademy_platform/ai_service/.env.stage").read_text()
KEY = [l.split("=",1)[1].strip() for l in env.splitlines() if l.startswith("GEMINI_API_KEY=")][0]
PROMPT = """You are auditing a phone-call recording that is about to be published. Some words were replaced by a beep tone on purpose.
Listen to the whole recording carefully and list EVERY place where any of these is still audible (even partly, even a syllable): a person's first or last name (other than the AI agent's own name Vaani/Vani/Shreya/Arushi), an email address or part of one (e.g. "at", a domain, ".com" spoken as part of an address), a phone number or any run of 3+ digits read out as a number, an address, a school name.
Return JSON only: {"leaks": [{"start": 0.0, "end": 0.0, "heard": "...", "type": "..."}], "beeps": <number of beep tones you heard>}"""
def go(f):
    body = {"contents":[{"parts":[{"inline_data":{"mime_type":"audio/mpeg","data":base64.b64encode(pathlib.Path(f).read_bytes()).decode()}},{"text":PROMPT}]}],
            "generationConfig":{"responseMimeType":"application/json","temperature":0}}
    req = urllib.request.Request("https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-pro:generateContent",
        data=json.dumps(body).encode(), headers={"Content-Type":"application/json","x-goog-api-key":KEY})
    d = json.load(urllib.request.urlopen(req, timeout=600))
    return f, d["candidates"][0]["content"]["parts"][0]["text"]
with cf.ThreadPoolExecutor(5) as ex:
    for f, r in ex.map(go, sys.argv[1:]):
        print("=====", f); print(r, flush=True)
