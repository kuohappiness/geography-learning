/* 二上的互動實驗。格式和 labs.js 相同；mission、fz、T2 在 labs2.js，中國輪廓 CNP 在 qpics2a.js。 */
const rg=(id,l,a,b,v,u='',s=1)=>`<label>${l} <input type="range" data-g="${id}" min="${a}" max="${b}" step="${s}" value="${v}"><output data-u="${u}">${v}${u}</output></label>`;
/* 滑桿 + 圖 + 任務清單的共用外殼；draw 會收到目前的 state */
function rgLab(el,ctl,todo,st,draw){
  el.innerHTML=`${ctl?`<div class="ctl">${ctl}</div>`:''}<div class="o"></div><ul class="todo">${todo.map(t=>`<li>${t}</li>`).join('')}</ul>`;
  const o=el.querySelector('.o'),go=()=>draw(o,st,go);
  el.querySelectorAll('[data-g]').forEach(i=>i.oninput=()=>{ st[i.dataset.g]=+i.value; const t=i.nextElementSibling; t.textContent=i.value+t.dataset.u; go(); });
  go();
}
const sv=(w,h,g,l,bg)=>`<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${l}" style="margin-top:8px${bg?';background:var(--'+bg+')':''}">${arrowDef}${g}</svg>`;
const hbar=(l,p,c,t)=>`<div style="display:grid;grid-template-columns:7.5em 1fr;gap:8px;align-items:center;margin:6px 0;font-size:15px"><b>${l}</b><div style="background:var(--line);border-radius:8px;height:26px;overflow:hidden"><div style="width:${Math.max(0,Math.min(100,p))}%;height:100%;background:var(--${c})"></div></div><span></span><span style="margin-top:-6px">${t}</span></div>`;
const cnMap=(g,l)=>sv(620,510,`<g transform="translate(10,8)"><path d="${CNP}" fill="var(--land)" stroke="var(--muted)" stroke-width="2"/><ellipse cx="400" cy="490" rx="19" ry="12" fill="var(--land)" stroke="var(--muted)" stroke-width="2"/>${g}</g>`,l,'sea');
const clk=(el,a,f)=>el.querySelectorAll(`[${a}]`).forEach(b=>b.onclick=()=>f(b.getAttribute(a)));

/* ── 1-1 ── */
LABS.steps3={t:'由西到東走一趟',d:'拉動旅人，沿著 36°N 從青藏高原走到黃海。看高度什麼時候突然變低。',m(el){
  const P=[[0,4900],[12,5200],[25,4800],[38,5100],[44,4600],[50,1900],[60,1600],[70,1500],[76,1100],[80,120],[90,50],[97,20],[100,0]],seen=[0,0,0,0];
  const H=x=>{for(let i=1;i<P.length;i++)if(x<=P[i][0]){const [a,b]=P[i-1],[c,d]=P[i];return b+(d-b)*(x-a)/(c-a);}return 0;},Y=h=>270-h*.042,X=x=>20+x*7.6;
  rgLab(el,rg('x','往東走',0,100,0,'%'),['走到高階梯（青藏高原）','走到中階梯（黃土高原）','走到低階梯（華北平原）','停在高度突然下降的地方'],{x:0},(o,s)=>{
    const h=Math.round(H(s.x)/10)*10,z=s.x<45?0:s.x<77?1:2,edge=(s.x>=44&&s.x<=50)||(s.x>=76&&s.x<=81); if(edge)seen[3]=1; else seen[z]=1;
    o.innerHTML=sv(800,310,`<path d="M${X(0)},270${P.map(p=>`L${X(p[0])},${Y(p[1])}`).join('')}V270Z" fill="var(--mud)" opacity=".75"/>${T2(X(22),240,'高階梯',18)}${T2(X(62),250,'中階梯',18)}${T2(X(90),240,'低階梯',18)}<circle cx="${X(s.x)}" cy="${Y(H(s.x))-15}" r="13" fill="var(--hot)"/>${T2(X(Math.max(9,Math.min(90,s.x))),Y(H(s.x))-36,h+' 公尺',18)}${T2(28,302,'西',17)}${T2(772,302,'東',17)}`,'中國地勢剖面','sea')
      +`<div class="say">${edge?'<b>到界線了！</b>短短的距離，高度掉了一兩千公尺。河水從這裡流下，落差大，適合水力發電。':['<b>高階梯</b>：青藏高原，平均 4,000 公尺以上，又冷又喘，人很少。','<b>中階梯</b>：黃土高原等，1,000～2,000 公尺，高原和盆地很多。','<b>低階梯</b>：平原和丘陵，多在 500 公尺以下，人最多、最好種田。'][z]}</div>`; mission(el,seen); }); }};

LABS.platepush={t:'推一推，山往哪邊長？',d:'選一塊板塊，加大推力。看長出來的山脈和推的方向是什麼關係。',m(el){
  const seen=[0,0,0]; rgLab(el,rg('f','推力',0,100,0,'%'),['用印度-澳洲板塊推出高山','用太平洋板塊推出山脈','找出規律：山脈和推的方向互相垂直'],{f:0,p:'s'},(o,s,go)=>{
    const n=Math.floor(s.f/20),S=s.p==='s'; if(n>=4)seen[S?0:1]=1; if(seen[0]&&seen[1])seen[2]=1; let g=`<rect x="130" y="25" width="420" height="260" rx="22" fill="var(--land)"/>`;
    const pk=(x,y)=>`<path d="M${x-13},${y+10}L${x},${y-14-n*2}L${x+13},${y+10}Z" fill="var(--mud)" stroke="var(--ink)" stroke-width="1.5"/>`;
    for(let k=0;k<n;k++) for(let i=0;i<9;i++) g+=S?pk(175+i*41,258-k*30):pk(518-k*42+(4-i)*7,62+i*24);
    g+=S?arr('M340,345V298','ar',12)+T2(470,335,'印度-澳洲板塊',17):arr('M680,155H568','ar',12)+T2(648,205,'太平洋板塊',17);
    if(n) g+=S?T2(340,58,'山脈：東西向',20):T2(340,325,'山脈：接近南北向',20);
    o.innerHTML=segBtns('p',[['s','從南邊推'],['e','從東邊推']],s.p)+sv(740,360,g,'板塊推擠示意圖')+`<div class="say">${n<2?'先把推力加大，看看會長出什麼。':S?'從<b>南</b>往北推 → 山脈排成<b>東西向</b>，例如喜馬拉雅山、崑崙山。':'從<b>東</b>往西推 → 山脈接近南北向（實際是<b>東北—西南</b>），例如大興安嶺、太行山。'}${seen[2]?'<br>像推地毯：皺摺和手推的方向<b>垂直</b>。':''}</div>`;
    onSeg(o,'p',v=>{s.p=v;go();}); mission(el,seen); }); }};

LABS.loess={t:'黃土留得住嗎？',d:'調整植被和雨勢，看有多少黃土流進黃河。',m(el){
  const seen=[0,0,0]; rgLab(el,rg('v','植被',0,100,20,'%'),['砍光樹、下暴雨，看河水顏色','種樹種草，讓泥沙減少到 20% 以下','同樣的植被，比較小雨和暴雨'],{v:20,r:'b'},(o,s,go)=>{
    const m=Math.round((100-s.v)*(s.r==='b'?1:.35)); if(s.v<=5&&s.r==='b')seen[0]=1; if(m<20&&s.r==='b')seen[1]=1; s.k=s.k||{}; s.k[s.r]=1; if(s.k.a&&s.k.b)seen[2]=1;
    let g=`<path d="M0,95H190L250,150L300,98H430L560,240H0Z" fill="#d9b36a"/><path d="M190,95L250,${150+m*.55}L300,98Z" fill="var(--sea)"/><path d="M500,215H800V300H0V240H480Z" fill="var(--cold)" opacity=".35"/><path d="M500,215H800V300H0V240H480Z" fill="#b0762c" opacity="${m/100}"/>`;
    for(let i=0;i<Math.round(s.v/9);i++){ const x=18+(i%6)*30+(i>5?290:0); g+=`<path d="M${x-10},95L${x},60L${x+10},95Z" fill="#3f8f4f"/>`; }
    g+=drops(60,8,400,s.r==='b'?26:9,s.r==='b'?26:14)+T2(650,268,'黃河',20)+T2(100,170,'黃土高原',18);
    o.innerHTML=segBtns('r',[['a','小雨'],['b','暴雨']],s.r)+sv(800,300,g,'黃土高原剖面')+hbar('流走的泥沙',m,'mud',m+'%')+`<div class="say">${m>70?'<span class="bad">黃土大量流失</span>：高原被切出深溝，河水變黃，泥沙到下游淤積，河床變高、容易氾濫。':m<20?'<span class="ok">黃土留住了</span>：葉子擋住雨滴，根抓住泥土，黃河也變清。':'植被還不夠，暴雨時仍有不少黃土被沖走。'}</div>`;
    onSeg(o,'r',v=>{s.r=v;go();}); mission(el,seen); }); }};

/* ── 1-2 ── */
LABS.climkey={t:'調出六種氣候',d:'拉三個滑桿，跟著課本的三步判讀，看它是什麼氣候。把六種都找出來。',m(el){
  const N=['溫帶沙漠','溫帶草原','溫帶季風','副熱帶季風','熱帶季風','高地'],seen=N.map(()=>0);
  rgLab(el,rg('h','最暖月均溫',5,35,25,'℃')+rg('c','最冷月均溫',-30,25,-5,'℃')+rg('r','年降水量',20,2000,640,' 毫米',20),N.map(x=>`找到${x}氣候`),{h:25,c:-5,r:640},(o,s)=>{
    let k,w=[]; if(s.c>s.h){ o.innerHTML='<div class="say">最冷月不能比最暖月還熱，把其中一個調一下。</div>'; return; }
    w.push(['看最暖月',`${s.h}℃ ${s.h<20?'＜':'≥'} 20℃ → ${s.h<20?'<b>高地氣候</b>':'不是高地，往下看'}`]);
    if(s.h<20) k=5; else { w.push(['看年降水量',s.r<250?`${s.r}＜250 → <b>沙漠</b>`:s.r<500?`${s.r} 在 250～500 → <b>草原</b>`:`${s.r}≥500 → <b>季風</b>，再看冬天`]);
      if(s.r<500){ k=s.r<250?0:1; if(s.c>=0){ k=-1; w.push(['檢查最冷月',`${s.c}℃，中國的乾燥氣候都在溫帶，冬天低於 0℃。把最冷月調低。`]); } }
      else { k=s.c<0?2:s.c<18?3:4; w.push(['看最冷月',s.c<0?`${s.c}＜0℃ → <b>溫帶</b>`:s.c<18?`${s.c} 在 0～18℃ → <b>副熱帶</b>`:`${s.c}≥18℃ → <b>熱帶</b>`]); } }
    if(k>=0) seen[k]=1; const city=['和闐','蘭州','哈爾濱、北京','上海','三亞','拉薩'];
    o.innerHTML=`<ol class="pts">${w.map(x=>`<li><b>${x[0]}</b>：${x[1]}</li>`).join('')}</ol><div class="say">${k<0?'中國沒有這種組合。':`這是 <b>${N[k]}氣候</b>，例如${city[k]}。`}　已找到 ${seen.reduce((a,b)=>a+b)}／6 種</div>`; mission(el,seen); }); }};

LABS.rainwalk={t:'跟著水氣往內陸走',d:'夏季季風從東南海上吹來。拉動距離，看雲裡的水還剩多少。',m(el){
  const seen=[0,0,0,0]; rgLab(el,rg('d','離海',0,3500,0,' 公里',50),['找到能種水稻的地方（750 毫米以上）','找到種小麥的地方（500～750）','找到只能放牧的草原（250～500）','找到沙漠（250 以下）'],{d:0},(o,s)=>{
    const r=Math.round(1700*Math.exp(-s.d/1000)/10)*10,k=r>=750?0:r>=500?1:r>=250?2:3; seen[k]=1; const x=740-s.d*.19;
    let g=`<rect y="230" width="800" height="70" fill="var(--land)"/><rect x="745" y="230" width="55" height="70" fill="var(--cold)" opacity=".6"/>${arr('M780,50H620','ab')}`+T2(700,32,'夏季季風',16);
    g+=cloud(x,112,.5+r/2000)+drops(x-40,140,90,Math.max(1,Math.round(r/130)),24);
    g+=[[660,'水田'],[546,'旱田'],[441,'草原'],[220,'沙漠']].map(a=>T2(a[0],285,a[1],17)).join('')+`<path d="M${x},225V190" stroke="var(--hot)" stroke-width="5"/><circle cx="${x}" cy="183" r="9" fill="var(--hot)"/>`;
    o.innerHTML=sv(800,300,g,'水氣由海往內陸減少','sea')+hbar('年降水量',r/17,'rain','約 '+r+' 毫米')+`<div class="say">${['<b>溼潤</b>：水田、水稻，人口多。','<b>半溼潤</b>：雨不夠種稻，改種小麥、高粱。','<b>半乾燥</b>：長草，適合養牛羊。','<b>乾燥</b>：水氣幾乎用完了，出現沙漠，只有綠洲能種田。'][k]}（距離和雨量是示意）</div>`; mission(el,seen); }); }};

LABS.traincn={t:'從 −18℃ 坐到 18℃',d:'一月搭火車由哈爾濱往南。每到一站，決定要穿什麼。',m(el){
  const C=[['哈爾濱',-18.5,527,87],['瀋陽',-11,517,160],['天津',-3,464,205],['阜陽',2.4,459,292],['南昌',6,466,358],['廣州',14,443,437],['海口',18.5,404,486]]; const seen=[0,0,0]; let i=0,pick='',msg='';
  const need=t=>t<0?'羽絨衣':t<18?'外套':'短袖';
  const d=()=>{ const [n,t]=C[i]; let g=`<path d="M352,262H530" stroke="var(--hot)" stroke-width="5" stroke-dasharray="12 8"/>${T2(285,268,'秦嶺、淮河',19)}<path d="M${C.map(c=>c[2]+','+c[3]).join('L')}" fill="none" stroke="var(--ink)" stroke-width="5"/>`+C.map((c,j)=>`<circle cx="${c[2]}" cy="${c[3]}" r="${j===i?14:7}" fill="var(--${j===i?'accent':'surface'})" stroke="var(--ink)" stroke-width="3"/>`).join('')+T2(C[i][2]-75,C[i][3]+(i>5?0:7),n,24);
    el.innerHTML=segBtns('i',C.map((c,j)=>[j,c[0]]),i)+cnMap(g,'哈爾濱到海口的路線')+`<div class="say"><b>${n}</b>，一月均溫約 <b>${t}℃</b>。${t<0?'低於 0℃：溫帶，河面會結冰。':t<18?'0～18℃：副熱帶，不太結冰。':'18℃ 以上：熱帶，冬天也能玩水。'}</div><p style="margin:10px 0 4px">要穿哪一件？</p>`+segBtns('w',['羽絨衣','外套','短袖'].map(x=>[x,x]),pick)+`<div class="say">${msg||'選一件看看。'}</div><ul class="todo"><li>在溫帶穿對衣服</li><li>過了秦嶺、淮河，再穿對一次</li><li>到熱帶穿對衣服</li></ul>`;
    onSeg(el,'i',v=>{i=+v;pick='';msg='';d();}); onSeg(el,'w',v=>{pick=v; if(v===need(t)){seen[t<0?0:t<18?1:2]=1;msg='<span class="ok">穿對了！</span>同一個月，南北差 37℃。';}else msg=`<span class="bad">再想想</span>：${t}℃ 穿${v}，會${['短袖','外套','羽絨衣'].indexOf(v)<['短袖','外套','羽絨衣'].indexOf(need(t))?'太冷':'太熱'}。`; d();}); mission(el,seen); }; d(); }};

/* ── 1-3 ── */
LABS.farmmap={t:'這塊地可以怎麼活？',d:'選一個地點，看雨量和環境，再決定要種什麼或養什麼。',m(el){
  const L=[['新疆','＜50 毫米，沙漠和草地',110,160,'游牧'],['西藏','高原，夏天山上有草、冬天很冷',190,300,'山牧季移'],['內蒙古','約 300 毫米，草原連成一片',400,150,'放牧'],['山東','約 650 毫米，冬天低於 0℃',470,232,'種小麥'],['廣東','約 1,700 毫米，冬天溫暖',443,425,'種水稻']],A=['放牧','游牧','山牧季移','種小麥','種水稻'],ok=L.map(()=>0); let i=0,msg='';
  const why={游牧:'乾燥、水草分散，所以要到處移動。',山牧季移:'跟著季節在山上和山下移動。',放牧:'雨不夠種田，但草夠多。',種小麥:'500～750 毫米：旱田。',種水稻:'750 毫米以上又溫暖：水田。'};
  const hint={放牧:'連成一片的草原才適合一直待在附近。',游牧:'哪裡的水草最少，非得到處找？',山牧季移:'哪裡有高山，可以上山下山？',種小麥:'小麥要 500～750 毫米。這裡是這樣嗎？',種水稻:'水稻要 750 毫米以上，又要溫暖。'};
  const d=()=>{ el.innerHTML=segBtns('i',L.map((x,j)=>[j,(ok[j]?'✓ ':'')+x[0]]),i)+cnMap(L.map((x,j)=>`<circle cx="${x[2]}" cy="${x[3]}" r="${j===i?20:12}" fill="var(--${ok[j]?'ok':j===i?'accent':'muted'})"/>`+T2(x[2]-(j>2?68:0),x[3]+(j>2?8:-28),x[0],22)).join(''),'五個地點')+`<div class="say"><b>${L[i][0]}</b>：${L[i][1]}</div>`+segBtns('a',A.map(x=>[x,x]),ok[i]?L[i][4]:'')+(msg?`<div class="say">${msg}</div>`:'')+`<ul class="todo">${L.map(x=>`<li>幫${x[0]}找到適合的方式</li>`).join('')}</ul>`;
    onSeg(el,'i',v=>{i=+v;msg='';d();}); onSeg(el,'a',v=>{ if(v===L[i][4]){ok[i]=1;msg='<span class="ok">適合！</span>'+why[v];} else msg='<span class="bad">不太適合。</span>'+hint[v]; d();}); mission(el,ok); }; d(); }};

LABS.capacity={t:'草原能養幾隻羊？',d:'決定羊的數量，然後按「過一年」。草吃得比長得快，會發生什麼事？',m(el){
  const seen=[0,0,0]; rgLab(el,rg('n','羊',100,1000,400,' 隻',100),['讓草原連續 3 年保持健康','養太多，看草原變禿','用科技提高負載力，養 700 隻也沒問題'],{n:400,g:100,y:0,ok:0,t:0},(o,s,go)=>{
    const cap=s.t?800:500; let a='';
    for(let i=0;i<60;i++) if(i<s.g*.6) a+=`<path d="M${20+(i%20)*39},${232+Math.floor(i/20)*26}q4,-22 8,0q4,-26 8,0" fill="none" stroke="#3f8f4f" stroke-width="4"/>`;
    const n=s.g<=0?0:s.n/50; for(let i=0;i<n;i++) a+=`<g transform="translate(${50+(i%10)*76},${s.n>500?(i<10?95:160):140})"><ellipse rx="24" ry="15" fill="#fff" stroke="#555" stroke-width="2"/><circle cx="24" cy="-7" r="8" fill="#555"/><path d="M-12,14v12M12,14v12" stroke="#555" stroke-width="4"/></g>`;
    o.innerHTML=segBtns('t',[[0,'一般草原'],[1,'引水灌溉＋改良牧草']],s.t)+sv(800,310,`<rect y="200" width="800" height="110" fill="#d9b36a" opacity=".6"/>${a}`,'草原上的羊','sea')+hbar('草原健康',s.g,s.g>50?'good-land':'hot',s.g+'%')+`<div class="ctl"><button class="next" style="margin:0" data-y>過一年（第 ${s.y+1} 年）</button><button class="ghost" data-re>恢復草原</button></div><div class="say">環境負載力：<b>${cap} 隻</b>。${s.g<=0?'<span class="bad">草被吃光，羊也活不了，土地開始沙漠化。</span>':s.n>cap?`多了 ${s.n-cap} 隻，草長得比吃得慢。`:'沒有超過，草來得及長回來。'}</div>`;
    onSeg(o,'t',v=>{s.t=+v;go();}); o.querySelector('[data-re]').onclick=()=>{s.g=100;s.y=0;s.ok=0;go();};
    o.querySelector('[data-y]').onclick=()=>{ s.y++; const x=s.n-cap; s.g=Math.round(Math.max(0,Math.min(100,s.g-(x>0?x/8:-20)))); if(x<=0&&s.g>=90)s.ok++; else s.ok=0; if(s.ok>=3)seen[0]=1; if(s.g<=0)seen[1]=1; if(s.t&&s.n>=700&&x<=0)seen[2]=1; go(); }; mission(el,seen); }); }};

LABS.pyramid={t:'捏出人口金字塔',d:'調整「生幾個小孩」和「活多久」，看金字塔怎麼變。',m(el){
  const seen=[0,0,0]; rgLab(el,rg('b','出生的多寡',0,100,85)+rg('l','平均壽命',50,90,60,' 歲'),['做出 1980 年：小孩超過 35%','做出 2020 年：小孩、老人都低於 20%','做出 2040 年：老人超過 20%'],{b:85,l:60},(o,s)=>{
    const gr=-.012+s.b/100*.045,w=[]; for(let i=0;i<18;i++){const a=i*5+2.5; w.push(Math.exp(-gr*a)/(1+Math.exp((a-s.l-6)/6)));} const T=w.reduce((a,b)=>a+b),p=(a,b)=>Math.round(w.slice(a,b).reduce((x,y)=>x+y,0)/T*100),k=p(0,3),e=p(13,18),m=Math.max(...w);
    if(k>35)seen[0]=1; if(k<20&&e<20)seen[1]=1; if(e>20)seen[2]=1;
    const g=w.map((v,i)=>{const L=v/T*1500,y=352-i*19,c=i<3?'hot':i<13?'cold':'muted';return `<rect x="${400-L}" y="${y}" width="${L-2}" height="16" fill="var(--${c})"/><rect x="402" y="${y}" width="${L-2}" height="16" fill="var(--${c})" opacity=".65"/>`;}).join('')+T2(660,75,'老人 '+e+'%',20)+T2(660,215,'大人 '+(100-k-e)+'%',20)+T2(660,355,'小孩 '+k+'%',20)+T2(310,20,'男',18)+T2(490,20,'女',18);
    o.innerHTML=sv(800,380,g,'人口金字塔')+`<div class="say">${k>35?'<b>金字塔形</b>：小孩很多，像 1980 年的中國。未來要很多學校和工作。':e>20?'<b>上面變胖</b>：老人很多，像 2040 年的預估。要很多照護，工作的人卻變少。':k<20?'<b>燈籠形</b>：工作的人最多，像 2020 年的中國。但這些人以後都會變老。':'介於中間，繼續調整看看。'}</div>`; mission(el,seen); }); }};

/* ── 1-4 ── */
LABS.factory={t:'幫老闆選地點',d:'四家工廠，四塊地。先看工廠最在意什麼，再選地點。',m(el){
  const F=[['鋼鐵廠','煤和鐵礦都來自國內，非常重。','礦區旁','原料最重，就近加工最省運費。'],['麵包工廠','成品容易壞，每天要送新鮮的。','大都市旁','靠近買的人（市場）。'],['成衣廠','需要很多工人一件一件縫。','人口多、工資低的內陸城鎮','工資是最大的成本。'],['外銷組裝廠','零件從國外來，成品賣到國外。','國際港口旁','進口和出口都靠船。']],P=F.map(x=>x[2]),ok=F.map(()=>0); let i=0,msg='';
  const d=()=>{ el.innerHTML=segBtns('i',F.map((x,j)=>[j,(ok[j]?'✓ ':'')+x[0]]),i)+`<div class="say"><b>${F[i][0]}</b>：${F[i][1]}</div><p style="margin:10px 0 4px">蓋在哪裡？</p>`+segBtns('p',[P[3],P[0],P[2],P[1]].map(x=>[x,x]),ok[i]?F[i][2]:'')+(msg?`<div class="say">${msg}</div>`:'')+`<ul class="todo">${F.map(x=>`<li>幫${x[0]}選對地點</li>`).join('')}</ul>`;
    onSeg(el,'i',v=>{i=+v;msg='';d();}); onSeg(el,'p',v=>{ if(v===F[i][2]){ok[i]=1;msg='<span class="ok">老闆很滿意！</span>'+F[i][3];} else msg=`<span class="bad">老闆搖頭。</span>想想看：${F[i][0]}<b>運什麼最麻煩、花最多錢</b>？`; d();}); mission(el,ok); }; d(); }};

LABS.tariff={t:'關稅會讓誰變貴？',d:'甲國是 RCEP 成員，免關稅。乙國不是。調整乙國的成本和關稅，比較兩國商品的售價。',m(el){
  const seen=[0,0,0]; rgLab(el,rg('c','乙國的成本',60,140,100,' 元',5)+rg('t','關稅',0,40,15,'%',5),['成本相同，看乙國貴多少','讓乙國有關稅，還是比甲國便宜','讓乙國也免關稅（像加入協定）'],{c:100,t:15},(o,s)=>{
    const x=Math.round(s.c*s.t/100),p=s.c+x; if(s.c===100&&s.t>0)seen[0]=1; if(s.t>0&&p<100)seen[1]=1; if(s.t===0)seen[2]=1;
    const b=(y,l,c,f)=>T2(60,y+30,l,18)+`<rect x="120" y="${y}" width="${c*3}" height="46" fill="var(--cold)" opacity=".7"/><rect x="${120+c*3}" y="${y}" width="${f*3}" height="46" fill="var(--hot)"/>`+T2(120+c*3+f*3+58,y+30,(c+f)+' 元',19);
    o.innerHTML=sv(800,170,b(20,'甲國',100,0)+b(95,'乙國',s.c,x),'兩國商品售價')+`<div class="say">藍色＝成本，紅色＝關稅（${s.c}×${s.t}%＝<b>${x} 元</b>）。${p>100?`乙國貴 <b>${p-100} 元</b>，比較難賣。`:p<100?`乙國便宜 <b>${100-p} 元</b>：降低成本，或賣別人沒有的東西，就能抵銷關稅。`:'兩國一樣價格，起跑點相同。'}</div>`; mission(el,seen); }); }};

LABS.dustwind={t:'毒粉塵會吹到哪一村？',d:'先猜哪一村受害最大，再按「起風」。冬天和夏天都試試。',m(el){
  const V={甲:[110,70],乙:[590,70],丙:[590,320],丁:[110,320]},W={w:['冬天：西北風','丙','M150,95L560,300'],s:['夏天：東南風','甲','M550,300L140,90']}; let k='w',pick='',go=0; const seen=[0,0,0];
  const d=()=>{ const t=W[k]; let g=go?`<path d="${k==='w'?'M320,150L390,230L690,390H480Z':'M390,240L310,160L10,0H200Z'}" fill="#b0762c" opacity=".45"/>`:'';
    if(go) g+=arr(t[2],'ab',7);
    g+=`<rect x="280" y="135" width="140" height="115" rx="12" fill="var(--mud)" stroke="var(--ink)" stroke-width="3" stroke-dasharray="9 6"/>${T2(350,200,'尾礦壩',19)}${T2(350,24,'北',18)}`+Object.entries(V).map(([n,[x,y]])=>`<g data-v="${n}" style="cursor:pointer"><path d="M${x-42},${y+8}L${x},${y-34}L${x+42},${y+8}V${y+40}H${x-42}Z" fill="var(--${pick===n?'accent':'land'})" stroke="var(--ink)" stroke-width="3"/>${T2(x,y+24,n,24)}</g>`).join(''); 
    el.innerHTML=segBtns('k',Object.entries(W).map(([a,b])=>[a,b[0]]),k)+sv(700,390,g,'尾礦壩和四個村子')+`<div class="ctl"><button class="next" style="margin:0" data-go ${pick?'':'disabled'}>起風</button></div><div class="say">${!pick?'點一個村子：你覺得哪一村最慘？':!go?`你猜 <b>${pick}</b> 村。按「起風」看看。`:pick===t[1]?`<span class="ok">猜對了！</span>${t[0].slice(3)}是<b>從</b>${k==='w'?'西北':'東南'}吹來，粉塵往${k==='w'?'東南':'西北'}飛，${t[1]}村在<b>下風處</b>。`:`<span class="bad">不是${pick}村。</span>風的名字說的是「從哪裡來」，順著箭頭看看最後到哪裡。`}</div><ul class="todo"><li>找出冬天的下風處</li><li>找出夏天的下風處</li><li>記住：風的名字＝來的方向</li></ul>`;
    onSeg(el,'k',v=>{k=v;pick='';go=0;d();}); el.querySelectorAll('g[data-v]').forEach(b=>b.onclick=()=>{pick=b.dataset.v;go=0;d();}); el.querySelector('[data-go]').onclick=()=>{go=1;if(pick===t[1])seen[k==='w'?0:1]=1;if(seen[0]&&seen[1])seen[2]=1;d();}; mission(el,seen); }; d(); }};

/* ── 2-1 ── */
LABS.snowwall={t:'雪牆怎麼來的？',d:'一步一步跟著冬天的風走。再把日本海「關掉」，看雪還在不在。',m(el){
  let st=0,sea=1; const seen=[0,0,0];
  const d=()=>{ const X=[90,300,430,600][Math.min(st,3)],wet=sea?[10,80,70,15][st]:[10,8,6,4][st],snow=sea&&st>=2; if(st===3&&sea)seen[0]=1; if(st>=2&&!sea)seen[1]=1; if(seen[0]&&seen[1])seen[2]=1;
    let g=`<rect y="250" width="800" height="50" fill="var(--${sea?'cold':'land'})" opacity=".6"/><path d="M0,235H180L210,262V300H0Z" fill="var(--land)" stroke="var(--muted)"/><path d="M400,265L430,240L510,95L590,240L625,265V300H400Z" fill="var(--land)" stroke="var(--muted)"/>`;
    if(snow) g+=`<path d="M424,245L510,95L518,110L446,250Z" fill="#fff" stroke="#8fb4cc" stroke-width="3"/>`; if(sea&&st>=1) g+=cloud(st===1?300:445,st===1?95:52,st===1?.9:1.15); if(sea&&st===2) g+=[0,1,2,3,4,5].map(i=>`<circle cx="${405+i*16}" cy="${95+(i%2)*18}" r="5" fill="#fff" stroke="#8fb4cc" stroke-width="2"/>`).join('');
    g+=arr(['M20,150H150','M200,150H370','M390,170Q450,120 490,55','M530,60Q600,120 720,170'][st],'ab',8)+T2(85,282,'大陸',18)+T2(305,285,sea?'日本海':'假設是陸地',18)+T2(515,275,'日本',18)+T2(720,285,'太平洋',18);
    const tx=[['風從大陸出發，<b>又乾又冷</b>。','風從大陸出發，<b>又乾又冷</b>。'],['經過日本海，海水比較暖，<b>帶走很多水氣</b>。','沒有海，風還是<b>乾的</b>。'],['碰到高山，空氣抬升變冷，在迎風坡<b>下大雪</b>。','碰到高山也抬升了，但<b>沒有水氣，幾乎不下雪</b>。'],['翻過山後水氣用完，東京一帶<b>又乾又晴</b>。','兩邊都一樣乾。']][st][sea?0:1];
    el.innerHTML=segBtns('s',[[1,'有日本海（真實）'],[0,'把日本海換成陸地']],sea)+sv(800,300,g,'冬季季風經過日本海')+hbar('空氣中的水氣',wet,'rain',wet>50?'很多':'很少')+`<div class="say">第 ${st+1} 步：${tx}</div><div class="ctl">${st<3?'<button class="next" style="margin:0" data-n>下一步</button>':'<button class="ghost" data-re>重來</button>'}</div><ul class="todo"><li>走完真實的四步</li><li>沒有日本海時，看山上有沒有雪</li><li>找出關鍵：海＋山，缺一不可</li></ul>`;
    onSeg(el,'s',v=>{sea=+v;st=0;d();}); const n=el.querySelector('[data-n]'),r=el.querySelector('[data-re]'); if(n)n.onclick=()=>{st++;d();}; if(r)r.onclick=()=>{st=0;d();}; mission(el,seen); }; d(); }};

LABS.ondol={t:'幫房子裝溫突',d:'外面 −10℃。決定要不要生火、煙從哪裡走，看睡在地板上的人暖不暖。',m(el){
  let f=0,p='floor'; const seen=[0,0,0];
  const d=()=>{ const t=f?(p==='floor'?28:p==='out'?2:12):-2; if(f&&p==='floor')seen[0]=1; if(f&&p==='out')seen[1]=1; if(f&&p==='room')seen[2]=1; const w=f&&p==='floor';
    let g=`<rect y="250" width="800" height="70" fill="var(--mud)" opacity=".6"/><path d="M190,70L420,20L650,70Z" fill="var(--muted)"/><rect x="210" y="70" width="420" height="130" fill="var(--surface)" stroke="var(--ink)" stroke-width="3"/><rect x="210" y="200" width="420" height="16" fill="var(--${w?'hot':'muted'})"/><rect x="170" y="216" width="500" height="34" fill="var(--line)"/><rect x="655" y="60" width="26" height="190" fill="var(--mud)" stroke="var(--ink)" stroke-width="2"/><rect x="90" y="200" width="85" height="50" fill="var(--mud)" stroke="var(--ink)" stroke-width="2"/><path d="M98,200q34,-44 68,0Z" fill="var(--ink)"/>`;
    g+=`<circle cx="330" cy="182" r="13" fill="#e8b88c"/><rect x="346" y="172" width="120" height="24" rx="12" fill="var(--${w?'hot':'cold'})" opacity=".7"/>`+T2(530,130,t+'℃',30);
    if(f){ g+=`<path d="M118,248q14,-44 28,0Z" fill="#f28c28"/>`+(p==='floor'?arr('M180,234H640','ar',9)+arr('M668,55V12','ak',6):p==='out'?arr('M110,195V60','ak',9):arr('M150,190Q220,110 400,100','ak',9)+'<rect x="213" y="73" width="414" height="124" fill="#555" opacity=".35"/>'); }
    el.innerHTML=segBtns('f',[[0,'不生火'],[1,'生火煮飯']],f)+' '+segBtns('p',[['floor','煙走地板下'],['out','煙直接排到外面'],['room','煙留在房間裡']],p)+sv(800,320,g,'溫突剖面')+`<div class="say">${!f?'沒有火，房間只比外面暖一點點。':p==='floor'?'<span class="ok">溫突！</span>熱煙加熱石板，再從煙囪出去。<b>一把火煮飯又取暖</b>，睡在地板最舒服。':p==='out'?'飯煮好了，可是熱都<b>浪費</b>在外面，房間還是很冷。':'<span class="bad">危險！</span>房間暖一點，但是滿屋子煙，會<b>嗆傷、一氧化碳中毒</b>。'}</div><ul class="todo"><li>做出真正的溫突</li><li>看看熱被浪費時的溫度</li><li>找出煙不能留在屋內的原因</li></ul>`;
    onSeg(el,'f',v=>{f=+v;d();}); onSeg(el,'p',v=>{p=v;d();}); mission(el,seen); }; d(); }};

LABS.terrace={t:'大雨來了，山下安全嗎？',d:'同樣的雨，換三種山坡。看有多少水留在山上、多少水衝到山下。',m(el){
  const K={a:['水梯田',.7],b:['荒廢的梯田',.35],c:['鋪成水泥',.05]},seen=[0,0,0]; rgLab(el,rg('r','雨量',50,500,300,' 毫米',50),['用水梯田擋住 300 毫米的雨','看荒廢或水泥地時山下淹水','找到連水梯田也擋不住的雨量'],{r:300,k:'a'},(o,s,go)=>{
    const keep=Math.min(Math.round(s.r*K[s.k][1]),s.k==='a'?230:s.k==='b'?120:25),out=s.r-keep,lv=out>250?2:out>130?1:0; if(s.k==='a'&&s.r===300&&lv===0)seen[0]=1; if(s.k!=='a'&&lv)seen[1]=1; if(s.k==='a'&&lv)seen[2]=1;
    let g='',px=0,py=60; if(s.k==='c') g=`<path d="M0,60L560,250H800V300H0Z" fill="var(--muted)"/>`; else for(let i=0;i<7;i++){ g+=`<rect x="${px}" y="${py}" width="82" height="${300-py}" fill="var(--${s.k==='a'?'land':'mud'})"/>`+(s.k==='a'?`<rect x="${px}" y="${py-10}" width="76" height="10" fill="var(--cold)"/><rect x="${px+76}" y="${py-14}" width="7" height="18" fill="var(--muted)"/>`:i%2?`<path d="M${px+20},${py}q8,-24 14,0q8,-20 14,0" fill="none" stroke="#7a6a3a" stroke-width="4"/>`:''); px+=80; py+=27; }
    const y=255-out*.16; g+=`<rect x="560" y="${s.k==='c'?250:248}" width="240" height="60" fill="var(--land)"/><path d="M660,248V212L695,185L730,212V248Z" fill="var(--hot)" stroke="var(--ink)" stroke-width="2"/><rect x="570" y="${y}" width="230" height="${255-y}" fill="var(--cold)" opacity=".6"/>`+drops(40,6,520,Math.round(s.r/14),22);
    o.innerHTML=segBtns('k',Object.entries(K).map(([a,b])=>[a,b[0]]),s.k)+sv(800,300,g,'山坡和山下的房子')+hbar('留在山上',keep/5,'good-land',keep+' 毫米')+hbar('衝到山下',out/5,'cold',out+' 毫米')+`<div class="say">${lv===0?'<span class="ok">山下平安。</span>':lv===1?'<span class="bad">山下開始積水。</span>':'<span class="bad">山下淹水，還可能有土石流。</span>'}${s.k==='a'?'每塊田像小水塘，把水存起來再慢慢放。'+(lv?'但雨太大時，還是要疏散。':''):s.k==='b'?'田埂壞了，存不了多少水。':'水滲不進去，幾乎全部衝下來。'}（數字是示意）</div>`;
    onSeg(o,'k',v=>{s.k=v;go();}); mission(el,seen); }); }};

/* ── 2-2 ── */
LABS.shift={t:'工廠要搬走嗎？',d:'換一種產品，拉動工資，比較在日本做和到國外做的成本。',m(el){
  const P={t:['T 恤',10,90,40],p:['手機組裝',4,300,30],c:['晶片研發',2,600,900]},seen=[0,0,0]; rgLab(el,rg('j','日本時薪',20,300,240,' 元',10)+rg('f','國外時薪',20,300,60,' 元',10),['看 T 恤工廠為什麼搬走','找到搬走反而更貴的產品','讓兩邊工資接近，看工廠還要不要搬'],{j:240,f:60,k:'t'},(o,s,go)=>{
    const [n,h,m,x]=P[s.k],a=h*s.j+m,b=h*s.f+m+x,mv=b<a,M=Math.max(a,b); if(s.k==='t'&&mv)seen[0]=1; if(s.k==='c'&&!mv)seen[1]=1; if(s.k!=='c'&&!mv)seen[2]=1;
    o.innerHTML=segBtns('k',Object.entries(P).map(([q,v])=>[q,v[0]]),s.k)+`<div style="margin-top:12px">${hbar('在日本做',a/M*100,'hot',`工資 ${h*s.j}＋材料設備 ${m}＝<b>${a} 元</b>`)}${hbar('到國外做',b/M*100,'cold',`工資 ${h*s.f}＋材料設備 ${m}＋運費${s.k==='c'?'、找人才和保密':''} ${x}＝<b>${b} 元</b>`)}</div><div class="say">${mv?`<b>搬走</b>可以省 ${a-b} 元。${n}需要 ${h} 小時人工，工資影響很大。`:`<b>留在日本</b>比較好。${s.k==='c'?'研發靠的是人才和技術，不是便宜的工資。':'工資差不多時，搬走還要多付運費。'}`}（數字是示意）</div>`;
    onSeg(o,'k',v=>{s.k=v;go();}); mission(el,seen); }); }};

LABS.chaebol={t:'一家公司倒了，會怎樣？',d:'兩個國家的經濟一樣大，都是 100 分。各讓最大的公司倒閉，比較誰受傷重。',m(el){
  const N={k:[14,6,6,4,4,4,3,3,2,2],t:[4,3,3,2,2,2,1,1,1,1]}; let m='k',x=new Set(); const seen=[0,0,0];
  const d=()=>{ const A=N[m]; let lost=0; x.forEach(i=>lost+=A[i]); const chain=Math.round(lost*1.5); if(x.has(0))seen[m==='k'?0:1]=1; if(chain>=30)seen[2]=1;
    let px=20,g=''; A.forEach((v,i)=>{ const w=v*(m==='k'?15.4:15.4); g+=`<g data-i="${i}" style="cursor:pointer"><rect x="${px}" y="${150-v*8}" width="${w-4}" height="${v*8+40}" fill="var(--${x.has(i)?'line':i?'cold':'hot'})" stroke="var(--ink)" stroke-width="2"/>${v>=3?T2(px+w/2-2,180,x.has(i)?'✕':v,17):''}</g>`; px+=w; });
    g+=`<text x="20" y="222" style="font-size:${fz(16)}px;font-weight:700">前十大公司共 ${A.reduce((a,b)=>a+b)} 分</text>`; if(m==='t') for(let i=0;i<48;i++) g+=`<rect x="${360+(i%16)*26}" y="${70+Math.floor(i/16)*40}" width="20" height="30" fill="var(--good-land)"/>`; if(m==='t') g+=T2(570,222,'其他是很多中小企業',16);
    el.innerHTML=segBtns('m',[['k','靠財閥（像南韓）'],['t','靠中小企業（像臺灣）']],m)+sv(800,235,g,'公司規模')+hbar('經濟剩下',100-chain,chain>=20?'hot':'good-land',`${100-chain} 分`)+`<div class="ctl"><button class="next" style="margin:0" data-b>讓最大的公司倒閉</button><button class="ghost" data-re>重來</button></div><div class="say">${!x.size?(m==='k'?'大公司錢多，可以研發、打進世界市場。可是……':'公司小，比較難打世界品牌，但風險分散。'):`少了 ${lost} 分，加上零件廠、商店也受影響，總共少 <b>${chain} 分</b>。${m==='k'&&x.has(0)?'一家公司就讓全國受重傷。':m==='t'?'其他公司還能撐住。':''}`}　也可以直接點一家公司。（影響程度是示意）</div><ul class="todo"><li>讓「靠財閥」的國家最大公司倒閉</li><li>讓「靠中小企業」的國家最大公司倒閉</li><li>讓經濟損失超過 30 分</li></ul>`;
    onSeg(el,'m',v=>{m=v;x=new Set();d();}); el.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;x.has(i)?x.delete(i):x.add(i);d();}); el.querySelector('[data-b]').onclick=()=>{x.add(0);d();}; el.querySelector('[data-re]').onclick=()=>{x=new Set();d();}; mission(el,seen); }; d(); }};

LABS.valuechain={t:'一個角色能賺幾次？',d:'你畫了一個偵探角色。按按鈕把它變成不同產品，看收入怎麼增加。',m(el){
  const P=[['漫畫',30],['動畫',40],['電影',35],['吊飾、公仔',50],['電玩遊戲',60],['家鄉車站觀光',45],['賣到國外',120]]; let on=new Set([0]),pi=0; const seen=[0,0,0];
  const d=()=>{ let t=0; on.forEach(i=>t+=P[i][1]); const v=pi?Math.round(t*.35):t; if(on.size>=4)seen[0]=1; if(on.has(6))seen[1]=1; if(pi)seen[2]=1;
    el.innerHTML=`<div class="chips" style="display:flex;flex-wrap:wrap;gap:8px">${P.map((p,i)=>`<button class="chip ${on.has(i)?'on':''}" data-p="${i}">${on.has(i)?'✓ ':'＋ '}${p[0]}</button>`).join('')}</div><div style="margin-top:12px">${hbar('材料成本',4,'muted','一直只有一點點')}${hbar('你的收入',v/3.8,'good-land',`<b>${v} 萬元</b>`)}</div><div class="ctl"><label><input type="checkbox" ${pi?'checked':''}> 大家都看盜版、買仿冒品</label></div><div class="say">${pi?'<span class="bad">收入大減。</span>作者沒錢，就沒有下一集。':on.size<3?'只有漫畫，賺一次就結束了。再多做幾種。':on.has(6)?'國外的市場最大！這就是課本圖中「國外營收」一直上升的原因。':'同一個角色，不用重新想，就能一直賺：這叫<b>產業鏈</b>。'}（金額是示意）</div><ul class="todo"><li>把角色做成 4 種以上的產品</li><li>賣到國外，看收入變化</li><li>打開盜版，看看誰受傷</li></ul>`;
    clk(el,'data-p',i=>{i=+i;on.has(i)?on.delete(i):on.add(i);d();}); el.querySelector('input').onchange=e=>{pi=e.target.checked?1:0;d();}; mission(el,seen); }; d(); }};
