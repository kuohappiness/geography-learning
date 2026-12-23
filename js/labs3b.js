/* 三下的互動實驗。格式和 labs.js 相同；mission、fz、T2 在 labs2.js，rg、rgLab、sv、hbar 在 labs2a.js，臺灣輪廓 TW 在 labs.js。 */

/* ── 第 1 章 ── */
LABS.twname={t:'「臺灣」是指哪裡？',d:'四個人都說了「臺灣」，但指的地方不一樣。先讀他們的話，再選時期。',m(el){
  const P=[['荷蘭人時期','沿海的一座沙洲'],['鄭氏時期','漢人活動的區域'],['清帝國前期','清帝國的行政區'],['清帝國後期','整座島']];
  const Q=[['荷蘭商人：「我把船停在 Tayovan，這座沙洲不大。」',0],['開墾的漢人：「島上我們漢人住的這一帶，大家都叫臺灣。」',1],['清朝官員：「朝廷剛設了臺灣府，管這幾個縣。」',2],['畫地圖的人：「這張〈臺灣全圖〉，從北到南整座島都畫進去了。」',3]];
  const R=['','<rect x="0" y="395" width="112" height="110"/>','<path d="M0,250H105L100,420L125,600H0Z"/><rect x="225" y="60" width="120" height="58"/>','<rect width="400" height="640"/>']; let q=0,msg=''; const ok=[0,0,0,0],pick=[];
  function d(){ const v=pick[q],sh=v==null?-1:v;
    const g=`<defs><clipPath id="twn">${R[Math.max(sh,0)]}</clipPath></defs><g transform="translate(150,5)"><path d="${TW}" fill="var(--land)" stroke="var(--muted)" stroke-width="2"/>${sh>0?`<path d="${TW}" fill="var(--hot)" opacity=".75" clip-path="url(#twn)"/>`:''}${sh===0?'<circle cx="34" cy="432" r="11" fill="var(--hot)" stroke="var(--ink)" stroke-width="2"/>':''}</g>`+T2(80,250,'臺灣海峽',17)+T2(560,300,'太平洋',17)+(sh>=0?T2(560,60,P[sh][0],19):'');
    el.innerHTML=segBtns('q',Q.map((x,i)=>[i,`${ok[i]?'✔ ':''}第 ${i+1} 個人`]),q)+`<div class="say" style="font-size:17px">${Q[q][0]}</div><p style="margin:12px 0 6px"><b>他是哪個時期的人？</b></p>${segBtns('p',P.map((x,i)=>[i,x[0]]),v)}${sv(640,630,g,'臺灣範圍示意圖','sea')}<div class="say">${msg||'選一個時期，地圖會塗上當時「臺灣」指的範圍。'}</div><ul class="todo">${P.map((x,i)=>`<li>${ok[i]?`${x[0]}：${x[1]}`:`答對第 ${i+1} 個人`}</li>`).join('')}</ul><p class="small muted">塗色範圍是依課本小地圖畫的示意，不是精確界線。</p>`;
    onSeg(el,'q',x=>{q=+x;msg='';d();}); onSeg(el,'p',x=>{ pick[q]=+x; if(+x===Q[q][1]){ok[q]=1;msg=`✅ 對！當時「臺灣」指的是<b>${P[x][1]}</b>。${ok.every(Boolean)?'四個都答對了：同一個名字，範圍愈來愈大。':''}`;}else msg=`${P[x][0]}的「臺灣」指${P[x][1]}，和他說的一樣嗎？`; d(); }); mission(el,ok); } d(); }};

LABS.nameblock={t:'地名積木',d:'選兩塊積木，拼成一個地名，看它在地面的哪裡。',m(el){
  /* 地面剖面：[x,y] */
  const L=[[0,300],[70,300],[100,262],[135,262],[165,300],[270,300],[285,318],[325,318],[340,300],[420,300],[500,215],[540,215],[552,130],[640,130],[700,55],[735,55],[790,190],[812,190],[865,95],[900,95]];
  const Y=x=>{for(let i=1;i<L.length;i++)if(x<=L[i][0]){const [a,b]=L[i-1],[c,d]=L[i];return b+(d-b)*(x-a)/(c-a);}return 95;};
  const A={'牛':['🐄','放養牛隻的'],'山豬':['🐗','山豬出沒的'],'茄苳':['🌳','茄苳樹很多的'],'下':['⬇️','在下方'],'頂':['⬆️','在上方']};
  const B={'崙':['沙丘',118,72,118],'埔':['平地',215,215,215],'墘':['水邊',352,352,352],'崎':['斜坡',460,412,506],'崁':['陡崖',546,530,575],'崠':['山頂',718,690,718],'坑':['山谷',801,801,801]};
  const M=[['下','崎'],['頂','崁'],['山豬','坑'],['牛','埔']]; let a='牛',b='崙'; const ok=[0,0,0,0];
  function d(){ const nm=a==='頂'?b+a:a+b,p=B[b],x=a==='下'?p[2]:a==='頂'?p[3]:p[1],y=Y(x); M.forEach((m,i)=>{if(m[0]===a&&m[1]===b)ok[i]=1;}); const pos=a==='下'||a==='頂';
    let g=`<rect width="900" height="360" fill="var(--sea)" opacity=".45"/><path d="M${L.map(q=>q.join(',')).join('L')}V360H0Z" fill="var(--land)" stroke="var(--mud)" stroke-width="4"/><path d="M279,311H331L325,318H285Z" fill="var(--rain)"/>`;
    Object.entries(B).forEach(([k,v])=>{const yy=Y(v[1]);g+=T2(v[1],Math.min(350,yy+(k==='崁'?96:38)),k,18,k===b?'fill="var(--hot)" style="fill:var(--hot);font-size:22px;font-weight:700"':'opacity=".6"');});
    g+=`<line x1="${x}" x2="${x}" y1="${y-34}" y2="${y}" stroke="var(--hot)" stroke-width="4"/><circle cx="${x}" cy="${y}" r="8" fill="var(--hot)"/><text x="${x}" y="${y-40}" text-anchor="middle" style="font-size:30px">${pos?'🏠':A[a][0]}</text>`;
    const say=pos?`<b>${nm}</b>：在${p[0]}的${a==='下'?'下方':'上方'}。${b==='埔'||b==='墘'||b==='坑'?'不過這種組合比較少見。':''}`:`<b>${nm}</b>：${A[a][1]}${p[0]}。${b==='崎'||b==='崁'?'這麼陡，牠們住得慣嗎？':''}`;
    el.innerHTML=`<p style="margin:8px 0 6px"><b>積木一：有什麼、在哪邊</b></p>${segBtns('a',Object.keys(A).map(k=>[k,k]),a)}<p style="margin:12px 0 6px"><b>積木二：地形</b></p>${segBtns('b',Object.keys(B).map(k=>[k,k]),b)}<div style="font-family:var(--f-display);font-size:38px;font-weight:700;margin:12px 0 0;text-align:center">${nm}</div>${sv(900,360,g,'地形剖面圖')}<div class="say">${say}</div><ul class="todo"><li>拼出「斜坡下方」的地名</li><li>拼出「陡崖上方」的地名</li><li>拼出「山豬出沒的山谷」</li><li>拼出「放牛的平地」</li></ul>`;
    onSeg(el,'a',v=>{a=v;d();}); onSeg(el,'b',v=>{b=v;d();}); mission(el,ok); } d(); }};

/* ── 第 2 章 ── */
LABS.foodmile={t:'一公噸水梨的碳排放',d:'拉動距離、換運輸工具，看看排放多少。先猜：遠的一定比較多嗎？',m(el){
  const W=[['air','✈️ 空運',1.13],['road','🚚 公路',.4],['rail','🚆 鐵路',.06],['sea','🚢 海運',.02]],seen=[0,0,0];
  rgLab(el,rg('k','距離',50,10000,250,' 公里',50),['做出課本的日本水梨：2,100 公里、空運','距離不變，換成海運','找到「比 250 公里遠，排放卻比 100 公斤少」的方法'],{k:250,w:'road'},(o,s,go)=>{
    const m=W.find(x=>x[0]===s.w),v=Math.round(s.k*m[2]),f=n=>n.toLocaleString('en-US'); if(s.k===2100&&s.w==='air')seen[0]=1; if(s.k===2100&&s.w==='sea')seen[1]=1; if(s.k>250&&v<100)seen[2]=1;
    const top=Math.max(v,2373);
    o.innerHTML=segBtns('w',W.map(x=>[x[0],x[1]]),s.w)+`<div style="text-align:center;margin:14px 0"><span style="font-size:18px">${f(s.k)} 公里 × ${m[2]} ＝ </span><b style="font-size:32px;font-family:var(--f-display)">${f(v)} 公斤</b></div>`+hbar('你的水梨',Math.max(v/top*100,.6),v>500?'hot':'good-land',`${f(v)} 公斤`)+hbar('嘉義水梨',Math.max(100/top*100,.6),'good-land','100 公斤（250 公里、公路）')+hbar('日本水梨',2373/top*100,'hot','2,373 公斤（2,100 公里、空運）')
      +`<div class="say">${s.w==='sea'?'海運每公里排放很少，所以走很遠也不多。缺點是<b>慢</b>，容易壞的水果要靠冷藏。':s.w==='air'?'空運最快，但每公里排放大約是海運的 57 倍。':s.w==='rail'?'鐵路比公路省，但不是每個地方都有車站。':'卡車方便，能直接開到市場門口。'}</div><p class="small muted">算的是每公噸貨物、只有這一段運輸。實際上還要加上到港口、到市場的路程。</p>`;
    onSeg(o,'w',v=>{s.w=v;go();}); mission(el,seen); }); }};

LABS.selfrate={t:'如果船不來了',d:'選一種糧食，再把進口慢慢減少，看臺灣還剩多少可以用。',m(el){
  const C={米:['🍚 稻米',15.5,121.9,'白飯、米粉'],麥:['🌾 小麥',138.4,.2,'吐司、麵條、餅乾'],豆:['🫘 黃豆',263.4,.6,'豆漿、豆腐、沙拉油'],玉:['🌽 玉米',466.1,17.8,'飼料：雞蛋、豬肉、牛奶']},seen={},ok=[0,0,0];
  rgLab(el,rg('x','進口減少',0,100,0,'%',10),['讓進口減少 100%，看小麥剩多少','讓進口減少 100%，看稻米剩多少','四種糧食都看過'],{x:0,c:'麥'},(o,s,go)=>{
    const [n,im,pr,fd]=C[s.c],tot=im+pr,left=im*(1-s.x/100)+pr,p=left/tot*100,r=pr/tot*100,fx=v=>v<1?v.toFixed(1):Math.round(v); seen[s.c]=1; if(s.x===100&&s.c==='麥')ok[0]=1; if(s.x===100&&s.c==='米')ok[1]=1; if(Object.keys(seen).length===4)ok[2]=1;
    const N=Math.round(p/5); o.innerHTML=segBtns('c',Object.entries(C).map(([k,v])=>[k,v[0]]),s.c)+`<div style="display:grid;grid-template-columns:repeat(10,minmax(0,1fr));gap:6px 2px;font-size:clamp(18px,5vw,26px);text-align:center;margin:14px 0" role="img" aria-label="剩下 ${fx(p)}%">${Array.from({length:20},(_,i)=>`<span style="opacity:${i<N?1:.15}">${n.split(' ')[0]}</span>`).join('')}</div>`
      +hbar('還剩下',p,p<50?'hot':'good-land',`${fx(p)}%`)+hbar('自給率',r,'cold',`${fx(r)}%　${pr} ÷ (${pr}＋${im})`)+`<div class="say">會影響：<b>${fd}</b>。${s.x===100?(p<5?'幾乎全沒了，這就是<b>糧食安全危機</b>。':p>80?'大部分是自己種的，影響很小。':''):s.x>=50?'價格可能開始上漲。':'進口正常時，感覺不到差別。'}</div><p class="small muted">用課本民國 113 年的數字，自給率以「生產 ÷（生產＋進口）」簡化計算，沒有算出口和庫存，和政府公布的數字會有差異。</p>`;
    onSeg(o,'c',v=>{s.c=v;go();}); mission(el,ok); }); }};

LABS.shopmark={t:'幫四位客人買菜',d:'每位客人在意的事不同。看產地和標章，替他們選一樣。',m(el){
  const I=[['🥬 有機菠菜','雲林','有機'],['🍇 巨峰葡萄','彰化','TAP 產銷履歷'],['🥩 豬肉片','臺灣','CAS'],['🍒 紅葡萄','美國加州','沒有標章']];
  const P=[['農藥過敏的李伯伯','我不想吃到化學農藥。',0,'有機農產品禁止使用化學農藥與肥料。'],['愛追根究柢的小安','我想掃 QR Code，看它是怎麼種的。',1,'TAP 可以查生產紀錄。'],['便當店的陳老闆','我要買肉，最在意加工過程乾不乾淨。',2,'CAS 強調在地原料和加工衛生。'],['環保社的小宇','我要買葡萄，希望運送距離短。',1,'彰化比美國加州近多了。']]; let k=0,msg=''; const ok=[0,0,0,0];
  function d(){ const p=P[k]; el.innerHTML=segBtns('k',P.map((x,i)=>[i,`${ok[i]?'✔ ':''}客人 ${i+1}`]),k)+`<div class="say" style="font-size:17px"><b>${p[0]}</b>：「${p[1]}」</div><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin:14px 0">${I.map((x,i)=>`<button class="opt" data-i="${i}" style="display:block;text-align:center"><span style="font-size:40px;line-height:1.3;display:block">${x[0].split(' ')[0]}</span><b style="display:block">${x[0].split(' ')[1]}</b><span style="display:block;font-size:14px">產地：${x[1]}</span><span style="display:block;font-size:14px">標章：${x[2]}</span></button>`).join('')}</div><div class="say">${msg||'點一樣食物放進購物籃。'}</div><ul class="todo">${P.map((x,i)=>`<li>${x[0]}${ok[i]?`：${I[x[2]][0]}`:''}</li>`).join('')}</ul>`;
    onSeg(el,'k',v=>{k=+v;msg='';d();}); el.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{ const i=+b.dataset.i; if(i===p[2]){ok[k]=1;msg=`✅ ${p[3]}${ok.every(Boolean)?'　<b>四位都買好了：先問在意什麼，再找標章和產地。</b>':''}`;}else msg=`再想想：他說「${p[1]}」${I[i][0].split(' ')[1]}的標章或產地符合嗎？`; d(); }); mission(el,ok); } d(); }};
