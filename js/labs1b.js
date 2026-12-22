/* 一下（第二冊）6 課的互動實驗。格式和 labs.js 相同，要放在 labs2.js 之後。數字都是教學用的示意模型。 */
const rng1b=(l,n,a,b,v,s)=>`<label>${l} <input type="range" data-n="${n}" min="${a}" max="${b}" value="${v}" step="${s||1}"><output></output></label>`;
const val1b=(el,n)=>+el.querySelector(`[data-n="${n}"]`).value;
const out1b=(el,n,t)=>el.querySelector(`[data-n="${n}"]`).nextElementSibling.textContent=t;
const bar1b=(x,y,w,h,c,o)=>`<rect x="${x}" y="${y}" width="${Math.max(0,w)}" height="${h}" fill="${c[0]==='#'?c:`var(--${c})`}" ${o||''}/>`;
const tw1b=(x,y,s,z)=>`<text x="${x}" y="${y}" text-anchor="middle" style="font-size:${fz(z)}px;font-weight:700;fill:var(--surface)">${s}</text>`;
const em1b=(x,y,s,z)=>`<text x="${x}" y="${y}" text-anchor="middle" style="font-size:${z||28}px">${s}</text>`;

/* ── 第 1 章 ── */
LABS.b1pop={t:'一個鎮的人口帳本',d:'拉動出生、死亡、搬進、搬出，看這個鎮的人變多還是變少。',m(el){
  const seen=[0,0,0], sg=v=>(v>0?'+':'')+v;
  function d(){ const [b,x,i,o]=['b','x','i','o'].map(n=>val1b(el,n)),na=b-x,so=i-o,t=na+so; ['b','x','i','o'].forEach((n,k)=>out1b(el,n,[b,x,i,o][k]+'‰'));
    if(na<0&&t>0) seen[0]=1; if(na>0&&t<0) seen[1]=1; if(na<0&&so<0) seen[2]=1;
    const row=(y,n,v,c)=>T2(90,y+22,n,17)+`<line x1="430" x2="430" y1="${y-4}" y2="${y+38}" stroke="var(--ink)" stroke-width="2"/>`+bar1b(v<0?430+v*5:430,y,Math.abs(v)*5,32,v<0?'cold':c)+T2(v<0?430+v*5-36:430+v*5+36,y+22,sg(v)+'‰',16);
    el.querySelector('.o').innerHTML=`<svg viewBox="0 0 800 200" role="img" aria-label="三種增加率">${row(15,'自然增加率',na,'good-land')}${row(75,'社會增加率',so,'hot')}${row(135,'人口增加率',t,'accent')}</svg>
     <div class="say">自然增加率＝${b}−${x}＝<b>${sg(na)}‰</b>；社會增加率＝${i}−${o}＝<b>${sg(so)}‰</b><br>人口增加率＝${sg(na)} 加 ${sg(so)}＝<b>${sg(t)}‰</b>。1 萬人的鎮，一年後大約 <b>${(10000+t*10).toLocaleString()}</b> 人。<br>${na<0&&t>0?'生的比死的少，但搬進來的人很多，所以人口還是增加。':na>0&&t<0?'寶寶不少，可是年輕人一直搬走，人口反而減少。':t<0?'人口<b>負成長</b>：愈來愈少。':t>0?'人口增加中。':'剛好不變。'}</div>`; mission(el,seen); }
  el.innerHTML=`<div class="ctl">${rng1b('👶 出生','b',0,30,8)}${rng1b('👴 死亡','x',0,30,8)}${rng1b('📦 搬進','i',0,40,10)}${rng1b('🚚 搬出','o',0,40,10)}</div><div class="o"></div><ul class="todo"><li>生的比死的少，但人口還是增加</li><li>生的比死的多，但人口減少</li><li>自然增加率、社會增加率都是負的</li></ul><p class="small muted">‰ 是千分之一：1,000 人裡有幾人。</p>`;
  el.querySelectorAll('input').forEach(i=>i.oninput=d); d(); }};

LABS.b1move={t:'怎麼把年輕人留下來？',d:'你是鄉長，預算只夠做 3 件事。每件事會減少推力，或增加拉力。',m(el){
  const A=[['🏭','引進有薪水的工作',30,'增加拉力'],['🚌','改善公車和道路',14,'減少推力'],['🏥','開一間診所',12,'減少推力'],['🏫','托育和學校補助',14,'增加拉力'],['🎆','辦一次大型煙火',3,'只有熱鬧一天'],['📶','全鄉高速網路',12,'增加拉力']]; const on=new Set(); const seen=[0,0,0];
  function d(){ const s=[...on].reduce((a,i)=>a+A[i][2],0),r=Math.min(on.has(0)?20:9,2+Math.round((s+(on.has(0)&&on.has(1)?6:0)+(on.has(0)&&on.has(5)?4:0))/3.2)); if(r>=14) seen[0]=1; if(on.has(4)) seen[1]=1; if(on.size===3&&!on.has(0)) seen[2]=1;
    el.innerHTML=`<div class="ctl">${A.map((a,i)=>`<button class="${on.has(i)?'next':'ghost'}" style="margin:0" data-i="${i}" aria-pressed="${on.has(i)}">${a[0]} ${a[1]}</button>`).join('')}</div>
     <svg viewBox="0 0 800 200" role="img" aria-label="20 個年輕人，留下 ${r} 個">${bar1b(0,150,390,50,'good-land')}${bar1b(410,150,390,50,'muted')}${tw1b(200,183,`留在鄉裡 ${r} 人`,18)}${tw1b(605,183,`搬去都市 ${20-r} 人`,18)}${Array.from({length:20},(_,i)=>{ const L=i<r,k=L?i:i-r; return em1b((L?28:438)+(k%10)*37,(L||1)&&(k<10?60:115),'🧑',26); }).join('')}</svg>
     <div class="say">${on.size?`你選了 ${on.size} 件：${[...on].map(i=>`${A[i][1]}（<b>${A[i][3]}</b>）`).join('、')}。<br>`:'先選一件事看看。'}${r>=14?'有工作，再加上生活方便，大部分的人願意留下。':on.size===3&&!on.has(0)?'生活變方便了，但<b>沒有工作</b>，很多人還是得離開。':on.has(4)?'煙火很漂亮，可是放完以後，推力和拉力都沒變。':on.size?'還可以更好。工作通常是最強的拉力。':''}</div>
     <ul class="todo"><li>讓 14 個以上的年輕人留下</li><li>試試「大型煙火」有沒有用</li><li>三件事都不選工作，看看結果</li></ul>`;
    mission(el,seen); el.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{ const i=+b.dataset.i; on.has(i)?on.delete(i):on.size<3&&on.add(i); d(); }); }
  d(); }};

/* ── 第 2 章 ── */
const pyr1b=(g,mx,y0,h)=>g.map((v,i)=>{ const w=v/mx*300,y=y0-(i+1)*h,n=g.length,c=i<n*.17?'hot':i>=n*.72?'good-land':'cold'; return bar1b(400-w,y,w-1,h-2,c)+bar1b(401,y,w-1,h-2,c,'opacity=".75"'); }).join('');
LABS.b2pyr={t:'自己堆一座人口金字塔',d:'決定小孩和老人各占多少，看金字塔變成什麼形狀、壯年人要養幾個人。',m(el){
  const seen=[0,0,0];
  function d(){ const y=val1b(el,'y'),o=val1b(el,'o'),w=100-y-o,dep=Math.round((y+o)/w*100); out1b(el,'y',y+'%'); out1b(el,'o',o+'%');
    const g=[]; const a=y/3,z=o/5; for(let i=0;i<3;i++) g.push(a*(1.12-.12*i)); for(let i=0;i<10;i++){ const t=(i+.5)/10; g.push(w/10*(1+(a-z)/(a+z+.01)*(.5-t)*1.1)); } for(let i=0;i<5;i++) g.push(z*(1.5-.25*i));
    const type=o>=20?'超高齡社會':o>=14?'高齡社會':o>=7?'高齡化社會':'年輕的社會', sh=y>=30?['底寬頂尖','出生率高，小孩多']:y<=15&&o>=20?['上寬下窄','生得少、老人多']:['中間寬','壯年人口多'];
    if(y>=30&&o<=7) seen[0]=1; if(o>=20&&y<=15) seen[1]=1; if(dep<=40) seen[2]=1;
    el.querySelector('.o').innerHTML=`<svg viewBox="0 0 800 330" role="img" aria-label="人口金字塔">${pyr1b(g,Math.max(12,...g),300,16)}${T2(60,285,'幼年',16)}${T2(60,190,'壯年',16)}${T2(60,60,'老年',16)}${T2(250,322,'男',16)}${T2(550,322,'女',16)}</svg>
     <div class="say">幼年 ${y}%、壯年 <b>${w}%</b>、老年 ${o}%：形狀是<b>${sh[0]}</b>（${sh[1]}），屬於<b>${type}</b>。<br>扶養比＝（${y}＋${o}）÷ ${w} × 100% ＝ <b>${dep}%</b>，大約每 100 個壯年人要養 ${dep} 個人。</div>`; mission(el,seen); }
  el.innerHTML=`<div class="ctl">${rng1b('👧 幼年','y',5,45,25)}${rng1b('👵 老年','o',2,40,10)}</div><div class="o"></div><ul class="todo"><li>堆出「底寬頂尖」的金字塔（小孩 30% 以上、老人 7% 以下）</li><li>堆出「上寬下窄」的金字塔（小孩 15% 以下、老人 20% 以上）</li><li>讓扶養比降到 40% 以下</li></ul><p class="small muted">示意圖：每一格的長短是估計的。</p>`;
  el.querySelectorAll('input').forEach(i=>i.oninput=d); d(); }};

LABS.b2gen={t:'快轉 90 年',d:'決定每位婦女平均生幾個孩子，再一次快轉 10 年，看金字塔怎麼變。',m(el){
  let f=0.7,yr=0,g; const seen=[0,0,0],rs=()=>{yr=0;g=[10,10,10,10,10,9,7,4,2];}; rs(); const sv=[1,1,1,1,.99,.96,.85,.6];
  const step=()=>{ const b=(g[2]+g[3])/2*f*.5; const n=[b]; for(let i=1;i<9;i++) n.push(g[i-1]*sv[i-1]+(i===8?g[8]*.2:0)); g=n; yr+=10; };
  function d(){ const t=g.reduce((a,b)=>a+b,0),old=(g[7]+g[8]+g[6]*.5)/t*100,ch=(g[0]+g[1]*.5)/t*100; if(f<1&&yr>=60) seen[0]=1; if(f===2.1&&yr>=60) seen[1]=1; if(f===4&&yr>=60) seen[2]=1; const mx=Math.max(14,...g);
    el.innerHTML=segBtns('f',[[0.7,'0.7 個（臺灣現在）'],[1.4,'1.4 個'],[2.1,'2.1 個'],[4,'4 個']],f)+`<svg viewBox="0 0 800 310" role="img" aria-label="第 ${yr} 年的人口金字塔" style="margin-top:8px">${pyr1b(g,mx,280,29)}${[0,20,40,60,80].map(a=>T2(60,280-(a/10)*29-8,a+' 歲',14)).join('')}${T2(680,40,yr?`${yr} 年後`:'現在',24)}</svg>
     <div class="ctl">${yr<90?'<button class="next" style="margin:0" data-n>⏩ 快轉 10 年</button>':''}<button class="ghost" data-r>從現在重來</button></div>
     <div class="say">總人口是一開始的 <b>${Math.round(t/72*100)}%</b>，老人約占 <b>${Math.round(old)}%</b>，小孩約占 <b>${Math.round(ch)}%</b>。<br>${yr===0?'先按「快轉」。':f<1?'每一代都比上一代少很多，底部愈來愈窄。工作的人變少，要照顧的老人變多。':f<2?'慢一點，但人口還是在縮小。':f<3?'兩個孩子剛好接替爸爸媽媽，形狀慢慢變成直筒，人口差不多不變。':'每一代都變多，底部愈來愈寬。學校、食物、工作都要跟著增加。'}</div>
     <ul class="todo"><li>選 0.7 個，快轉 60 年</li><li>選 2.1 個，快轉 60 年</li><li>選 4 個，快轉 60 年</li></ul><p class="small muted">示意模型，不考慮移民。</p>`;
    mission(el,seen); onSeg(el,'f',v=>{f=+v;rs();d();}); const n=el.querySelector('[data-n]'); if(n) n.onclick=()=>{step();d();}; el.querySelector('[data-r]').onclick=()=>{rs();d();}; }
  d(); }};

/* ── 第 3 章 ── */
LABS.b3fish={t:'船長，今天去哪捕魚？',d:'拉動離岸距離，再選海流。看你在哪種海域、漁獲多不多。',m(el){
  let c='warm'; const seen=[0,0,0,0];
  function d(){ const k=val1b(el,'k'),D=k<=30?Math.round(k*.4):k<=70?Math.round(12+(k-30)*4.7):Math.round(200+(k-70)*60); out1b(el,'k',D+' 浬');
    const z=D<=12?0:D<=200?1:2,n=['沿岸漁業','近海漁業','遠洋漁業'][z],sea=['領海','經濟海域','200 浬以外的海域'][z],meet=c==='meet'&&z<2, fish=meet?22:z===0?7:z===1?9:12; seen[z]=1; if(meet) seen[3]=1; const x=60+k*6.8;
    el.querySelector('.o').innerHTML=segBtns('c',[['warm','只有暖流'],['meet','寒流和暖流相遇']],c)+`<svg viewBox="0 0 800 300" role="img" aria-label="海的剖面" style="background:var(--sea);margin-top:8px"><rect y="90" width="800" height="210" fill="var(--cold)" opacity=".3"/><path d="M0,60L60,90L260,135L330,160L470,290L800,296V300H0Z" fill="var(--land)" stroke="var(--ink)" stroke-width="2"/>${[[264,'12 浬'],[536,'200 浬']].map(([a,t])=>`<line x1="${a}" x2="${a}" y1="30" y2="300" stroke="var(--hot)" stroke-width="2" stroke-dasharray="7 5"/>`+T2(a,24,t,16)).join('')}${T2(150,24,'沿岸',16)}${T2(400,24,'近海',16)}${T2(670,24,'遠洋',16)}${T2(210,190,'大陸棚（淺）',15)}${em1b(x,86,z===2?'🚢':'⛵',34)}${Array.from({length:fish},(_,i)=>em1b(Math.min(775,Math.max(70,x-60+(i*37)%120)),112+(i*23)%(z===0?18:z===1?36:110),'🐟',15)).join('')}</svg>
     <div class="say">離岸 ${D} 浬：<b>${n}</b>，在${sea}。${['當天就能回家，小船就可以。','一趟幾天，在自己國家的經濟海域裡。','一趟幾個月，要大船和冷凍設備，有些海域還要和別國簽協議。'][z]}<br>${c==='meet'?(meet?'寒流、暖流相遇：海水混合，浮游生物多，<b>魚群聚集</b>。':'臺灣附近的寒暖流交會在近海，你開太遠了。'):'只有一種海流，魚比較分散。'}</div>`; onSeg(el,'c',v=>{c=v;d();}); mission(el,seen); }
  el.innerHTML=`<div class="ctl">${rng1b('🚤 離岸','k',2,100,15)}</div><div class="o"></div><ul class="todo"><li>到沿岸捕魚</li><li>到近海捕魚</li><li>到遠洋捕魚</li><li>找到寒暖流交會的魚群</li></ul><p class="small muted">示意圖，距離沒有照比例。</p>`;
  el.querySelector('input').oninput=d; d(); }};

LABS.b3farm={t:'一公頃的果園怎麼賺錢？',d:'你有一小塊地。先選經營方式，再選今年遇到什麼事，看收入變化。',m(el){
  const W=[['賣一般水果','跟大家一樣，比價格'],['精緻高價水果','品質好、包裝美，賣高價'],['做成果乾、果醬','加工、創品牌'],['採果園＋民宿','遊客來玩，賣體驗']],E=[['平常年','沒有特別的事'],['進口水果大降價','國外的水果又多又便宜'],['請不到工人','村裡只剩長輩'],['連續三個月沒遊客','大家都不出門']];
  const M=[[20,-15,-20,20],[45,30,-5,40],[40,28,5,38],[50,45,40,-25]]; let w=0,e=0; const seen=new Set();
  function d(){ const v=M[w][e]; seen.add(w+'-'+e); el.innerHTML=`<p style="margin:0 0 4px"><b>① 經營方式</b></p>`+segBtns('w',W.map((x,i)=>[i,x[0]]),w)+`<p style="margin:10px 0 4px"><b>② 今年遇到</b></p>`+segBtns('e',E.map((x,i)=>[i,x[0]]),e)+`<svg viewBox="0 0 800 220" role="img" aria-label="四種經營方式的收入" style="margin-top:10px"><line x1="330" x2="330" y1="0" y2="210" stroke="var(--ink)" stroke-width="2"/>${W.map((x,i)=>{ const q=M[i][e],y=8+i*52; return `<g opacity="${i===w?1:.4}">${T2(105,y+26,x[0],17)}${bar1b(q<0?330+q*4:330,y,Math.abs(q)*7*(q<0?4/7:1),38,q<0?'hot':'good-land')}${T2(q<0?330+q*4-34:330+q*7+44,y+26,seen.has(i+'-'+e)?q+' 萬':'？',16)}</g>`; }).join('')}</svg>
     <div class="say"><b>${W[w][0]}</b>（${W[w][1]}）遇到「${E[e][0]}」：今年 <b>${v<0?'賠 '+-v:'賺 '+v} 萬元</b>。<br>${[['土地小，賺得不多。','比價格一定輸，因為外國的農場大、成本低。','水果掉在樹上沒人採。','沒有影響，但本來就賺得少。'],['附加價值高。','顧客買的是品質，影響比較小。','精緻栽培很需要人力，最怕缺工。','還可以宅配。'],['一顆賣相不好的水果也能賺錢。','品牌有特色，還撐得住。','加工可以用機器，少賺一點。','果乾可以放很久，網路上賣。'],['賣的是體驗，不只是水果。','遊客來玩，不會只看水果價格。','遊客自己採，工人不用多。','沒人來，民宿還要付水電，賠最多。']][w][e]}</div>
     <ul class="todo"><li>讓「賣一般水果」遇到進口降價</li><li>找到請不到工人也不怕的方式</li><li>找到採果園最怕的事</li></ul><p class="small muted">金額是模擬數字。結論：沒有一種方式永遠最好，所以很多農家會<b>混合</b>經營。</p>`;
    mission(el,[seen.has('0-1'),seen.has('3-2'),seen.has('3-3')]); onSeg(el,'w',x=>{w=+x;d();}); onSeg(el,'e',x=>{e=+x;d();}); }
  d(); }};

/* ── 第 4 章 ── */
LABS.b4site={t:'老闆，工廠蓋哪裡？',d:'選一種工廠，再選地點。找出總成本最低的地方。',m(el){
  const P=[['🍬','糖廠'],['🍰','蛋糕工坊'],['🔩','煉鋁廠'],['👟','製鞋廠'],['🏗️','煉鋼廠'],['💻','晶片廠']],S=[['原料產地旁','甘蔗田'],['大都市市中心','顧客多、地價高'],['水力發電廠旁','電費低'],['工資低的國家','勞工多'],['港口旁','進出口方便'],['大學旁的科學園區','人才多、有優惠']],C=[['原料運費','hot'],['產品運費','good-land'],['電費','#b57a00'],['工資','cold'],['土地與稅','muted']];
  const B=[[[1,2,1,2,1],[7,1,1,3,5],[6,3,1,2,1],[6,5,1,1,1],[5,3,1,2,2],[6,3,1,3,2]],[[2,7,1,2,1],[2,0,1,2,3],[2,8,1,2,1],[2,9,1,1,1],[2,5,1,2,2],[2,4,1,3,2]],[[3,2,9,2,1],[4,2,9,3,5],[4,2,2,2,1],[4,3,8,1,1],[2,1,9,2,2],[4,2,9,3,1]],[[2,2,1,8,1],[2,1,1,9,5],[2,2,1,8,1],[1,2,1,2,1],[1,1,1,8,2],[2,1,1,9,1]],[[7,4,3,2,1],[7,3,3,3,5],[7,4,2,2,1],[5,5,3,2,1],[1,1,3,2,2],[6,3,3,3,1]],[[1,1,3,9,2],[1,1,3,6,6],[1,1,2,9,2],[1,2,3,9,2],[1,1,3,8,2],[1,1,3,3,1]]];
  const why=['甘蔗又大又重，做成糖就變小了。靠近<b>原料</b>最省。','蛋糕占空間、怕壓，又要新鮮。靠近<b>市場</b>最省。','煉鋁最花錢的是<b>電</b>（動力）。','鞋子靠很多人手工縫，最在意<b>工資</b>（勞工）。','煤和鐵礦要進口，靠近港口（<b>交通</b>）最省。','晶片需要技術人才（<b>勞工</b>）和政府支持（<b>政策</b>）。'];
  let p=0,s=1; const ok=new Set(),sm=a=>a.reduce((x,y)=>x+y,0);
  function d(){ const t=B[p].map(sm),mn=Math.min(...t),best=t[s]===mn; if(best) ok.add(p); let x=0; const u=680/22;
    el.innerHTML=segBtns('p',P.map((q,i)=>[i,q[0]+' '+q[1]+(ok.has(i)?' ✓':'')]),p)+`<div style="height:8px"></div>`+segBtns('s',S.map((q,i)=>[i,q[0]]),s)+`<svg viewBox="0 0 800 150" role="img" aria-label="成本長條圖" style="margin-top:10px">${B[p][s].map((v,i)=>{ const g=bar1b(20+x*u,30,v*u-2,60,C[i][1])+(v>=4?tw1b(20+(x+v/2)*u,66,C[i][0],14):''); x+=v; return g; }).join('')}${T2(Math.min(740,20+x*u+44),68,x+' 分',18)}</svg>
     <div class="small" style="display:flex;flex-wrap:wrap;gap:4px 14px">${C.map((c,i)=>`<span><i style="display:inline-block;width:12px;height:12px;background:${c[1][0]==='#'?c[1]:`var(--${c[1]})`}"></i> ${c[0]} ${B[p][s][i]}</span>`).join('')}</div>
     <div class="say">${P[p][0]} ${P[p][1]}設在<b>${S[s][0]}</b>（${S[s][1]}）：總成本 ${t[s]} 分。<br>${best?'✅ 這裡最省！'+why[p]:`最貴的一項是<b>${C[B[p][s].indexOf(Math.max(...B[p][s]))][0]}</b>。哪個地點可以省下這筆錢？`}</div><ul class="todo"><li>幫 3 種工廠找到最省的地點（${Math.min(3,ok.size)}／3）</li><li>6 種全部找到（${ok.size}／6）</li></ul><p class="small muted">分數是示意，分數愈高愈花錢。</p>`;
    mission(el,[ok.size>=3,ok.size===6]); onSeg(el,'p',v=>{p=+v;d();}); onSeg(el,'s',v=>{s=+v;d();}); }
  d(); }};

LABS.b4trade={t:'出超、入超和關稅',d:'拉動出口和進口，再決定有沒有加入區域經濟組織，看訂單怎麼變。',m(el){
  let j=0; const seen=[0,0,0];
  function d(){ const e0=val1b(el,'e'),i=val1b(el,'i'),tar=j?0:8,e=Math.round(e0*(j?1.15:1)),df=e-i; out1b(el,'e',e0+' 億'); out1b(el,'i',i+' 億'); if(df>0) seen[0]=1; if(df<0) seen[1]=1; if(j) seen[2]=1; const m=5.2;
    el.querySelector('.o').innerHTML=segBtns('j',[[0,'沒有加入（關稅 8%）'],[1,'加入了（關稅 0%）']],j)+`<svg viewBox="0 0 800 190" role="img" aria-label="進出口比較" style="margin-top:8px">${T2(60,45,'出口 ➡️',17)}${bar1b(120,18,e*m*.9,42,'good-land')}${T2(150+e*m*.9,46,e,18)}${T2(60,115,'進口 ⬅️',17)}${bar1b(120,88,i*m*.9,42,'hot')}${T2(150+i*m*.9,116,i,18)}${T2(400,172,df>0?`出超 ${df} 億`:df<0?`入超 ${-df} 億`:'剛好一樣',22)}</svg>
     <div class="say">${df>0?'出口＞進口＝<b>出超</b>，賺進的外匯比付出去的多。':df<0?'進口＞出口＝<b>入超</b>，買進來的比賣出去的多。':'出口＝進口。'}<br>你的零件賣 100 元，到了對方國家加上 ${tar}% 關稅，變成 <b>${100+tar} 元</b>。${j?'比對手便宜，訂單增加，出口變多。':'同樣的東西，加入組織的對手只賣 100 元，客人會跑去買他的。'}</div>`; onSeg(el,'j',v=>{j=+v;d();}); mission(el,seen); }
  el.innerHTML=`<div class="ctl">${rng1b('出口','e',20,110,60)}${rng1b('進口','i',20,120,50)}</div><div class="o"></div><ul class="todo"><li>做出「出超」</li><li>做出「入超」</li><li>加入區域經濟組織，看關稅和出口的變化</li></ul><p class="small muted">數字是模擬。真正的影響還要看品質、匯率等條件。</p>`;
  el.querySelectorAll('input').forEach(i=>i.oninput=d); d(); }};

/* ── 第 5 章 ── */
LABS.b5ship={t:'物流公司的一天',d:'六件貨物、五種運輸方式。幫每件貨找到最適合的。',m(el){
  const G5=[['🛢️','從中東運 20 萬噸原油',2,'又重又多、不急，又要跨海。'],['🍑','山上的水蜜桃寄到同學家',0,'要到府，而且山區只有公路。'],['💻','一箱晶片明天到美國',3,'很貴、很輕、很急。'],['👔','早上 8 點，三萬人進市中心上班',4,'都會區裡，人多又密集。'],['🧳','一個人從臺北到高雄開會',1,'長程、在平原上，又要快。'],['🚲','一萬臺腳踏車賣到歐洲',2,'體積大、不急。']],M=['公路','鐵路（高鐵、臺鐵）','海運','空運','捷運'];
  const no={'0-0':'中東到臺灣中間是海，卡車開不過來。','0-1':'沒有鐵路可以跨海。','0-3':'20 萬噸要幾千架飛機，運費會高到嚇人。','0-4':'捷運只在都會區載人。','1-1':'山上沒有鐵路，也到不了同學家門口。','1-2':'水蜜桃在船上會爛掉，而且山上沒有港口。','1-3':'短程用飛機，運費比水蜜桃還貴。','1-4':'山區沒有捷運。','2-0':'臺灣到美國沒有陸路。','2-1':'臺灣到美國沒有鐵路。','2-2':'船要兩、三個星期，趕不上明天。','2-4':'捷運到不了美國。','3-0':'三萬人都開車，路會塞死。','3-1':'鐵路適合城市之間，市區裡車站太少。','3-2':'市中心沒有海。','3-3':'飛機不能停在公司門口。','4-0':'可以，但要開 5 小時。有沒有更快的？','4-2':'太慢了，會議都結束了。','4-3':'臺北到高雄的班機已經停飛。','4-4':'捷運不會從臺北開到高雄。','5-0':'臺灣到歐洲中間有海。','5-1':'臺灣到歐洲沒有鐵路。','5-3':'一萬臺腳踏車的空運費會比車還貴。','5-4':'捷運只在都會區載人。'};
  let k=0,m=-1; const ok=new Set();
  function d(){ const q=G5[k],r=m===q[2]; if(r) ok.add(k); el.innerHTML=segBtns('k',G5.map((g,i)=>[i,g[0]+(ok.has(i)?'✓':'')]),k)+`<p style="font-size:1.15rem;margin:12px 0 8px">${q[0]} <b>${q[1]}</b></p>`+segBtns('m',M.map((x,i)=>[i,x]),m)+`<table style="margin-top:12px;width:100%"><tr><th></th><th>速度</th><th>運量</th><th>運費</th></tr>${[['公路','🟡','🟢小','🟡'],['鐵路','🔵快','🔵大','🟡'],['海運','🔴最慢','🔵最大','🔵最低'],['空運','🔵最快','🟢小','🔴最高'],['捷運','🔵快','🔵大','🔵低']].map((x,i)=>`<tr${i===m?' style="font-weight:700"':''}><td>${x[0]}</td><td>${x[1].replace('🟡','中')}</td><td>${x[2]}</td><td>${x[3].replace('🟡','中')}</td></tr>`).join('').replace(/[🟢🔵🔴]/gu,'')}</table>
     <div class="say">${m<0?'先想：急不急？重不重？到不到得了？再選一種。':r?`✅ 適合！${q[3]}`:`再想想。${no[k+'-'+m]}`}</div><ul class="todo"><li>送對 3 件（${Math.min(3,ok.size)}／3）</li><li>6 件全部送對（${ok.size}／6）</li></ul>`;
    mission(el,[ok.size>=3,ok.size===6]); onSeg(el,'k',v=>{k=+v;m=-1;d();}); onSeg(el,'m',v=>{m=+v;d();}); }
  d(); }};

LABS.b5city={t:'看著都市長大',d:'每按一次過 10 年。決定要不要蓋捷運，看都市往哪裡長。',m(el){
  let yr,u,mrt,cells; const seen=[0,0,0],W=30,H=12,A=[9,6],B5=[24,6]; const key=(x,y)=>x+','+y; const rs=()=>{yr=0;u=30;mrt=0;cells=new Set([key(...A),key(A[0]+1,A[1]),key(...B5)]);}; rs();
  const grow=n=>{ for(let i=0;i<n;i++){ let best=null,bs=1e9; for(let x=0;x<W;x++) for(let y=0;y<H;y++){ if(cells.has(key(x,y))) continue; if(![[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>cells.has(key(x+a,y+b)))) continue; const da=Math.hypot(x-A[0],(y-A[1])*1.1),db=Math.hypot(x-B5[0],y-B5[1])*2.2+1; let c=Math.min(da,db); if(mrt&&x>A[0]&&x<=B5[0]) c=Math.min(c,Math.abs(y-6)*2.2+(x-A[0])*.12); c+=((x*7+y*13)%5)*.12; if(c<bs){bs=c;best=key(x,y);} } if(best) cells.add(best); } };
  const joined=()=>{ const q=[key(...A)],v=new Set(q); while(q.length){ const [x,y]=q.pop().split(',').map(Number); for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]]){ const k=key(x+a,y+b); if(cells.has(k)&&!v.has(k)){v.add(k);q.push(k);} } } return v.has(key(...B5)); };
  function d(){ const j=joined(); if(u>=70) seen[0]=1; if(mrt&&yr) seen[1]=1; if(j) seen[2]=1; let g='';
    for(let x=0;x<W;x++) for(let y=0;y<H;y++) g+=bar1b(10+x*26,10+y*24,24,22,cells.has(key(x,y))?'hot':'good-land',cells.has(key(x,y))?'':'opacity=".45"');
    if(mrt) g+=`<line x1="${23+A[0]*26}" x2="${23+B5[0]*26}" y1="165" y2="165" stroke="var(--ink)" stroke-width="6"/>`+[0,5,10,15].map(i=>`<circle cx="${23+(A[0]+i)*26}" cy="165" r="9" fill="var(--surface)" stroke="var(--ink)" stroke-width="4"/>`).join('');
    g+=em1b(23+A[0]*26,150,'🏙️',30)+em1b(23+B5[0]*26,150,'🏘️',28);
    el.innerHTML=`<svg viewBox="0 0 800 305" role="img" aria-label="都市範圍 ${cells.size} 格">${g}</svg><div class="ctl">${yr<60?'<button class="next" style="margin:0" data-n>⏩ 過 10 年</button>':''}${mrt?'':'<button class="ghost" data-m>🚇 蓋捷運到鄰鎮</button>'}<button class="ghost" data-r>重來</button></div>
     <div class="say">第 ${yr} 年。都市化程度 <b>${u}%</b>（每 100 人有 ${u} 人住都市）；都市範圍 <b>${cells.size} 格</b>，農地剩 ${W*H-cells.size} 格。<br>${j?'兩個都市連在一起了，分不清界線：這就是<b>都會區</b>。':yr===0?'紅色是都市，綠色是農地和鄉村。':mrt?'捷運縮短通勤時間，新房子沿著<b>捷運線</b>往外長。':'沒有捷運：大家要住得近，都市像<b>圓餅</b>一樣一圈一圈往外長。'}</div>
     <ul class="todo"><li>讓都市化程度超過 70%</li><li>蓋捷運，看都市往哪個方向長</li><li>讓兩個都市連成都會區</li></ul><p class="small muted">示意模型。提醒：都市化看<b>人口比例</b>，都市擴張看<b>紅色範圍</b>。</p>`;
    mission(el,seen); const n=el.querySelector('[data-n]'); if(n) n.onclick=()=>{yr+=10;u=Math.min(82,u+[14,13,10,7,5,3][yr/10-1]);grow(16);d();}; const m=el.querySelector('[data-m]'); if(m) m.onclick=()=>{mrt=1;d();}; el.querySelector('[data-r]').onclick=()=>{rs();d();}; }
  d(); }};

/* ── 第 6 章 ── */
LABS.b6bus={t:'幫山上的部落設計公車',d:'三個部落分散在山路上，每天只有 6 個人要下山，大多是要看病的長輩。',m(el){
  let v='big',t='fix',r='main'; const seen=[0,0,0];
  function d(){ const p=(r==='in'?(v==='big'?2:6):2)-(t==='fix'&&r==='in'&&v==='small'?1:0),runs=t==='fix'?8:2,cost=runs*(v==='big'?6:2),score=p, best=v==='small'&&t==='call'&&r==='in'; if(v==='big'&&t==='fix') seen[0]=1; if(p===6) seen[1]=1; if(best) seen[2]=1; const bad=v==='big'&&r==='in';
    const V=[[330,190],[520,95],[690,165]]; const hit=r==='in'&&!bad;
    el.innerHTML=[['v',[['big','🚌 大公車（40 人）'],['small','🚐 小巴（8 人）']],v],['t',[['fix','每小時一班'],['call','📞 打電話預約']],t],['r',[['main','只停大馬路口'],['in','開進部落']],r]].map(a=>`<div style="margin-bottom:8px">${segBtns(...a)}</div>`).join('')+`<svg viewBox="0 0 800 260" role="img" aria-label="山區路線圖"><path d="M200,260L340,120L430,190L560,30L660,120L740,70L800,130V260Z" fill="var(--good-land)" opacity=".35"/><path d="M60,220H800" stroke="var(--line)" stroke-width="22"/><path d="M330,220V190M520,220Q470,150 520,95M690,220V165" fill="none" stroke="var(--${hit?'hot':'muted'})" stroke-width="${hit?7:4}" ${hit?'':'stroke-dasharray="8 6"'}/>${V.map(([x,y],i)=>em1b(x,y,'🏠',30)+em1b(x+34,y,'👵',22)).join('')}${em1b(70,212,'🏥',40)}${T2(70,250,'鎮上醫院',15)}${em1b(hit?520:230,hit?140:228,v==='big'?'🚌':'🚐',32)}${bad?T2(520,60,'路太窄，大公車進不去！',18):''}</svg>
     <div class="say">今天載到 <b>${p}／6 人</b>，一天成本 <b>${cost} 千元</b>，平均每人 ${(cost/p).toFixed(1)} 千元。<br>${best?'✅ 這就是<b>幸福巴士</b>的想法：小車、彈性、開到門口。錢花得少，需要的人都坐得到。':bad?'大公車卡在路口，長輩還是要自己走下來。':r==='main'?'長輩要走 3 公里山路到大馬路，很多人乾脆不看病了。':t==='fix'?'開得進去了，可是很多班次是空車，時間也不一定配合看診。':'還可以更好。'}</div>
     <ul class="todo"><li>看看「大公車＋每小時一班」的成本</li><li>讓 6 個人都坐到車</li><li>找到載得到人、又省錢的組合</li></ul><p class="small muted">數字是模擬。</p>`;
    mission(el,seen); onSeg(el,'v',x=>{v=x;d();}); onSeg(el,'t',x=>{t=x;d();}); onSeg(el,'r',x=>{r=x;d();}); }
  d(); }};

LABS.b6fish={t:'池塘裡的魚，可以抓幾條？',d:'池塘有 100 條魚。決定每年抓幾條、春夏要不要休息，再看 10 年後。',m(el){
  let rest=0; const seen=[0,0,0]; let H=[];
  const sim=(c,r)=>{ let n=100,tot=0; const a=[100]; for(let i=0;i<10;i++){ const k=Math.min(n,c); n-=k; tot+=k; n+=n*(r?.65:.4)*(1-n/140); n=n<4?0:Math.min(130,n); a.push(Math.round(n)); } return [a,tot]; };
  function d(){ const c=val1b(el,'c'),[a,tot]=sim(c,rest),end=a[10],oe=sim(c,1-rest)[0][10]; out1b(el,'c',c+' 條'); if(end===0) seen[0]=1; if(end>=60&&c>=10) seen[1]=1; if(rest&&end>=60&&c>=15) seen[2]=1;
    el.querySelector('.o').innerHTML=segBtns('r',[[0,'一年到頭都抓'],[1,'春夏讓魚繁殖，不抓']],rest)+`<svg viewBox="0 0 800 260" role="img" aria-label="10 年的魚量" style="margin-top:8px">${a.map((n,i)=>bar1b(40+i*68,215-n*1.5,50,n*1.5,n>=60?'cold':n>=25?'accent':'hot')+T2(65+i*68,208-n*1.5,n,15)+T2(65+i*68,240,i?i+' 年':'現在',13)).join('')}</svg>
     <div class="say">10 年一共抓到 <b>${Math.round(tot)} 條</b>，最後池塘剩 <b>${end} 條</b>。<br>${end===0?'魚抓光了。前幾年抓很多，後來一條都沒有。':end>=60?'魚的數量很穩定，明年、後年都還有得抓：這就是<b>永續</b>。':'魚愈來愈少，再過幾年就危險了。'}${rest?`<br>同樣每年抓 ${c} 條，如果春夏也抓，最後只會剩 <b>${oe} 條</b>。`:''}</div>`; onSeg(el,'r',v=>{rest=+v;d();}); mission(el,seen); }
  el.innerHTML=`<div class="ctl">${rng1b('🎣 每年抓','c',2,60,40)}</div><div class="o"></div><ul class="todo"><li>看看魚被抓光的情況</li><li>每年抓 10 條以上，10 年後還有 60 條以上</li><li>春夏休息，每年抓 15 條以上，10 年後還有 60 條以上</li></ul><p class="small muted">示意模型。馬太鞍部落的巴拉告、達悟族的飛魚季，都是「只拿夠吃的」。</p>`;
  el.querySelector('input').oninput=d; d(); }};
