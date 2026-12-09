import re
p="index.html"; s=open(p,encoding="utf-8").read()
css=open("tools/style_new.css",encoding="utf-8").read().strip()
css=css.replace("@keyframes pulse{0%{r:20px;opacity:.7}100%{r:38px;opacity:0}}\n.pulse{animation:pulse 1.8s ease-out infinite;fill:none;stroke:#fff;stroke-width:3}",
 "@keyframes pulse{from{transform:scale(1);opacity:.8}to{transform:scale(1.9);opacity:0}}\n.pulse{transform-box:fill-box;transform-origin:center;animation:pulse 1.8s ease-out infinite;fill:none;stroke:#fff;stroke-width:3}")
a=s.index("<style>"); b=s.index("</style>")+len("</style>")
s=s[:a]+css+s[b:]
def rep(old,new,cnt=1):
    global s
    assert s.count(old)==cnt,(s.count(old),old[:80]); s=s.replace(old,new)

# 1. avatar cô Hana
rep('const tRow=(txt,id="tsay")=>`<div class="teach"><div class="ava ko" aria-hidden="true">하나</div>',
 '''const HANA=`<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" fill="#ffd9de"/><path d="M11 40c-1-17 8-29 21-29s22 12 21 29l-2 14H13z" fill="#22202e"/><ellipse cx="32" cy="36" rx="14.5" ry="15.5" fill="#ffe4d2"/><path d="M16.5 33c1-11 7.5-17 15.5-17s14.5 6 15.5 17c-6 0-10.5-3.5-12.5-8-3.5 5-10.5 8-18.5 8z" fill="#22202e"/><circle cx="45" cy="19" r="4" fill="#0047a0"/><circle cx="45" cy="19" r="1.6" fill="#ffb81c"/><path d="M24.5 37.5q2.5-3 5 0M34.5 37.5q2.5-3 5 0" stroke="#22202e" stroke-width="2.2" fill="none" stroke-linecap="round"/><circle cx="23" cy="42.5" r="2.8" fill="#ff8a9b" opacity=".55"/><circle cx="41" cy="42.5" r="2.8" fill="#ff8a9b" opacity=".55"/><path d="M28.5 44q3.5 3.5 7 0" stroke="#c4374a" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M14 64q2-11 18-12 16 1 18 12z" fill="#d62839"/><path d="M25 52.5l7 7.5 7-7.5" stroke="#fff" stroke-width="3" fill="none" stroke-linejoin="round"/></svg>`;
const tRow=(txt,id="tsay")=>`<div class="teach"><div class="ava">${HANA}</div>''')

# 2. bảng chữ cái đầy đủ
rep("/* ---- trình chiếu buổi học ---- */",'''/* ---- toàn bộ bảng chữ cái (40 chữ) ---- */
const ABG=[["Nguyên âm cơ bản",V,1],["Nguyên âm ghép",V2,1],["Phụ âm cơ bản",C,0],["Phụ âm căng",D,0]];
const abcBoard=(today=[],got=[])=>`<div class="abcw"><div class="abhd"><div class="legend"><span><i class="lg"></i>Phụ âm</span><span><i class="lg h"></i>Nguyên âm</span>${today.length?`<span><b style="color:var(--red)">▢</b> Chữ học hôm nay</span>`:""}<span><b style="color:var(--ok)">✓</b> Đã học</span></div><button class="btn ghost sm" data-abhide>🙈 Ẩn phiên âm để tự đoán</button></div>
 <div class="abc">${ABG.map(([t,a,vw])=>`<div class="abg"><h4>${t} <small>${a.length} chữ</small></h4><div class="abs">${a.map(x=>`<button class="ab ko ${vw?"vw":""} ${today.includes(x[0])?"today":""} ${got.includes(x[0])?"got":""}" data-say="${vw?syl("ㅇ",x[0]):syl(x[0],"ㅏ")}" data-g="${x[0]}" title="${esc(x[2])}"><b>${x[0]}</b><small>${x[1].split(" ")[0]}</small></button>`).join("")}</div></div>`).join("")}</div></div>`;
const hgSets=d=>{if(d.ty=="hgt")return{today:[],got:HGALL.map(it=>it.g.replace("받침 ",""))};const g=h=>h.it.map(it=>it.g.replace("받침 ",""));return{today:g(HG[d.i]),got:HG.slice(0,d.i).flatMap(g)}};
const openAbc=d=>{const {today,got}=hgSets(d),m=document.createElement("div");m.className="modal";
 m.innerHTML=`<div><div class="row" style="justify-content:space-between;margin-bottom:10px"><h2 style="margin:0">Bảng chữ cái Hangul · 40 chữ</h2><button class="ic" data-x aria-label="Đóng">✕</button></div>${abcBoard(today,got)}</div>`;
 m.onclick=e=>{if(e.target==m||e.target.closest("[data-x]"))m.remove()};document.body.appendChild(m)};
function confetti(){if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;const cs=["#d62839","#0047a0","#ffb81c","#16a35a","#ff8a9b"];
 for(let i=0;i<70;i++){const e=document.createElement("i");e.className="cf";e.style.cssText=`left:${Math.random()*100}vw;background:${cs[i%5]};--d:${1.6+Math.random()*1.4}s;--dl:${Math.random()*.5}s;--x:${(Math.random()-.5)*200}px;--r:${(Math.random()*4-2)*360}deg`;document.body.appendChild(e);setTimeout(()=>e.remove(),3800)}}

/* ---- trình chiếu buổi học ---- */''')
rep('''  T(h.intro,"Bắt đầu →");''','''  T(h.intro,"Bắt đầu →");C.push({k:"abc"});''')
# hgt: bảng chữ ở đầu buổi kiểm tra
i=s.index('if(d.ty=="hgt"){P.add("hg");'); j=s.index("\n",i)
line=s[i:j]
s=s[:j]+'\n  C.splice(0,0,{k:"abc"});'+s[j:] if False else s
rep(''' if(c.k=="t"){tx=esc(c.say);body=nextBtn(c.btn)}''',''' if(c.k=="t"){tx=esc(c.say);body=nextBtn(c.btn)}
 if(c.k=="abc"){const {today,got}=hgSets(d);tx=d.ty=="hgt"?"Trước khi kiểm tra, em lướt lại toàn bộ bảng chữ cái một lượt nhé. Bấm vào chữ nào chưa chắc để nghe lại.":`Đây là <b>toàn bộ bảng chữ cái Hàn: 40 chữ</b>. Em chưa cần nhớ hết, chỉ cần nhìn quen mặt chữ. Hôm nay mình học các chữ <b>có viền đậm</b>${got.length?", chữ có dấu ✓ là em đã học":""}. Nguyên âm màu xanh, phụ âm màu đỏ. Bấm vào chữ bất kỳ để nghe.`;
  body=`<div class="card2">${abcBoard(today,got)}</div>${nextBtn(d.ty=="hgt"?"Bắt đầu kiểm tra →":"Học chữ hôm nay →")}`}''')
# nút bảng chữ trên thanh buổi học
rep('''<b>Ngày ${s.n}</b></div><p class="lead" style="margin:6px 0 16px">''','''${d.ty=="hg"||d.ty=="hgt"?`<button class="btn ghost sm" id="abcB">🔤 Bảng chữ</button>`:`<b>Ngày ${s.n}</b>`}</div><p class="lead" style="margin:6px 0 16px">''')
rep('''const go=$("#go");if(go)go.onclick=''','''const ab=$("#abcB");if(ab)ab.onclick=()=>openAbc(d);
 const go=$("#go");if(go)go.onclick=''')
# thanh phản hồi sau mỗi câu
rep('''$("#after").innerHTML=nextBtn(s.cards[s.i+1].k=="end"?"Xem kết quả →":"Tiếp →");''',
 '''const af=$("#after");af.className="fbar "+(good?"good":"bad");af.innerHTML=`<span>${good?"✓ "+PRAISE[Math.floor(Math.random()*PRAISE.length)]:"Đáp án đúng: <span class='ko'>"+esc(q.ok)+"</span>"}</span><button class="btn" id="go">${s.cards[s.i+1].k=="end"?"Xem kết quả →":"Tiếp →"}</button>`;''')
# kết quả: sao động + pháo giấy
rep('''if(!s.fin){s.fin=true;addXp(10+s.ok*2);''','''if(!s.fin){s.fin=true;addXp(10+s.ok*2);if(pass)setTimeout(confetti,250);''')
rep('''<div class="stars">${pass?(p>=.9?"★★★":"★★☆"):"☆☆☆"}</div>''','''<div class="stars">${[...(pass?(p>=.9?"★★★":"★★☆"):"☆☆☆")].map(x=>`<span>${x}</span>`).join("")}</div>''')
open(p,"w",encoding="utf-8").write(s)
print("ok")
