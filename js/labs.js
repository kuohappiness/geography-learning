/* 互動實驗室。每個實驗：LABS.id = {t 標題, d 說明, m(el) 掛載} */
const LABS={};
function labBox(id){ return `<div class="lab" data-lab="${id}"><header><h3>🧪 ${LABS[id].t}</h3><p>${LABS[id].d}</p></header><div class="body"></div></div>`; }
function mountLabs(){ document.querySelectorAll('[data-lab]').forEach(el=>LABS[el.dataset.lab].m(el.querySelector('.body'))); }
const segBtns=(name,arr,cur)=>`<div class="seg" data-seg="${name}">${arr.map(([k,t])=>`<button data-v="${k}" class="${String(k)===String(cur)?'on':''}">${t}</button>`).join('')}</div>`;
const onSeg=(el,name,f)=>el.querySelectorAll(`[data-seg="${name}"] button`).forEach(b=>b.onclick=()=>f(b.dataset.v));
const TW='M331,73L318,81L308,98L307,111L311,130L318,140L316,152L310,155L314,161L304,169L300,191L282,211L282,221L275,229L275,236L280,243L273,252L272,270L264,295L257,329L258,335L251,364L240,384L240,396L244,398L234,404L219,436L213,444L207,446L208,456L204,462L180,480L159,536L158,572L160,589L151,597L151,603L155,612L138,602L134,609L130,607L130,599L126,591L131,577L118,541L110,530L85,513L79,512L69,502L66,505L62,500L67,503L57,487L58,475L50,454L46,453L49,451L41,424L20,408L37,353L42,351L40,340L37,341L43,334L35,333L35,329L40,327L38,309L36,311L34,309L43,290L41,283L43,279L57,264L70,242L70,235L77,230L84,213L91,207L100,190L122,160L131,140L141,129L153,122L160,111L162,96L167,92L184,62L214,48L228,48L238,44L248,26L262,17L275,21L283,35L288,32L286,37L289,41L305,44L308,49L324,47L322,55L325,64L337,68L331,73Z';
const cloud=(x,y,s,c)=>`<g transform="translate(${x},${y}) scale(${s})" fill="${c||'#aebcc8'}"><circle cx="-28" cy="4" r="18"/><circle cx="0" cy="-8" r="26"/><circle cx="30" cy="3" r="20"/><rect x="-44" y="4" width="92" height="20" rx="10"/></g>`;
const drops=(x,y,w,n,h)=>Array.from({length:n},(_,i)=>`<line x1="${x+i*w/n}" y1="${y+(i%3)*8}" x2="${x+i*w/n-5}" y2="${y+(i%3)*8+(h||18)}" stroke="var(--rain)" stroke-width="3" stroke-linecap="round"/>`).join('');
const arrowDef=`<defs>${[['ab','var(--cold)'],['ar','var(--hot)'],['ak','var(--ink)']].map(([i,c])=>`<marker id="${i}" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4.5" markerHeight="4.5" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" fill="${c}"/></marker>`).join('')}</defs>`;
const arr=(d,c,w)=>`<path d="${d}" fill="none" stroke="var(--${c==='ar'?'hot':c==='ab'?'cold':'ink'})" stroke-width="${w||6}" marker-end="url(#${c})"/>`;

/* 1 三種雨 */
LABS.rain={t:'三種雨，同一條鏈',d:'三種雨最後三步都一樣，只有「空氣為什麼上升」不同。切換類型，一步一步按。',m(el){
  let ty='山',st=0; const T={山:{n:'地形雨',a:'潮溼空氣碰到山，被山坡往上抬',f:'迎風坡多雨、背風坡少雨'},熱:{n:'對流雨',a:'太陽曬熱地面，熱空氣膨脹上升',f:'雨勢強、雨時短、雨區小（夏日午後）'},鋒:{n:'鋒面雨',a:'冷暖氣團相遇，較輕的暖空氣沿鋒面爬升',f:'雨時長、雨區大（5、6 月梅雨）'}};
  const steps=t=>[t.a,'愈高愈冷，上升的空氣降溫','水氣遇冷凝結成雲','雲裡的水滴落下＝降水'];
  function d(){ const t=T[ty]; let g='';
    const cx=ty==='山'?330:ty==='熱'?400:430;
    if(ty==='山') g+=`<path d="M0,330H200L430,90L600,330H800V380H0Z" fill="var(--land)"/><text x="235" y="352">迎風坡</text><text x="520" y="352">背風坡</text>`+(st>=1?arr('M60,290L190,290L345,135','ab'):'');
    if(ty==='熱') g+=`<rect y="330" width="800" height="50" fill="var(--land)"/><circle cx="110" cy="70" r="36" fill="#f2b632"/>${[0,1,2].map(i=>`<line x1="${150+i*18}" y1="${105-i*14}" x2="${250+i*40}" y2="${230-i*24}" stroke="#f2b632" stroke-width="4"/>`).join('')}<text x="330" y="360">被曬熱的地面</text>`+(st>=1?arr('M370,315V165','ar')+arr('M430,315V165','ar'):'');
    if(ty==='鋒') g+=`<path d="M800,330L330,330Q520,290 640,90L800,90Z" fill="var(--cold)" opacity=".28"/><rect y="330" width="800" height="50" fill="var(--land)"/><text x="670" y="250">冷空氣（重）</text><text x="110" y="290">暖空氣（輕）</text><text x="600" y="80">鋒面</text>`+(st>=1?arr('M120,305H330Q500,270 580,140','ar')+arr('M770,300H620','ab'):'');
    if(st>=2) g+=`<text x="${cx+(ty==='山'?-190:90)}" y="150" fill="var(--cold)" style="font-weight:700">❄ 變冷了</text>`;
    if(st>=3) g+=cloud(cx+(ty==='鋒'?60:10),76,ty==='鋒'?1.9:1.15); if(st>=4) g+=drops(cx-(ty==='鋒'?50:35),ty==='山'?112:118,ty==='鋒'?230:90,ty==='鋒'?18:9,24);
    const L=steps(t);
    el.innerHTML=segBtns('t',[['山','地形雨'],['熱','對流雨'],['鋒','鋒面雨']],ty)+`<svg viewBox="0 0 800 380" role="img" aria-label="${t.n}示意圖" style="background:var(--sea);margin-top:10px">${arrowDef}${g}</svg>
     <ol class="pts">${L.map((x,i)=>`<li style="opacity:${i<st?1:.35}">${i===0?`<b>${x}</b>（只有這步不同）`:x}</li>`).join('')}</ol>
     <div class="ctl">${st<4?`<button class="next" style="margin:0" data-n>下一步：第 ${st+1} 步</button>`:`<button class="ghost" data-r>重來</button>`}</div>${st>=4?`<div class="say"><b>${t.n}</b>的特徵：${t.f}。${ty==='山'?'過了山頂，空氣下沉變暖、水氣也少了，所以背風坡少雨。':''}</div>`:''}`;
    onSeg(el,'t',v=>{ty=v;st=0;d();}); const n=el.querySelector('[data-n]'); if(n) n.onclick=()=>{st++;d();}; const r=el.querySelector('[data-r]'); if(r) r.onclick=()=>{st=0;d();};
  } d(); }};

/* 2 氣溫→氣壓→風 */
LABS.wind={t:'做出一陣風',d:'調整兩地氣溫，看空氣上升還是下沉、哪邊是高氣壓、風往哪吹。',m(el){
  let a=16,b=30; const seen={e:0,w:0,s:0};
  el.innerHTML=`<svg viewBox="0 0 800 340" role="img" aria-label="氣壓與風"></svg><div class="ctl"><label>西邊氣溫 <input id="w-a" type="range" min="10" max="36" value="${a}"><output></output></label><label>東邊氣溫 <input id="w-b" type="range" min="10" max="36" value="${b}"><output></output></label></div><div class="say"></div><ul class="todo"><li>做出西風</li><li>做出東風</li><li>讓風停下來</li></ul>`;
  const [A,B]=el.querySelectorAll('input'),O=el.querySelectorAll('output'),svg=el.querySelector('svg'),say=el.querySelector('.say'),li=el.querySelectorAll('li');
  function side(x,t,hi,eq){ const c=eq?'ak':hi?'ab':'ar'; const n=Math.max(4,Math.round(26-(t-10)*.75)); let g=`<rect x="${x-120}" y="60" width="240" height="205" rx="12" fill="var(--${eq?'surface':hi?'sea':'land'})" opacity=".8"/>`;
    for(let i=0;i<n;i++) g+=`<circle cx="${x-100+(i*67)%200}" cy="${78+(i*41)%170}" r="5" fill="var(--${eq?'muted':hi?'cold':'hot'})" opacity=".65"/>`;
    if(!eq) g+=hi?arr(`M${x-40},85V225`,c,9)+arr(`M${x+40},85V225`,c,9):arr(`M${x-40},235V95`,c,9)+arr(`M${x+40},235V95`,c,9);
    g+=`<text x="${x}" y="44" text-anchor="middle" style="font-size:17px;font-weight:700">${t}℃ ${eq?'':hi?'冷縮、密度大、下沉':'膨脹、密度小、上升'}</text>`+(eq?'':`<circle cx="${x}" cy="170" r="27" fill="var(--surface)" stroke="var(--${hi?'cold':'hot'})" stroke-width="4"/><text x="${x}" y="180" text-anchor="middle" style="font-size:28px;font-weight:800">${hi?'H':'L'}</text>`); return g; }
  function d(){ a=+A.value;b=+B.value;O[0].textContent=a+'℃';O[1].textContent=b+'℃'; const df=Math.abs(a-b),eq=df<1,wh=a<b; const w=5+df*.7;
    svg.innerHTML=arrowDef+`<rect width="800" height="340" fill="var(--surface-2)"/>`+side(170,a,wh,eq)+side(630,b,!wh,eq)+`<text x="24" y="325" style="font-weight:700">西</text><text x="760" y="325" style="font-weight:700">東</text>`+(eq?`<text x="400" y="300" text-anchor="middle">氣壓一樣，沒有風</text>`:arr(wh?'M270,300H520':'M530,300H280','ak',w)+`<text x="400" y="${285-w/2}" text-anchor="middle" style="font-weight:700;font-size:18px">${wh?'西風':'東風'}</text>`);
    say.innerHTML=eq?'兩地氣溫一樣 → 氣壓一樣 → <b>沒有風</b>。':`<b>${wh?'西':'東'}邊冷</b> → 空氣收縮下沉 → 高氣壓（H），天氣較晴朗。<b>${wh?'東':'西'}邊熱</b> → 空氣膨脹上升 → 低氣壓（L），容易成雲致雨。<br>風從 H 吹向 L。它從<b>${wh?'西':'東'}邊來</b>，所以叫<b>${wh?'西':'東'}風</b>。${df>12?'兩地氣壓差大，<b>風很強</b>。':'兩地氣壓差小，風較弱。'}`;
    if(this!==0){ if(eq) seen.s=1; else if(wh) seen.w=1; else seen.e=1; } [seen.w,seen.e,seen.s].forEach((v,i)=>li[i].className=v?'y':''); }
  A.oninput=B.oninput=()=>d(); d.call(0); }};

/* 3 氣候圖 */
const north=[23.2,28,27.5,26.2,40.4,47.5,38.4,53.7,67.5,53.2,35.5,25.2],mid=[8.5,14.3,18.1,24.4,45.6,61.9,50.2,59,35.1,10.5,6.2,6.2],south=[4.5,5.8,8.1,15.5,43.4,76,79.1,92.6,54.1,16,5.7,4],east=[11.4,13.5,14.1,18,37.1,49.7,54.9,62.9,67.8,46.1,22.1,12.4],isle=[3.7,10.7,12.6,18.7,25,32.6,33.4,38.3,23.8,6,4.5,5.1];
const sc=(r,t)=>{const s=r.reduce((a,b)=>a+b,0);return r.map(x=>Math.round(x/s*t));};
const CLI={基隆:{r:[332,397,321,242,285,302,148,210,424,400,400,312],t:[16,16,18,21,25,27,29,29,27,24,21,18],y:3773,ex:1},臺南:{r:[18,28,38,79,174,369,355,392,178,28,18,14],t:[18,19,21,25,27,29,29,29,28,26,23,19],y:1698},恆春:{r:[18,25,21,37,158,374,402,461,331,117,54,26],t:[21,21,23,25,27,28,28,28,27,26,24,22],y:2024},北部地區:{r:sc(north,2932),y:2932},中部地區:{r:sc(mid,2158),y:2158},南部地區:{r:sc(south,2536),y:2536},東部地區:{r:sc(east,2557),y:2557},'離島（澎湖）':{r:sc(isle,1013),y:1013}};
function cliSVG(k,mode,sel){ const c=CLI[k],W=400,H=300,x0=42,x1=358,b=262,h=205,mx=500; const bw=(x1-x0)/12; let g=`<rect width="${W}" height="${H}" fill="var(--surface)"/><text x="200" y="22" text-anchor="middle" style="font-weight:700;font-size:18px">${k}</text>`;
  if(mode==='half') g+=`<rect x="${x0+4*bw}" y="46" width="${6*bw}" height="${b-46}" fill="var(--hl)"/>`;
  [0,100,200,300,400,500].forEach(v=>{const y=b-v/mx*h; g+=`<line x1="${x0}" x2="${x1}" y1="${y}" y2="${y}" stroke="var(--line)"/><text x="${x1+4}" y="${y+4}" style="font-size:12px">${v}</text>${c.t?`<text x="${x0-6}" y="${y+4}" text-anchor="end" style="font-size:12px">${v/10}</text>`:''}`;});
  c.r.forEach((v,i)=>g+=`<rect data-mo="${i}" x="${x0+i*bw+2}" y="${b-v/mx*h}" width="${bw-4}" height="${v/mx*h}" fill="var(--rain)" opacity="${mode==='dry'&&v>=100?.25:1}" ${sel===i?'stroke="var(--bad)" stroke-width="4"':''}/><rect data-mo="${i}" x="${x0+i*bw}" y="46" width="${bw}" height="${b-46}" fill="transparent" style="cursor:pointer"/><text x="${x0+(i+.5)*bw}" y="${b+17}" text-anchor="middle" style="font-size:12px">${i+1}</text>`);
  if(c.t){ g+=`<polyline points="${c.t.map((v,i)=>`${x0+(i+.5)*bw},${b-v*10/mx*h}`).join(' ')}" fill="none" stroke="var(--hot)" stroke-width="4" pointer-events="none"/><text x="${x0-6}" y="42" text-anchor="end" style="font-size:12px">℃</text>`; }
  return g+`<text x="${x1+4}" y="42" style="font-size:12px">mm</text><text x="${W/2}" y="296" text-anchor="middle" style="font-size:12px">月份</text>`; }
LABS.climate={t:'氣候圖比一比',d:'紅線是氣溫（看左邊刻度），藍柱是降水量（看右邊刻度）。選兩個地方並排比。',m(el){
  let a='基隆',b='臺南',mode='',s=null; const op=c=>Object.keys(CLI).map(k=>`<option ${k===c?'selected':''}>${k}</option>`).join('');
  const info=k=>{const c=CLI[k],half=c.r.slice(4,10).reduce((x,y)=>x+y,0),sum=c.r.reduce((x,y)=>x+y,0),dry=c.r.filter(v=>v<100).length; return {p:Math.round(half/sum*100),dry,dt:c.t?Math.max(...c.t)-Math.min(...c.t):null,av:c.t?Math.round(c.t.reduce((x,y)=>x+y,0)/12):null,max:c.r.indexOf(Math.max(...c.r))+1,y:c.y};};
  function d(){ const A=info(a),B=info(b); const row=(n,f)=>`<tr><th>${n}</th><td>${f(A)}</td><td>${f(B)}</td></tr>`;
    el.innerHTML=`<div class="two">${[a,b].map((k,i)=>`<div><select aria-label="地點 ${i+1}" id="cli-${i}">${op(k)}</select><svg data-i="${i}" viewBox="0 0 400 300" role="img" aria-label="${k}氣候圖" style="margin-top:8px">${cliSVG(k,mode,s&&s[0]===i?s[1]:null)}</svg></div>`).join('')}</div>
    <div class="ctl">${segBtns('m',[['','原圖'],['half','標出 5～10 月'],['dry','標出少於 100mm 的月']],mode)}</div>
    ${s?`<div class="say">${[a,b][s[0]]} ${s[1]+1} 月：降水量約 <b>${CLI[[a,b][s[0]]].r[s[1]]} mm</b>${CLI[[a,b][s[0]]].t?`，月均溫 <b>${CLI[[a,b][s[0]]].t[s[1]]}℃</b>`:''}</div>`:'<p class="muted small">點柱子可以看那個月的數字。</p>'}
    <div class="tbl"><table><tr><th></th><th>${a}</th><th>${b}</th></tr>${row('雨最多的月份',x=>x.max+' 月')}${row('年降水量',x=>x.y+' mm')}${row('5～10 月占全年',x=>x.p+'%')}${row('少於 100mm 的月數',x=>x.dry+' 個月')}${row('年均溫',x=>x.av==null?'（課本圖沒畫）':'約 '+x.av+'℃')}${row('年溫差（最暖月－最冷月）',x=>x.dt==null?'（課本圖沒畫）':'約 '+x.dt+'℃')}</table></div>
    <div class="say">${a===b?'選兩個不同的地方才能比。':A.p===B.p?'兩地雨季集中的程度差不多。':`<b>${A.p>B.p?a:b}</b> 的雨更集中在夏半年，乾季更明顯；<b>${A.p>B.p?b:a}</b> 的雨分布比較平均。`}</div>
    <p class="muted small">基隆是課本表 1-5-1 的數字；其他是從課本氣候圖量出來的約略值。</p>`;
    el.querySelector('#cli-0').onchange=e=>{a=e.target.value;s=null;d();}; el.querySelector('#cli-1').onchange=e=>{b=e.target.value;s=null;d();};
    onSeg(el,'m',v=>{mode=v;d();}); el.querySelectorAll('[data-mo]').forEach(r=>r.onclick=()=>{s=[+r.closest('svg').dataset.i,+r.dataset.mo];d();}); } d(); }};

/* 4 季風 × 中央山脈 */
LABS.monsoon={t:'季風吹過中央山脈',d:'換季節、把山拿掉，看哪裡是迎風坡、哪裡下雨。先猜再切換。',m(el){
  let se='冬',mt=1; const R={冬:{北:[3,'迎東北季風，多雨'],東:[2,'部分迎風，有雨'],中:[0,'背風坡，乾燥'],南:[0,'背風坡，最乾']},夏:{北:[1,'背西南季風，但有午後雷陣雨'],東:[2,'颱風常帶來豪雨'],中:[2,'迎西南季風，多雨'],南:[3,'迎西南季風，雨最多']}}; const P={北:[262,75],東:[250,300],中:[105,235],南:[92,440]};
  function d(){ const w=se==='冬'; let g=`<rect width="640" height="640" fill="var(--sea)"/><g transform="translate(140,5)"><path d="${TW}" fill="var(--land)" stroke="var(--muted)" stroke-width="1.5"/>`;
    if(mt) g+=`<path d="M285,105Q225,190 215,270Q200,360 160,450Q140,510 141,575" fill="none" stroke="var(--mud)" stroke-width="34" stroke-linecap="round" opacity=".75"/><text x="205" y="255" text-anchor="middle" style="font-weight:700;fill:#fff" transform="rotate(-76 205 255)">中央山脈</text>`;
    for(const k in P){ const [x,y]=P[k],n=mt?R[se][k][0]:1; if(n) g+=cloud(x,y,.35+n*.13)+drops(x-20,y+16,45,n*3,14); else g+=`<circle cx="${x}" cy="${y}" r="15" fill="#f2b632"/>`; g+=`<text x="${x}" y="${y+54}" text-anchor="middle" style="font-weight:700;font-size:18px">${k}部</text>`; }
    g+='</g>'+(w?[[600,30,500,105],[630,120,530,195],[540,10,450,70]].map(p=>arr(`M${p[0]},${p[1]}L${p[2]},${p[3]}`,'ab',9)).join('')+`<text x="500" y="250" style="font-weight:700;font-size:19px">東北季風</text>`:[[30,610,130,535],[20,500,110,430],[130,630,215,570]].map(p=>arr(`M${p[0]},${p[1]}L${p[2]},${p[3]}`,'ar',9)).join('')+`<text x="20" y="380" style="font-weight:700;font-size:19px">西南季風</text>`);
    el.innerHTML=`<div class="ctl">${segBtns('s',[['冬','冬季'],['夏','夏季']],se)}<label><input type="checkbox" id="mt" ${mt?'checked':''}>有中央山脈</label></div><div class="two"><svg viewBox="0 0 640 640" role="img" aria-label="臺灣${se}季季風圖">${arrowDef}${g}</svg><div><div class="tbl"><table><tr><th>地區</th><th>${se}季降水</th></tr>${['北','東','中','南'].map(k=>`<tr><td>${k}部</td><td>${mt?R[se][k][1]:'沒有山抬升，地形雨大減'}</td></tr>`).join('')}</table></div>
     <div class="say">${!mt?'沒有高山擋住和抬升，就分不出<b>迎風坡、背風坡</b>，各地差異變小。這是假設情況，用來看出地形的作用。':w?'<b>東北季風</b>從海上帶來水氣，北部迎風 → 冬雨多。翻過山後中南部在<b>背風坡</b> → 冬乾。<br>落山風也是這時候：風翻過較低的恆春半島山地，向下衝得很強。':'<b>西南季風</b>帶來水氣，中南部迎風 → 夏雨多。加上梅雨、颱風和對流雨，全臺夏季都多雨。'}</div><div class="say">所以：北部<b>全年有雨</b>，中南部<b>夏雨冬乾</b>。</div></div></div><p class="muted small">示意圖，雨滴多少只表示相對多寡。</p>`;
    onSeg(el,'s',v=>{se=v;d();}); el.querySelector('#mt').onchange=e=>{mt=e.target.checked?1:0;d();}; } d(); }};

/* 5 雨下多大 */
LABS.heavy={t:'這是大雨還是豪雨？',d:'拉動雨量，看它跨過哪一級。注意：短時間下很多，也會直接升級。',m(el){
  el.innerHTML=`<div class="ctl"><label>24 小時累積 <input id="hv-d" type="range" min="0" max="600" step="10" value="120"><output></output></label><label>其中最多的 3 小時 <input id="hv-3" type="range" min="0" max="300" step="5" value="60"><output></output></label><label>其中最多的 1 小時 <input id="hv-1" type="range" min="0" max="150" step="5" value="30"><output></output></label></div><svg viewBox="0 0 800 120" role="img" aria-label="降水強度分級"></svg><div class="say"></div>`;
  const I=[...el.querySelectorAll('input')],O=el.querySelectorAll('output'),svg=el.querySelector('svg'); const N=['未達大雨','大雨','豪雨','大豪雨','超大豪雨'];
  function d(e){ let [D,T,H]=I.map(i=>+i.value); if(e){ if(e.target===I[0]){T=Math.min(T,D);H=Math.min(H,T);} else if(e.target===I[1]){D=Math.max(D,T);H=Math.min(H,T);} else {T=Math.max(T,H);D=Math.max(D,T);} [D,T,H].forEach((v,i)=>I[i].value=v); }
    O[0].textContent=D+'mm';O[1].textContent=T+'mm';O[2].textContent=H+'mm';
    const byD=D>=500?4:D>=350?3:D>=200?2:D>=80?1:0, byS=T>=200?3:T>=100?2:H>=40?1:0, L=Math.max(byD,byS);
    const X=v=>20+v/600*760; const col=['#cfd8dc','#9fd0ef','#5aa9dc','#2a74b5','#143f78']; const e5=[0,80,200,350,500,600];
    svg.innerHTML=N.map((n,i)=>`<rect x="${X(e5[i])}" y="40" width="${X(e5[i+1])-X(e5[i])}" height="42" fill="${col[i]}" ${i===L?'stroke="#d61f1f" stroke-width="4"':''}/><text x="${(X(e5[i])+X(e5[i+1]))/2}" y="67" text-anchor="middle" style="font-weight:700;fill:${i>1?'#fff':'#1c2a33'}">${n}</text><text x="${X(e5[i])}" y="102" text-anchor="middle" style="font-size:13px">${e5[i]}</text>`).join('')+`<path d="M${X(D)},38l-9,-16h18z" fill="#d61f1f"/>`;
    el.querySelector('.say').innerHTML=`判定：<b>${N[L]}</b>。`+(byS>byD?`<br>24 小時累積只到「${N[byD]}」，但${byS===1?'1 小時達 40mm':byS===2?'3 小時達 100mm':'3 小時達 200mm'}，<b>短時間太集中</b>，所以升級。排水來不及，更容易淹水。`:L?`<br>24 小時累積達 ${[0,80,200,350,500][byD]}mm 以上。`:''); }
  I.forEach(i=>i.oninput=d); d(); }};

/* 6 集水區：真的算地形和水流 */
LABS.basin={t:'下一滴雨，看它流去哪',d:'這塊地形的高低和水流是真的算出來的。綠色低、棕色高。',m(el){
  const W=100,H=66,Z=new Float32Array(W*H),dn=new Int32Array(W*H).fill(-1),acc=new Float32Array(W*H).fill(1),riv=new Int8Array(W*H);
  const net=[ // [河, [x,y,高度]...]
   [1,[[0,18,0],[16,19,6],[32,15,14],[50,11,28],[70,8,52],[90,6,85]]],[1,[[32,15,14],[42,24,28],[56,27,50],[68,25,72]]],[1,[[16,19,6],[24,7,22],[34,3,42]]],[1,[[50,11,28],[60,18,48],[76,17,74]]],
   [2,[[0,50,0],[18,49,6],[36,46,15],[54,44,30],[72,38,56],[92,30,88]]],[2,[[36,46,15],[46,56,32],[62,61,58]]],[2,[[54,44,30],[68,51,52],[88,54,82]]],[2,[[18,49,6],[28,38,24],[38,36,42]]]];
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){ let m=1e9; for(const [r,p] of net)for(let i=1;i<p.length;i++){ const [ax,ay,az]=p[i-1],[bx,by,bz]=p[i],L=(bx-ax)**2+(by-ay)**2,t=Math.max(0,Math.min(1,((x-ax)*(bx-ax)+(y-ay)*(by-ay))/L)); const D=Math.hypot(x-ax-t*(bx-ax),y-ay-t*(by-ay)); const z=az+t*(bz-az)+D*3.1; if(z<m) m=z; } Z[y*W+x]=m+Math.sin(x*1.7+y*2.3)*.5; }
  // priority flood → 每格流向最低鄰居
  const seen=new Uint8Array(W*H),heap=[],ord=[]; const push=(z,i)=>{heap.push([z,i]);let c=heap.length-1;while(c){const p=(c-1)>>1;if(heap[p][0]<=heap[c][0])break;[heap[p],heap[c]]=[heap[c],heap[p]];c=p;}},pop=()=>{const t=heap[0],l=heap.pop();if(heap.length){heap[0]=l;let i=0;for(;;){let a=2*i+1;if(a>=heap.length)break;if(a+1<heap.length&&heap[a+1][0]<heap[a][0])a++;if(heap[i][0]<=heap[a][0])break;[heap[i],heap[a]]=[heap[a],heap[i]];i=a;}}return t;};
  [18,50].forEach(y=>{const i=y*W;seen[i]=1;push(Z[i],i);});
  while(heap.length){ const [z,i]=pop(); ord.push(i); const x=i%W,y=(i/W)|0; for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){const u=x+a,v=y+b;if(u<0||v<0||u>=W||v>=H)continue;const j=v*W+u;if(seen[j])continue;seen[j]=1;dn[j]=i;push(Math.max(Z[j],z+.001),j);} }
  for(let k=ord.length-1;k>=0;k--) if(dn[ord[k]]>=0) acc[dn[ord[k]]]+=acc[ord[k]];
  for(const i of ord) riv[i]=dn[i]<0?(i<W*34?1:2):riv[dn[i]];
  const R=(()=>{let b=0,q=-1;for(let y=38;y<50;y++)for(let x=52;x<57;x++){const i=y*W+x;if(riv[i]===2&&acc[i]>b){b=acc[i];q=i;}}return q;})(); // 水庫
  let mode='rain',path=[],pt=null,up=null,ridge=false; const ok=[0,0,0,0]; let msg='點地圖任何地方，下一滴雨。';
  el.innerHTML=`<div class="ctl"></div><canvas width="1000" height="660" role="img" aria-label="兩條河流的地形圖"></canvas><div class="say"></div><ul class="todo"><li>下一滴雨，讓它流進甲河</li><li>再下一滴，讓它流進乙河</li><li>找一個「倒垃圾會汙染水庫」的地方</li><li>用觀測點找出乙河的整個流域</li></ul>`;
  const cv=el.querySelector('canvas'),g=cv.getContext('2d'),S=10; const off=document.createElement('canvas');off.width=W;off.height=H;const og=off.getContext('2d');
  (()=>{const im=og.createImageData(W,H);for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x,t=Math.min(1,Z[i]/95);const c=t<.35?[168+t*200,205+t*60,140]:[238-(t-.35)*110,226-(t-.35)*150,150-(t-.35)*70];const s=1+((Z[i]-Z[y*W+Math.min(W-1,x+1)])+(Z[i]-Z[Math.min(H-1,y+1)*W+x]))*.022;for(let k=0;k<3;k++)im.data[i*4+k]=Math.max(0,Math.min(255,c[k]*s));im.data[i*4+3]=255;}og.putImageData(im,0,0);})();
  const lab=(t,x,y,c)=>{g.font='700 24px "Noto Sans TC",sans-serif';g.lineWidth=6;g.strokeStyle='#fff';g.strokeText(t,x,y);g.fillStyle=c||'#123';g.fillText(t,x,y);};
  function d(){ g.imageSmoothingEnabled=true;g.drawImage(off,0,0,1000,660);
    if(up){g.fillStyle='rgba(214,31,90,.36)';for(let i=0;i<W*H;i++)if(up[i])g.fillRect((i%W)*S,((i/W)|0)*S,S,S);}
    g.strokeStyle='#1c78c8';g.lineCap='round';for(const i of ord)if(dn[i]>=0&&acc[i]>38){g.lineWidth=Math.min(13,Math.sqrt(acc[i])/4.5);g.beginPath();g.moveTo((i%W+.5)*S,(((i/W)|0)+.5)*S);g.lineTo((dn[i]%W+.5)*S,(((dn[i]/W)|0)+.5)*S);g.stroke();}
    if(ridge){g.fillStyle='#c21818';for(let y=0;y<H-1;y++)for(let x=0;x<W;x++){const i=y*W+x;if(riv[i]!==riv[i+W])g.fillRect(x*S,(y+1)*S-3,S,6);if(x<W-1&&riv[i]!==riv[i+1])g.fillRect((x+1)*S-3,y*S,6,S);}lab('分水嶺',640,300,'#c21818');}
    g.fillStyle='#0d4f94';g.beginPath();g.ellipse((R%W+.5)*S,(((R/W)|0)+.5)*S,24,14,0,0,7);g.fill();lab('水庫',(R%W)*S-20,((R/W)|0)*S-22,'#0d4f94');lab('甲河',14,160,'#0d4f94');lab('乙河',14,480,'#0d4f94');lab('← 海',14,330);lab('山區 →',890,340);
    if(path.length){g.strokeStyle='#e0201b';g.lineWidth=6;g.beginPath();path.forEach((i,k)=>g[k?'lineTo':'moveTo']((i%W+.5)*S,(((i/W)|0)+.5)*S));g.stroke();}
    if(pt!=null){g.fillStyle='#e0201b';g.strokeStyle='#fff';g.lineWidth=4;g.beginPath();g.arc((pt%W+.5)*S,(((pt/W)|0)+.5)*S,11,0,7);g.fill();g.stroke();}
    el.querySelector('.say').innerHTML=msg; el.querySelectorAll('li').forEach((l,i)=>l.className=ok[i]?'y':'');
    const c=el.querySelector('.ctl'); c.innerHTML=segBtns('m',[['rain','💧 下雨'],['trash','🗑 倒垃圾'],['obs','📍 設觀測點']],mode)+`<label><input type="checkbox" id="rg" ${ridge?'checked':''}>畫出分水嶺</label>`;
    onSeg(el,'m',v=>{mode=v;path=[];pt=null;up=null;msg=v==='rain'?'點地圖任何地方，下一滴雨。':v==='trash'?'點一個地方倒垃圾，看會不會流進水庫。':'點河道上的一點，粉紅色就是這一點的集水區。';d();}); c.querySelector('#rg').onchange=e=>{ridge=e.target.checked;d();}; }
  cv.onclick=e=>{ const r=cv.getBoundingClientRect(); let x=Math.min(W-1,((e.clientX-r.left)/r.width*W)|0),y=Math.min(H-1,((e.clientY-r.top)/r.height*H)|0),i=y*W+x; path=[];up=null;
    if(mode==='obs'){ let b=i; for(let a=-3;a<4;a++)for(let c=-3;c<4;c++){const u=x+a,v=y+c;if(u<0||v<0||u>=W||v>=H)continue;const j=v*W+u;if(acc[j]>acc[b])b=j;} i=b; up=new Uint8Array(W*H);up[i]=1;for(const k of ord)if(dn[k]>=0&&up[dn[k]])up[k]=1; const pc=Math.round(acc[i]/(W*H)*100); const mouth=i%W<4; if(mouth&&riv[i]===2) ok[3]=1; msg=`粉紅色內的雨，都會流到這個觀測點，這就是它的<b>集水區</b>（約占全圖 ${pc}%）。`+(mouth?`<br>你點在<b>河口</b>：河口的集水區＝整條${riv[i]===1?'甲':'乙'}河的<b>流域</b>。`:'<br>愈往下游點，集水區會愈大。試試點河口。'); }
    else { let k=i;while(k>=0){path.push(k);k=dn[k];} const hit=path.includes(R),rv=riv[i]===1?'甲':'乙'; if(mode==='rain'){ ok[riv[i]-1]=1; msg=`這滴雨順著地勢流進<b>${rv}河</b>，再到海洋。${ridge?'翻過紅線（分水嶺），就會流到另一條河。':'試試在兩條河中間多點幾次，找出「換邊」的那條線。'}`; } else { if(hit) ok[2]=1; msg=hit?'<span class="bad"><b>汙染到水庫了！</b></span>這個地方在水庫的<b>集水區</b>裡面。所以水庫上游要限制開發。':`流進${rv}河，但<b>沒有經過水庫</b>。${riv[i]===1?'它在分水嶺的另一邊。':'它在水庫的下游，或匯入點在水庫下游。'}`; } }
    pt=i;d(); }; d(); }};

/* 7 中央山脈推一推 */
LABS.divide={t:'把中央山脈推一推',d:'山脈是東西兩邊河川的分水嶺。移動它，看河川長度和坡度怎麼變。',m(el){
  el.innerHTML=`<svg viewBox="0 0 800 330" role="img" aria-label="臺灣東西剖面"></svg><div class="ctl"><label>山脈位置：偏西 <input id="dv" type="range" min="20" max="80" value="50"> 偏東</label><button class="ghost" data-t>放到臺灣真正的位置</button></div><div class="say"></div>`;
  const I=el.querySelector('input'),svg=el.querySelector('svg');
  function d(){ const p=+I.value,x=100+p*6; const w=p,e=100-p; const s=h=>h<35?'很陡，水流湍急':h<50?'陡':'較緩';
    svg.innerHTML=arrowDef+`<rect width="800" height="330" fill="var(--surface-2)"/><rect y="255" width="800" height="75" fill="var(--sea)"/><path d="M100,258L${x},60L700,258V330H100Z" fill="var(--land)" stroke="var(--mud)" stroke-width="3"/>`+arr(`M${x-14},58L112,240`,'ab',7)+arr(`M${x+14},58L688,240`,'ab',7)+`<line x1="${x}" x2="${x}" y1="60" y2="300" stroke="var(--bad)" stroke-width="3" stroke-dasharray="7 6"/><text x="${x}" y="38" text-anchor="middle" style="font-weight:700">中央山脈＝分水嶺</text><text x="20" y="300">臺灣海峽</text><text x="718" y="300">太平洋</text><text x="${(100+x)/2}" y="316" text-anchor="middle" style="font-weight:700">西部河川 ${w}</text><text x="${(700+x)/2}" y="316" text-anchor="middle" style="font-weight:700">東部河川 ${e}</text>`;
    el.querySelector('.say').innerHTML=`西側：${s(w)}；東側：${s(e)}。`+(p>60?'<br><b>分水嶺偏東</b> → 西部河川<b>較長</b>、東部河川<b>較短、更陡</b>。這就是臺灣的情形。':p<40?'<br>如果山脈偏西，就會變成東部河川比較長，和臺灣相反。':'<br>山脈在正中間，兩邊河川一樣長。')+'<br>不管怎麼推，總寬度不變而且山很高，所以兩邊河川都<b>短又陡</b>。'; }
  I.oninput=d; el.querySelector('[data-t]').onclick=()=>{I.value=66;d();}; d(); }};

/* 8 水庫一整年 */
LABS.dam={t:'你來當水庫管理員',d:'南部水庫從 5 月雨季開始存水，要撐到隔年 4 月。調條件，看哪個月會沒水。',m(el){
  const sh=sc(south,1000).map(v=>v/1000),M=[4,5,6,7,8,9,10,11,0,1,2,3];
  el.innerHTML=`<svg viewBox="0 0 800 330" role="img" aria-label="水庫每月蓄水量"></svg><div class="ctl"><label>每月用水 <input id="dm-u" type="range" min="5" max="14" value="8"><output></output></label><label>泥沙淤積 <input id="dm-s" type="range" min="0" max="70" step="5" value="0"><output></output></label></div><div class="ctl"><label><input type="checkbox" id="dm-t" checked>有颱風</label><label><input type="checkbox" id="dm-m" checked>有梅雨</label><button class="ghost small" data-q>變成曾文水庫（淤積近 40%）</button></div><div class="say"></div><ul class="todo"><li>讓水庫在乾季見底</li><li>淤積 40%，但靠節約用水撐到 4 月</li></ul>`;
  const q=i=>el.querySelector(i),ok=[0,0];
  function d(ev){ const u=+q('#dm-u').value,s=+q('#dm-s').value,ty=q('#dm-t').checked,mei=q('#dm-m').checked,cap=80*(1-s/100); q('#dm-u+output').textContent=u;q('#dm-s+output').textContent=s+'%';
    let v=Math.min(10,cap),out=0,bad=[],V=[]; for(const m of M){ let inn=sh[m]*165; if(!ty&&m>=6&&m<=8) inn*=.35; if(!mei&&(m===4||m===5)) inn*=.35; v+=inn-u; if(v>cap){out+=v-cap;v=cap;} if(v<=0){bad.push(m+1);v=0;} V.push([m,v,inn]); }
    const X=i=>60+i*60,Y=k=>280-k/85*230; let g=`<rect width="800" height="330" fill="var(--surface)"/><line x1="50" x2="790" y1="${Y(cap)}" y2="${Y(cap)}" stroke="var(--mud)" stroke-width="4" stroke-dasharray="9 5"/><text x="56" y="${Y(cap)-8}" style="font-weight:700">水庫最多能裝這麼多</text>`;
    V.forEach(([m,k,inn],i)=>g+=`<rect x="${X(i)}" y="${Y(k)}" width="42" height="${280-Y(k)}" fill="${k<=0?'var(--bad)':k<cap*.2?'#e09a2c':'var(--rain)'}"/><text x="${X(i)+21}" y="300" text-anchor="middle" style="font-size:14px">${m+1}月</text>${k<=0?`<text x="${X(i)+21}" y="272" text-anchor="middle" style="fill:var(--bad);font-weight:700">缺水</text>`:''}<text x="${X(i)+21}" y="318" text-anchor="middle" style="font-size:12px">雨${Math.round(inn)}</text>`);
    svgSet(el,g); if(ev&&bad.length) ok[0]=1; if(ev&&s>=40&&!bad.length) ok[1]=1; el.querySelectorAll('li').forEach((l,i)=>l.className=ok[i]?'y':'');
    q('.say').innerHTML=(bad.length?`<span class="bad"><b>${bad.join('、')} 月沒水了。</b></span>`:'<span class="ok"><b>撐到 4 月了！</b></span>')+(out>1?` 雨季裝不下、直接流到海裡的水：約 <b>${Math.round(out)}</b> 份。`:' 雨季的水全部留住了。')+'<br>'+(!ty||!mei?'少了梅雨或颱風，雨季存不夠，乾季就缺水。颱風、梅雨會成災，<b>也是主要水源</b>。':s>=30?'雨一樣多，但<b>淤積讓水庫變小</b>，多的水留不住。所以要做好上游水土保持。':'南部的雨集中在夏季，冬季幾乎沒有進水，全靠雨季存的水。'); }
  const svgSet=(e,g)=>e.querySelector('svg').innerHTML=g;
  el.querySelectorAll('input').forEach(i=>i.oninput=d); q('[data-q]').onclick=()=>{q('#dm-s').value=40;d(1);}; d(); }};

/* 9 超抽地下水 */
LABS.ground={t:'地下水存摺',d:'地下水像存款：滲進去是存，抽出來是領。領太多，地面就會下沉。',m(el){
  el.innerHTML=`<svg viewBox="0 0 800 380" role="img" aria-label="地下水與地層下陷剖面"></svg><div class="ctl"><label>魚塭、農田抽水 <input id="gw" type="range" min="0" max="12" value="3"><output></output></label></div><div class="ctl"><label><input type="checkbox" id="g1" checked>保留溼地</label><label><input type="checkbox" id="g2" checked>稻田灌水</label><label><input type="checkbox" id="g3">地面鋪滿水泥</label></div><div class="say"></div>`;
  const q=i=>el.querySelector(i);
  function d(){ const p=+q('#gw').value,re=Math.max(0,3+(q('#g1').checked?2:0)+(q('#g2').checked?2:0)-(q('#g3').checked?4:0)),b=re-p; q('output').textContent=p; const df=Math.max(0,-b),sink=Math.min(80,df*8),wt=Math.min(300,205+df*11),sea=150; const G0=110+sink; // 地面 y
    const flood=G0>sea; let g=`<rect width="800" height="380" fill="var(--surface-2)"/><rect x="0" y="${sea}" width="230" height="230" fill="#4d9bd6"/><path d="M160,380L230,${G0}H800V380Z" fill="var(--mud)" opacity=".55"/><path d="M160,380L${230-(wt-205)*.2},${Math.max(wt,G0+20)}H800V380Z" fill="#4d9bd6" opacity=".65"/>`;
    if(df>0) g+=`<path d="M150,380L190,${wt+30}Q${280+df*30},${wt+50} ${300+df*38},380Z" fill="#e08b2e" opacity=".7"/><text x="${250+df*8}" y="366" style="font-weight:700">海水滲入</text>`;
    if(flood) g+=`<rect x="225" y="${sea}" width="575" height="${G0-sea}" fill="#4d9bd6" opacity=".7"/>`;
    g+=`<line x1="230" x2="800" y1="110" y2="110" stroke="var(--bad)" stroke-width="2.5" stroke-dasharray="8 6"/><text x="790" y="102" text-anchor="end">原本的地面</text><g transform="translate(400,${G0})"><rect x="0" y="-60" width="90" height="60" fill="#f4e6cf" stroke="#6b4a2b" stroke-width="3"/><path d="M-12,-60L45,-96L102,-60Z" fill="#b5532e"/><rect x="34" y="-34" width="22" height="34" fill="#6b4a2b"/></g><rect x="600" y="${G0-26}" width="12" height="${wt-G0+70}" fill="#59636b"/>${p?arr(`M606,${wt+20}V${G0-34}`,'ab',4+p*.7):''}<text x="620" y="${G0+30}">抽水井</text><text x="20" y="${sea-12}" style="font-weight:700">海</text><text x="700" y="${Math.max(wt,G0+20)+26}" style="font-weight:700">地下水</text>`;
    el.querySelector('svg').innerHTML=g;
    q('.say').innerHTML=`存進去 <b>${re}</b>，抽出來 <b>${p}</b>。`+(b>=0?' <span class="ok"><b>收支平衡，地面穩定。</b></span>地下水可以一直用。':` <span class="bad"><b>超抽 ${-b}！</b></span><br>地下水位下降 → 土層被壓扁 → <b>地層下陷</b>。海水滲進地下水層 → <b>土壤鹽化</b>。${flood?'地面比海面還低，颱風時<b>海水倒灌</b>，水排不出去。':''}`)+`<br><span class="muted">${q('#g3').checked?'水泥讓雨水滲不下去，存款變少。':'溼地和插秧時灌水的稻田，都在幫忙補充地下水。'}停止超抽後，下陷的地面也很難恢復原狀（課外補充）。</span>`; }
  el.querySelectorAll('input').forEach(i=>i.oninput=d); d(); }};
