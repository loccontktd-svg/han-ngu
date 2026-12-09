p="index.html"; s=open(p,encoding="utf-8").read()
def rep(old,new):
    global s
    assert s.count(old)==1,(s.count(old),old[:80]); s=s.replace(old,new)
rep('''  T("Bài kiểm tra chữ Hangul: 15 câu''','''  C.push({k:"abc"});T("Bài kiểm tra chữ Hangul: 15 câu''')
a=s.index(" app.innerHTML=`${tRow(msg)}"); b=s.index("const dayRow=")
new=''' const nk=Object.keys(S.srs).length,mn=misN();
 app.innerHTML=`<section class="stage"><div class="stin"><div class="lcol">${tRow(msg)}
  ${fin?`<a class="next" href="#on-tap"><span class="k">Hoàn thành khoá học</span><span class="t ko">${squares("졸업")}</span><span class="v">Ôn tập hằng ngày để nhớ lâu</span><span><span class="btn big">Ôn tập →</span></span></a>`
  :`<a class="next" href="#hoc-${n}"><span class="k">Ngày ${n} / ${ND} · Tuần ${wk}</span><span class="t ko">${squares(d.ko)}</span>
   <span class="v">${esc(d.t)}</span><ul class="parts">${parts.map(x=>`<li>${x}</li>`).join("")}</ul><span><span class="btn big">${dayDone(n)?"Học lại":"Bắt đầu buổi học"} →</span></span></a>`}</div>
  <div class="jour"><div class="jh"><b>Hành trình ${ND} ngày</b><span>${pct}%</span></div><div class="jbar"><i style="width:${pct}%"></i></div>
   <div class="jmap" id="jmap"></div>
   <div class="jleg"><span><i style="background:var(--ok)"></i>Đã đạt</span><span><i style="background:var(--red);box-shadow:0 0 0 2px #fff"></i>Hôm nay</span><span><i style="background:var(--sun);border-radius:3px;transform:rotate(45deg)"></i>Bài kiểm tra</span><span>🎓 Tốt nghiệp Sơ cấp 1</span></div></div>
 </div></section>
 <div class="tiles"><div class="tile y"><b>${streak()} ngày</b><span>Chuỗi ngày học liên tục</span></div><div class="tile bl"><b>${S.xp} XP</b><span>Điểm kinh nghiệm</span></div>
  <a class="tile g" href="#on-tap"><b>${nk} từ</b><span>Đang ghi nhớ${due?` · ${due} từ đến hạn ôn`:""}</span></a><a class="tile r" href="#on-tap"><b>${mn} câu</b><span>Trong sổ lỗi sai</span></a></div>
 <h2>Tuần ${wk} của em</h2><div class="days">${DAYS.slice((wk-1)*5,wk*5).map((x,j)=>dayRow(x,(wk-1)*5+j+1)).join("")}</div>
 <p style="margin-top:20px"><a class="btn ghost" href="#lo-trinh">Xem toàn bộ lộ trình ${ND} ngày →</a></p>`;
 journey($("#jmap"));
}
/* bản đồ hành trình: 40 chặng uốn lượn */
function journey(el){if(!el)return;const cur=(S.cur||1)<=ND?curDay():0;
 const draw=()=>{const W=el.clientWidth;if(!W)return;const ph=W<560,cols=ph?5:10,rows=Math.ceil(ND/cols),m=ph?34:44,dx=(W-2*m)/(cols-1),dy=ph?66:76,top=46,H=top+(rows-1)*dy+40;
  el.style.height=H+"px";
  const pt=i=>{const r=Math.floor(i/cols);let c=i%cols;if(r%2)c=cols-1-c;return[m+c*dx,top+r*dy]};
  const path=k=>{let p="";for(let i=0;i<k;i++){const[x,y]=pt(i);if(!i){p=`M${x} ${y}`;continue}const[x0,y0]=pt(i-1);
   if(y0==y)p+=` L${x} ${y}`;else{const sd=x0>W/2?1:-1,kk=dy*.62*sd;p+=` C${x0+kk} ${y0} ${x+kk} ${y} ${x} ${y}`}}return p};
  const doneTo=cur?cur-1:Object.keys(S.prog).length;
  let g=`<path d="${path(ND)}" fill="none" stroke="rgba(255,255,255,.2)" stroke-width="${ph?9:11}" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1 0"/>`;
  if(doneTo>0)g+=`<path d="${path(Math.min(ND,doneTo+1))}" fill="none" stroke="#16a35a" stroke-width="${ph?9:11}" stroke-linecap="round" stroke-linejoin="round"/>`;
  DAYS.forEach((x,i)=>{const n=i+1,[cx,cy]=pt(i),p=S.prog[n],isC=n==cur,lock=!p&&!isC&&n>curDay(),chk=x.ty=="ck"||x.ty=="hgt",r=isC?(ph?20:23):(ph?14:16);
   const fill=p?(chk?"#ffb81c":"#16a35a"):isC?"#d62839":"#00316f",st=isC?"#fff":p?"rgba(255,255,255,.9)":chk?"#ffb81c":x.ty=="hg"?"#7fb2ff":"rgba(255,255,255,.45)";
   const shape=chk?`<rect class="nd" x="${cx-r*.82}" y="${cy-r*.82}" width="${r*1.64}" height="${r*1.64}" rx="4" transform="rotate(45 ${cx} ${cy})" fill="${fill}" stroke="${st}" stroke-width="2.5"/>`:`<circle class="nd" cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="${st}" stroke-width="${isC?4:2.5}"/>`;
   const lbl=n==ND&&!p?"🎓":p&&!chk?"✓":n;
   let node=(isC?`<circle class="pulse" cx="${cx}" cy="${cy}" r="${r}"/>`:"")+shape+`<text x="${cx}" y="${cy}" dy=".36em" text-anchor="middle" font-size="${isC?16:13}" font-weight="800" fill="${p&&chk?"#3a2700":lock?"rgba(255,255,255,.75)":"#fff"}" style="pointer-events:none">${lbl}</text>`;
   if(isC)node+=`<g style="pointer-events:none"><rect x="${cx-34}" y="${cy-r-30}" width="68" height="22" rx="11" fill="#fff"/><path d="M${cx-5} ${cy-r-9}l5 6 5-6z" fill="#fff"/><text x="${cx}" y="${cy-r-15}" text-anchor="middle" font-size="13" font-weight="800" fill="#d62839">Hôm nay</text></g>`;
   g+=lock?`<g><title>Ngày ${n}: ${esc(x.t)}</title>${node}</g>`:`<a href="#hoc-${n}"><title>Ngày ${n}: ${esc(x.t)}</title>${node}</a>`});
  el.innerHTML=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Bản đồ ${ND} ngày học, đang ở ngày ${cur||ND}">${g}</svg>`};
 const roJ=new ResizeObserver(draw);roJ.observe(el)}
'''
s=s[:a]+new+s[b:]
# onboarding cũng nằm trên dải xanh
rep('''if(!S.cur){app.innerHTML=`<div class="ses">${tRow(''','''if(!S.cur){app.innerHTML=`<section class="stage"><div class="ses">${tRow(''')
rep('''<div class="row center" style="margin-top:20px"><button class="btn" id="o1">Chưa, em bắt đầu từ đầu</button><button class="btn ghost" id="o2">Em đọc được rồi, kiểm tra giúp em</button></div><div class="q" id="pl" style="margin-top:24px"></div></div>`;''',
 '''<div class="row center" style="margin-top:22px"><button class="btn big" id="o1">Chưa, em bắt đầu từ đầu</button><button class="btn ghost big" id="o2">Em đọc được rồi, kiểm tra giúp em</button></div></div></section><div class="q" id="pl" style="margin-top:28px"></div>`;''')
open(p,"w",encoding="utf-8").write(s); print("ok")
