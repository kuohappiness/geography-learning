/* 第 1～4 章的互動實驗。格式和 labs.js 相同。 */
const mission=(el,arr)=>el.querySelectorAll('ul.todo li').forEach((li,i)=>li.className=arr[i]?'y':'');
/* 圖上的文字：手機螢幕窄，圖會縮小，所以字先放大 */
const fz=z=>innerWidth<640?Math.min(26,Math.round(z*1.55)):z;
const T2=(x,y,s,z,o)=>`<text x="${x}" y="${y}" text-anchor="middle" style="font-size:${fz(z||16)}px;font-weight:700" ${o||''}>${s}</text>`;

/* ── 第 1 章 ── */
LABS.treasure={t:'經緯度尋寶',d:'題目給座標，你在地圖上點出位置。點錯會告訴你是緯度錯還是經度錯。',m(el){
  const Q=[[30,120,'杭州附近（臺灣的北方）'],[-30,150,'澳洲東部'],[30,-90,'美國紐奧良附近'],[-30,-60,'阿根廷'],[0,30,'非洲中部'],[60,0,'英國北方的海']]; let k=0,hit=[],msg='';
  const nm=(v,a,b)=>v===0?'0°':Math.abs(v)+'°'+(v>0?a:b), X=l=>400+l*2.05, Y=l=>200-l*2.05;
  function d(){ const q=Q[k]; let g='<rect width="800" height="400" fill="var(--sea)" opacity=".5"/>';
    for(let l=-180;l<=180;l+=30) g+=`<line x1="${X(l)}" x2="${X(l)}" y1="${Y(90)}" y2="${Y(-90)}" stroke="var(--${l?'muted':'hot'})" stroke-width="${l?1:4}"/>`+T2(X(l)+(l===180?-14:l===-180?16:0),396,Math.abs(l)+'°',13);
    for(let l=-90;l<=90;l+=30) g+=`<line x1="${X(-180)}" x2="${X(180)}" y1="${Y(l)}" y2="${Y(l)}" stroke="var(--${l?'muted':'hot'})" stroke-width="${l?1:4}"/>`+T2(14,Y(l)+(l===90?12:l===-90?-2:5),Math.abs(l)+'°',13);
    g+=T2(X(0)+44,Y(-72),'0 度經線',13)+T2(X(-150),Y(5),'赤道',13);
    hit.forEach(([a,b])=>g+=`<circle cx="${X(b)}" cy="${Y(a)}" r="10" fill="var(--accent)"/>`);
    for(let a=-60;a<=60;a+=30) for(let b=-150;b<=150;b+=30) g+=`<circle data-c="${a},${b}" cx="${X(b)}" cy="${Y(a)}" r="27" fill="transparent" style="cursor:pointer"/>`;
    el.innerHTML=(q?`<p style="font-size:1.15rem;margin:0 0 8px">第 ${k+1}／${Q.length} 題：點出 <b>（${nm(q[0],'N','S')}，${nm(q[1],'E','W')}）</b></p>`:'')+`<svg viewBox="0 0 800 400" role="img" aria-label="經緯線網格">${g}</svg><div class="say">${msg||'先找兩條紅線（0 度），再決定往上下、左右走幾格。每格 30 度。'}</div>${q?'':'<div class="ctl"><button class="ghost" data-r>再玩一次</button></div>'}`;
    if(q) el.querySelectorAll('[data-c]').forEach(c=>c.onclick=()=>{ const [a,b]=c.dataset.c.split(',').map(Number),la=a===q[0],lo=b===q[1];
      if(la&&lo){ hit.push([a,b]); k++; msg=`✅ 答對！這裡是<b>${q[2]}</b>。${k===Q.length?'全部找到了！口訣：先緯後經，N 上 S 下、E 右 W 左。':''}`; }
      else msg=`你點的是（${nm(a,'N','S')}，${nm(b,'E','W')}）。`+(la?'緯度對了，<b>經度</b>要再想想：E 在 0 度右邊、W 在左邊。':lo?'經度對了，<b>緯度</b>要再想想：N 在赤道上方、S 在下方。':'先看緯度往上或往下，再看經度往左或往右。'); d(); });
    else el.querySelector('[data-r]').onclick=()=>{k=0;hit=[];msg='';d();}; }
  d(); }};

LABS.clock={t:'時差計算機',d:'選一個城市，拉動臺北時間，看三個步驟怎麼算。先自己猜，再看答案。',m(el){
  const C=[['倫敦',0],['曼谷',105],['東京',135],['雪梨',150],['紐約',-75],['洛杉磯',-120]]; let c=0,h=20; const seen=new Set();
  const day=n=>n<0?'前一天':n>23?'隔天':'同一天';
  function face(x,t,n){ const a=(t%12)*30*Math.PI/180,nt=t<6||t>=18; let g=`<circle cx="${x}" cy="105" r="76" fill="var(--${nt?'ink':'surface'})" stroke="var(--muted)" stroke-width="4"/>`;
    for(let i=0;i<12;i++){ const q=i*30*Math.PI/180; g+=`<circle cx="${x+64*Math.sin(q)}" cy="${105-64*Math.cos(q)}" r="${i%3?2:4}" fill="var(--${nt?'surface':'ink'})"/>`; }
    return g+`<line x1="${x}" y1="105" x2="${x+42*Math.sin(a)}" y2="${105-42*Math.cos(a)}" stroke="var(--${nt?'surface':'ink'})" stroke-width="8" stroke-linecap="round"/><line x1="${x}" y1="105" x2="${x}" y2="50" stroke="var(--hot)" stroke-width="4" stroke-linecap="round"/>`+T2(x,212,n,19); }
  function d(){ const [n,l]=C[c],df=Math.abs(120-l),hr=df/15,east=l>120,r=h+(east?hr:-hr),v=(r+24)%24; seen.add(c); if(r<0||r>23) seen.add('day');
    const diff=l>=0?`${Math.max(l,120)}−${Math.min(l,120)}＝<b>${df} 度</b>（都是東經，相減）`:`120＋${-l}＝<b>${df} 度</b>（一東一西，相加）`;
    el.querySelector('.o').innerHTML=segBtns('c',C.map((x,i)=>[i,x[0]]),c)+`<svg viewBox="0 0 700 225" role="img" aria-label="兩地時鐘" style="margin-top:8px">${arrowDef}${face(east?170:530,h,`臺北 ${h}:00`)}${face(east?530:170,v,`${n} ${v}:00（${day(r)}）`)}${arr(east?'M275,105H425':'M425,105H275','ak',6)}${T2(350,85,east?'它在臺北東邊':'它在臺北西邊',15)}${T2(350,140,`差 ${hr} 小時`,18)}</svg>
     <ol class="pts"><li>經度差：${diff}</li><li>÷15：${df}÷15＝<b>${hr} 小時</b></li><li>${n}在<b>${east?'東':'西'}</b>邊，要<b>${east?'加':'減'}</b>：${h}${east?'＋':'−'}${hr}＝${r}${r<0?`，不夠減，加 24＝${v} 點，是<b>前一天</b>`:r>23?`，超過 24，減 24＝${v} 點，是<b>隔天</b>`:' 點，同一天'}</li></ol>`;
    onSeg(el,'c',x=>{c=+x;d();}); mission(el,[C[c][1]>120||seen.has(2)||seen.has(3),seen.has(4)||seen.has(5),seen.has('day')]); }
  el.innerHTML=`<div class="ctl"><label>臺北時間 <input type="range" min="0" max="23" value="20"><output>20:00</output></label></div><div class="o"></div><ul class="todo"><li>找一個比臺北早天亮的城市</li><li>算一次「一東一西」的時差</li><li>讓兩地不是同一天</li></ul><p class="small muted">用各地的標準時間計算，不考慮夏令時間。黑色時鐘＝晚上。</p>`;
  const s=el.querySelector('input'); s.oninput=()=>{h=+s.value;el.querySelector('output').textContent=h+':00';d();}; d(); }};

LABS.sunangle={t:'陽光照下來有多熱？',d:'拉動緯度、切換月份。同樣寬的一束陽光，照到的地面愈大，每個地方分到的熱愈少。',m(el){
  let la=60,mo=0; const seen=[0,0,0],M=[['0','3月、9月'],['23.5','6月'],['-23.5','12月']];
  function d(){ const al=90-Math.abs(la-mo),a=Math.max(0,al)*Math.PI/180,s=Math.sin(a),heat=Math.round(s*100),w=50,L=al>4?w/s:0; let g='<rect y="250" width="800" height="50" fill="var(--land)"/>';
    if(al>4){ const lft=al>=89?0:1, dx=Math.cos(a)*250*lft, dy=Math.sin(a)*250, x0=400-Math.min(L,560)/2, x1=x0+Math.min(L,560);
      g+=`<path d="M${x0},250L${x0+dx},${250-dy}L${x1+dx},${250-dy}L${x1},250Z" fill="#f2b632" opacity=".45"/><line x1="${x0}" x2="${x1}" y1="250" y2="250" stroke="var(--hot)" stroke-width="10"/>${T2((x0+x1)/2,285,'照到的範圍',15)}`; }
    else g+=T2(400,150,al<0?'太陽在地平線下：永夜':'太陽貼著地平線',22);
    const A=Math.abs(la),z=A<=23.5?'熱帶':A<66.5?'溫帶':'寒帶',ns=la>0?'北緯':la<0?'南緯':'';
    el.querySelector('.o').innerHTML=segBtns('m',M,mo)+`<svg viewBox="0 0 800 300" role="img" aria-label="陽光角度" style="background:var(--sea);margin-top:8px">${g}</svg><div style="background:var(--line);border-radius:99px;height:18px;margin:10px 0 4px"><div style="width:${heat}%;height:100%;border-radius:99px;background:var(--hot)"></div></div>
     <div class="say">${ns} <b>${A}</b> 度（${z}），正午太陽高度約 <b>${Math.max(0,Math.round(al))} 度</b>。每塊地分到的熱約是直射時的 <b>${heat}%</b>。<br>${heat>98?'<b>直射</b>：熱最集中，最熱。':heat>=60?'有點斜，還算溫暖。':heat>0?'<b>很斜</b>：同樣的熱被分散到更大的地面，所以冷。':'完全照不到太陽。'}${mo&&la?`　${la*mo>0?'現在是這裡的<b>夏天</b>。':'現在是這裡的<b>冬天</b>。'}`:''}</div>`;
    if(heat>98) seen[0]=1; if(heat>0&&heat<=50) seen[1]=1; if(al<0) seen[2]=1; mission(el,seen); onSeg(el,'m',v=>{mo=+v;d();}); }
  el.innerHTML=`<div class="ctl"><label>緯度（往右是北） <input type="range" min="-90" max="90" value="60"><output>60°</output></label></div><div class="o"></div><ul class="todo"><li>找到太陽直射的緯度</li><li>找到熱只剩一半以下的緯度</li><li>找到整天沒有太陽的地方</li></ul>`;
  const s=el.querySelector('input'); s.oninput=()=>{la=+s.value;el.querySelector('output').textContent=(la<0?'南 ':la>0?'北 ':'')+Math.abs(la)+'°';d();}; d(); }};

LABS.scale={t:'同一張紙，裝多大的世界？',d:'換比例尺，看同樣 10 公分的紙能畫出多大範圍。再試試影印放大。',m(el){
  const K={5000:['1：5,000','50 公尺','500 公尺','看得到每棟教室、每條巷子'],50000:['1：50,000','500 公尺','5 公里','看得到主要道路和學校的位置'],500000:['1：500,000','5 公里','50 公里','只剩縣市和高速公路']}; let k=5000,z=1; const seen=[0,0,0];
  const pic={5000:'<path d="M0,150H400M130,0V260" stroke="var(--line)" stroke-width="26"/><rect x="170" y="20" width="200" height="95" fill="var(--land)" stroke="var(--ink)"/><ellipse cx="270" cy="70" rx="62" ry="30" fill="none" stroke="var(--hot)" stroke-width="8"/><rect x="185" y="185" width="70" height="50" fill="var(--sea)" stroke="var(--ink)"/><rect x="20" y="30" width="70" height="80" fill="var(--sea)" stroke="var(--ink)"/>'+T2(270,76,'操場',15)+T2(220,216,'圖書館',14)+T2(55,75,'教室',15),
   50000:'<path d="M0,190Q160,150 400,60M60,0L180,260M250,0L300,260" fill="none" stroke="var(--line)" stroke-width="11"/><path d="M0,60Q140,110 400,215" fill="none" stroke="var(--cold)" stroke-width="7"/><rect x="190" y="118" width="14" height="14" fill="var(--hot)"/>'+T2(197,108,'學校',14)+T2(330,30,'鎮上',15)+T2(70,240,'鄰村',15),
   500000:'<path d="M150,0Q110,120 170,260M150,120H400" fill="none" stroke="var(--muted)" stroke-width="3" stroke-dasharray="8 6"/><path d="M40,0Q60,130 30,260" fill="none" stroke="var(--cold)" stroke-width="4"/><path d="M100,0Q80,130 120,260" fill="none" stroke="var(--hot)" stroke-width="4"/>'+T2(270,60,'甲縣',18)+T2(270,200,'乙市',18)};
  function d(){ const q=K[k],w=z===1?400:560,px=w/10; if(k==5000) seen[0]=1; if(k==500000) seen[1]=1; if(z>1) seen[2]=1; const real={5000:'2,500',50000:'25,000',500000:'250,000'}[k];
    el.innerHTML=segBtns('k',Object.keys(K).map(x=>[x,K[x][0]]),k)+' '+segBtns('z',[[1,'原尺寸'],[2,'影印放大 2 倍']],z)+`<svg viewBox="0 0 600 ${z===1?330:440}" role="img" aria-label="地圖" style="margin-top:8px"><g transform="translate(${(600-w)/2},8) scale(${w/400})"><rect width="400" height="260" fill="var(--surface)" stroke="var(--ink)" stroke-width="2"/>${pic[k]}</g><g transform="translate(${(600-w)/2},${z===1?292:396})"><line x2="${px*2}" stroke="var(--ink)" stroke-width="7"/>${T2(0,22,'0',14)}${T2(px*2,22,{5000:'100 公尺',50000:'1 公里',500000:'10 公里'}[k],14)}</g></svg>
     <div class="say"><b>${q[0]}</b>：圖上 1 公分＝實際 <b>${q[1]}</b>，10 公分寬的紙可以畫 ${q[2]}。${q[3]}。<br>${k==5000?'分母小 → 分數大 → <b>大比例尺</b>：範圍小、內容詳細。':k==500000?'分母大 → 分數小 → <b>小比例尺</b>：範圍大、內容簡略。':'介於中間。'}${z>1?`<br>影印放大後：線段跟著變長，<b>線段仍然正確</b>；但寫著「${q[0]}」的字<b>不對了</b>，實際變成 1：${real}。`:''}</div><ul class="todo"><li>找到看得最詳細的比例尺</li><li>找到範圍最大的比例尺</li><li>影印放大，看哪一種標示還正確</li></ul>`;
    mission(el,seen); onSeg(el,'k',v=>{k=+v;d();}); onSeg(el,'z',v=>{z=+v;d();}); }
  d(); }};

/* ── 第 2 章 ── */
LABS.globe100={t:'往地球丟 100 顆球',d:'每一格是一顆球。藍色掉到海裡，綠色掉到陸地。先猜：海會有幾顆？',m(el){
  const R={全球:29,北半球:39,南半球:19}; let r='全球',b=[]; const seen={};
  function d(){ const n=b.length,s=b.filter(x=>x).length; if(n>=100) seen[r]=1;
    el.innerHTML=segBtns('r',Object.keys(R).map(x=>[x,x]),r)+`<svg viewBox="0 0 520 215" role="img" aria-label="已丟 ${n} 顆，海 ${s}，陸 ${n-s}" style="margin-top:8px">${Array.from({length:100},(_,i)=>`<circle cx="${20+i%20*25}" cy="${20+Math.floor(i/20)*25}" r="10" fill="var(--${i<n?(b[i]?'cold':'good-land'):'line'})"/>`).join('')}<rect x="10" y="150" width="${n?500*s/n:0}" height="26" fill="var(--cold)"/><rect x="${10+(n?500*s/n:0)}" y="150" width="${n?500-500*s/n:500}" height="26" fill="var(--${n?'good-land':'line'})"/>${T2(90,203,`海 ${s}`,18)}${T2(430,203,`陸 ${n-s}`,18)}</svg>
     <div class="ctl">${n<100?'<button class="next" style="margin:0" data-n>丟 20 顆</button>':'<button class="ghost" data-r>重丟</button>'}</div><div class="say">${n<100?`已經丟了 ${n} 顆。`:`你丟出來海 ${s}、陸 ${n-s}。真正的比例是海 <b>${100-R[r]}%</b>、陸 <b>${R[r]}%</b>。每次會差一點點，但很接近。${r==='北半球'?'<br>注意：北半球陸地比較多，是<b>跟南半球比</b>；自己還是海比較多！':r==='南半球'?'<br>南半球幾乎都是海，所以住的人也少。':'<br>大約是 7：3，地球是個水世界。'}`}</div><ul class="todo"><li>丟滿全球</li><li>丟滿北半球</li><li>丟滿南半球</li></ul>`;
    mission(el,Object.keys(R).map(x=>seen[x])); onSeg(el,'r',v=>{r=v;b=[];d();}); const x=el.querySelector('[data-n]'); if(x) x.onclick=()=>{for(let i=0;i<20;i++) b.push(Math.random()*100>=R[r]);d();}; const y=el.querySelector('[data-r]'); if(y) y.onclick=()=>{b=[];d();}; }
  d(); }};

LABS.sealevel={t:'把海水降下來',d:'拉動海水面，看臺灣海峽什麼時候能走過去。',m(el){
  const seen=[0,0,0], Y=h=>150-h*1.1, G=[[0,40],[150,30],[220,0],[300,-45],[420,-60],[500,-45],[560,0],[600,8],[660,75],[700,120],[735,40],[750,0],[770,-120],[800,-160]];
  function d(v){ const p=G.map(([x,h])=>`${x},${Y(h)}`).join('L'),on=v<=-60; if(on) seen[0]=1; if(v===0) seen[1]=1; if(v>=5) seen[2]=1;
    el.querySelector('.o').innerHTML=`<svg viewBox="0 0 800 330" role="img" aria-label="臺灣海峽剖面"><rect y="${Y(v)}" width="800" height="${330-Y(v)}" fill="var(--cold)" opacity=".35"/><path d="M${p}V330H0Z" fill="var(--land)" stroke="var(--ink)" stroke-width="2"/><line x1="0" x2="800" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--cold)" stroke-width="3"/>${T2(60,75,'亞洲大陸',18)}${T2(620,60,'臺灣',18)}${T2(420,on?265:Y(v)-10,on?'露出來的平原':'臺灣海峽',17)}${T2(772,Y(v)-8,'太平洋',14)}${on?`<text x="420" y="${Y(-60)-4}" text-anchor="middle" style="font-size:26px">🦌 🐻 🐒 →</text>`:'<text x="70" y="106" text-anchor="middle" style="font-size:26px">🦌 🐻</text>'}</svg>
     <div class="say">${on?'<b>氣溫低 → 水結成冰留在陸地 → 海水變少</b>。海峽變成陸地，動物可以從亞洲大陸走到臺灣。':v>=5?'<b>氣溫升高 → 冰融化 → 海水變多</b>。西部低平的海岸先被淹，臺灣變小。':v<0?'海水變淺了，但中間還有水，動物過不來。再降一點。':'現在的樣子：臺灣是獨立的島。留下來的動物和大陸隔開，慢慢演化成<b>特有種</b>。'}</div>`; mission(el,seen); }
  el.innerHTML=`<div class="ctl"><label>海水面 <input type="range" min="-120" max="10" value="-20" step="5"><output>-20 公尺</output></label></div><div class="o"></div><ul class="todo"><li>讓動物走過來</li><li>讓臺灣變回今天的島</li><li>讓海水面比今天高</li></ul><p class="small muted">示意圖，高度沒有照實際比例。</p>`;
  const s=el.querySelector('input'); s.oninput=()=>{el.querySelector('output').textContent=(+s.value>0?'+':'')+s.value+' 公尺';d(+s.value);}; d(-20); }};

LABS.eez={t:'海上的界線',d:'兩根拉桿：兩國相距多遠、你的船在哪裡。看船現在歸誰管。',m(el){
  const seen=[0,0,0];
  function d(){ const [a,b]=[...el.querySelectorAll('input')].map(x=>+x.value), O=el.querySelectorAll('output'); O[0].textContent=a+' 浬'; const sp=Math.round(a*b/100); O[1].textContent=`離甲國 ${sp} 浬`;
    const X=v=>400+(v-a/2)*.95,e1=sp<=200,e2=a-sp<=200,t1=sp<=12,t2=a-sp<=12,ov=400-a; let g='';
    g+=[[0,'cold'],[a,'hot']].map(([p,c])=>`<circle cx="${X(p)}" cy="170" r="190" fill="var(--${c})" opacity=".18"/><circle cx="${X(p)}" cy="170" r="190" fill="none" stroke="var(--${c})" stroke-width="2" stroke-dasharray="7 5"/><circle cx="${X(p)}" cy="170" r="11.4" fill="var(--${c})"/>`).join('')+T2(X(0),148,'甲國',16)+T2(X(a),148,'乙國',16)+`<text x="${X(sp)}" y="206" text-anchor="middle" style="font-size:26px">⛵</text>`;
    const z=t1?['甲國的領海','可視為甲國領土，外國船不能隨意活動。']:t2?['乙國的領海','可視為乙國領土，外國船不能隨意活動。']:e1&&e2?['兩國重疊的經濟海域','兩國都說自己可以管理資源，<b>最容易有糾紛</b>，要靠協議。']:e1?['甲國的經濟海域','外國船可以經過，但捕魚、採礦要甲國同意。']:e2?['乙國的經濟海域','外國船可以經過，但捕魚、採礦要乙國同意。']:['公海','不屬於任何國家。'];
    if(e1&&e2&&!t1&&!t2) seen[0]=1; if(!e1&&!e2) seen[1]=1; if(t1||t2) seen[2]=1;
    el.querySelector('.o').innerHTML=`<svg viewBox="0 0 800 340" role="img" aria-label="兩國海域" style="background:var(--sea)">${g}</svg><div class="say">船在：<b>${z[0]}</b>。${z[1]}<br>兩國相距 ${a} 浬，${ov>0?`比 400 浬近，重疊 <b>${ov} 浬</b>（200＋200−${a}）。`:'不小於 400 浬，<b>不會重疊</b>。'}</div>`; mission(el,seen); }
  el.innerHTML=`<div class="ctl"><label>兩國距離 <input type="range" min="100" max="600" step="10" value="300"><output></output></label><label>船的位置 <input type="range" min="0" max="100" value="20"><output></output></label></div><div class="o"></div><ul class="todo"><li>把船開進重疊的經濟海域</li><li>把船開到公海（兩國要夠遠）</li><li>把船開進領海</li></ul><p class="small muted">兩國之外的大圈是 200 浬，中間的實心圓是 12 浬。</p>`;
  el.querySelectorAll('input').forEach(i=>i.oninput=d); d(); }};

/* ── 第 3 章 ── */
LABS.forces={t:'推高它，再磨平它',d:'內營力讓地面隆起，外營力把高處的土搬到低處。輪流按，看地形怎麼變。',m(el){
  const N=61; let H,yr,i,e; const seen=[0,0,0]; const rs=()=>{H=Array.from({length:N},()=>60);yr=i=e=0;}; rs();
  function act(k){ yr+=10; if(k==='i'){ i++; H=H.map((h,x)=>h+700*Math.exp(-((x-38)**2)/70)); } else { e++; for(let t=0;t<14;t++){ let mud=0; const n=H.slice(); for(let x=1;x<N;x++){ const f=(H[x]-H[x-1])*.13; n[x]-=f; n[x-1]+=f; } for(let x=20;x<48;x++) if(H[x]>500) { const c=H[x]*(x%5===0?.022:.004); n[x]-=c; mud+=c*.22; } for(let x=0;x<26;x++) n[x]+=mud/26; H=n; } } }
  function d(){ const mx=Math.max(...H),Y=h=>270-h*.06,west=H.slice(0,15).reduce((a,b)=>a+b)/15; if(mx>=3000) seen[0]=1; if(west>=110) seen[1]=1; if(i&&e) seen[2]=1;
    const land=mx<200?'平原':mx<1000?'丘陵':'山地';
    el.querySelector('.o').innerHTML=`<svg viewBox="0 0 800 300" role="img" aria-label="地形剖面" style="background:var(--sea)">${[1000,2000,3000,4000].map(h=>`<line x1="50" x2="800" y1="${Y(h)}" y2="${Y(h)}" stroke="var(--line)"/><text x="4" y="${Y(h)+5}" style="font-size:${fz(13)}px">${h}</text>`).join('')}<path d="M0,300V${Y(H[0])}L${H.map((h,x)=>`${x*800/(N-1)},${Y(h).toFixed(1)}`).join('L')}V300Z" fill="var(--land)" stroke="var(--ink)" stroke-width="2"/></svg>
     <div class="say">最高處約 <b>${Math.round(mx/10)*10} 公尺</b>（${land}）。內營力 ${i} 次、外營力 ${e} 次。<br>${!i&&!e?'先按「內營力」看看。':i&&e?'兩種力量一起作用：山被抬高，溪谷被切深，泥沙有的被帶進海裡，有的堆在左邊的低處，變成平原。':i?'只有內營力：愈來愈高，表面很平滑。真的山會這麼平滑嗎？試試外營力。':'只有外營力：沒有山，就沒什麼好侵蝕的。'}</div>`; mission(el,seen); }
  el.innerHTML=`<div class="ctl"><button class="next" style="margin:0" data-i>⬆️ 內營力：板塊擠壓</button><button class="next" style="margin:0" data-e>🌧️ 外營力：雨水和河川</button><button class="ghost" data-r>重來</button></div><div class="o"></div><ul class="todo"><li>推出超過 3,000 公尺的高山</li><li>在左邊堆出一片平原</li><li>兩種力量都用過</li></ul><p class="small muted">示意模型，高度和速度都不是真實數值。</p>`;
  el.querySelector('[data-i]').onclick=()=>{ if(Math.max(...H)<4200) act('i'); d(); }; el.querySelector('[data-e]').onclick=()=>{act('e');d();}; el.querySelector('[data-r]').onclick=()=>{rs();d();}; d(); }};

LABS.contour={t:'把山切開來看',d:'選一種地形，拉動登山的人。上面是從空中看的等高線，下面是從側面看的剖面。',m(el){
  const SH={左陡右緩的山:x=>x<30?560*x/30:560*(1-(x-30)/70),兩邊一樣的山:x=>560*Math.sin(x/100*Math.PI)**1.3,台地:x=>x<14?320*x/14:x>86?320*(100-x)/14:320+12*Math.sin((x-14)/72*Math.PI),盆地:x=>90+470*(Math.abs(x-50)/50)**1.6}; let s='左陡右緩的山',st=0,p=15; const seen=new Set();
  const X=v=>90+v*6.2,Y=h=>480-h*.3;
  function d(){ const f=SH[s]; let up='',dn='',dot=[]; seen.add(s);
    for(let v=100;v<=500;v+=100){ const c=[]; for(let x=0;x<100;x+=.1) if((f(x)-v)*(f(x+.1)-v)<0) c.push(x+.05); if(c.length<2) continue; const [a,b]=[c[0],c[c.length-1]]; up+=`<ellipse cx="${X((a+b)/2)}" cy="135" rx="${(b-a)*3.1}" ry="${(b-a)*1.15}" fill="none" stroke="var(--muted)" stroke-width="2.5"/>`;
      dot.push([a,v],[b,v]); }
    const lab=dot.filter((_,i)=>i%2===0).map(([a,v],i)=>{ const b=dot.find(q=>q[1]===v&&q[0]!==a)[0],rx=(b-a)*3.1,dx=s==='台地'?(i-1)*70:0,x=X((a+b)/2)+dx,cy=135-(b-a)*1.15*Math.sqrt(1-(dx/rx)**2); return `<rect x="${x-19}" y="${cy-9}" width="38" height="18" fill="var(--surface)"/>`+T2(x,cy+5,v,14); }).join('');
    if(st>=1) dn+=dot.map(([a,v])=>`<line x1="${X(a)}" x2="${X(a)}" y1="135" y2="${Y(v)}" stroke="var(--cold)" stroke-width="1.5" stroke-dasharray="6 5"/><circle cx="${X(a)}" cy="${Y(v)}" r="5" fill="var(--hot)"/>`).join('');
    if(st>=2) dn+=`<path d="M${Array.from({length:101},(_,x)=>`${X(x)},${Y(f(x)).toFixed(1)}`).join('L')}" fill="none" stroke="var(--ink)" stroke-width="4"/><text x="${X(p)}" y="${Y(f(p))-4}" text-anchor="middle" style="font-size:24px">🧍</text>`;
    const sl=Math.abs(f(Math.min(100,p+2))-f(Math.max(0,p-2)))/4;
    el.querySelector('.o').innerHTML=segBtns('s',Object.keys(SH).map(x=>[x,x]),s)+`<svg viewBox="0 0 800 520" role="img" aria-label="等高線與剖面" style="margin-top:8px">${[0,100,200,300,400,500].map(h=>`<line x1="90" x2="710" y1="${Y(h)}" y2="${Y(h)}" stroke="var(--line)"/><text x="82" y="${Y(h)+5}" text-anchor="end" style="font-size:${fz(14)}px">${h}</text>`).join('')}${up}<line x1="90" x2="710" y1="135" y2="135" stroke="var(--hot)" stroke-width="3"/>${lab}${T2(72,141,'甲')}${T2(730,141,'乙')}<circle cx="${X(p)}" cy="135" r="9" fill="var(--accent)" stroke="var(--surface)" stroke-width="3"/>${dn}${T2(72,505,'甲')}${T2(730,505,'乙')}</svg>
     <div class="ctl">${st<2?`<button class="next" style="margin:0" data-n>${st?'步驟 3：連成平滑曲線':'步驟 2：從交點往下畫垂直線'}</button>`:'<button class="ghost" data-r>從步驟 1 再看一次</button>'}</div>
     <div class="say">${st<2?(st?'每個紅點對到自己的高度了。接著把它們連起來。':'步驟 1：紅線是剖面線，它和每條等高線都有交點。先猜剖面會長怎樣？'):`登山的人現在在大約 <b>${Math.round(f(p)/10)*10} 公尺</b>，這裡的坡 <b>${sl>9?'很陡，等高線很密':sl>3?'不算陡，等高線較疏':'幾乎是平的，附近沒有等高線'}</b>。`}${st>=2&&s==='盆地'?'<br>等高線看起來和山一樣是一圈一圈，但<b>數字往內變小</b>，所以是盆地。一定要看數字！':''}${st>=2&&s==='台地'?'<br>邊緣線很密（陡）、中間沒有線（平）＝台地。':''}</div>`;
    onSeg(el,'s',v=>{s=v;st=0;d();}); const n=el.querySelector('[data-n]'); if(n) n.onclick=()=>{st++;d();}; const r=el.querySelector('[data-r]'); if(r) r.onclick=()=>{st=0;d();}; if(st>=2) seen.add(s+'x'); mission(el,Object.keys(SH).map(k=>seen.has(k+'x'))); }
  el.innerHTML=`<div class="ctl"><label>登山的人（甲 → 乙） <input type="range" min="0" max="100" value="15"></label></div><div class="o"></div><ul class="todo">${Object.keys(SH).map(k=>`<li>畫出「${k}」的剖面</li>`).join('')}</ul>`;
  const r=el.querySelector('input'); r.oninput=()=>{p=+r.value;d();}; d(); }};

/* ── 第 4 章 ── */
LABS.coast={t:'蓋一段海岸',d:'決定陸地的樣子和泥沙的多少，再決定要蓋什麼。看看適不適合。',m(el){
  let l='low',s='more',b=''; const seen=[0,0,0]; const R={lowmore:['沙岸','泥沙一直堆積：海岸平直、水很淺，外側還堆出沙洲，圍出潟湖。'],lowless:['被侵蝕的沙岸','沒有新的泥沙，海浪卻一直帶走沙子，沙灘愈來愈窄。'],highless:['岩岸','山逼近海，水很深。硬的石頭留下變岬角，軟的被挖成海灣。'],highmore:['岩岸中的小沙灘','山逼近海，但海灣裡會堆出小小的沙灘。']};
  const B={port:['⚓ 大港口',{lowmore:'✗ 水太淺，大船會擱淺，要一直挖沙。',lowless:'✗ 水還是太淺，而且沒有海灣擋浪。',highless:'✓ 水深，又有海灣避風浪，很適合。',highmore:'△ 有海灣可以避風，但要注意泥沙淤積。'}],oyster:['🦪 蚵架、魚塭',{lowmore:'✓ 潟湖水淺、浪小、養分多，很適合。',lowless:'△ 水淺，但沒有沙洲擋浪，蚵架容易壞。',highless:'✗ 水深浪大，也沒有平地可以挖魚塭。',highmore:'✗ 空間太小，浪也大。'}],beach:['🏖️ 海水浴場',{lowmore:'✓ 沙灘寬、水淺、坡緩，很適合。',lowless:'✗ 沙灘一直變窄，要花錢補沙。',highless:'✗ 都是岩石，水又深，很危險。',highmore:'△ 可以，但沙灘很小。'}]};
  function d(){ const k=l+s,low=l==='low',more=s==='more',r=R[k]; if(k==='lowmore') seen[0]=1; if(k==='highless') seen[1]=1; if(b&&B[b][1][k][0]==='✓') seen[2]=1;
    const g=(low?`<rect width="800" height="300" fill="var(--cold)" opacity=".28"/><path d="M0,0H800V${more?150:110}Q400,${more?165:125} 0,${more?150:110}Z" fill="var(--land)"/><path d="M0,${more?150:110}Q400,${more?165:125} 800,${more?150:110}V${more?178:122}Q400,${more?195:138} 0,${more?178:122}Z" fill="#ecd9a0"/>${more?'<path d="M120,258Q400,286 690,252Q400,266 120,258Z" fill="#ecd9a0" stroke="#c9ae68" stroke-width="5"/>'+T2(400,295,'沙洲',16)+T2(400,232,'潟湖',16):''}${T2(400,55,'平原',18)}`
      :`<rect width="800" height="300" fill="var(--cold)" opacity=".5"/><path d="M0,0H800V120Q740,230 660,215Q600,205 590,120Q540,70 470,115Q440,230 360,225Q300,220 290,120Q240,75 180,115Q150,215 80,210L0,150Z" fill="var(--land)" stroke="var(--ink)" stroke-width="4"/>${more?'<path d="M588,118Q540,66 472,113Q530,104 588,118Z" fill="#ecd9a0" stroke="#ecd9a0" stroke-width="12"/><path d="M288,118Q240,71 182,113Q236,106 288,118Z" fill="#ecd9a0" stroke="#ecd9a0" stroke-width="12"/>':''}${T2(400,45,'山地',18)}${T2(365,195,'岬角',16)}${T2(530,150,'海灣',16)}`)
      +(b?`<text x="${low?(b==='beach'?250:b==='oyster'?560:400):b==='port'?530:b==='beach'?235:235}" y="${low?(b==='beach'?(more?178:125):b==='oyster'?240:200):b==='beach'?112:145}" text-anchor="middle" style="font-size:34px">${B[b][0].split(' ')[0]}</text>`:'');
    el.innerHTML=segBtns('l',[['low','陸地：低平'],['high','陸地：山逼近海']],l)+' '+segBtns('s',[['more','泥沙：多'],['less','泥沙：少']],s)+`<svg viewBox="0 0 800 300" role="img" aria-label="${r[0]}" style="margin-top:8px">${g}</svg><div class="say"><b>${r[0]}</b>：${r[1]}</div><p style="margin:12px 0 6px"><b>你想在這裡蓋什麼？</b></p>${segBtns('b',Object.keys(B).map(x=>[x,B[x][0]]),b)}${b?`<div class="say" style="margin-top:8px">${B[b][1][k]}</div>`:''}<ul class="todo"><li>做出有沙洲、潟湖的沙岸</li><li>做出有岬角、海灣的岩岸</li><li>蓋一個適合當地的設施</li></ul>`;
    mission(el,seen); onSeg(el,'l',v=>{l=v;d();}); onSeg(el,'s',v=>{s=v;d();}); onSeg(el,'b',v=>{b=v;d();}); }
  d(); }};

LABS.erosion={t:'海浪雕刻師',d:'一塊突出的岬角，被海浪打了很久很久會怎樣？一步一步看。',m(el){
  let k=0; const S=[['岬角','岩石突出到海裡，兩側都會被海浪打到。'],['海蝕洞','海浪先挖比較軟、有裂縫的地方，挖出洞。'],['海蝕門','兩側的洞挖通了，像一扇門。'],['海蝕柱','門的上方太重，掉下來，外側只剩一根柱子。'],['消失','柱子也被磨細、倒下。海岸往後退了。']];
  function d(){ const hd='M0,300V90H470V300Z'; let g='<rect width="800" height="300" fill="var(--sea)"/>';
    const rock=(p)=>`<path d="${p}" fill="var(--land)" stroke="var(--ink)" stroke-width="4" stroke-linejoin="round"/>`;
    g+=k===0?rock('M-9,310V80H600Q640,95 640,150L655,310Z'):k===1?rock('M-9,310V80H600Q640,95 640,150L655,310H545Q530,215 490,215Q450,215 440,310Z')+'<path d="M545,310Q530,215 490,215Q450,215 440,310Z" fill="var(--ink)" opacity=".55"/>':k===2?rock('M-9,310V80H600Q640,95 640,150L655,310H560Q560,160 490,160Q420,160 415,310Z'):k===3?rock('M-9,310V80H380Q405,95 410,150L425,310Z')+rock('M560,310L572,130Q600,90 640,135L655,310Z'):rock('M-9,310V80H375Q400,95 405,150L420,310Z')+'<path d="M560,268Q600,245 655,268Z" fill="var(--land)" stroke="var(--ink)" stroke-width="3"/>';
    g+='<path d="M0,262Q50,248 100,262T200,262T300,262T400,262T500,262T600,262T700,262T800,262V300H0Z" fill="var(--cold)" opacity=".75"/>'+arrowDef+arr('M770,200H690','ab',7)+T2(735,185,'海浪',16);
    el.innerHTML=`<svg viewBox="0 0 800 300" role="img" aria-label="${S[k][0]}">${g}</svg><div class="say">第 ${k+1} 階段　<b>${S[k][0]}</b>：${S[k][1]}${k===4?'<br>這都是<b>外營力</b>（侵蝕）。女王頭的脖子變細也是同樣的道理。':''}</div><div class="ctl">${k?'<button class="ghost" data-p>← 上一階段</button>':''}${k<4?'<button class="next" style="margin:0" data-n>再打 1 萬年 →</button>':'<button class="ghost" data-r>重來</button>'}</div><p class="small muted">年數只是比喻，真實速度要看岩石軟硬和海浪大小。</p>`;
    const q=(a,f)=>{const x=el.querySelector(a); if(x) x.onclick=()=>{f();d();};}; q('[data-n]',()=>k++); q('[data-p]',()=>k--); q('[data-r]',()=>k=0); }
  d(); }};

LABS.island={t:'三種島的誕生',d:'選一種島，按「下一步」看它怎麼出現。注意：是山動了、水動了，還是生物長出來的？',m(el){
  const D={大陸島:['海水面較低時，這裡是大陸沿海的丘陵。','氣溫升高、冰融化，海水面慢慢上升。','低的谷地被淹沒，山頭露出來變成島。','關鍵：<b>水變高</b>。地質和大陸一樣，如金門、馬祖。'],火山島:['海底有裂縫，岩漿從地底往上衝。','熔岩一次一次噴出、冷卻，海底火山愈堆愈高。','火山露出海面，變成島。','關鍵：<b>岩漿</b>。熔岩冷卻會出現柱狀玄武岩，如澎湖、綠島。'],珊瑚礁島:['溫暖乾淨的淺海，珊瑚蟲在這裡生長。','舊的死去留下骨骼，新的長在上面，愈來愈厚。','地殼抬升（或海面下降），珊瑚礁露出海面。','關鍵：<b>生物</b>。石頭坑坑洞洞，如琉球嶼、太平島。']}; let k='大陸島',s=0; const seen={};
  function d(){ let g='',w=130; if(k==='大陸島'){ w=[245,185,130][s]; g=`<rect y="${w}" width="800" height="${320-w}" fill="var(--cold)" opacity=".4"/><path d="M0,320V60Q120,40 220,150Q270,205 320,190Q380,80 450,85Q520,100 560,200Q590,220 630,170Q660,140 690,175L800,300V320Z" fill="var(--land)" stroke="var(--ink)" stroke-width="3"/>`+T2(90,110,'大陸',18)+(s===2?T2(450,70,'島',18):'')+(s===1?arrowDef+arr('M740,240V195','ab',7):''); }
    else if(k==='火山島'){ const h=[250,180,85][s]; g=`<rect y="130" width="800" height="190" fill="var(--cold)" opacity=".4"/><path d="M0,320V270H${400-(270-h)*1.25-20}L385,${h}H415L${400+(270-h)*1.25+20},270H800V320Z" fill="var(--land)" stroke="var(--ink)" stroke-width="3"/><path d="M400,320V${h+3}" stroke="var(--hot)" stroke-width="16"/><path d="M385,${h}q-25,20 -45,${20+s*10}M415,${h}q25,20 45,${20+s*10}" stroke="var(--hot)" stroke-width="7" fill="none"/>`+(s===2?cloud(400,45,1):'')+T2(470,305,'岩漿',16); }
    else { const h=[215,165,s===2?90:165][s],y=s===2?-0:0; g=`<rect y="130" width="800" height="190" fill="var(--cold)" opacity=".4"/><path d="M0,320V280Q250,${s===2?170:235} 400,${s===2?165:230}Q550,${s===2?170:235} 800,280V320Z" fill="var(--land)" stroke="var(--ink)" stroke-width="3"/>`; const top=s===2?95:s===1?150:208,bot=s===2?172:236; for(let r=bot;r>=top;r-=16) for(let x=300;x<=500;x+=20) g+=`<circle cx="${x+(r/16%2>1?8:0)}" cy="${r}" r="10" fill="#e8a08a" stroke="#c4705a" stroke-width="2"/>`; if(s===2) g+=arrowDef+arr('M400,305V225','ar',9)+T2(470,285,'地殼抬升',16); }
    if(s===2) seen[k]=1;
    el.innerHTML=segBtns('k',Object.keys(D).map(x=>[x,x]),k)+`<svg viewBox="0 0 800 320" role="img" aria-label="${k}第 ${s+1} 步" style="margin-top:8px;background:var(--surface)">${g}${T2(745,k==='大陸島'?w-8:122,'海面',15)}</svg><div class="say">第 ${s+1} 步：${D[k][s]}${s===2?'<br>'+D[k][3]:''}</div><div class="ctl">${s<2?'<button class="next" style="margin:0" data-n>下一步</button>':'<button class="ghost" data-r>重看</button>'}</div><ul class="todo">${Object.keys(D).map(x=>`<li>看完${x}</li>`).join('')}</ul>`;
    mission(el,Object.keys(D).map(x=>seen[x])); onSeg(el,'k',v=>{k=v;s=0;d();}); const n=el.querySelector('[data-n]'); if(n) n.onclick=()=>{s++;d();}; const r=el.querySelector('[data-r]'); if(r) r.onclick=()=>{s=0;d();}; }
  d(); }};

LABS.cabbage={t:'山坡上種什麼？',d:'選作物、調整坡度和雨量，看有多少土壤被沖走。',m(el){
  let c='高麗菜',sl=25,rn=2; const K={原始森林:3,果園:5,高麗菜:15}; const seen=[0,0,0];
  function d(){ const v=K[c]*(sl/25)**1.3*(rn/2),h=sl*4.2,Y=x=>280-h*2*(1-x/800)*.95; if(v<=1.5) seen[0]=1; if(v>=30) seen[1]=1; if(c==='原始森林'&&sl>=35&&rn===3) seen[2]=1; let g=`<path d="M0,300V${Y(0)}L800,280V300Z" fill="#b98a5a"/>`;
    if(c!=='高麗菜') g+=`<path d="M0,${Y(0)}L800,280" stroke="var(--accent)" stroke-width="8"/>`;
    for(let x=60;x<740;x+=c==='原始森林'?48:c==='果園'?95:44) g+=`<text x="${x}" y="${Y(x)-2}" text-anchor="middle" style="font-size:${c==='原始森林'?34:c==='果園'?28:18}px">${c==='原始森林'?'🌳':c==='果園'?'🍊':'🥬'}</text>`;
    g+=drops(120,18,560,rn*12,14+rn*4)+`<path d="M0,${Y(0)+5}L800,284" stroke="#8a5a2b" stroke-width="${Math.min(26,v*.7)}" opacity=".75"/>`;
    el.querySelector('.o').innerHTML=segBtns('c',Object.keys(K).map(x=>[x,x]),c)+`<svg viewBox="0 0 800 300" role="img" aria-label="山坡" style="background:var(--sea);margin-top:8px">${g}</svg><div style="background:var(--line);border-radius:99px;height:18px;margin:10px 0 4px"><div style="width:${Math.min(100,v/45*100)}%;height:100%;border-radius:99px;background:var(--hot)"></div></div><div class="say">每公頃每年約流失 <b>${v.toFixed(1)} 公噸</b>土壤。${c==='原始森林'?'樹葉擋雨、樹根抓土，流失最少。':c==='果園'?'樹比較少，地面有草，流失中等。':'每三個月收成就翻土一次，土壤裸露，流失最多：是果園的 3 倍、森林的 5 倍。'}${v>=30?'<br>⚠️ 又陡、又裸露、又下大雨：<b>土石流風險很高</b>。':''}</div>`;
    mission(el,seen); onSeg(el,'c',x=>{c=x;d();}); }
  el.innerHTML=`<div class="ctl"><label>坡度 <input type="range" min="5" max="40" value="25" data-s><output>25°</output></label><label>雨量 <input type="range" min="1" max="3" value="2" data-w><output>中</output></label></div><div class="o"></div><ul class="todo"><li>把流失量降到 1.5 公噸以下</li><li>做出土石流風險很高的情況</li><li>看看又陡又大雨時，森林的表現</li></ul><p class="small muted">高麗菜 15 公噸、果園 1／3、森林 1／5 來自課本；坡度和雨量的影響是簡化的示意。</p>`;
  const [a,b]=el.querySelectorAll('input'),O=el.querySelectorAll('output'); a.oninput=()=>{sl=+a.value;O[0].textContent=sl+'°';d();}; b.oninput=()=>{rn=+b.value;O[1].textContent='小中大'[rn-1];d();}; d(); }};
