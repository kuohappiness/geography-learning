/* 三上的互動實驗。格式和 labs.js 相同；mission、fz、T2 在 labs2.js，rg、rgLab、sv、hbar、clk 在 labs2a.js。 */

/* ── 第 1 章 ── */
LABS.eurowind3a={t:'把阿爾卑斯山轉個方向',d:'改變山脈的走向，再開關暖流。看西風帶來的水氣能走多遠。',m(el){
  const seen=[0,0,0]; rgLab(el,rg('x','離海',0,2000,0,' 公里',50),['山脈東西走向：走到 1,500 公里以外，仍然有雨','山脈改成南北走向：翻過山，找到乾燥的地方','關掉暖流，看冬天的海港'],{x:0,w:'ew',k:'1'},(o,s,go)=>{
    const ns=s.w==='ns',X=v=>110+v*.31,behind=ns&&s.x>500,r=Math.round((behind?300-(s.x-500)*.05:ns&&s.x>300?1300:950-s.x*.2)/10)*10,t=Math.round((s.k==='1'?7:-3)-s.x*.0055);
    if(!ns&&s.x>=1500)seen[0]=1; if(behind)seen[1]=1; if(s.k==='0')seen[2]=1;
    const pk=(x,y)=>`<path d="M${x-15},${y+13}L${x},${y-17}L${x+15},${y+13}Z" fill="var(--mud)" stroke="var(--ink)" stroke-width="1.5"/>`;
    let g=`<rect x="110" width="650" height="340" fill="var(--land)"/>`;
    for(let i=0;i<(ns?9:14);i++) g+=ns?pk(265+(i%2)*8,45+i*31):pk(250+i*33,268+(i%2)*8);
    g+=[90,150,210].map(y=>arr(ns?`M20,${y}H232`:`M20,${y}H${620-(y-90)*.4}`,'ab',7)).join('')+T2(60,66,'西風',18)+T2(ns?390:470,ns?90:322,ns?'山擋在風的前面':'山和風的方向平行',17);
    g+=(s.k==='1'?arr('M40,335Q88,290 70,235','ar',9)+T2(56,318,'暖流',16):T2(56,318,'沒有暖流',15))+(s.k==='0'?`<path d="M88,60h20v170h-20z" fill="#fff" stroke="var(--cold)" stroke-width="2"/>`:'');
    const px=X(s.x); g+=r>400?cloud(px,136,.8)+drops(px-28,158,56,Math.round(r/160)+1,16):`<circle cx="${px}" cy="130" r="20" fill="#f2b632"/>`; g+=`<circle cx="${px}" cy="205" r="10" fill="var(--hot)"/>`+T2(Math.max(150,Math.min(715,px)),236,'你在這裡',15);
    o.innerHTML=segBtns('w',[['ew','東西走向（歐洲）'],['ns','南北走向（像北美）']],s.w)+segBtns('k',[['1','有暖流'],['0','沒有暖流']],s.k)+sv(760,340,g,'西風、山脈與暖流示意圖','sea')+hbar('年降水量',r/14,'rain','約 '+r+' 毫米')+hbar('一月均溫',(t+20)*3,'cold',t+'℃')
      +`<div class="say">${behind?'<b>翻過山，水氣沒了。</b>溫帶海洋性氣候只剩海邊窄窄一條，北美洲就是這樣。':ns&&s.x>300?'迎風的山坡雨很多，因為水氣被迫上升。':s.x>=1500?'離海很遠還是有雨，因為<b>山沒有擋住西風</b>。但海的調節變弱，冬天比海邊冷。':'靠海：冬天不太冷，全年有雨。'}${s.k==='0'?'<br>沒有暖流，同樣緯度的冬天會冷很多，<b>港口可能結冰</b>。':''}</div><p class="small muted">數字是示意，用來比較大小。</p>`;
    onSeg(o,'w',v=>{s.w=v;go();}); onSeg(o,'k',v=>{s.k=v;go();}); mission(el,seen); }); }};

LABS.schengen3a={t:'開卡車穿過歐洲',d:'載一車橘子，從西班牙開到瑞典。打開或關掉三種合作，看時間和錢差多少。',m(el){
  const R=[['西班牙','出發'],['法國',''],['德國',''],['丹麥','不用歐元'],['瑞典','不用歐元']],on={s:0,e:0,m:0},seen=[0,0,0]; let i=0;
  const d=()=>{ const wait=on.s?0:i*2,tax=on.e?0:i*300,ex=on.m?Math.max(0,i-2):i,fee=ex*100; if(i===4&&!on.s&&!on.e&&!on.m)seen[0]=1; if(i===4&&on.s&&on.e&&on.m){seen[1]=1;if(ex>0)seen[2]=1;}
    let g=`<path d="M40,150H760" stroke="var(--muted)" stroke-width="34"/><path d="M40,150H760" stroke="#fff" stroke-width="3" stroke-dasharray="18 14"/>`;
    R.forEach((c,j)=>{ const x=90+j*155; g+=T2(x,70,c[0],20)+(on.m?T2(x,98,j<3?'歐元':'自己的錢',15):T2(x,98,'自己的錢',15)); if(j) g+=on.s?`<path d="M${x-78},118V182" stroke="var(--land)" stroke-width="4" stroke-dasharray="6 6"/>`:`<path d="M${x-78},108V190" stroke="var(--hot)" stroke-width="8"/>`+T2(x-78,212,'檢查',15); });
    const x=90+i*155; g+=`<rect x="${x-34}" y="126" width="44" height="32" fill="#f28c28" stroke="var(--ink)" stroke-width="2"/><rect x="${x+10}" y="136" width="22" height="22" fill="var(--accent)" stroke="var(--ink)" stroke-width="2"/><circle cx="${x-20}" cy="162" r="7"/><circle cx="${x+20}" cy="162" r="7"/>`;
    const tg=(k,t)=>`<button data-t="${k}" class="${on[k]?'on':''}">${on[k]?'✓ ':''}${t}</button>`;
    el.innerHTML=`<div class="seg">${tg('s','申根：過國界不檢查')}${tg('e','歐盟：免關稅')}${tg('m','歐元：同一種錢')}</div>`+sv(800,230,g,'卡車路線','surface')+`<div class="ctl">${i<4?'<button class="next" data-n>開到下一國</button>':'<button class="ghost" data-r>回到西班牙</button>'}</div>`+hbar('等檢查',wait*12,'hot',wait+' 小時')+hbar('關稅',tax/12,'mud',tax+' 元')+hbar('換錢手續費',fee/4,'rain',fee+' 元')
      +`<div class="say">${i<4?`現在在<b>${R[i][0]}</b>。改一改上面的合作，數字會馬上變。`:on.s&&on.e&&on.m?`橘子又快又便宜送到了！但還是付了 <b>${fee} 元</b>換錢，因為<b>丹麥、瑞典是歐盟，卻不用歐元</b>。`:'到了！橘子等越久越不新鮮，成本也越高。試試看把三種合作都打開。'}</div><ul class="todo"><li>三種合作都關掉，開到瑞典</li><li>三種合作都打開，再開一次</li><li>找出為什麼還是要換錢</li></ul><p class="small muted">金額和時間是模擬的。</p>`;
    clk(el,'data-t',k=>{on[k]^=1;d();}); clk(el,'data-n',()=>{i++;d();}); clk(el,'data-r',()=>{i=0;d();}); mission(el,seen); }; d(); }};

/* ── 第 2 章 ── */
LABS.tax3a={t:'當一天北歐財政部長',d:'調整稅率和福利，再讓老人變多。想辦法讓國家不要欠錢。',m(el){
  const seen=[0,0,0]; rgLab(el,rg('t','稅收占 GDP',10,55,15,'%')+rg('w','福利支出',5,45,12,'%')+rg('o','老年人口',10,35,15,'%'),['做出北歐模式：稅 40% 以上、福利 25% 以上，而且沒有欠錢','老人增加到 30% 以上，看錢夠不夠','老人 30% 以上時，調整到不欠錢'],{t:15,w:12,o:15},(o,s)=>{
    const out=Math.round(s.w*(.6+s.o*.0267)+8),b=s.t-out,life=Math.max(5,Math.min(100,Math.round(s.w*2.4))),mine=100-s.t; if(s.t>=40&&s.w>=25&&b>=0)seen[0]=1; if(s.o>=30&&b<0&&s.w>=20)seen[1]=1; if(s.o>=30&&b>=0&&s.w>=15)seen[2]=1;
    o.innerHTML=hbar('政府收入',s.t*1.6,'land',s.t+'（全國收入當作 100）')+hbar('政府支出',out*1.6,b<0?'hot':'rain',out+(b<0?`，<span class="bad">欠 ${-b}</span>`:`，<span class="ok">剩 ${b}</span>`))+hbar('自己留下的錢',mine,'mud',mine)+hbar('看病上學的保障',life,'cold',life>=60?'幾乎免費':life>=35?'部分補助':'大多自己付')
      +`<div class="say">${b<0?(s.o>=30?'<b>老人變多，醫療和年金的支出跟著變大。</b>只能加稅、減福利，或讓大家晚一點退休。':'支出比收入多，國家會欠錢。'):s.t>=40&&s.w>=25?'這就是<b>北歐模式</b>：繳很多稅，但生病、上學、養老有國家照顧。':s.t<=20&&s.w<20?'比較像臺灣：稅低，自己留的錢多，但很多事要自己付。':'收支平衡。再試試別的組合。'}</div><p class="small muted">數字是簡化模型。</p>`; mission(el,seen); }); }};

LABS.gas3a={t:'讓歐洲過冬',d:'分配天然氣的來源，再遇上一次斷氣。看家裡的暖氣夠不夠。',m(el){
  const seen=[0,0,0]; rgLab(el,rg('p','俄羅斯管線',0,100,80,'',10)+rg('l','別國用船運來',0,60,10,'',10)+rg('g','風力等綠能',0,50,10,'',10),['大量依賴俄羅斯（70 以上），然後斷氣','斷氣時，家裡還是夠暖（80 以上）','平時和斷氣時都夠暖，而且花費在 250 以下'],{p:80,l:10,g:10,c:'0'},(o,s,go)=>{
    const cut=s.c==='1',P=cut?0:s.p,have=P+s.l+s.g,h=Math.min(100,have),cost=s.p*1+s.l*2+s.g*3,back=s.l+s.g; if(cut&&s.p>=70)seen[0]=1; if(cut&&have>=80)seen[1]=1; if(cut&&back>=80&&cost<=250)seen[2]=1;
    let g=`<rect x="0" y="0" width="760" height="230" fill="var(--sea)"/><path d="M250,0H760V230H300L250,150Z" fill="var(--land)"/>`+T2(650,120,'俄羅斯',20)+`<path d="M600,150H430" stroke="${cut?'var(--muted)':'var(--hot)'}" stroke-width="${3+s.p/6}" ${cut?'stroke-dasharray="14 10"':''}/>`+(cut?T2(515,205,'✕ 斷氣',22,'fill="var(--hot)"'):T2(515,200,'管線',16))
      +`<path d="M60,175h90l-16,24h-58z" fill="var(--ink)" opacity="${s.l?1:.2}"/><circle cx="92" cy="166" r="${4+s.l/6}" fill="var(--rain)" opacity="${s.l?1:.2}"/>`+T2(105,222,'天然氣船',15)+`<path d="M300,120V60M300,60L300,28M300,60L327,76M300,60L273,76" stroke="#fff" stroke-width="6" opacity="${s.g?1:.25}"/>`+T2(300,142,'風力',15)
      +`<path d="M360,150L395,118L430,150V190H360Z" fill="${h>=80?'#f2b632':'#8aa3b8'}" stroke="var(--ink)" stroke-width="2.5"/>`+T2(395,178,h>=80?'暖':'冷',20);
    o.innerHTML=segBtns('c',[['0','平時'],['1','戰爭，管線斷氣']],s.c)+sv(760,230,g,'歐洲天然氣來源')+hbar('供應量',have/1.4,h>=80?'land':'hot',`${have}（需要 100，80 以上勉強夠）`)+hbar('花費',cost/3.5,'mud',cost)
      +`<div class="say">${cut?(have>=80?'<b>撐過去了！</b>來源分散，一邊斷了還有別的可以用。':s.p>=70?'<b>太依賴同一個國家</b>，一斷氣就很冷。管線路線固定，臨時很難換賣家。':'還不夠暖。把船運或綠能再加一些。'):'平時管線最便宜，所以大家很容易只靠它。按「斷氣」試試看。'}</div><p class="small muted">供應量和花費是模擬的。</p>`;
    onSeg(o,'c',v=>{s.c=v;go();}); mission(el,seen); }); }};

/* ── 第 3 章 ── */
LABS.slice3a={t:'沿著北緯 40 度走一趟',d:'從太平洋走到大西洋。看高度、氣候和產業怎麼一起改變。',m(el){
  const P=[[0,0],[2,600],[5,60],[9,2700],[13,1400],[26,1700],[33,2300],[39,3700],[42,1600],[50,900],[60,320],[68,180],[76,250],[82,300],[87,900],[91,650],[96,60],[100,0]],seen=[0,0,0,0];
  const Z=[[8,'太平洋岸','西風帶來水氣，但很快被山擋下。加州沿海夏乾冬雨，種葡萄和蔬果。'],[42,'西部高山區','<b>洛磯山脈</b>等高山南北排列。山後面水氣很少，多是沙漠和草原，適合放牧。'],[82,'中部平原區','<b>北美大平原</b>：又平又肥沃，是小麥和玉米的家。沒有山擋冷空氣，冬天會有寒流。'],[95,'東部丘陵區','<b>阿帕拉契山脈</b>：古老、低緩，煤很多，附近是早期的工業區。'],[101,'大西洋岸','平原窄，但港口和大都市多，例如紐約、費城。']];
  const H=x=>{for(let i=1;i<P.length;i++)if(x<=P[i][0]){const [a,b]=P[i-1],[c,d]=P[i];return b+(d-b)*(x-a)/(c-a);}return 0;},X=x=>20+x*7.6,Y=h=>250-h*.05;
  rgLab(el,rg('x','往東走',0,100,0,'%'),['站上 3,500 公尺以上的高峰','走到又低又平的大平原','走到東邊的老山脈','走到大西洋'],{x:0},(o,s)=>{
    const h=Math.round(H(s.x)/10)*10,z=Z.find(a=>s.x<a[0]); if(h>=3500)seen[0]=1; if(s.x>=55&&s.x<82)seen[1]=1; if(s.x>=84&&s.x<95)seen[2]=1; if(s.x===100)seen[3]=1;
    const g=`<path d="M${X(0)},280V250${P.map(p=>`L${X(p[0])},${Y(p[1])}`).join('')}V280Z" fill="var(--mud)" opacity=".8"/>${T2(X(25),272,'西部高山',18)}${T2(X(64),272,'中部平原',18)}${T2(X(89),272,'東部丘陵',18)}<circle cx="${X(s.x)}" cy="${Y(H(s.x))-14}" r="12" fill="var(--hot)"/>${T2(X(Math.max(9,Math.min(90,s.x))),Y(H(s.x))-34,h+' 公尺',18)}${T2(62,308,'西 太平洋',16)}${T2(732,308,'東 大西洋',16)}`;
    o.innerHTML=sv(800,318,g,'北美洲北緯 40 度剖面','sea')+`<div class="say"><b>${z[1]}</b>　${z[2]}</div><p class="small muted">剖面是簡化的，垂直方向放大很多。</p>`; mission(el,seen); }); }};

LABS.belt3a={t:'幫作物找到農業帶',d:'先看作物需要什麼，再選一個最適合的地方。',m(el){
  const C=[['乳牛','怕熱，鮮奶要很快送到大都市',0],['玉米','夏天要溫暖多雨，土要肥',1],['小麥','雨比較少也能長',2],['棉花','需要很長的溫暖季節',3],['放牧牛群','乾燥的草原就可以',4],['葡萄','喜歡夏天乾燥，可以灌溉',5]];
  const R=[['五大湖區',500,100,'酪農帶','涼爽、靠近大都市'],['中部偏東',470,170,'玉米帶','夏天溫暖多雨、土壤肥沃'],['中北部',340,95,'小麥帶','雨量中等偏少'],['南部',500,262,'棉花帶','緯度低，生長季長'],['西部內陸',205,150,'畜牧帶','山後面，乾燥'],['加州沿海',72,190,'地中海型農業','夏乾冬雨']];
  const ok={}; let c=0,m='';
  const d=()=>{ let g=`<path d="M60,50H600L650,90L690,70L650,150L620,220L640,320L600,300L560,275L450,295L400,335L330,280L230,280L110,255L60,170Z" fill="var(--land)" stroke="var(--muted)" stroke-width="2"/>`;
    R.forEach((r,i)=>{ const k=C.findIndex(x=>x[2]===i),y=ok[k]; g+=`<ellipse cx="${r[1]}" cy="${r[2]}" rx="${i===5?46:74}" ry="${i===5?48:31}" fill="${y?'#f2b632':'var(--surface)'}" opacity=".9" stroke="var(--ink)" stroke-width="1.5"/>`+T2(r[1],r[2]+6,y?C[k][0]:r[0],i===5?15:17); });
    const n=Object.keys(ok).length;
    el.innerHTML=segBtns('c',C.map((x,i)=>[i,(ok[i]?'✓ ':'')+x[0]]),c)+`<div class="say"><b>${C[c][0]}</b>：${C[c][1]}。要放在哪裡？</div>`+sv(720,350,g,'美國農業區示意圖','sea')+segBtns('r',R.map((x,i)=>[i,x[0]]),-1)+`<div class="say">${m||'想一想：哪裡的天氣和市場最符合？'}　（${n}／6）</div><ul class="todo"><li>放對 3 種</li><li>6 種全部放對</li></ul>`;
    onSeg(el,'c',v=>{c=+v;m='';d();}); onSeg(el,'r',v=>{ const r=R[v]; if(+v===C[c][2]){ok[c]=1;m=`<span class="ok">對了！</span>${r[0]}：${r[4]}，形成<b>${r[3]}</b>。`;}else m=`<span class="bad">再想想</span>：${r[0]}的條件是「${r[4]}」，和${C[c][0]}需要的不一樣。`; d(); }); mission(el,[n>=3,n===6]); }; d(); }};

/* ── 第 4 章 ── */
LABS.locks3a={t:'讓大船爬過山',d:'你是巴拿馬運河的操作員。每進一個閘室，決定要注水還是放水。',m(el){
  let p=0,m='',bad=0,water=0; const seen=[0,0,0]; const L=[0,1,2,3,3,2,1,0]; /* p：0 大西洋，1～3 上升閘室，4 湖面，5～7 下降閘室，8 太平洋 */
  const lv=k=>k===0||k===8?0:k<4?k:k===4?3:7-k,X=k=>[50,160,250,340,460,590,680,770,880][k],Y=l=>230-l*34;
  const d=()=>{ let g=`<path d="M110,262L200,230L300,170L460,150L620,170L730,230L830,262Z" fill="var(--mud)" opacity=".55"/>`;
    for(let k=0;k<9;k++){ const w=k===0||k===8?100:k===4?150:88,x=X(k)-w/2,l=k===p&&!water&&k!==0&&k!==4&&k!==8?(k<4?k-1:8-k):lv(k); g+=`<rect x="${x}" y="${Y(l)}" width="${w}" height="${262-Y(l)}" fill="var(--rain)" opacity=".7"/>`+(k&&k<8?`<path d="M${x},${Y(Math.max(lv(k),lv(k-1)))-14}V262" stroke="var(--ink)" stroke-width="6"/>`:''); }
    g+=`<path d="M836,${Y(1)-14}V262" stroke="var(--ink)" stroke-width="6"/>`; const l=(p===0||p===4||p===8||water)?lv(p):p<4?p-1:8-p,y=Y(l),x=X(p); g+=`<path d="M${x-34},${y-14}h68l-10,20h-48z" fill="var(--hot)" stroke="var(--ink)" stroke-width="2"/><rect x="${x-18}" y="${y-28}" width="30" height="14" fill="#f2b632" stroke="var(--ink)" stroke-width="1.5"/>`;
    g+=T2(56,290,'大西洋',17)+T2(460,290,'加通湖（約 26 公尺高）',17)+T2(870,290,'太平洋',17);
    const room=p>0&&p<8&&p!==4,ask=room&&!water; if(p>=4)seen[0]=1; if(p===8){seen[1]=1; if(!bad)seen[2]=1;}
    el.innerHTML=sv(930,305,g,'巴拿馬運河水閘剖面','sea')+`<div class="ctl">${ask?'<button class="next" data-w="1">注水（水位升高）</button><button class="next" data-w="0">放水（水位降低）</button>':p<8?`<button class="next" data-n>${p===0?'開進第一個閘室':p===4?'越過湖面，進下一個閘室':'打開閘門，往前開'}</button>`:'<button class="ghost" data-r>再開一次</button>'}</div><div class="say">${m||'船在大西洋。前面的湖比海面高，要怎麼上去？'}</div><ul class="todo"><li>把船升到湖面</li><li>把船降到太平洋</li><li>一次都沒按錯</li></ul><p class="small muted">水閘的數量簡化為上升三級、下降三級。</p>`;
    clk(el,'data-n',()=>{p++;water=0;m=p===4?'到湖面了！運河借用高處的湖，就不用把山整個挖掉。':p===8?'<span class="ok">到太平洋了！</span>不用繞過南美洲，路程少了一大半。':p<4?'船進來了，後面的閘門關上。下一個閘室的水位<b>比較高</b>，現在要？':'船進來了，後面的閘門關上。下一段的水位<b>比較低</b>，現在要？';d();});
    clk(el,'data-w',v=>{ const up=p<4; if((v==='1')===up){water=1;m=up?'<span class="ok">水位升高，船跟著浮上去。</span>兩邊水位一樣高了，可以開門。':'<span class="ok">水位降低，船跟著下降。</span>兩邊水位一樣高了，可以開門。';}else{bad++;m=up?'<span class="bad">不對</span>：放水船會更低，前面的水位卻比較高。':'<span class="bad">不對</span>：注水船會更高，前面的水位卻比較低。';} d(); });
    clk(el,'data-r',()=>{p=0;water=0;bad=0;m='';d();}); mission(el,seen); }; d(); }};

LABS.andes3a={t:'在安地斯山種菜',d:'拉動高度，看氣溫怎麼變，再決定種什麼。',m(el){
  const N=['香蕉','咖啡','小麥','馬鈴薯','放牧駱馬'],B=[1000,2000,3000,4000,4800],ok={}; let last=0,m='';
  rgLab(el,rg('h','高度',0,4800,0,' 公尺',100),N.map(n=>`${n}放在對的高度`),{h:0},(o,s,go)=>{
    if(s.h!==last){last=s.h;m='';} const t=Math.round((27-s.h*.006)*10)/10,z=B.findIndex(b=>s.h<b)<0?4:B.findIndex(b=>s.h<b),Y=h=>290-h*.05,X=h=>90+h*.075;
    let g=`<path d="M90,290L${X(4800)},${Y(4800)}L${X(4800)+50},${Y(5300)}L${X(4800)+130},${Y(4300)}L700,290Z" fill="var(--mud)" opacity=".65"/><path d="M${X(4800)+17},${Y(4970)}L${X(4800)+50},${Y(5300)}L${X(4800)+83},${Y(4900)}Z" fill="#fff"/>`;
    N.forEach((n,i)=>{ const a=i?B[i-1]:0,y=Y((a+B[i])/2); g+=`<path d="M40,${Y(B[i])}H640" stroke="var(--muted)" stroke-dasharray="5 5"/>`+T2(560,y+6,ok[i]?n:'？',17); });
    g+=`<circle cx="${X(s.h)}" cy="${Y(s.h)-12}" r="11" fill="var(--hot)"/>`+T2(X(s.h)-62<60?150:X(s.h)-62,Y(s.h)-14,t+'℃',19);
    o.innerHTML=sv(720,300,g,'安地斯山高度與作物','sea')+hbar('氣溫',t*3.4,t>18?'hot':'cold',t+'℃')+`<p style="margin:10px 0 4px"><b>${s.h} 公尺</b>，這裡最適合？</p>`+segBtns('n',N.map((n,i)=>[i,(ok[i]?'✓ ':'')+n]),-1)+`<div class="say">${m||'每上升 100 公尺，約降 0.6℃。最怕冷的要放在哪裡？'}</div><p class="small muted">高度分界是約略值，山區實際上會重疊。</p>`;
    onSeg(o,'n',v=>{ v=+v; if(v===z){ok[v]=1;m=`<span class="ok">對了！</span>${['又熱又溼，香蕉最喜歡。','溫暖但不太熱，咖啡剛好。','涼爽，可以種小麥。','很涼了，馬鈴薯耐冷。','太冷，作物長不好，改養駱馬、羊駝。'][v]}`;}else m=`<span class="bad">再想想</span>：這裡約 ${t}℃，對${N[v]}來說${v<z?'太冷了，往低處找':v===4?'可以種作物，先把更冷的草地留給牠們':'太熱了，往高處找'}。`; go(); });
    mission(el,N.map((_,i)=>ok[i])); }); }};

LABS.forest3a={t:'大樹是抽水機',d:'一年一年砍樹或種樹，看天上的水氣和雨量怎麼變。',m(el){
  let f=100,y=0,cash=0; const seen=[0,0,0]; let low=0;
  const d=()=>{ const ev=Math.round(f*.5),rain=50+ev; if(f<=40)seen[0]=low=1; if(rain<=70)seen[1]=1; if(low&&f>=70)seen[2]=1;
    let g=`<rect y="215" width="760" height="65" fill="${f>50?'var(--land)':'#d9b36a'}"/><path d="M0,262Q380,235 760,262V280H0Z" fill="var(--rain)" opacity="${.3+f/160}"/>`;
    for(let i=0;i<20;i++) g+=i<f/5?`<g transform="translate(${30+i*37},${212+(i%2)*10})"><rect x="-4" y="-22" width="8" height="24" fill="#7a5230"/><circle cy="-38" r="21" fill="#3f8f4f"/></g>`:`<rect x="${25+i*37}" y="${212+(i%2)*10}" width="10" height="7" fill="#7a5230"/>`;
    for(let i=0;i<Math.round(ev/10);i++) g+=arr(`M${60+i*140},165V112`,'ab',6); g+=[0,1,2].map(i=>i<Math.ceil(rain/36)?cloud(170+i*210,52,.7+rain/160):'').join('')+drops(120,88,520,Math.round(rain/4),18);
    el.innerHTML=sv(760,280,g,'雨林的水循環','sea')+`<div class="ctl"><button class="next" data-c>砍 20%，種黃豆</button><button class="ghost" data-p>種回 10%</button></div>`+hbar('森林',f,'land',f+'%')+hbar('樹送上天的水氣',ev*2,'cold',ev)+hbar('降雨',rain,'rain',rain+'（原來是 100）')+hbar('賣黃豆的收入',cash/3,'mud',cash)
      +`<div class="say">第 ${y} 年。${rain<=70?'<b>雨變少了</b>：樹少 → 蒸發散少 → 雲少 → 雨少。連自己種的黃豆也開始缺水。':f<100?'樹變少，送上天的水氣也變少。看看降雨。':'大樹從根吸水，再從葉子送到空氣中，變成雲，又下成雨。'}${seen[2]?'<br>砍 20% 只要一年，種回來卻要好幾年。現實中要花幾十年以上。':''}</div><ul class="todo"><li>把森林砍到 40% 以下</li><li>看到降雨掉到 70 以下</li><li>再種回 70% 以上，數一數要幾年</li></ul><p class="small muted">數字是簡化模型。</p>`;
    clk(el,'data-c',()=>{ if(f>0){f=Math.max(0,f-20);cash+=Math.round(20*rain/100);y++;d();} }); clk(el,'data-p',()=>{ if(f<100){f=Math.min(100,f+10);y++;d();} }); mission(el,seen); }; d(); }};

/* ── 第 5 章 ── */
LABS.divide3a={t:'把大分水嶺搬走',d:'東南信風從海上吹來。移動山脈，看哪裡有雨、哪裡是沙漠。',m(el){
  const seen=[0,0,0]; rgLab(el,rg('p','大分水嶺的位置',0,100,92,'%（100＝最東邊）'),['看真實的樣子：山在東邊（85 以上）','把山搬到中間，看溼潤的地方變多','把山拿掉，看水氣能走多遠'],{p:92,m:'1'},(o,s,go)=>{
    const M=s.m==='1',X=v=>60+v*6.1; if(M&&s.p>=85)seen[0]=1; if(M&&s.p>=40&&s.p<=60)seen[1]=1; if(!M)seen[2]=1;
    let g=`<rect width="760" height="260" fill="var(--sea)"/>`,wet=0; for(let i=0;i<20;i++){ const v=2.5+i*5,r=M?(v>=s.p-3?100:12):Math.max(12,92-(100-v)*.95); if(r>45)wet++; g+=`<rect x="${X(i*5)}" y="180" width="31" height="60" fill="${r>70?'#3f8f4f':r>45?'#9cc46a':r>25?'#e3cf86':'#e0a75a'}"/>`+(r>45?drops(X(i*5)+8,115,24,Math.round(r/40),16):''); }
    if(M){ const x=X(s.p); g+=`<path d="M${x-42},181L${x},95L${x+34},181Z" fill="var(--mud)" stroke="var(--ink)" stroke-width="2"/>`+cloud(Math.min(705,x+42),84,.85)+arr(`M750,55H${Math.min(715,x+62)}`,'ab',9)+T2(Math.max(150,x-140),150,'背風側：下沉、乾燥',16); } else g+=arr('M750,55H330','ab',9)+cloud(600,95,.9);
    g+=T2(650,34,'東南信風',17)+T2(110,226,'西',18)+T2(645,226,'東',18);
    o.innerHTML=segBtns('m',[['1','有山'],['0','把山拿掉']],s.m)+sv(760,260,g,'澳洲由西到東剖面')+hbar('溼潤的土地',wet*5,'land',wet*5+'%')+`<div class="say">${!M?'沒有山擋，水氣能走得比較遠，但愈往內陸還是愈少。而且中西部還有<b>副熱帶高壓</b>，實際上不會變成雨林。':s.p>=85?'<b>這就是真實的澳洲</b>：山太靠東邊，雨全下在窄窄的沿海。人也大多住在那裡。':s.p<20?'山搬到最西邊，水氣幾乎走完全程才被擋住。':'山往西移，迎風面變寬，溼潤的土地跟著變多。'}</div><p class="small muted">只看信風和山的作用，是簡化模型。</p>`;
    onSeg(o,'m',v=>{s.m=v;go();}); mission(el,seen); }); }};

LABS.fruit3a={t:'讓水果全年不缺貨',d:'你是水果店老闆。選兩個產地，讓奇異果一整年都有貨。',m(el){
  const S={it:['義大利（北半球）',[11,12,1,2,3,4]],jp:['日本（北半球）',[11,12,1,2,3]],nz:['紐西蘭（南半球）',[5,6,7,8,9,10]],cl:['智利（南半球）',[4,5,6,7,8,9]]}; let on=new Set(),cold=1; const seen=[0,0,0];
  const d=()=>{ const L=[...on],cnt=Array.from({length:12},(_,i)=>L.filter(k=>S[k][1].includes(i+1)&&(cold||k==='jp')).length),n=cnt.filter(Boolean).length,both=on.has('it')&&on.has('jp')&&on.size===2; if(both&&cold)seen[0]=1; if(n===12&&on.size===2)seen[1]=1; if(!cold&&on.has('nz'))seen[2]=1;
    const row=(t,f)=>`<tr><th style="white-space:nowrap">${t}</th>${Array.from({length:12},(_,i)=>`<td style="padding:4px;text-align:center;background:${f(i)}">${i+1}</td>`).join('')}</tr>`;
    el.innerHTML=`<div class="seg">${Object.entries(S).map(([k,v])=>`<button data-k="${k}" class="${on.has(k)?'on':''}">${on.has(k)?'✓ ':''}${v[0]}</button>`).join('')}</div>`+segBtns('c',[['1','有冷藏船'],['0','沒有冷藏船']],cold)+`<div style="overflow-x:auto"><table>${L.map(k=>row(S[k][0].slice(0,-5),i=>S[k][1].includes(i+1)?(cold||k==='jp'?'#a8d08d':'#d8b48a'):'transparent')).join('')}${row('店裡',i=>cnt[i]?'#6fb45a':'#f3c1b8')}</table></div>`+hbar('有貨的月分',n/.12,'land',n+' 個月')
      +`<div class="say">${!L.length?'點選產地。最多選兩個。':!cold&&on.has('nz')?'<b>沒有冷藏</b>，水果在船上就壞了。所以紐西蘭以前只能賣奶粉、羊毛這種不容易壞的東西。':n===12?'<b>全年都有貨！</b>一個北半球、一個南半球，<b>季節相反</b>，剛好互補。':both?'兩個都在北半球，產季幾乎一樣，夏天還是沒貨。':'還有月分缺貨。想想看：哪裡的季節和它相反？'}</div><ul class="todo"><li>選兩個北半球的產地，看缺哪幾個月</li><li>只用兩個產地，做到全年有貨</li><li>選紐西蘭，再把冷藏船拿掉</li></ul><p class="small muted">供貨月分是約略值。</p>`;
    clk(el,'data-k',k=>{ if(on.has(k))on.delete(k); else if(on.size<2)on.add(k); else {on.delete([...on][0]);on.add(k);} d(); }); onSeg(el,'c',v=>{cold=+v;d();}); mission(el,seen); }; d(); }};

/* ── 第 6 章 ── */
LABS.polar3a={t:'讓太陽不下山',d:'拉動月分和緯度，看一天有幾小時的白天。',m(el){
  const seen=[0,0,0,0]; rgLab(el,rg('m','月分',1,12,3,' 月')+rg('a','緯度',-90,90,25,'°（負數＝南緯）',5),['找到永晝（24 小時都是白天）','找到永夜（0 小時白天）','6 月時，站到南極圈以內','找到全年白天都是 12 小時的地方：赤道，試 6 月和 12 月'],{m:3,a:25,q:{}},(o,s)=>{
    const D=-23.44*Math.cos(s.m*Math.PI/6),r=Math.PI/180,c=-Math.tan(Math.max(-89.9,Math.min(89.9,s.a))*r)*Math.tan(D*r),eq=Math.abs(D)<.01,h=eq?12:c<=-1?24:c>=1?0:Math.round(Math.acos(c)/r/7.5*10)/10;
    if(h===24)seen[0]=1; if(h===0)seen[1]=1; if(s.m===6&&s.a<=-67)seen[2]=1; if(s.a===0&&(s.m===6||s.m===12)){s.q[s.m]=1;if(s.q[6]&&s.q[12])seen[3]=1;}
    const R=115,ch=v=>{const y=-R*Math.sin(v*r),x=R*Math.cos(v*r);return `x1="${-x}" x2="${x}" y1="${y}" y2="${y}"`;};
    const g=`<g transform="translate(190,155)"><circle r="${R}" fill="#fff3c4"/><path d="M0,${-R}A${R},${R} 0 0 0 0,${R}Z" fill="#33415c"/><g transform="rotate(${D})"><line x1="0" x2="0" y1="${-R-22}" y2="${R+22}" stroke="var(--ink)" stroke-width="3"/><line ${ch(0)} stroke="#8aa3b8" stroke-width="2"/><line ${ch(66.5)} stroke="#4aa3df" stroke-width="2" stroke-dasharray="5 4"/><line ${ch(-66.5)} stroke="#4aa3df" stroke-width="2" stroke-dasharray="5 4"/><line ${ch(s.a)} stroke="var(--hot)" stroke-width="6" stroke-linecap="round"/></g></g>${[75,155,235].map(y=>arr(`M470,${y}H330`,'ar',7)).join('')}<circle cx="520" cy="155" r="40" fill="#f2b632"/>${T2(520,225,'太陽',18)}${T2(190,306,'紅線＝你的緯度，藍虛線＝極圈',16)}`;
    const w=Math.abs(s.a),nm=s.a===0?'赤道':(s.a>0?'北緯 ':'南緯 ')+w+' 度';
    o.innerHTML=sv(600,315,g,'地球晝夜與地軸傾斜','surface')+hbar('白天',h/.24,'mud',h+' 小時')+hbar('黑夜',(24-h)/.24,'cold',Math.round((24-h)*10)/10+' 小時')
      +`<div class="say"><b>${nm}</b>，${s.m} 月下旬：${h===24?'<b>永晝</b>，紅線整條都在亮的那一邊，太陽不下山。':h===0?'<b>永夜</b>，紅線整條都在暗的那一邊，太陽不出來。':s.a===0?'赤道整年白天都約 12 小時。':eq?'太陽直射赤道，各地白天都約 12 小時。':h>12?'白天比黑夜長，是夏季的那一半年。':'白天比黑夜短，是冬季的那一半年。'}${h===24||h===0?`這時另一極正好相反，是${h===24?'永夜':'永晝'}。`:''}</div><p class="small muted">以每月 22 日前後計算，沒有加入大氣折射的影響。</p>`; mission(el,seen); }); }};

LABS.sea3a={t:'兩種冰，融了不一樣',d:'分別融化海上的冰和陸地上的冰，看海面和小島。',m(el){
  const seen=[0,0,0]; rgLab(el,rg('i','融化海冰',0,100,0,'%')+rg('l','融化陸冰',0,100,0,'%'),['只把海冰全部融化，看海面','把陸冰融化一半以上，看海面','找出最先被淹過的島'],{i:0,l:0},(o,s)=>{
    const up=s.l*.02,Y=170-up*38,I=[['馬爾地夫',1.5,430],['吐瓦魯',1.8,550],['吉里巴斯',2,670]]; if(s.i===100&&s.l===0)seen[0]=1; if(s.l>=50)seen[1]=1; if(up>=1.5)seen[2]=1;
    let g=`<path d="M0,280V95L150,95L215,280Z" fill="var(--mud)"/>`+(s.l<100?`<path d="M0,95V${95-70*(1-s.l/100)}Q95,${85-70*(1-s.l/100)} 150,95Z" fill="#fff" stroke="var(--cold)" stroke-width="2"/>`:'')+T2(72,130,'陸冰',18);
    I.forEach(([n,h,x])=>g+=`<path d="M${x-52},280L${x-34},${170-h*38}H${x+34}L${x+52},280Z" fill="${up>=h?'#7f8c9b':'#3f8f4f'}"/>`+T2(x,170-h*38-12,n+(up>=h?' ✕':''),15));
    g+=`<path d="M${215-(280-Y)*.3514},${Y}H760V280H215Z" fill="var(--rain)" opacity=".55"/>`; const k=1-s.i/100; if(k>0) g+=`<path d="M${300-42*k},${Y-10*k}H${300+42*k}L${300+30*k},${Y+62*k}H${300-30*k}Z" fill="#fff" stroke="var(--cold)" stroke-width="2"/>`; g+=T2(300,Y-22,k>0?'海冰':'海冰沒了',16);
    o.innerHTML=sv(760,280,g,'海冰、陸冰與海平面','sea')+hbar('海面上升',up*45,'rain',up.toFixed(2)+' 公尺（模擬）')+`<div class="say">${s.l===0?(s.i===100?'<b>海面幾乎沒變！</b>海冰本來就浮在水裡，融化後的水剛好填滿原來的位置。但是冰變少，海水會吸更多熱，北極熊也沒地方獵食。':'像飲料裡的冰塊。先把海冰全部融掉，看杯子會不會滿出來。'):up>=1.5?`<b>${I.filter(x=>up>=x[1]).map(x=>x[0]).join('、')}</b>的平均高度已經低於海面。陸地上的冰流進海裡，水是<b>多出來的</b>。`:'陸冰融化，水從陸地流進海裡，海面<b>上升</b>。'}</div><p class="small muted">現實中南極和格陵蘭的陸冰更多，但融化很慢。海水變熱膨脹，也會讓海面上升。</p>`; mission(el,seen); }); }};
