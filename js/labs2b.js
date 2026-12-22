/* 二下的互動實驗。格式和 labs.js 相同；mission、fz、T2 在 labs2.js，rg、rgLab、sv、hbar、clk 在 labs2a.js。 */
/* 氣壓帶、風帶隨月分移動的簡化模型：m 月時，北緯 la 度（南緯用負數）受誰控制 */
const beltShift=m=>-8*Math.cos((m-1)*Math.PI/6);
const beltAt=(la,m)=>{ const s=beltShift(m); return la>=s-12&&la<=s+12?'L':la>38+.75*s||la<-38+.75*s?'W':'H'; };
const BELT={L:['赤道低壓帶','空氣上升，多雨','rain'],H:['副熱帶高氣壓','空氣下沉，乾燥','hot'],W:['西風帶','海風帶來水氣，有雨','cold']};

/* ── 第 1 章 ── */
LABS.belt2b={t:'會搬家的氣壓帶',d:'拉動月分，看氣壓帶南北移動。選一座城市，看它這個月有沒有雨。',m(el){
  const C=[['吉隆坡',3],['濟甘秀赫',12.5],['開羅',30],['貝魯特',34],['布魯塞爾',51]],seen=[0,0,0,0]; let sav={},med={};
  rgLab(el,rg('m','月分',1,12,1,' 月'),['找到全年都有雨的城市（試 1 月和 7 月）','看濟甘秀赫：夏天有雨、冬天沒雨','看貝魯特：夏天沒雨、冬天有雨','看開羅：1 月和 7 月都沒雨'],{m:1,c:0},(o,s,go)=>{
    const [n,la]=C[s.c],k=beltAt(la,s.m),sh=beltShift(s.m),Y=v=>200-v*3,wet=k!=='H',b=BELT[k]; const sea=s.m>=6&&s.m<=8?'S':s.m===12||s.m<=2?'W':'';
    if(sea){ (sav[s.c]=sav[s.c]||{})[sea]=wet; const v=sav[s.c]; if((s.c===0||s.c===4)&&v.S&&v.W)seen[0]=1; if(s.c===1&&v.S===true&&v.W===false)seen[1]=1; if(s.c===3&&v.S===false&&v.W===true)seen[2]=1; if(s.c===2&&v.S===false&&v.W===false)seen[3]=1; }
    const R=(a,z,c)=>`<rect x="70" width="430" y="${Y(z)}" height="${Y(a)-Y(z)}" fill="var(--${c})" opacity=".32"/>`;
    let g=R(38+.75*sh,62,'cold')+R(sh+12,38+.75*sh,'hot')+R(sh-12,sh+12,'rain')+R(-38+.75*sh,sh-12,'hot')+R(-62,-38+.75*sh,'cold');
    [60,30,0,-30,-60].forEach(v=>g+=`<line x1="70" x2="500" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--${v?'muted':'ink'})" stroke-width="${v?1:3}" stroke-dasharray="${v?'5 5':''}"/>`+T2(36,Y(v)+6,v?Math.abs(v)+'°'+(v>0?'N':'S'):'赤道',14));
    g+=T2(390,Y(sh)+6,'赤道低壓帶',17)+T2(390,Y((50+.75*sh+sh)/2)+6,'副熱帶高壓',17)+T2(390,Y((100+.75*sh)/2)+6,'西風帶',17);
    g+=`<circle cx="190" cy="${Y(la)}" r="10" fill="var(--ink)"/>`+T2(190,Y(la)-16,n,18);
    g+=cloud(610,130,1.4,wet?'':'#e3e3e3')+(wet?drops(570,165,80,8,26):`<circle cx="610" cy="215" r="28" fill="#f2b632"/>`)+T2(610,290,wet?'有雨':'乾燥',22);
    o.innerHTML=segBtns('c',C.map((x,i)=>[i,x[0]]),s.c)+sv(700,400,g,'氣壓帶位置圖')+`<div class="say"><b>${n}</b> ${s.m} 月在<b>${b[0]}</b>：${b[1]}。${s.m>=6&&s.m<=8?'太陽偏北，氣壓帶也往北移。':s.m===12||s.m<=2?'太陽偏南，氣壓帶也往南移。':''}</div><p class="small muted">簡化模型：實際的雨還受季風、地形影響。</p>`;
    onSeg(o,'c',v=>{s.c=+v;go();}); mission(el,seen); }); }};

LABS.mono2b={t:'經營一座農場',d:'選好要種什麼，再一年一年往下走。國際價格每年不同，看誰比較穩。',m(el){
  const P=[['橡膠',[100,125,60,45,110,40]],['水果',[80,75,85,90,80,85]],['民宿',[70,80,85,60,90,95]]],PL={r:['全部種橡膠',[1,0,0]],m:['一半橡膠、一半水果',[.5,.5,0]],d:['橡膠＋水果＋民宿',[.34,.33,.33]]}; let p='r',y=0; const seen={};
  function d(){ const inc=Array.from({length:y},(_,i)=>Math.round(P.reduce((a,x,j)=>a+x[1][i]*PL[p][1][j],0))),mn=y?Math.min(...inc):0; if(y===6)seen[p]=mn;
    const all=['r','m','d'].filter(k=>seen[k]!=null);
    el.innerHTML=segBtns('p',Object.entries(PL).map(([k,v])=>[k,v[0]]),p)+`<div style="margin-top:10px">${inc.map((v,i)=>hbar(`第 ${i+1} 年`,v/1.3,v<60?'hot':'land',`${v} 萬元${v<60?'　不夠生活費（60 萬）':''}`)).join('')||'<p>還沒開始。先選種法，再按「過一年」。</p>'}</div><div class="ctl">${y<6?'<button class="next" data-y>過一年</button>':'<button class="ghost" data-r>重新開始</button>'}</div>
     <div class="say">${y===6?`六年中最差的一年：<b>${mn} 萬元</b>。${p==='r'?'價格一跌就慘了，這就是只靠單一作物的風險。':'有別的收入補上，起伏比較小。'}`:y?`今年橡膠價格指數是 ${P[0][1][y-1]}。`:'產量每年都一樣，變的只有價格。'}</div><ul class="todo"><li>全部種橡膠，走完六年</li><li>換一種多元的種法，走完六年</li><li>比較兩種「最差的一年」</li></ul><p class="small muted">數字是模擬的。</p>`;
    onSeg(el,'p',v=>{p=v;y=0;d();}); const b=el.querySelector('[data-y]'),r=el.querySelector('[data-r]'); if(b)b.onclick=()=>{y++;d();}; if(r)r.onclick=()=>{y=0;d();};
    mission(el,[seen.r!=null,seen.m!=null||seen.d!=null,seen.r!=null&&all.length>1]); } d(); }};

/* ── 第 2 章 ── */
LABS.india3={t:'轉動南亞的一年',d:'拉動月分，看風從哪裡來、新德里多熱、下多少雨，再判斷是哪一季。',m(el){
  const T=[14,17,22,29,33,33,31,30,29,26,20,15],R=[20,20,15,10,20,70,210,230,110,15,5,8],SN=['涼季','熱季','雨季'],Z=m=>m>=11||m<=2?0:m<=5?1:2; const ok=[0,0,0]; let msg='',mm=1;
  rgLab(el,rg('m','月分',1,12,1,' 月'),['在涼季的月分答對「涼季」','在熱季的月分答對「熱季」','在雨季的月分答對「雨季」'],{m:1},(o,s,go)=>{
    if(s.m!==mm){mm=s.m;msg='';} const z=Z(s.m),t=T[s.m-1],r=R[s.m-1];
    let g=`<rect width="700" height="360" fill="var(--sea)"/><path d="M90,40H610V120L520,150L480,190L420,200L380,340L340,340L290,200L200,170L150,110Z" fill="var(--land)" stroke="var(--muted)"/>`;
    for(let i=0;i<9;i++) g+=`<path d="M${200+i*36},92l20,-42l20,42Z" fill="var(--mud)" stroke="var(--ink)" stroke-width="1.5"/>`; g+=T2(360,34,'喜馬拉雅山',17);
    g+=`<circle cx="330" cy="140" r="9" fill="var(--ink)"/>`+T2(330,172,'新德里',17)+T2(130,300,'印度洋',18);
    if(z===0) g+=arr('M600,20L520,75','ab',10)+T2(612,100,'東北季風',17)+T2(612,126,'被高山擋住',15);
    if(z===1) g+=`<circle cx="560" cy="250" r="34" fill="#f2b632"/>`+T2(560,310,'日照很強，雨還沒來',16);
    if(z===2) g+=arr('M180,330L290,230','ar',12)+T2(140,262,'西南季風',17)+cloud(400,120,1.1)+drops(370,145,60,7,22);
    o.innerHTML=sv(700,360,g,'南亞示意圖')+hbar('氣溫',t*2.6,'hot',t+' ℃')+hbar('降水',r/2.6,'rain',r+' 毫米')+`<p style="margin:12px 0 6px"><b>${s.m} 月是哪一季？</b></p>`+segBtns('q',SN.map((x,i)=>[i,x]),-1)+`<div class="say">${msg||'先看風和雨，再選季節。'}</div><p class="small muted">數字是依課本氣候圖取的約略值。</p>`;
    onSeg(o,'q',v=>{ if(+v===z){ok[z]=1;msg=['✅ 涼季：東北季風被高山擋住，乾燥又涼爽。','✅ 熱季：太陽愈來愈直射，雨又還沒來，所以<b>全年最熱</b>。','✅ 雨季：西南季風帶來印度洋的水氣。因為下雨，反而沒有 5 月熱。'][z];}else msg=['再看看：現在有雨嗎？氣溫高不高？','再看看：氣溫很高，但有下很多雨嗎？','再看看：藍色的降水很多，是哪種風帶來的？'][z]; go(); }); mission(el,ok); }); }};

LABS.ganges={t:'幫四位農夫選作物',d:'從西到東，雨愈來愈多。替每塊田選最適合的作物，再看季風變弱會怎樣。',m(el){
  const F=[['西邊','300 毫米','棉花'],['中上游','700 毫米','小麥'],['中下游','1,200 毫米','稻米'],['三角洲','2,000 毫米','黃麻']],CR=['棉花','小麥','稻米','黃麻'],ND={棉花:0,小麥:1,稻米:2,黃麻:3},pick=[]; let weak=false,did=false;
  function d(){ const good=F.every((f,i)=>pick[i]===f[2]); if(good&&weak)did=true;
    el.innerHTML=`${F.map((f,i)=>{const c=pick[i],lv=i-(weak?1:0),st=!c?'':ND[c]>lv?(ND[c]>i?'😟 水不夠，長不好':'😟 平常可以，今年季風弱，缺水了'):ND[c]<i?'🤔 長得出來，但太溼了，不是最適合':'😀 剛剛好';
      return `<div class="q" style="padding:10px 0;border-bottom:1px solid var(--line)"><b>${f[0]}</b>　<span class="muted">年降水約 ${f[1]}${weak?'，今年更少':''}</span><div style="margin-top:6px">${segBtns('f'+i,CR.map(x=>[x,x]),c)}</div><div style="min-height:1.6em">${st}</div></div>`;}).join('')}
     <div class="ctl"><button class="${weak?'next':'ghost'}" data-w>${weak?'季風恢復正常':'今年季風變弱'}</button></div><div class="say">${good?(weak?'雨少一點，每種作物都缺水。印度農民每年都在等季風，就是這個原因。':'✅ 全對！由東到西：<b>黃麻、稻米、小麥、棉花</b>。按「今年季風變弱」試試看。'):'黃麻最需要水，棉花最耐旱。稻米要的水比小麥多。'}</div><ul class="todo"><li>四塊田都選到最適合的作物</li><li>讓季風變弱，看看誰缺水</li></ul><p class="small muted">雨量是模擬的約略值。</p>`;
    F.forEach((_,i)=>onSeg(el,'f'+i,v=>{pick[i]=v;d();})); el.querySelector('[data-w]').onclick=()=>{weak=!weak;d();}; mission(el,[good,did]); } d(); }};

/* ── 第 3 章 ── */
LABS.qanat={t:'把水送過沙漠',d:'山腳有 100 桶水。選一種水渠，看送到綠洲還剩幾桶。',m(el){
  const seen=[0,0,0]; rgLab(el,rg('k','綠洲有多遠',1,20,5,' 公里'),['用露天水渠，讓水剩不到一半','用暗渠送 20 公里，還剩 80 桶以上','在同樣 20 公里比較兩種水渠'],{k:5,w:'o'},(o,s,go)=>{
    const left=(w,k)=>Math.round(100*Math.pow(w==='o'?.94:.992,k)),v=left(s.w,s.k),X=110+s.k*26; if(s.w==='o'&&v<50)seen[0]=1; if(s.w==='u'&&s.k===20&&v>=80)seen[1]=1; if(s.k===20){s[s.w]=1; if(s.o&&s.u)seen[2]=1;}
    const y=x=>110+(x-90)*.16,yy=s.w==='o'?0:46; let g=`<rect width="740" height="300" fill="var(--sea)" opacity=".5"/><path d="M0,110L45,20L90,110L740,${y(740)}V300H0Z" fill="var(--mud)" opacity=".75"/><path d="M28,54L45,20L62,54Z" fill="#fff"/><circle cx="640" cy="50" r="32" fill="#f2b632"/>`;
    g+=`<path d="M90,${y(90)+yy}L${X},${y(X)+yy}L${X},${y(X)+yy+3+v*.05}L90,${y(90)+yy+16}Z" fill="var(--rain)"/>`;
    if(s.w==='u'){ for(let x=140;x<X-10;x+=70) g+=`<line x1="${x}" x2="${x}" y1="${y(x)}" y2="${y(x)+46}" stroke="var(--ink)" stroke-width="5"/>`; g+=`<line x1="${X}" x2="${X}" y1="${y(X)}" y2="${y(X)+48}" stroke="var(--rain)" stroke-width="6"/>`; }
    else for(let x=130;x<X;x+=50) g+=`<path d="M${x},${y(x)-8}q8,-12 0,-22q-8,-10 0,-20" fill="none" stroke="var(--hot)" stroke-width="3"/>`;
    for(let i=0;i<3;i++) g+=`<path d="M${X+14+i*24},${y(X)+4}v-34" stroke="var(--ink)" stroke-width="5"/><circle cx="${X+14+i*24}" cy="${y(X)-36}" r="15" fill="var(--land)" stroke="var(--ink)"/>`;
    g+=T2(Math.min(X+38,690),y(X)+42,'綠洲',17)+T2(70,140,'山腳',17);
    o.innerHTML=segBtns('w',[['o','露天水渠'],['u','地下暗渠（坎井）']],s.w)+sv(740,300,g,'水渠剖面圖')+hbar('送到的水',v,'rain',`${v} 桶`)+hbar('路上蒸發',100-v,'hot',`${100-v} 桶`)+`<div class="say">${s.w==='o'?'太陽直接晒著水面，走得愈遠，蒸發愈多。':'水在地下，曬不到太陽，幾乎都能送到。豎井是用來挖土和清理的。'}</div><p class="small muted">蒸發的比例是簡化的模擬數字。</p>`;
    onSeg(o,'w',v=>{s.w=v;go();}); mission(el,seen); }); }};

LABS.med2b={t:'貝魯特和開普敦，誰在下雨？',d:'兩座城市都是地中海型氣候，但在不同的半球。拉動月分比一比。',m(el){
  const seen=[0,0,0]; rgLab(el,rg('m','月分',1,12,1,' 月'),['找到貝魯特有雨、開普敦沒雨的月分','找到貝魯特沒雨、開普敦有雨的月分','說出兩地下雨時，當地都是什麼季節'],{m:1,q:null},(o,s,go)=>{
    const se=(m,n)=>{const i=m===12||m<=2?0:m<=5?1:m<=8?2:3; return ['冬','春','夏','秋'][n?i:(i+2)%4];},A=[['貝魯特','34°N',34,1],['開普敦','34°S',-34,0]].map(c=>[...c,beltAt(c[2],s.m)]); const w=A.map(a=>a[4]==='W'); if(w[0]&&!w[1])seen[0]=1; if(!w[0]&&w[1])seen[1]=1;
    const cd=a=>{const wet=a[4]==='W'; return `<div style="flex:1 1 220px;background:var(--surface);border:1px solid var(--line);border-radius:14px;padding:12px;text-align:center"><b style="font-size:1.2rem">${a[0]}</b> <span class="muted">${a[1]}</span><svg viewBox="0 0 200 110" role="img" aria-label="${wet?'下雨':'晴天'}">${wet?cloud(100,42,1.2)+drops(65,68,70,7,22):'<circle cx="100" cy="55" r="30" fill="#f2b632"/>'}</svg><div>現在是<b>${se(s.m,a[3])}天</b>，受<b>${BELT[a[4]][0]}</b>控制</div><div>${wet?'吹西風，有雨':'空氣下沉，乾燥'}</div></div>`;};
    o.innerHTML=`<div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:8px">${A.map(cd).join('')}</div>${seen[0]&&seen[1]?`<p style="margin:12px 0 6px"><b>兩地下雨的時候，當地都是？</b></p>${segBtns('q',[['冬','冬天'],['夏','夏天']],s.q)}`:''}<div class="say">${s.q==='冬'?'✅ 對！月分相反，但規律一樣：都是<b>夏乾冬雨</b>。':s.q==='夏'?'再拉到有雨的月分，看看卡片上寫的季節。':'風帶夏天往北、冬天往南移，所以兩地輪流下雨。'}</div>`;
    if(s.q==='冬')seen[2]=1; onSeg(o,'q',v=>{s.q=v;go();}); mission(el,seen); }); }};

LABS.suez={t:'替貨船選路',d:'從新加坡到荷蘭鹿特丹。調整每天的花費和運河過路費，決定走哪一條。',m(el){
  const seen=[0,0,0]; rgLab(el,rg('f','每天花費',2,12,6,' 萬美元')+rg('t','運河過路費',10,100,40,' 萬美元'),['找出走運河比較便宜的情況','找出繞好望角比較便宜的情況','讓運河關閉，看貨會晚幾天到'],{f:6,t:40,c:0},(o,s,go)=>{
    const a=34*s.f+s.t,b=49*s.f; if(s.c)seen[2]=1; else if(a<b)seen[0]=1; else if(b<a)seen[1]=1; const mx=Math.max(a,b,300);
    o.innerHTML=`<button class="${s.c?'next':'ghost'}" data-c>${s.c?'重新開放運河':'運河關閉了！'}</button>${s.c?'<p>🚫 蘇伊士運河不能走。</p>':hbar('蘇伊士運河',a/mx*100,'hot',`34 天 × ${s.f}＋過路費 ${s.t}＝<b>${a} 萬</b>`)}${hbar('繞好望角',b/mx*100,'cold',`49 天 × ${s.f}＝<b>${b} 萬</b>`)}<div class="say">${s.c?'只能繞路，貨物<b>晚 15 天</b>，運費也變貴。所以運河一出事，全世界都緊張。':a<b?`走運河省 <b>${b-a} 萬美元</b>，還快 15 天。`:a===b?'兩條路花的錢一樣，但走運河快 15 天。':`繞路反而省 <b>${a-b} 萬美元</b>，不過要晚 15 天到。急著要的貨怎麼辦？`}</div><p class="small muted">天數來自課本；費用是模擬數字。</p>`;
    o.querySelector('[data-c]').onclick=()=>{s.c=!s.c;go();}; mission(el,seen); }); }};

/* ── 第 4 章 ── */
LABS.river2b={t:'一條河，三個國家分',d:'你是調解員。河水從土耳其流到敘利亞，最後到伊拉克。調整前兩國的用水量。',m(el){
  const seen=[0,0,0]; rgLab(el,rg('t','土耳其用水',0,90,60)+rg('s','敘利亞用水',0,90,30),['看看上游用太多時，伊拉克剩多少','讓三個國家都夠用','遇到乾旱年，也讓三個國家都夠用'],{t:60,s:30,d:0},(o,s,go)=>{
    const all=s.d?60:100,nd=s.d?15:30,t=Math.min(s.t,all),y=Math.min(s.s,all-t),i=all-t-y,v=[t,y,i],ok=v.every(x=>x>=nd); if(t>=60&&i<nd)seen[0]=1; if(ok&&!s.d)seen[1]=1; if(ok&&s.d)seen[2]=1;
    const N=['土耳其','敘利亞','伊拉克'],w=[all,all-t,i]; let g=''; N.forEach((n,k)=>{const x=20+k*235; g+=`<rect x="${x}" y="20" width="220" height="200" rx="16" fill="var(--land)" opacity="${v[k]>=nd?.75:.3}"/>`+T2(x+110,55,n,20)+T2(x+110,80,['上游','中游','下游'][k],15)+T2(x+110,208,v[k]>=nd?'夠用':'不夠！',18);}); w.forEach((q,k)=>g+=`<rect x="${20+k*235}" y="${135-q*.38}" width="235" height="${Math.max(2,q*.76)}" fill="var(--rain)"/>`); 
    o.innerHTML=`<button class="${s.d?'next':'ghost'}" data-d>${s.d?'回到正常年':'遇到乾旱年'}</button>`+sv(745,235,g,'三國用水示意圖')+N.map((n,k)=>hbar(n,v[k],v[k]>=nd?'rain':'hot',`${v[k]} 份（至少要 ${nd} 份）`)).join('')+`<div class="say">${ok?'✅ 三國都夠用。這需要上游願意<b>少拿一點</b>，所以要談判、簽協議。':i<nd?'水龍頭在上游。土耳其、敘利亞拿走以後，<b>伊拉克</b>只能用剩下的。':'有國家自己拿得太少，再調整看看。'}</div><p class="small muted">水量是模擬的。河水總共 ${all} 份。</p>`;
    o.querySelector('[data-d]').onclick=()=>{s.d=!s.d;go();}; mission(el,seen); }); }};

LABS.oil2b={t:'當一天財政部長',d:'調整國際油價，再調整國家有多依賴石油。每年要花 100 億，收入夠嗎？',m(el){
  const seen=[0,0,0]; rgLab(el,rg('p','國際油價',20,140,80,' 美元')+rg('d','收入靠石油',10,90,90,'%'),['很依賴石油（80% 以上）時，讓油價跌到 40 美元','只靠石油 30% 以下，油價一樣跌到 40 美元','油價上漲時，選一個用錢的方法'],{p:80,d:90,u:null},(o,s,go)=>{
    const oil=Math.round(s.d*s.p/80),ot=100-s.d,sum=oil+ot,df=sum-100; if(s.p<=40&&s.d>=80)seen[0]=1; if(s.p<=40&&s.d<=30)seen[1]=1;
    o.innerHTML=hbar('石油收入',oil/1.7,'mud',oil+' 億')+hbar('其他收入',ot/1.7,'land',ot+' 億（觀光、金融、工業…）')+hbar('合計',sum/1.7,sum<100?'hot':'accent',`<b>${sum} 億</b>${df<0?`，還缺 ${-df} 億`:df?`，多出 ${df} 億`:'，剛好夠'}`)
     +(df>0?`<p style="margin:12px 0 6px"><b>多出來的錢要怎麼用？</b></p>${segBtns('u',[['a','全部發給大家'],['b','發展別的產業'],['c','蓋更多油井']],s.u)}`:'')+`<div class="say">${df>0?(s.u==='b'?'✅ 這就是<b>經濟轉型</b>，像杜拜發展觀光、金融。下次油價跌就不怕了。把「收入靠石油」往左拉試試。':s.u==='a'?'大家很開心，但是油價跌的時候怎麼辦？':s.u==='c'?'那會更依賴石油，風險更高。':'油價高，收入就多。'):df<0?`油價跌，${s.d>=60?'<b>太依賴石油</b>，學校、醫院的錢都不夠了。':'不過其他產業撐住了，缺的不多。'}`:'剛好收支平衡。拉拉看油價。'}</div><p class="small muted">金額是模擬的。</p>`;
    if(s.u==='b'&&df>0)seen[2]=1; onSeg(o,'u',v=>{s.u=v;go();}); mission(el,seen); }); }};

/* ── 第 5 章 ── */
LABS.mirror2b={t:'把非洲對摺',d:'從赤道同時往北、往南走。看兩邊的氣候和季節有什麼一樣、什麼相反。',m(el){
  const N=['熱帶雨林','熱帶莽原','熱帶沙漠','溫帶地中海型'],K=v=>v<8?0:v<17?1:v<31?2:3,seen=[0,0,0,0],vis=[0,0,0,0];
  const pic=(k,wet)=>{ let g=`<rect width="200" height="120" fill="var(--sea)" opacity=".6"/><rect y="90" width="200" height="30" fill="var(--${k===2?'mud':'land'})"/>`; const tr=(x,h,r)=>`<path d="M${x},95v${-h}" stroke="var(--ink)" stroke-width="5"/><circle cx="${x}" cy="${95-h}" r="${r}" fill="var(--land)" stroke="var(--ink)"/>`;
    if(k===0) for(let i=0;i<9;i++) g+=tr(14+i*22,38+(i%3)*12,17); if(k===1) g+=tr(55,42,20)+tr(150,36,16)+Array.from({length:18},(_,i)=>`<path d="M${8+i*11},96l${i%2?3:-3},${wet?-22:-12}" stroke="${wet?'#3f8f3f':'#b58a2a'}" stroke-width="3"/>`).join(''); if(k===2) g+='<path d="M0,92Q50,52 100,92Q150,60 200,92Z" fill="var(--mud)" stroke="var(--ink)"/>'; if(k===3) g+=[30,70,110,150].map(x=>tr(x,20,13)).join('');
    return g+(wet?cloud(100,24,.8)+drops(80,42,46,5,16):'<circle cx="170" cy="24" r="14" fill="#f2b632"/>'); };
  rgLab(el,rg('l','離赤道',2,35,2,' 度'),['走過四種氣候','在莽原找到「一邊下雨、一邊乾燥」','在地中海型找到「一邊下雨、一邊乾燥」','爬上東部高原，看氣候怎麼變'],{l:2,m:'7',h:0},(o,s,go)=>{
    const k=K(s.l),wt=n=>{const su=(s.m==='7')===n; return k===0?true:k===1?su:k===2?false:!su;},a=wt(true),b=wt(false); if(!s.h){vis[k]=1; if(vis.every(Boolean))seen[0]=1; if(a!==b&&k===1)seen[1]=1; if(a!==b&&k===3)seen[2]=1;} else if(s.l<=15)seen[3]=1; const hi=s.h&&s.l<=15;
    const cd=(n,w)=>`<div style="flex:1 1 220px;background:var(--surface);border:1px solid var(--line);border-radius:14px;padding:10px;text-align:center"><b>${n?'北':'南'}緯 ${s.l} 度</b><svg viewBox="0 0 200 120" role="img" aria-label="${N[k]}景觀">${hi?`<rect width="200" height="120" fill="var(--sea)"/><path d="M10,110L80,40H130L195,110Z" fill="var(--land)" stroke="var(--ink)"/>`+T2(105,85,'涼爽',18):pic(k,w)}</svg><div><b>${hi?'高地氣候':N[k]}</b></div><div>${s.m} 月是當地的<b>${(s.m==='7')===n?'夏天':'冬天'}</b>，${w?'有雨':'乾燥'}</div></div>`;
    o.innerHTML=`<div style="display:flex;gap:12px;flex-wrap:wrap">${segBtns('m',[['1','1 月'],['7','7 月']],s.m)}<button class="${s.h?'next':'ghost'}" data-h>${s.h?'回到平地':'爬上東部高原（約 2,300 公尺）'}</button></div><div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:10px">${cd(true,a)}${cd(false,b)}</div><div class="say">${hi?'地勢高，氣溫低：2,300 公尺大約比平地低 <b>14℃</b>。所以熱帶也有涼爽的地方，對稱在這裡被打破了。':s.h?'高地氣候主要在緯度 15 度以內的東部高原。把「離赤道」往左拉。':a!==b?'<b>氣候一樣，雨季相反！</b>因為南北半球的季節相反。':'兩邊的氣候一模一樣，赤道就像一面鏡子。'}</div><p class="small muted">各氣候的緯度範圍是約略值。</p>`;
    onSeg(o,'m',v=>{s.m=v;go();}); o.querySelector('[data-h]').onclick=()=>{s.h=!s.h;go();}; mission(el,seen); }); }};

LABS.border2b={t:'畫一條國界',d:'地圖上住著甲、乙、丙三個族群。先用直線分成兩國，看看會怎樣。',m(el){
  const M=['AAABBBBB','AAAABBBC','AAABBBCC','AABBBCCC','AABBCCCC'],CO={A:'hot',B:'land',C:'cold'},NM={A:'甲族',B:'乙族',C:'丙族'},tried=new Set(),seen=[0,0,0];
  rgLab(el,rg('x','國界位置',1,7,4,' 格'),['試三個不同位置的直線','找出：每一條直線都會切開某一族嗎？','改成依照族群分布畫界'],{x:4,w:'l',q:null},(o,s,go)=>{
    if(s.w==='l'){tried.add(s.x); if(tried.size>=3)seen[0]=1;} else seen[2]=1; const ct=(c,x)=>s.w==='l'?(x<s.x?0:1):'ABC'.indexOf(c),W={},P={}; let g='';
    M.forEach((r,y)=>[...r].forEach((c,x)=>{const k=ct(c,x);(W[c]=W[c]||new Set()).add(k);(P[k]=P[k]||new Set()).add(c);g+=`<rect x="${20+x*80}" y="${20+y*54}" width="80" height="54" fill="var(--${CO[c]})" opacity=".45" stroke="var(--surface)"/>`+T2(60+x*80,54+y*54,NM[c][0],20);}));
    if(s.w==='l') g+=`<line x1="${20+s.x*80}" x2="${20+s.x*80}" y1="8" y2="302" stroke="var(--ink)" stroke-width="7"/>`; else M.forEach((r,y)=>[...r].forEach((c,x)=>{ if(x<7&&r[x+1]!==c)g+=`<line x1="${100+x*80}" x2="${100+x*80}" y1="${20+y*54}" y2="${74+y*54}" stroke="var(--ink)" stroke-width="7"/>`; if(y<4&&M[y+1][x]!==c)g+=`<line x1="${20+x*80}" x2="${100+x*80}" y1="${74+y*54}" y2="${74+y*54}" stroke="var(--ink)" stroke-width="7"/>`; }));
    const sp=Object.keys(W).filter(k=>W[k].size>1).map(k=>NM[k]),mx=Object.keys(P).filter(k=>P[k].size>1).length;
    o.innerHTML=segBtns('w',[['l','用直線畫（殖民者的方法）'],['g','依族群分布畫']],s.w)+sv(680,310,g,'族群分布與國界')+`<div class="say">${s.w==='l'?`被切成兩國的族群：<b>${sp.join('、')||'沒有'}</b> → 想統一，可能引發<b>國際衝突</b>。<br>同時住著好幾族的國家：<b>${mx} 個</b> → 爭奪政權，可能引發<b>國內衝突</b>。`:'每個國家只有一個族群。但真實世界中，族群常常<b>混居</b>，界線很難畫得這麼完美，所以更需要互相尊重和協商。'}</div>${seen[0]?`<p style="margin:12px 0 6px"><b>每一條直線都會切開某一族嗎？</b></p>${segBtns('q',[['y','會'],['n','不會']],s.q)}${s.q?`<p>${s.q==='y'?'✅ 對，因為族群的邊界本來就不是直的。':'再試試其他位置，看「被切成兩國的族群」有沒有出現「沒有」。'}</p>`:''}`:''}`;
    if(s.q==='y')seen[1]=1; onSeg(o,'w',v=>{s.w=v;go();}); onSeg(o,'q',v=>{s.q=v;go();}); mission(el,seen); }); }};

/* ── 第 6 章 ── */
LABS.choco2b={t:'拆開一塊巧克力的錢',d:'先猜可可農能拿到多少，再換成「從樹到巧克力都自己做」，看看差多少。',m(el){
  const S=[['零售商',44.2],['巧克力製造',35.2],['加工廠磨粉',7.6],['可可農',6.6],['關稅與行銷',4.3],['運輸與貿易',2.1]],seen=[0,0,0];
  rgLab(el,rg('p','巧克力售價',50,300,100,' 元'),['猜一猜可可農拿到幾成','換成 Tree-to-Bar，看農民多拿多少','把售價調高，看一般方式下農民多拿多少'],{p:100,w:'a',g:null},(o,s,go)=>{
    const own=n=>s.w==='b'&&(n==='巧克力製造'||n==='加工廠磨粉'),f=s.w==='b'?49.4:6.6; if(s.g)seen[0]=1; if(s.w==='b')seen[1]=1; if(s.g&&s.w==='a'&&s.p>=200)seen[2]=1; const y=v=>(s.p*v/100).toFixed(1);
    o.innerHTML=!s.g?`<p><b>你覺得 100 元裡，可可農拿到多少？</b></p>${segBtns('g',[['50','約 50 元'],['25','約 25 元'],['7','約 7 元']],null)}`:segBtns('w',[['a','一般方式：農民只賣可可豆'],['b','Tree-to-Bar：農民自己做成巧克力']],s.w)+`<div style="margin-top:8px">${S.map(x=>hbar(x[0]+(own(x[0])?'（農民做）':''),x[1]*2,x[0]==='可可農'||own(x[0])?'hot':'muted',`${y(x[1])} 元（${x[1]}%）`)).join('')}</div><div class="say">${s.g==='7'?'':'答案是約 <b>7 元</b>，比想像中少很多。<br>'}農民這邊一共拿到 <b>${y(f)} 元</b>。${s.w==='b'?'加工後多出來的<b>附加價值</b>留在當地了。不過機器、電費和工資也要自己出。':s.p>=200?'售價變貴，農民還是只拿 6.6%。賣得貴不等於種的人賺得多。':'可可豆的價格由國際市場決定，農民很難自己訂價。'}</div><p class="small muted">比例來自課本圖 1-6-20。Tree-to-Bar 的金額是簡化估算，還沒有扣掉成本。</p>`;
    onSeg(o,'g',v=>{s.g=v;go();}); onSeg(o,'w',v=>{s.w=v;go();}); mission(el,seen); }); }};

LABS.infra2b={t:'只有 10 枚金幣，先蓋什麼？',d:'替一個新國家分配建設經費。金幣不夠全部做滿，要想清楚先後順序。',m(el){
  const N=[['道路','r'],['電力','e'],['自來水與醫院','h'],['農田與灌溉','f']],v={r:0,e:0,h:0,f:0},seen=[0,0,0]; 
  function d(){ const u=v.r+v.e+v.h+v.f,L=[['工廠開工，出口賺錢',v.r>=3&&v.e>=3,'需要道路 3、電力 3'],['大家比較少生病',v.h>=3,'需要自來水與醫院 3'],['糧食夠吃，也送得到',v.f>=3&&v.r>=2,'需要農田 3、道路 2'],['疫苗能冷藏，送到村子',v.h>=2&&v.e>=2&&v.r>=2,'需要醫療 2、電力 2、道路 2']],n=L.filter(x=>x[1]).length; if(L[0][1])seen[0]=1; if(L[2][1])seen[1]=1; if(n>=3)seen[2]=1;
    el.innerHTML=`<p style="font-size:1.1rem">還有 <b>${10-u}</b> 枚金幣　${'🪙'.repeat(10-u)}</p>${N.map(([t,k])=>`<div style="display:flex;align-items:center;gap:10px;margin:8px 0;flex-wrap:wrap"><b style="min-width:8em">${t}</b><button class="ghost" data-m="${k}" aria-label="${t}減一" ${v[k]?'':'disabled'}>－</button><span style="min-width:1.5em;text-align:center;font-size:1.3rem">${v[k]}</span><button class="ghost" data-p="${k}" aria-label="${t}加一" ${u<10&&v[k]<5?'':'disabled'}>＋</button></div>`).join('')}
     <ul class="pts">${L.map(x=>`<li>${x[1]?'✅':'⬜'} <b>${x[0]}</b>　<span class="muted">${x[2]}</span></li>`).join('')}</ul><div class="say">${!u?'按「＋」開始分配。':n>=3?'做得很好！你發現了嗎？<b>道路和電力</b>幾乎每一項都用得到，所以叫「基礎」建設。':v.f>=3&&v.r<2?'糧食種出來了，可是路不好，<b>送不到</b>需要的人手上。':v.e>=3&&v.r<3?'有電了，但是貨車進不來，工廠還是不想設在這裡。':u===10?'金幣用完了。退回幾枚，試試別的組合。':'想一想：哪一項建設可以同時幫到好幾件事？'}</div><ul class="todo"><li>讓工廠開工</li><li>讓糧食送得到</li><li>用 10 枚金幣達成三項以上</li></ul><p class="small muted">需要的金幣數是遊戲設定。</p>`;
    clk(el,'data-p',k=>{v[k]++;d();}); clk(el,'data-m',k=>{v[k]--;d();}); mission(el,seen); } d(); }};
