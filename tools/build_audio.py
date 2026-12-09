"""Tạo âm thanh giọng Hàn chuẩn (Microsoft neural, edge-tts) cho app Hàn ngữ Sơ cấp 1.

Chạy:  python tools/build_audio.py      (từ thư mục D:\\korean_app)
Ra:    audio/l1.js … l15.js (bài học), audio/hg.js (chữ cái), audio/b0.js … b18.js (ghép chữ theo phụ âm đầu)
Mỗi gói gọi window.__pack(id, {"<giọng>|<câu>": "<mp3 base64>"}). Clip thô được giữ trong tools/cache để chạy lại nhanh.
Sửa data.js xong thì chạy lại script này: chỉ câu mới mới phải tạo.
"""
import asyncio, base64, hashlib, json, os, re, subprocess, sys
import edge_tts

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CACHE = os.path.join(ROOT, "tools", "cache")
OUT = os.path.join(ROOT, "audio")
VOICES = {"f": "ko-KR-SunHiNeural", "m": "ko-KR-InJoonNeural", "h": "ko-KR-HyunsuMultilingualNeural"}
SPEAKER = {"란": "f", "민수": "m", "점원": "h"}  # phải khớp SPK trong index.html
RATE = "-10%"

def norm(t):  # phải khớp norm() trong index.html
    return re.sub(r"\s*→\s*", ", ", str(t)).replace(" - ", ", ").strip()

def load_lessons():
    js = os.path.join(ROOT, "data.js")
    code = "global.window={};require(process.argv[1]);process.stdout.write(JSON.stringify(window.LESSONS))"
    out = subprocess.run(["node", "-e", code, js], capture_output=True, check=True)
    return json.loads(out.stdout.decode("utf-8"))

L = list("ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ")
VV = list("ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ")
T = ["", "ㄱ", "ㄲ", "ㄳ", "ㄴ", "ㄵ", "ㄶ", "ㄷ", "ㄹ", "ㄺ", "ㄻ", "ㄼ", "ㄽ", "ㄾ", "ㄿ", "ㅀ", "ㅁ", "ㅂ", "ㅄ", "ㅅ", "ㅆ", "ㅇ", "ㅈ", "ㅊ", "ㅋ", "ㅌ", "ㅍ", "ㅎ"]
def syl(l, v, t=""):
    return chr(0xAC00 + (L.index(l) * 21 + VV.index(v)) * 28 + T.index(t))
LP = ["ㄱ","ㄴ","ㄷ","ㄹ","ㅁ","ㅂ","ㅅ","ㅇ","ㅈ","ㅊ","ㅋ","ㅌ","ㅍ","ㅎ","ㄲ","ㄸ","ㅃ","ㅆ","ㅉ"]
VP = ["ㅏ","ㅑ","ㅓ","ㅕ","ㅗ","ㅛ","ㅜ","ㅠ","ㅡ","ㅣ","ㅐ","ㅔ","ㅘ","ㅝ","ㅢ"]
TP = ["","ㄱ","ㄴ","ㄷ","ㄹ","ㅁ","ㅂ","ㅇ"]
VOW = list("ㅏㅑㅓㅕㅗㅛㅜㅠㅡㅣㅐㅔㅒㅖㅘㅙㅚㅝㅞㅟㅢ")
CON = list("ㄱㄴㄷㄹㅁㅂㅅㅇㅈㅊㅋㅌㅍㅎㄲㄸㅃㅆㅉ")

def packs():
    P = {}
    for l in load_lessons():
        items = set()
        for w in l["words"]: items.add(("f", w[0]))
        for g in l["grammar"]:
            for e in g["ex"]: items.add(("f", e[0]))
        sp = list(dict.fromkeys(t[0] for t in l["talk"]))
        for t in l["talk"]:
            items.add((SPEAKER.get(t[0], "m" if sp.index(t[0]) % 2 else "f"), t[1]))
        for e in l["pron"]["ex"]: items.add(("f", e[0]))
        for d in l["drill"]:
            items.add(("f", d[1] if re.search("[→=]", d[0]) else d[0].replace("___", d[1])))
        P["l%d" % l["id"]] = items
    P["hg"] = {("f", syl("ㅇ", v)) for v in VOW} | {("f", syl(c, "ㅏ")) for c in CON}
    for l in LP:
        P["b%d" % L.index(l)] = {("f", syl(l, v, t)) for v in VP for t in TP}
    return {k: {(v, norm(t)) for v, t in s} for k, s in P.items()}

def cache_path(v, text):
    return os.path.join(CACHE, hashlib.sha1((v + "|" + text).encode()).hexdigest() + ".mp3")

async def make(v, text, sem):
    p = cache_path(v, text)
    if os.path.exists(p) and os.path.getsize(p) > 500: return
    async with sem:
        for attempt in range(4):
            try:
                raw = p + ".raw.mp3"
                await edge_tts.Communicate(text, VOICES[v], rate=RATE).save(raw)
                # cắt khoảng lặng đầu/cuối, mono 32 kbps cho nhẹ
                r = await asyncio.create_subprocess_exec("ffmpeg", "-y", "-loglevel", "error", "-i", raw,
                    "-af", "silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse,apad=pad_dur=0.12",
                    "-ac", "1", "-ar", "24000", "-b:a", "32k", p)
                await r.wait()
                os.remove(raw)
                if os.path.exists(p) and os.path.getsize(p) > 500: return
            except Exception as e:
                err = e
            await asyncio.sleep(1 + attempt * 2)
        print("  LỖI:", v, text, file=sys.stderr)

async def main():
    os.makedirs(CACHE, exist_ok=True); os.makedirs(OUT, exist_ok=True)
    P = packs()
    allitems = sorted({x for s in P.values() for x in s})
    todo = [x for x in allitems if not os.path.exists(cache_path(*x))]
    print(f"{len(allitems)} câu, cần tạo mới {len(todo)}")
    sem = asyncio.Semaphore(12)
    done = 0
    async def one(x):
        nonlocal done
        await make(*x, sem); done += 1
        if done % 100 == 0: print(f"  {done}/{len(todo)}")
    await asyncio.gather(*(one(x) for x in todo))
    total = 0
    for pid, items in P.items():
        d = {}
        for v, t in sorted(items):
            p = cache_path(v, t)
            if os.path.exists(p): d[v + "|" + norm(t)] = base64.b64encode(open(p, "rb").read()).decode()
        body = "window.__pack&&window.__pack(%s,%s);" % (json.dumps(pid), json.dumps(d, ensure_ascii=False))
        open(os.path.join(OUT, pid + ".js"), "w", encoding="utf-8").write(body)
        total += len(body);
        if len(d) < len(items): print(f"  {pid}: thiếu {len(items)-len(d)} câu")
    print(f"Xong {len(P)} gói, tổng {total/1e6:.1f} MB")

asyncio.run(main())
