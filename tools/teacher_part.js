/* ================= CÔ GIÁO & LỘ TRÌNH 40 NGÀY ================= */
const dayNum=()=>{const d=new Date();return Math.floor((d-d.getTimezoneOffset()*6e4)/864e5)};
const WMAP={};LS.forEach(l=>l.words.forEach(w=>{if(!WMAP[w[0]])WMAP[w[0]]={w,l:l.id}}));
const INT=[1,2,4,7,15,30];
const srsAdd=k=>{if(!S.srs[k])S.srs[k]={b:0,d:dayNum()+1}};
const srsDue=()=>Object.entries(S.srs).filter(([k,v])=>v.d<=dayNum()&&WMAP[k]).sort((a,b)=>a[1].d-b[1].d).map(e=>e[0]);
const srsAns=(k,good)=>{const e=S.srs[k];if(!e)return;if(good){e.b=Math.min(e.b+1,INT.length-1);e.d=dayNum()+INT[e.b];if(e.b>=2&&!S.known.includes(k))S.known.push(k)}else{e.b=0;e.d=dayNum()+1}};
const qKey=q=>q.t+"|"+(q.ask||q.snd)+"|"+q.ok;
const misAdd=q=>{const k=qKey(q),o=S.mis[k];S.mis[k]={q:{t:q.t,ask:q.ask,listen:q.listen,vi:q.vi,small:q.small,ko:q.ko,hint:q.hint,opts:q.opts,ok:q.ok,snd:q.snd,v:q.v,wide:q.wide,pk:q.pk},n:(o?o.n:0)+1}};
const misN=()=>Object.keys(S.mis).length;

/* ---- 6 buổi chữ Hangul ---- */
const vEx=v=>VP.includes(v)?["ㄱ","ㄴ","ㅁ"].map(c=>syl(c,v)):[];
const cEx=c=>["ㅏ","ㅓ","ㅗ","ㅜ","ㅣ"].map(v=>syl(c,v));
const VI=(g,r,h)=>({g,r,h,s:syl("ㅇ",g),ex:vEx(g)}),CI=(g,r,h)=>({g,r,h,s:syl(g,"ㅏ"),ex:cEx(g)});
const PI=(g,r,h,s,ex)=>({g,r,h,s,ex,pat:1});
const HG=[
 {t:"Nguyên âm cơ bản (1)",ko:"아어오",intro:"Chào em! Buổi đầu tiên mình học 6 nguyên âm quan trọng nhất. Khi đứng một mình, nguyên âm luôn được viết kèm ㅇ (âm câm) phía trước, ví dụ ㅏ viết là 아. Cô đọc từng chữ, em nghe rồi đọc to theo nhé.",
  it:[VI("ㅏ","a","Mở miệng rộng, đọc như \"a\"."),VI("ㅓ","eo","Gần \"ơ\" nhưng mở miệng rộng hơn, hơi giống \"o\" ngắn."),VI("ㅗ","o","Tròn môi, đọc như \"ô\"."),VI("ㅜ","u","Chu môi, đọc như \"u\"."),VI("ㅡ","eu","Môi dẹt sang hai bên, đọc như \"ư\"."),VI("ㅣ","i","Đọc như \"i\".")]},
 {t:"Nguyên âm cơ bản (2)",ko:"야여요",intro:"Hôm nay thêm 6 nguyên âm nữa. Mẹo: thêm một nét vào ㅏ ㅓ ㅗ ㅜ là thêm âm \"y\" ở đầu: ㅏ → ㅑ (ya).",
  it:[VI("ㅑ","ya","ㅏ thêm một nét: \"ya\"."),VI("ㅕ","yeo","ㅓ thêm một nét: \"yơ\"."),VI("ㅛ","yo","ㅗ thêm một nét: \"yô\"."),VI("ㅠ","yu","ㅜ thêm một nét: \"yu\"."),VI("ㅐ","ae","Gần \"e\" tiếng Việt."),VI("ㅔ","e","Gần \"ê\". Ngày nay người Hàn đọc ㅐ và ㅔ gần như giống nhau.")]},
 {t:"Phụ âm cơ bản (1)",ko:"가나다",intro:"Giờ đến phụ âm. Phụ âm phải đi cùng nguyên âm mới đọc được, nên cô sẽ đọc kèm ㅏ: ㄱ → 가. Em chú ý: nhiều phụ âm Hàn nằm \"giữa\" hai âm tiếng Việt.",
  it:[CI("ㄱ","g/k","Giữa \"g\" và \"c\". Đầu từ nghe gần \"c\" nhẹ."),CI("ㄴ","n","Như \"n\"."),CI("ㄷ","d/t","Giữa \"đ\" và \"t\"."),CI("ㄹ","r/l","Giữa \"r\" và \"l\", lưỡi chạm nhẹ."),CI("ㅁ","m","Như \"m\"."),CI("ㅂ","b/p","Giữa \"b\" và \"p\"."),CI("ㅅ","s","\"x\" nhẹ. Trước ㅣ đọc gần \"sh\": 시.")]},
 {t:"Phụ âm cơ bản (2) & âm bật hơi",ko:"자차카",intro:"Hôm nay học nốt phụ âm cơ bản và 4 âm bật hơi. Âm bật hơi đọc kèm một luồng hơi mạnh, để tay trước miệng sẽ thấy hơi phả ra.",
  it:[CI("ㅇ","câm / ng","Đầu chữ: câm. Cuối chữ: \"ng\"."),CI("ㅈ","j","\"ch\" nhẹ, không bật hơi."),CI("ㅎ","h","Như \"h\"."),CI("ㅊ","ch","\"ch\" bật hơi mạnh."),CI("ㅋ","k","\"kh\" bật hơi: so với ㄱ."),CI("ㅌ","t","\"th\" bật hơi: so với ㄷ."),CI("ㅍ","p","\"ph\" bật hơi: so với ㅂ.")]},
 {t:"Âm căng & nguyên âm ghép",ko:"까와워",intro:"Âm căng viết bằng hai chữ giống nhau (ㄲ). Đọc bằng cách siết cổ họng, mạnh và không bật hơi. Nguyên âm ghép là hai nguyên âm đọc lướt thành một: ㅗ + ㅏ = ㅘ (wa).",
  it:[CI("ㄲ","kk","\"c\" căng, gọn."),CI("ㄸ","tt","\"t\" căng."),CI("ㅃ","pp","\"p\" căng."),CI("ㅆ","ss","\"x\" căng, rít."),CI("ㅉ","jj","\"ch\" căng."),VI("ㅘ","wa","ㅗ + ㅏ: \"oa\"."),VI("ㅝ","wo","ㅜ + ㅓ: \"uơ\"."),VI("ㅚ","oe","Gần \"uê\"."),VI("ㅟ","wi","Gần \"uy\"."),VI("ㅢ","ui","ㅡ + ㅣ: \"ưi\".")]},
 {t:"Patchim & đọc từ đầu tiên",ko:"받침",intro:"Phụ âm cuối gọi là 받침 (patchim), luôn nằm ở đáy khối chữ. Dù có nhiều chữ, patchim chỉ đọc thành 7 âm. Cuối buổi em sẽ tự đọc những từ tiếng Hàn đầu tiên!",
  it:[PI("받침 ㄱ","k","ㄱ ㅋ ㄲ ở cuối → [k], tắc ở họng, không bật ra.","각",["박","국","목"]),PI("받침 ㄴ","n","Đọc [n].","간",["안","눈","산"]),PI("받침 ㄷ","t","ㄷ ㅅ ㅈ ㅊ ㅌ ㅎ ở cuối → [t], tắc lại.","갇",["곧","듣","맏"]),PI("받침 ㄹ","l","Đọc [l], lưỡi cong nhẹ.","갈",["물","발","길"]),PI("받침 ㅁ","m","Ngậm môi: [m].","감",["밤","몸","김"]),PI("받침 ㅂ","p","ㅂ ㅍ ở cuối → [p], ngậm môi không bật hơi.","갑",["밥","입","집"]),PI("받침 ㅇ","ng","Đọc [ng] như tiếng Việt.","강",["방","공","성"])],
  words:["한국","사람","학생","이름","가방","시계","밥","물"]}
];
const HGALL=HG.flatMap(h=>h.it);
const bPack=s=>"b"+Math.floor((s.charCodeAt(0)-0xAC00)/588);

/* ---- danh sách 40 ngày ---- */
const DAYS=[];
HG.forEach((h,i)=>DAYS.push({ty:"hg",i,t:h.t,ko:h.ko,sub:"Chữ Hangul",pass:.7}));
DAYS.push({ty:"hgt",t:"Kiểm tra chữ Hangul",ko:"시험",sub:"Kiểm tra · cần 80%",pass:.8});
LS.forEach(l=>{DAYS.push({ty:"la",l:l.id,t:`Bài ${l.id} · ${l.vi}`,ko:l.ko,sub:"Học mới: từ vựng + ngữ pháp",pass:.7});
 DAYS.push({ty:"lb",l:l.id,t:`Bài ${l.id} · ${l.vi}`,ko:l.ko,sub:"Hội thoại · phát âm · kiểm tra bài",pass:.8});
 if(l.id%5==0)DAYS.push(l.id==15?{ty:"ck",from:1,to:15,t:"Thi cuối khoá Sơ cấp 1",ko:"졸업",sub:"Thi tổng hợp · cần 80%",pass:.8}:{ty:"ck",from:l.id-4,to:l.id,t:`Kiểm tra giữa khoá · Bài ${l.id-4}–${l.id}`,ko:"시험",sub:"Kiểm tra · cần 80%",pass:.8})});
const ND=DAYS.length;
const dayDone=n=>!!S.prog[n];
const curDay=()=>Math.min(S.cur||1,ND);

/* ---- câu hỏi ---- */
const vo=(l,t)=>{const sp=[...new Set(l.talk.map(x=>x[0]))];return SPK[t[0]]||(sp.indexOf(t[0])%2?"m":"f")};
function letterQ(it,pool,kind){const o=[it];for(const x of shuf(pool))if(o.length<4&&!o.some(y=>y.r==x.r||y.g==x.g))o.push(x);const s=shuf(o);
 return kind?{t:"Nghe và chọn đúng chữ",listen:1,ok:it.pat?it.s:it.g,opts:s.map(x=>x.pat?x.s:x.g),ko:1,snd:it.s,sk:"letter"}
 :{t:it.pat?"Patchim này đọc là âm gì?":"Chữ này đọc là gì?",ask:it.pat?it.s:it.g,ok:it.r,opts:s.map(x=>x.r),snd:it.s,sk:"letter"}}
const readQ=(w,pool)=>{const o=shuf([w,...shuf(pool.filter(x=>x[0]!=w[0])).slice(0,3)]);return{t:"Từ này đọc (phiên âm) là gì?",ask:w[0],ok:w[1],opts:o.map(x=>x[1]),snd:w[0],sk:"letter"}};
const drillQ=d=>({t:"Chọn đáp án đúng điền vào chỗ trống",ask:d[0],small:1,ok:d[1],opts:shuf(d[2]),ko:1,hint:d[3],snd:/[→=]/.test(d[0])?d[1]:d[0].replace("___",d[1]),sk:"gram"});
function talkQ(l,j,kind){const t=l.talk[j],o=shuf([t,...shuf(l.talk.filter((x,i)=>i!=j)).slice(0,3)]);
 return kind?{t:"Nghe và chọn câu vừa nghe",listen:1,ok:t[1],opts:o.map(x=>x[1]),ko:1,snd:t[1],v:vo(l,t),wide:1,sk:"talk"}
 :{t:"Câu này nghĩa là gì?",ask:t[1],small:1,ok:t[2],opts:o.map(x=>x[2]),snd:t[1],v:vo(l,t),wide:1,sk:"talk"}}
const vQ=(w,pool,k)=>{const q=vocabQ(w,pool,k);q.sk=k==2?"listen":"vocab";q.w=w[0];return q};
const SKN={letter:"Chữ cái",vocab:"Từ vựng",listen:"Nghe",gram:"Ngữ pháp",talk:"Hội thoại",review:"Ôn bài cũ"};

/* ---- dựng một buổi học ---- */
function buildDay(n){const d=DAYS[n-1],C=[],P=new Set();const T=(say,btn)=>C.push({k:"t",say,btn});const Qp=q=>C.push({k:"q",q});
 const rev=()=>{const due=srsDue().slice(0,8);if(!due.length)return;due.forEach(k=>P.add("l"+WMAP[k].l));
  T(`Trước tiên mình ôn ${due.length} từ cũ đã đến lúc cần nhắc lại. Phần này không tính vào điểm đạt, nhưng giúp em nhớ lâu.`);
  due.forEach((k,i)=>{const {w,l}=WMAP[k];const q=vQ(w,LS.find(x=>x.id==l).words,i%3);q.rev=1;q.sk="review";Qp(q)})};
 if(d.ty=="hg"){const h=HG[d.i],learned=HG.slice(0,d.i+1).flatMap(x=>x.it);P.add("hg");
  h.it.forEach(it=>{P.add(bPack(it.s));it.ex.forEach(s=>P.add(bPack(s)))});
  T(h.intro,"Bắt đầu →");
  if(d.i>0){const prev=HG.slice(0,d.i).flatMap(x=>x.it);T("Khởi động: nhắc lại vài chữ của buổi trước.");shuf(prev).slice(0,3).forEach((it,j)=>Qp(letterQ(it,prev,j%2)))}
  for(let c=0;c<h.it.length;c+=3){const ch=h.it.slice(c,c+3);ch.forEach(it=>C.push({k:"letter",it}));
   T(`Kiểm tra nhanh ${ch.length} chữ vừa học nhé.`);ch.forEach((it,j)=>Qp(letterQ(it,learned,(c+j)%2)))}
  if(h.words){const ws=h.words.map(k=>WMAP[k].w);h.words.forEach(k=>P.add("l"+WMAP[k].l));
   T("Giỏi lắm! Giờ em đã đọc được từ thật rồi. Nhìn từng chữ, tự đọc thầm trước, rồi nghe cô đọc để so.");ws.forEach(w=>C.push({k:"word",w}));
   T("Thử đọc lại không cần nhìn nghĩa nhé.");shuf(ws).slice(0,5).forEach(w=>Qp(readQ(w,ws)))}
 }
 if(d.ty=="hgt"){P.add("hg");const ws=HG[5].words.map(k=>WMAP[k].w);HG[5].words.forEach(k=>P.add("l"+WMAP[k].l));
  T("Bài kiểm tra chữ Hangul: 15 câu gồm đọc chữ, nghe chữ và đọc từ. Cần đúng 80% để bắt đầu học Bài 1. Bình tĩnh nhé!","Làm bài →");
  shuf(HGALL).slice(0,5).forEach(it=>Qp(letterQ(it,HGALL,0)));shuf(HGALL).slice(0,5).forEach(it=>Qp(letterQ(it,HGALL,1)));shuf(ws).slice(0,5).forEach(w=>Qp(readQ(w,ws)))}
 if(d.ty=="la"||d.ty=="lb"){const l=LS.find(x=>x.id==d.l);P.add("l"+l.id);
  if(d.ty=="la"){
   T(`Hôm nay mình học Bài ${l.id}: ${l.ko} (${l.vi}). Mục tiêu: ${l.goal} Buổi này gồm ${l.words.length} từ mới và ${l.grammar.length} điểm ngữ pháp.`,"Bắt đầu →");rev();
   T("Từ mới: nghe cô đọc, nhìn kỹ chữ, rồi đọc to theo 2–3 lần. Cứ 4 từ cô sẽ hỏi lại ngay.");
   for(let c=0;c<l.words.length;c+=4){const ch=l.words.slice(c,c+4);ch.forEach(w=>C.push({k:"word",w}));ch.forEach((w,j)=>Qp(vQ(w,l.words,(c+j)%3)))}
   T("Từ vựng xong rồi! Giờ cô giảng ngữ pháp. Em đọc kỹ giải thích và bấm 🔊 nghe từng ví dụ.");l.grammar.forEach(g=>C.push({k:"gram",g}));
   T("Áp dụng ngay ngữ pháp vừa học:");l.drill.slice(0,Math.ceil(l.drill.length/2)).forEach(x=>Qp(drillQ(x)));
  }else{
   T(`Hôm nay mình hoàn thành Bài ${l.id}: nghe hội thoại, luyện phát âm, tìm hiểu văn hoá và làm bài kiểm tra cuối bài.`,"Bắt đầu →");rev();
   T("Nghe đoạn hội thoại ít nhất 2 lần: lần đầu nghe tổng thể, lần sau bấm từng câu và đọc theo.");C.push({k:"talk",l});
   T("Em hiểu hội thoại chưa? Cô hỏi 3 câu nhé.");const js=shuf(l.talk.map((_,i)=>i)).slice(0,3);js.forEach((j,i)=>Qp(talkQ(l,j,i==2?1:0)));
   C.push({k:"pron",l});C.push({k:"cult",l});
   const test=[...shuf(l.words).slice(0,6).map((w,i)=>vQ(w,l.words,i%3)),...l.drill.map(drillQ),talkQ(l,Math.floor(Math.random()*l.talk.length),1)];
   T(`Bài kiểm tra cuối Bài ${l.id}: ${test.length} câu, cần đúng 80% cả buổi để qua bài.`,"Làm bài →");test.forEach(Qp);
  }}
 if(d.ty=="ck"){const ls=LS.filter(l=>l.id>=d.from&&l.id<=d.to),fin=d.to==15&&d.from==1;ls.forEach(l=>P.add("l"+l.id));
  const ws=ls.flatMap(l=>l.words),nv=fin?12:10,ng=fin?8:6,nt=fin?5:4;
  T(`${d.t}: ${nv+ng+nt} câu tổng hợp từ vựng, nghe, ngữ pháp và hội thoại của Bài ${d.from}–${d.to}. Cần đúng 80%. Cuối bài cô sẽ nhận xét từng kỹ năng.`,"Làm bài →");
  shuf(ws).slice(0,nv).forEach((w,i)=>Qp(vQ(w,ws,i%3)));shuf(ls.flatMap(l=>l.drill)).slice(0,ng).forEach(x=>Qp(drillQ(x)));
  for(let i=0;i<nt;i++){const l=ls[Math.floor(Math.random()*ls.length)];Qp(talkQ(l,Math.floor(Math.random()*l.talk.length),i%2))}}
 C.push({k:"end"});return{n,d,cards:C,packs:[...P],i:0,ok:0,tot:0,sk:{},wrong:[],fin:false}}

/* ---- trình chiếu buổi học ---- */
let SES=null;const PRAISE=["잘했어요! Giỏi lắm!","맞아요! Chính xác!","좋아요! Tốt lắm!","완벽해요! Hoàn hảo!","최고! Tuyệt vời!"];
const tRow=(txt,id="tsay")=>`<div class="teach"><div class="ava ko" aria-hidden="true">하나</div><div><div class="tname">Cô Hana</div><div class="say" id="${id}">${txt}</div></div></div>`;
function session(n){
 if(n>curDay()&&!(n==ND+1)){location.hash="lo-trinh";return}
 if(!SES||SES.n!=n){SES=buildDay(n);app.innerHTML=`<div class="ses">${tRow("Cô đang chuẩn bị bài học…")}</div>`;const s=SES;Promise.all(s.packs.map(loadPack)).then(()=>{if(SES===s)paintSes()});return}
 paintSes()}
function paintSes(){const s=SES,c=s.cards[s.i],d=s.d,pct=Math.round(s.i/(s.cards.length-1)*100);
 const top=`<div class="stop"><a class="back" href="#home" style="margin:0">✕ Dừng</a><div class="qbar" style="flex:1;margin:0"><i style="width:${pct}%"></i></div><b>Ngày ${s.n}</b></div><p class="lead" style="margin:6px 0 16px">${esc(d.t)} · ${esc(d.sub)}</p>`;
 const nextBtn=(lbl="Tiếp →")=>`<div class="row center" style="margin-top:18px"><button class="btn" id="go">${lbl}</button></div>`;
 let say="",body="";
 if(c.k=="t"){say=esc(c.say);body=nextBtn(c.btn)}
 if(c.k=="letter"){const it=c.it;say=it.pat?`Patchim mới: <b class="ko">${esc(it.g)}</b>. ${esc(it.h)}`:`Chữ mới: <b class="ko">${esc(it.g)}</b> đọc là <b>${esc(it.r)}</b>. ${esc(it.h)} Em đọc to theo 3 lần nhé.`;
  body=`<div class="card2"><div class="ask ko">${it.pat?squares(it.s):squares(it.g)}</div><div class="big2">${esc(it.r)}</div>
  ${it.ex.length?`<p class="lead" style="margin:10px auto 6px">Bấm để nghe thêm ví dụ:</p><div class="row center">${it.ex.map(x=>`<button class="chip" data-say="${x}">${x}</button>`).join("")}</div>`:""}
  <div class="row center" style="margin-top:16px"><button class="btn ghost" data-say="${esc(it.s)}">🔊 Nghe lại</button></div></div>${nextBtn("Em nhớ rồi →")}`}
 if(c.k=="word"){const w=c.w;srsAdd(w[0]);say=`Từ mới: <b class="ko">${esc(w[0])}</b> nghĩa là “${esc(w[2])}”. Nghe rồi đọc theo nhé.`;
  body=`<div class="card2"><div class="ask ko s">${esc(w[0])}</div><div class="big2">${esc(w[1])}</div><p style="font-size:22px;font-weight:800;color:var(--blue);margin:6px 0">${esc(w[2])}</p>
  <div class="row center"><button class="btn ghost" data-say="${esc(w[0])}">🔊 Nghe lại</button></div></div>${nextBtn("Em nhớ rồi →")}`}
 if(c.k=="gram"){const g=c.g;say="Điểm ngữ pháp: đọc kỹ phần giải thích, rồi bấm 🔊 nghe từng câu ví dụ và đọc theo.";
  body=`<div class="gram" style="text-align:left"><div class="p">${esc(g.p)}</div><p style="margin:0 0 8px">${esc(g.d)}</p>${g.ex.map(e=>`<div class="ex"><button class="ic" data-say="${esc(e[0])}" aria-label="Nghe">🔊</button><div><div class="kx">${esc(e[0])}</div><div class="vx">${esc(e[1])}</div></div></div>`).join("")}</div>${nextBtn("Em hiểu rồi →")}`}
 if(c.k=="talk"){const l=c.l;say="Bấm ▶ để nghe cả đoạn, sau đó bấm từng câu để nghe lại và đọc theo vai.";
  const sp=[...new Set(l.talk.map(t=>t[0]))];
  body=`<div class="row" style="margin-bottom:12px"><button class="btn" id="play">▶ Nghe cả đoạn</button></div><div class="chat">${l.talk.map((t,j)=>`<button class="bub ${sp.indexOf(t[0])%2?"r":""}" data-i="${j}"><span class="who ko">${esc(t[0])}</span><span class="kx">${esc(t[1])}</span><span class="vx">${esc(t[2])}</span></button>`).join("")}</div>${nextBtn("Em nghe xong rồi →")}`}
 if(c.k=="pron"){const l=c.l;say=`Phát âm: ${esc(l.pron.t)}. Nghe kỹ cách đọc trong ngoặc vuông và đọc theo.`;
  body=`<div class="box b" style="text-align:left"><p style="margin-top:0">${esc(l.pron.d)}</p>${l.pron.ex.map(e=>`<div class="ex"><button class="ic" data-say="${esc(e[0])}" aria-label="Nghe">🔊</button><div><div class="kx">${esc(e[0])}</div><div class="vx ko">${esc(e[1])}</div></div></div>`).join("")}</div>${nextBtn()}`}
 if(c.k=="cult"){say="Một chút văn hoá Hàn Quốc liên quan đến bài:";body=`<div class="box" style="text-align:left"><h3>🇰🇷 Văn hoá</h3><p style="margin:0">${esc(c.l.culture)}</p></div>${nextBtn()}`}
 if(c.k=="q"){say=c.q.rev?"Ôn bài cũ:":"Câu hỏi:";body=`<div class="q" id="qq"></div><div id="after"></div>`}
 if(c.k=="end"){finishSes();return}
 app.innerHTML=`<div class="ses">${top}${tRow(say)}${body}</div>`;
 const go=$("#go");if(go)go.onclick=()=>{stopAll();s.i++;paintSes();scrollTo({top:0})};
 if(c.k=="letter")sayNow(c.it.s,.8);
 if(c.k=="word")sayNow(c.w[0]);
 if(c.k=="talk"){const l=c.l,bubs=[...app.querySelectorAll(".bub")],one=j=>bubs.forEach(b=>b.classList.toggle("play",b.dataset.i==j));
  bubs.forEach(b=>b.onclick=()=>{const t=l.talk[b.dataset.i];stopAll();say(t[1],{v:vo(l,t),start:()=>one(b.dataset.i),end:()=>one(-1)})});
  $("#play").onclick=()=>{stopAll();l.talk.forEach((t,j)=>say(t[1],{v:vo(l,t),start:()=>one(j),end:()=>one(-1)}))}}
 if(c.k=="q"){const q=c.q;renderQ($("#qq"),q,good=>{
   const k=q.sk||"vocab";s.sk[k]=s.sk[k]||{ok:0,n:0};s.sk[k].n++;if(good)s.sk[k].ok++;
   if(!q.rev){s.tot++;if(good)s.ok++}
   if(q.w)srsAns(q.w,good);
   if(!good){misAdd(q);s.wrong.push(q)}
   $("#tsay").innerHTML=good?PRAISE[Math.floor(Math.random()*PRAISE.length)]:`Chưa đúng rồi. Đáp án là <b class="ko">${esc(q.ok)}</b>.${q.hint?" Mẹo: "+esc(q.hint)+".":""} Cô đã ghi câu này vào sổ lỗi sai để em ôn lại.`;
   $("#after").innerHTML=nextBtn(s.cards[s.i+1].k=="end"?"Xem kết quả →":"Tiếp →");const g2=$("#go");g2.onclick=()=>{stopAll();s.i++;paintSes();scrollTo({top:0})};g2.focus();save()})}
}
function finishSes(){const s=SES,d=s.d,p=s.tot?s.ok/s.tot:1,pct=Math.round(p*100),pass=p>=d.pass;
 if(!s.fin){s.fin=true;addXp(10+s.ok*2);
  if(pass){const old=S.prog[s.n];if(!old||old.skip||pct>=old.sc)S.prog[s.n]={sc:pct,at:dayNum()};if((S.cur||1)<=s.n)S.cur=s.n+1;
   if(d.ty=="lb"){const st=p>=.9?3:2;if(st>(S.stars[d.l]||0))S.stars[d.l]=st}
   if(d.ty=="hg")HG[d.i].it.forEach(it=>{if(!it.pat&&!S.heard.includes(it.g))S.heard.push(it.g)})}
  save()}
 const sk=Object.entries(s.sk).filter(([k])=>k!="review"),weak=sk.filter(([k,v])=>v.n&&v.ok/v.n<.7).map(([k])=>SKN[k]);
 const rv=s.sk.review;
 let msg=pass?(p>=.9?`Xuất sắc! Em đúng ${s.ok}/${s.tot} câu (${pct}%). Em nắm bài rất chắc.`:`Tốt lắm, em đã đạt ${pct}% (${s.ok}/${s.tot} câu).`)+(weak.length?` Phần ${weak.join(", ")} còn hơi yếu, cô sẽ cho ôn lại ở các buổi sau.`:"")
  +(s.n<ND?" Nhớ học đều mỗi ngày: mai mình học Ngày "+(s.n+1)+" nhé.":" Em đã hoàn thành toàn bộ khoá Sơ cấp 1. 축하해요! Chúc mừng em!")
  :`Em được ${pct}% (${s.ok}/${s.tot} câu), chưa đạt mức ${Math.round(d.pass*100)}% của buổi này.${weak.length?" Cô thấy em còn yếu phần "+weak.join(", ")+".":""} Em xem lại bài rồi làm lại buổi này nhé. Sai là chuyện bình thường khi học, quan trọng là sửa được!`;
 if(rv&&rv.n)msg+=` Phần ôn bài cũ: nhớ ${rv.ok}/${rv.n} từ.`;
 const libLink=d.l?`<a class="btn ghost" href="#bai-${d.l}">📘 Xem lại Bài ${d.l}</a>`:d.ty=="hg"||d.ty=="hgt"?`<a class="btn ghost" href="#hangul">🔤 Xem lại bảng chữ</a>`:"";
 app.innerHTML=`<div class="ses"><div class="stop"><a class="back" href="#home" style="margin:0">← Hôm nay</a><div class="qbar" style="flex:1;margin:0"><i style="width:100%"></i></div><b>Ngày ${s.n}</b></div>
 <div class="card2" style="margin:16px 0"><div class="stars">${pass?(p>=.9?"★★★":"★★☆"):"☆☆☆"}</div><h2 style="margin:6px 0">${pass?"Đạt yêu cầu":"Chưa đạt"} · ${pct}%</h2><p class="lead" style="margin:0 auto">${esc(d.t)}</p></div>
 ${tRow(esc(msg))}
 ${sk.length?`<h3 style="margin-top:22px">Kết quả theo kỹ năng</h3><div class="skl">${sk.map(([k,v])=>`<div class="sk"><span>${SKN[k]}</span><span class="tr"><i style="width:${Math.round(v.ok/v.n*100)}%"></i></span><b>${v.ok}/${v.n}</b></div>`).join("")}</div>`:""}
 ${s.wrong.length?`<h3 style="margin-top:22px">Câu em làm sai (đã lưu vào sổ lỗi sai)</h3><ul class="wl">${s.wrong.map(q=>`<li><span>${esc(q.ask||"🔊 nghe")}</span> → <b class="ko">${esc(q.ok)}</b></li>`).join("")}</ul>`:""}
 <div class="row center" style="margin-top:24px">${pass&&s.n<ND?`<a class="btn" href="#hoc-${s.n+1}">Học tiếp Ngày ${s.n+1} →</a>`:""}${!pass?`<button class="btn" id="redo">Làm lại buổi này</button>`:""}${libLink}<a class="btn ghost" href="#home">Về trang Hôm nay</a></div></div>`;
 const r=$("#redo");if(r)r.onclick=()=>{SES=null;session(s.n)}}

/* ---- trang Hôm nay ---- */
function todayPage(){
 const h=new Date().getHours(),hi=h<11?"Chào buổi sáng":h<18?"Chào buổi chiều":"Chào buổi tối";
 if(!S.cur){app.innerHTML=`<div class="ses">${tRow(`${hi}! Cô là <b>cô Hana</b>, cô sẽ dạy em tiếng Hàn theo lộ trình <b>${ND} ngày</b> (8 tuần, mỗi ngày khoảng 20 phút), theo khung giáo trình Tiếng Hàn tổng hợp Sơ cấp 1. Mỗi buổi cô dạy từng phần nhỏ, hỏi bài ngay, chấm điểm và nhắc em ôn từ cũ đúng lúc.<br><br>Trước khi bắt đầu, cho cô hỏi: <b>em đã đọc được chữ Hàn (Hangul) chưa?</b>`)}
  <div class="row center" style="margin-top:20px"><button class="btn" id="o1">Chưa, em bắt đầu từ đầu</button><button class="btn ghost" id="o2">Em đọc được rồi, kiểm tra giúp em</button></div><div class="q" id="pl" style="margin-top:24px"></div></div>`;
  $("#o1").onclick=()=>{S.cur=1;save();todayPage()};
  $("#o2").onclick=()=>{const pool=HGALL.filter(x=>!x.pat);P0().then(()=>{runQuiz($("#pl"),Array.from({length:10},(_,i)=>letterQ(shuf(pool)[0],pool,i%2)),sc=>{
   if(sc.ok>=8){S.cur=8;for(let i=1;i<=7;i++)if(!S.prog[i])S.prog[i]={sc:null,skip:1,at:dayNum()};HGALL.forEach(it=>{if(!it.pat&&!S.heard.includes(it.g))S.heard.push(it.g)})}else S.cur=1;save();
   return `${tRow(sc.ok>=8?`Rất tốt! Em đọc chữ Hàn đã vững (${sc.ok}/10). Cô cho em bắt đầu từ <b>Ngày 8 · Bài 1</b>.`:`Em được ${sc.ok}/10. Mình nên học lại chữ Hangul cho chắc nhé, chỉ mất 7 ngày thôi. Cô cho em bắt đầu từ <b>Ngày 1</b>.`)}<div class="row center" style="margin-top:16px"><a class="btn" href="#hoc-${S.cur}">Vào học Ngày ${S.cur} →</a></div>`})})};
  return}
 const n=curDay(),fin=(S.cur||1)>ND,d=DAYS[n-1],due=srsDue().length,doneN2=Object.keys(S.prog).length,pct=Math.round(doneN2/ND*100);
 const doneToday=Object.values(S.prog).some(p=>p.at==dayNum()&&!p.skip),wk=Math.ceil(n/5);
 const msg=fin?"Em đã hoàn thành cả khoá Sơ cấp 1! Hằng ngày em vẫn nên vào ôn từ đến hạn và sổ lỗi sai để không quên nhé."
  :doneToday?`Hôm nay em đã học xong một buổi rồi, giỏi lắm! Muốn nhớ lâu thì nên để mai học tiếp <b>Ngày ${n}</b>. Còn nếu em vẫn còn sức thì có thể học luôn.`
  :`${hi}! Hôm nay mình học <b>Ngày ${n}: ${esc(d.t)}</b> (${esc(d.sub)}). Khoảng 20 phút thôi, cô dạy đến đâu hỏi đến đó.${due?` Có <b>${due} từ cũ</b> đến hạn ôn, cô sẽ cho ôn ở đầu buổi.`:""}`;
 const parts={hg:["Khởi động","Học chữ mới + nghe","Hỏi nhanh sau mỗi 3 chữ"],hgt:["15 câu đọc, nghe chữ và từ","Cần đúng 80%"],la:["Ôn từ đến hạn","Từ vựng mới (hỏi sau mỗi 4 từ)","Ngữ pháp + áp dụng"],lb:["Ôn từ đến hạn","Hội thoại + câu hỏi hiểu","Phát âm, văn hoá","Kiểm tra cuối bài · 80%"],ck:["Kiểm tra tổng hợp","Nhận xét theo kỹ năng","Cần đúng 80%"]}[d.ty];
 app.innerHTML=`${tRow(msg)}
 <div class="hero" style="margin-top:20px">
  ${fin?`<a class="next" href="#on-tap" style="text-decoration:none;color:inherit"><span class="k">Hoàn thành khoá học</span><span class="t ko">${squares("졸업")}</span><span class="v">Ôn tập hằng ngày</span><span><span class="btn">Ôn tập →</span></span></a>`
  :`<a class="next" href="#hoc-${n}" style="text-decoration:none;color:inherit"><span class="k">Ngày ${n} / ${ND} · Tuần ${wk}</span><span class="t ko">${squares(d.ko)}</span>
   <span class="v">${esc(d.t)}</span><ul class="parts">${parts.map(x=>`<li>${x}</li>`).join("")}</ul><span><span class="btn">${dayDone(n)?"Học lại":"Bắt đầu buổi học"} →</span></span></a>`}
  <div class="prog"><span>Tiến độ lộ trình</span><span class="big">${pct}%</span><div class="track"><i style="width:${pct}%"></i></div>
   <ul><li>📅 ${doneN2} / ${ND} ngày đã đạt</li><li>🔥 Chuỗi ${streak()} ngày học</li><li>🧠 ${Object.keys(S.srs).length} từ đang ghi nhớ · ${due} từ đến hạn ôn</li><li>📕 <a href="#on-tap" style="color:#fff">${misN()} câu trong sổ lỗi sai</a></li></ul></div></div>
 <h2>Tuần ${wk}</h2><div class="days">${DAYS.slice((wk-1)*5,wk*5).map((x,j)=>dayRow(x,(wk-1)*5+j+1)).join("")}</div>
 <p style="margin-top:16px"><a class="btn ghost" href="#lo-trinh">Xem toàn bộ lộ trình ${ND} ngày →</a></p>`;
}
const dayRow=(x,i)=>{const p=S.prog[i],lock=i>curDay()&&!p,cur=i==curDay()&&(S.cur||1)<=ND;
 return `<${lock?"div":"a"} class="day ${p?"done":""} ${cur?"cur":""} ${lock?"lock":""}" ${lock?"":`href="#hoc-${i}"`}><span class="dn">${i}</span><span><b>${esc(x.t)}</b><br><small>${esc(x.sub)}</small></span><span class="ds">${p?(p.skip?"Bỏ qua":"✓ "+p.sc+"%"):cur?"▶ Học":"🔒"}</span></${lock?"div":"a"}>`};
function planPage(){
 const W=Math.ceil(ND/5);
 app.innerHTML=`<h1>Lộ trình ${ND} ngày</h1><p class="lead">Mỗi ngày một buổi khoảng 20 phút, 5 buổi một tuần, xong trong 8 tuần. Buổi sau chỉ mở khi buổi trước đạt yêu cầu: buổi học mới cần 70%, buổi kiểm tra cần 80%. Từ đã học được tự động nhắc ôn sau 1, 2, 4, 7, 15 và 30 ngày.</p>
 <div class="legend"><span><i class="lg h"></i>Tuần 1–2: chữ Hangul và Bài 1–2</span><span><i class="lg"></i>Tuần 2–8: Bài 1–15 (mỗi bài 2 ngày)</span><span><i class="lg t"></i>Kiểm tra: sau Bài 5, Bài 10 và thi cuối khoá</span></div>
 ${Array.from({length:W},(_,w)=>{const ds=DAYS.slice(w*5,w*5+5);const ls=[...new Set(ds.filter(x=>x.l).map(x=>x.l))];
  return `<h2>Tuần ${w+1} <small class="wsub">${ds.some(x=>x.ty=="hg")?"Chữ Hangul":""}${ds.some(x=>x.ty=="hg")&&ls.length?" · ":""}${ls.length?"Bài "+ls[0]+(ls.length>1?"–"+ls[ls.length-1]:""):""}${ds.some(x=>x.ty=="ck"||x.ty=="hgt")?" · có kiểm tra":""}</small></h2><div class="days">${ds.map((x,j)=>dayRow(x,w*5+j+1)).join("")}</div>`}).join("")}
 <p class="lead" style="margin-top:24px">Muốn xem bài tự do (không tính lộ trình)? Vào <a href="#thu-vien">Thư viện bài</a>.</p>`}
const P0=()=>loadPack("hg");
