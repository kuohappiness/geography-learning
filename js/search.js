/* 關鍵字搜尋：跨所有分冊找名詞、課文、圖、比較卡、實驗、生活應用和題目。
   索引在第一次搜尋時從 CH、G、LABS 產生，新增課程不用改這裡。
   x 是會顯示的內文；h 只拿來比對、不顯示，避免先看到答案。 */
const SKIND=[['term','📖 名詞'],['read','📄 課文'],['fig','🔍 課本圖'],['card','⚖️ 比較卡'],['lab','🧪 實驗'],['life','🍚 生活應用'],['prac','✏️ 題目']];
const SMAX=5;
const search={q:'',kind:'all',vol:'all',open:{},top:0,keep:false,idx:null};
const plain=(()=>{ const t=document.createElement('template'); return h=>{ t.innerHTML=String(h||'').replace(/<br\s*\/?>|<\/(td|th|tr|li|p|div|h\d|text)>/g,'\n'); return t.content.textContent.replace(/\s*\n\s*/g,'\n').trim(); }; })();
/* 比對用的字：全形轉半形、不分大小寫、台＝臺、忽略空格和頓號。at 記住每個字在原文的位置，標色時用 */
function fold(s){ let out='',at=[]; for(let i=0;i<s.length;i++){ const c=s[i]; if(/[ \u3000、・·,，]/.test(c)) continue;
  const n=c.normalize('NFKC').toLowerCase().replace(/台/g,'臺'); for(const k of n){ out+=k; for(let j=0;j<k.length;j++) at.push(i); } } return {s:out,at}; }
const words=q=>[...new Set(q.trim().split(/[\s\u3000]+/).map(w=>fold(w).s).filter(Boolean))];
function searchIndex(){
  if(search.idx) return search.idx; const out=[];
  const add=(k,c,t,x,h,go,where)=>{ t=plain(t); x=plain(x); out.push({k,c,t,x,go,where,ft:fold(t).s,fx:fold(x).s,fh:fold(plain(h)).s}); };
  const chOf={}; CH.forEach(c=>c.map.forEach(s=>s.subs.forEach(([id])=>chOf[id]=c)));
  Object.entries(G).forEach(([w,g])=>add('term',chOf[g.at]||CH[0],w,`${g.def}<br>${g.ex}`,'',{hash:'read-'+g.at,term:w},SUBNAME[g.at]));
  CH.forEach(c=>{
    c.map.forEach(s=>{ const R=c.read[s.id]; if(!R) return;
      R.blocks.forEach((b,i)=>add('read',c,b.t,(i?'':R.lede)+'<br>'+b.html,(b.chain?b.chain.t+'\n'+b.chain.end:'')+'\n'+(b.quiz?b.quiz.q+'\n'+b.quiz.exp:''),{hash:'read-'+b.id},s.title)); });
    c.figs.forEach(f=>add('fig',c,f.title,f.first,f.take+'\n'+f.steps.map(s=>s.why).join('\n'),{hash:'figs',fig:f.id},`圖 ${f.no}・p.${f.page}`));
    c.cards.forEach(k=>add('card',c,k.t,k.body+'<br>'+k.rule,'',{hash:'cards',card:k.id},'比較卡'));
    c.labs.forEach(id=>add('lab',c,LABS[id].t,LABS[id].d,'',{hash:'tool',sel:`[data-lab="${id}"]`},c.toolName));
    c.life.forEach((l,i)=>add('life',c,l.t,l.s,l.q+'\n'+l.steps.map(s=>s[3]).join('\n')+'\n'+l.end,{hash:'life',sel:`[data-l="${i}"]`},l.c));
    c.practice.forEach((p,i)=>add('prac',c,p.title,p.passage.map(s=>typeof s==='string'?s:s.c).join('')+'<br>'+p.stem,p.opts.map(o=>o.t).join('\n')+'\n'+p.exp,{hash:'practice',prac:i},'情境練習'));
  });
  return search.idx=out;
}
/* 每個字都要找到；名詞或標題完全相同排最前面，再來是標題有、內文有、只在解說裡有 */
function searchRun(q){
  const ws=words(q); if(!ws.length) return []; const all=ws.join('');
  const out=[]; searchIndex().forEach((r,n)=>{ let sc=0;
    for(const w of ws){ if(r.ft.includes(w)) sc+=10; else if(r.fx.includes(w)) sc+=4; else if(r.fh.includes(w)) sc+=1; else return; }
    if(r.ft===all) sc+=100; else if(r.ft.startsWith(ws[0])) sc+=5;
    out.push([sc/ws.length+(r.ft===all?100:0),n,r]); });
  return out.sort((a,b)=>b[0]-a[0]||a[1]-b[1]).map(x=>x[2]);
}
function mark(s,ws,from,to){
  const f=fold(s), on=new Uint8Array(s.length);
  ws.forEach(w=>{ for(let i=f.s.indexOf(w);i>=0;i=f.s.indexOf(w,i+w.length)) for(let k=f.at[i];k<=f.at[i+w.length-1];k++) on[k]=1; });
  let h='',cur=0; for(let i=from||0;i<(to==null?s.length:to);i++){ if(on[i]!==cur){ h+=on[i]?'<mark>':'</mark>'; cur=on[i]; } h+=s[i]==='\n'?'　':esc(s[i]); } return h+(cur?'</mark>':'');
}
function snippet(r,ws){
  const f=fold(r.x); let p=-1; ws.forEach(w=>{ const i=f.s.indexOf(w); if(i>=0&&(p<0||f.at[i]<p)) p=f.at[i]; });
  const a=p>24?p-16:0, b=Math.min(r.x.length,a+76);
  const only=p<0&&!ws.every(w=>r.ft.includes(w));
  return `${a?'…':''}${mark(r.x,ws,a,b)}${b<r.x.length?'…':''}${only?`<i>（${r.k==='prac'?'選項或解說':'步驟或說明'}裡有這個詞）</i>`:''}`;
}
/* 找不到時，推薦有兩個字以上相同的名詞 */
function near(q){ const s=words(q).join(''), g=new Set(); for(let i=0;i<s.length-1;i++) g.add(s.slice(i,i+2));
  return Object.keys(G).map(w=>{ const f=fold(w).s; let n=0; g.forEach(x=>{ if(f.includes(x)) n++; }); return [n,w]; }).filter(x=>x[0]).sort((a,b)=>b[0]-a[0]).slice(0,8).map(x=>x[1]); }
function vSearch(){
  $('#view').innerHTML=`<h1>🔎 搜尋</h1><div class="sbox"><input id="sq" type="search" enterkeyhint="search" autocomplete="off" placeholder="輸入關鍵字，例如：季風" aria-label="搜尋關鍵字" value="${esc(search.q)}"></div><div id="sres" aria-live="polite"></div>`;
  const i=$('#sq'); const run=()=>{ search.q=i.value; search.open={}; search.kind='all'; drawResults(); };
  i.addEventListener('input',e=>{ if(!e.isComposing) run(); }); i.addEventListener('compositionend',run); // 注音還沒選完字時先不找
  i.addEventListener('keydown',e=>{ if(e.key==='Enter'&&!e.isComposing) i.blur(); });
  drawResults();
  if(!search.keep) i.focus({preventScroll:true});
}
function drawResults(){
  const box=$('#sres'), ws=words(search.q);
  const chips=l=>`<div class="chips">${l.map(w=>`<button class="chip" data-sw="${esc(w)}">${esc(w)}</button>`).join('')}</div>`;
  if(!ws.length){ box.innerHTML=`<p class="muted">會從${VOLS.map(v=>v[1]).join('、')}全部 ${CH.length} 課裡找。打兩個詞、中間空一格，就只列出兩個詞都有的內容。</p><p class="small muted">試試看：</p>${chips(['季風','板塊','比例尺','人口金字塔','背風 雨'])}`; }
  else{
    const hit=searchRun(search.q), inV=r=>search.vol==='all'||(r.c.vol||'1a')===search.vol, hv=hit.filter(inV), rows=hv.filter(r=>search.kind==='all'||r.k===search.kind);
    if(!hit.length){ const n=near(search.q); box.innerHTML=`<div class="block"><p><b>找不到「${esc(search.q.trim())}」。</b></p><p>${ws.length>1?'少打一個詞再找一次。':'換短一點的詞，或檢查有沒有打錯字。'}</p>${n.length?`<p class="small muted">你要找的是不是：</p>${chips(n)}`:''}</div>`; }
    else box.innerHTML=`<div class="chips">${[['all','全部冊']].concat(VOLS).map(v=>{const n=v[0]==='all'?hit.length:hit.filter(r=>(r.c.vol||'1a')===v[0]).length; return `<button class="chip ${search.vol===v[0]?'on':''}" data-sv="${v[0]}" ${n||search.vol===v[0]?'':'disabled'}>${v[1]} <span>${n}</span></button>`;}).join('')}</div>
     <div class="chips">${[['all','全部種類']].concat(SKIND).map(([k,t])=>{const n=k==='all'?hv.length:hv.filter(r=>r.k===k).length; return `<button class="chip ${search.kind===k?'on':''}" data-sk="${k}" ${n||search.kind===k?'':'disabled'}>${t} <span>${n}</span></button>`;}).join('')}</div>
     ${rows.length?'':'<p class="empty">這個篩選沒有結果，換一冊或換一種看看。</p>'}
     ${SKIND.map(([k,t])=>{ const l=rows.filter(r=>r.k===k); if(!l.length) return ''; const all=search.kind===k||search.open[k], s=all?l:l.slice(0,SMAX);
       return `<section class="sgrp"><h2>${t}　<small>${l.length}</small></h2><ul class="shits">${s.map(r=>`<li><a href="#${r.go.hash}" data-sr="${search.idx.indexOf(r)}"><b>${mark(r.t,ws)}</b><span class="stx">${snippet(r,ws)}</span><span class="swh">${LNO(r.c)} ${esc(r.c.title)} › ${esc(plain(r.where))}</span></a></li>`).join('')}</ul>${s.length<l.length?`<button class="ghost small" data-so="${k}">再看 ${l.length-s.length} 筆</button>`:''}</section>`; }).join('')}`;
  }
  const on=(a,f)=>box.querySelectorAll(`[data-${a}]`).forEach(b=>b.onclick=e=>f(b.getAttribute('data-'+a),e));
  on('sw',w=>{ search.q=w; search.kind='all'; search.vol='all'; search.open={}; $('#sq').value=w; drawResults(); });
  on('sv',v=>{ search.vol=v; drawResults(); }); on('sk',k=>{ search.kind=k; drawResults(); }); on('so',k=>{ search.open[k]=1; drawResults(); });
  on('sr',(n,e)=>{ if(e.ctrlKey||e.metaKey||e.shiftKey) return; e.preventDefault(); openHit(search.idx[+n]); });
}
/* 上下捲動的可能是中間欄，也可能是整頁（手機） */
const scrollTop=v=>{ const m=$('#main'), el=m.scrollHeight>m.clientHeight+1&&getComputedStyle(m).overflowY!=='visible'?m:document.scrollingElement; if(v!=null) el.scrollTop=v; return el.scrollTop; };
function openHit(r){
  const g=r.go; search.top=scrollTop(); search.keep=true; mix=null; setCh(r.c.no);
  if(g.fig) curFig=g.fig; if(g.card) pendingCard=g.card; if(g.prac!=null) prac=newPrac(g.prac);
  const after=()=>{ window.removeEventListener('hashchange',after);
    const el=g.fig?$('.fig'):g.card?document.getElementById(g.card):g.sel?$(g.sel):g.prac!=null?$('.qmeta').parentNode:document.getElementById(g.hash.slice(5));
    if(el){ el.scrollIntoView(); el.classList.add('sfound'); setTimeout(()=>el.classList.remove('sfound'),2500); }
    if(g.term) showTerm(g.term); };
  window.addEventListener('hashchange',after); location.hash='#'+g.hash; // app.js 的 go() 先註冊，會先畫好頁面
}
