/* 讀圖教練、觀念拆解、生活應用。資料寫在 data/l0N.js 的 figs / chain / life。
   figs 的熱區 [x0,y0,x1,y1] 和 crop 用同一套課本座標 (pt)，畫面上再換算成百分比。 */
const KIND={看:{c:1,n:'看',d:'重點在圖上哪裡？'},比:{c:2,n:'比',d:'哪裡不一樣？'},因:{c:3,n:'因',d:'為什麼會這樣？'},用:{c:4,n:'用',d:'所以代表什麼？'}};
const figById=id=>{for(const c of CH){const f=c.figs.find(x=>x.id===id); if(f) return f;}};
const figState={};
function qFig(q){ if(q.pic) return `<div class="qfig own">${QP[q.pic]()}</div>`; if(!q.fig) return ''; const f=figById(q.fig); return `<div class="qfig"><img src="img/${f.src}.jpg" alt="${f.title}"></div>`; }
function figBox(id){ return `<div class="fig" data-fig="${id}"></div>`; }
function mountFigs(){ document.querySelectorAll('[data-fig]').forEach(el=>drawFig(el,figById(el.dataset.fig))); }
function boxCSS(f,a,pad){ const [x0,y0,x1,y1]=f.crop,w=x1-x0,h=y1-y0,p=pad||0; return `left:${(a[0]-p-x0)/w*100}%;top:${(a[1]-p-y0)/h*100}%;width:${(a[2]-a[0]+2*p)/w*100}%;height:${(a[3]-a[1]+2*p)/h*100}%`; }
function drawFig(el,f){
  const st=figState[f.id]=figState[f.id]||{i:0,miss:0,log:[],bad:null,fb:''}; const s=f.steps[st.i]; const end=!s;
  const tap=s&&s.at;
  const marks=f.steps.slice(0,st.i).map((x,k)=>x.at?x.at.map(a=>`<div class="mk ${end||k===st.i-1?'':'old'}" style="${boxCSS(f,a)}"><i>${k+1}</i></div>`).join(''):'').join('')
    +(tap&&st.miss>1?s.at.map(a=>`<div class="mk" style="${boxCSS(f,a)}"><i>?</i></div>`).join(''):'');
  el.innerHTML=`<header><b>${f.title}</b><span>課本圖 ${f.no}・p.${f.page}</span>${done[f.id]?'<span class="ok">✔ 已完成</span>':''}</header>
   <p class="first">${f.first}</p>
   <div class="figimg ${tap?'pick':''}"><div><img src="img/${f.src}.jpg" alt="${f.title}">${marks}${st.bad?`<span class="miss" style="left:${st.bad[0]*100}%;top:${st.bad[1]*100}%">✕</span>`:''}</div></div>
   <div class="figstep"><div class="kbar">${f.steps.map((x,k)=>`<span class="${k===st.i?'on k-'+KIND[x.k].c:k<st.i?'ok':''}">${k+1} ${x.k}</span>`).join('')}</div>
   ${st.log.length?`<ol class="figlog">${st.log.map(l=>`<li><span class="kk k-${KIND[l[0]].c}">${l[0]}</span><span>${l[1]}</span></li>`).join('')}</ol>`:''}
   ${end?`<div class="take">${f.take}</div><div class="row"><button class="ghost" data-a="re">再讀一次</button>${el.dataset.list?'<button class="next" data-a="nx">下一張圖</button>':''}</div>`
    :`<p class="q">${s.q}</p>${tap?`<p class="tapme">👆 直接在圖上點出來</p>`:`<div class="opts">${s.o.map((o,i)=>`<button class="opt" data-o="${i}" ${st.no&&st.no.includes(i)?'disabled':''}><span>${o}</span></button>`).join('')}</div>`}
     ${st.fb?`<div class="fb hint">${st.fb}</div>`:''}${tap?`<div class="row"><button class="ghost small" data-a="show">找不到，告訴我在哪裡</button></div>`:''}`}</div>`;
  const pass=()=>{ st.log.push([s.k,s.why]); st.i++; st.miss=0; st.bad=null; st.fb=''; st.no=null; if(st.i>=f.steps.length){ markDone(f.id); renderMap(); } drawFig(el,f); };
  const fail=t=>{ if(!st.miss) miss(f.tag); st.miss++; st.fb=t; drawFig(el,f); };
  const box=el.querySelector('.figimg>div');
  if(tap) box.onclick=e=>{ const r=box.getBoundingClientRect(),u=(e.clientX-r.left)/r.width,v=(e.clientY-r.top)/r.height; const [x0,y0,x1,y1]=f.crop; const x=x0+u*(x1-x0),y=y0+v*(y1-y0),p=(x1-x0)*.015;
    if(s.at.some(a=>x>=a[0]-p&&x<=a[2]+p&&y>=a[1]-p&&y<=a[3]+p)) pass(); else { st.bad=[u,v]; fail(s.h+(st.miss>=1?'　紅框就是要看的地方。':'')); } };
  el.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{ const i=+b.dataset.o; if(i===s.a) pass(); else { st.no=(st.no||[]).concat(i); fail((s.hs&&s.hs[i])||s.h||'再看一次圖。'); } });
  el.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{ const a=b.dataset.a; if(a==='show') pass(); else if(a==='re'){ delete figState[f.id]; drawFig(el,f); } else { const L=C.figs,n=L[(L.indexOf(f)+1)%L.length]; curFig=n.id; vFigs(); el=document.querySelector('.fig'); if(el) el.scrollIntoView(); } });
}
let curFig=null;
function vFigs(){
  if(!C.figs.some(f=>f.id===curFig)) curFig=(C.figs.find(f=>!done[f.id])||C.figs[0]).id;
  $('#view').innerHTML=`<h1>讀圖教練</h1><p class="lede">選一張課本圖，跟著 <b>看 → 比 → 因 → 用</b> 把重點找出來。</p>
   <div class="figlist">${C.figs.map(f=>`<button data-f="${f.id}" class="${f.id===curFig?'on':''}"><img src="img/${f.src}.jpg" alt="" loading="lazy"><b>${f.title}</b><span class="${done[f.id]?'ok':''}">${done[f.id]?'✔ 完成':'圖 '+f.no}</span></button>`).join('')}</div>
   <div class="fig" data-fig="${curFig}" data-list="1"></div>`;
  mountFigs();
  document.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{curFig=b.dataset.f; vFigs(); document.querySelector('.fig').scrollIntoView();});
}
/* ---------- 觀念拆解：一步一步把因果連起來 ---------- */
const chainState={};
/* 做完的步驟寫成一個完整句子（data/steps.js）；還沒寫句子的課就把題目和答案都列出來 */
function linkText(x,l){ return l?l.replace(/\*(.+?)\*/,'<b>$1</b>'):`${x[0]} <b>${x[1][x[2]]}</b>。${x[3]}`; }
function chainBox(c,id){ return `<div class="chainb" data-chain="${id}"></div>`; }
function bindChain(c,id){ const el=document.querySelector(`[data-chain="${id}"]`); if(!el) return; const st=chainState[id]=chainState[id]||{i:0,fb:'',no:[]};
  const s=c.s[st.i];
  el.innerHTML=`<h3>觀念拆解：${c.t}</h3><div class="links">${c.s.slice(0,st.i).map((x,k)=>`<div class="link">${linkText(x,(STEPTXT[id]||[])[k])}</div><div class="arrow" aria-hidden="true">↓</div>`).join('')}
   ${s?`<div class="ask"><b>${s[0]}</b><div class="cl2">${s[1].map((o,i)=>`<button class="opt" data-o="${i}" ${st.no.includes(i)?'disabled':''}><span>${o}</span></button>`).join('')}</div>${st.fb?`<div class="cluefb">${st.fb}</div>`:''}</div>`:`<div class="take">${c.end}</div><div class="figstep" style="padding:0"><div class="row"><button class="ghost small" data-re>重新拆一次</button></div></div>`}</div>`;
  el.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{ if(+b.dataset.o===s[2]){st.i++;st.fb='';st.no=[];} else {st.no.push(+b.dataset.o);st.fb='不是這個。'+s[3];} bindChain(c,id); });
  const r=el.querySelector('[data-re]'); if(r) r.onclick=()=>{delete chainState[id];bindChain(c,id);};
}
/* ---------- 生活應用 ---------- */
const LCAT={環境:4,飲食:3,文化:2};
function vLife(){
  $('#view').innerHTML=`<h1>生活應用</h1><p class="lede">同一個地理原因，會影響我們住的<b>環境</b>、吃的<b>食物</b>和生活<b>文化</b>。先猜，再看原因。</p>`+C.life.map((l,i)=>`<section class="block" data-l="${i}"><div class="lifeh"><span class="lcat k-${LCAT[l.c]}">${l.c}</span><span class="src ${l.p?'':'x'}">${l.p?'課本 p.'+l.p:'課外補充'}</span></div><h2>${l.t}</h2>${l.img?`<img class="lifeimg" src="img/${l.img}.jpg" alt="${l.t}">`:''}<p>${l.s}</p><div data-chain="life${C.no}-${i}" class="chainb"></div></section>`).join('');
  C.life.forEach((l,i)=>bindChain({t:l.q,s:l.steps,end:l.end},`life${C.no}-${i}`));
}
