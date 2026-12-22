/* 題目用的自繪圖。題目寫 pic:'名稱'；選項寫 p:'名稱'（t 是交卷後才看得到的文字說明）。 */
const QP=(()=>{
  const S=(w,h,g,label)=>`<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}"><rect width="${w}" height="${h}" fill="var(--surface)"/>${g}</svg>`;
  const tx=(x,y,s,o='')=>`<text x="${x}" y="${y}" text-anchor="middle" fill="var(--ink)" style="font-size:18px;font-weight:700" ${o}>${s}</text>`;
  const pt=(x,y,s)=>`<circle cx="${x}" cy="${y}" r="16" fill="var(--ink)"/><text x="${x}" y="${y+6}" text-anchor="middle" fill="var(--surface)" style="font-size:17px;font-weight:700">${s}</text>`;
  const dt=(x,y,a,b,s)=>`<line x1="${x}" y1="${y}" x2="${a<x?a+14:a>x?a-14:a}" y2="${b>y?y:b+6}" stroke="var(--ink)" stroke-width="1.5"/><circle cx="${x}" cy="${y}" r="7" fill="var(--ink)"/>${tx(a,b,s)}`;
  const mk=(id,c)=>`<defs><marker id="${id}" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0,0L10,5L0,10z" fill="var(--${c})"/></marker></defs>`;
  const ln=(id,c,d,w=7)=>`<path d="${d}" fill="none" stroke="var(--${c})" stroke-width="${w}" marker-end="url(#${id})"/>`;
  const cli=(r,t)=>()=>{ const x0=36,b=196,bw=23,y=v=>b-v*.32; let g='';
    [0,200,400].forEach(v=>g+=`<line x1="${x0}" x2="${x0+276}" y1="${y(v)}" y2="${y(v)}" stroke="var(--line)"/><text x="${x0-5}" y="${y(v)+5}" text-anchor="end" fill="var(--ink)" style="font-size:13px">${v/10}</text><text x="${x0+281}" y="${y(v)+5}" fill="var(--ink)" style="font-size:13px">${v}</text>`);
    r.forEach((v,i)=>g+=`<rect x="${x0+i*bw+2}" y="${y(v)}" width="${bw-4}" height="${b-y(v)}" fill="var(--rain)"/><text x="${x0+(i+.5)*bw}" y="${b+16}" text-anchor="middle" fill="var(--ink)" style="font-size:12px">${i+1}</text>`);
    g+=`<polyline points="${t.map((v,i)=>`${x0+(i+.5)*bw},${y(v*10)}`).join(' ')}" fill="none" stroke="var(--hot)" stroke-width="4"/><text x="20" y="30" text-anchor="middle" fill="var(--ink)" style="font-size:13px">℃</text><text x="330" y="30" text-anchor="middle" fill="var(--ink)" style="font-size:13px">mm</text>`;
    return S(350,220,g,'氣候圖'); };
  const kl=[332,397,321,242,285,302,148,210,424,400,400,312], kt=[16,16,18,21,25,27,29,29,27,24,21,18];
  const rain=(x,y,w,n)=>Array.from({length:n},(_,i)=>`<line x1="${x+i*w/n}" y1="${y+i%3*7}" x2="${x+i*w/n-5}" y2="${y+i%3*7+16}" stroke="var(--rain)" stroke-width="3" stroke-linecap="round"/>`).join('');
  const cl=(x,y,s)=>`<g transform="translate(${x},${y}) scale(${s})" fill="#aebcc8"><circle cx="-28" cy="4" r="18"/><circle cy="-8" r="26"/><circle cx="30" cy="3" r="20"/><rect x="-44" y="4" width="92" height="20" rx="10"/></g>`;
  const land='<rect y="180" width="350" height="40" fill="var(--land)"/>';
  const flow=v=>()=>{ const x0=36,b=190,bw=24,y=q=>b-q*.25; let g='';
    [0,300,600].forEach(q=>g+=`<line x1="${x0}" x2="${x0+288}" y1="${y(q)}" y2="${y(q)}" stroke="var(--line)"/><text x="${x0-4}" y="${y(q)+5}" text-anchor="end" fill="var(--ink)" style="font-size:13px">${q}</text>`);
    v.forEach((q,i)=>g+=`<text x="${x0+(i+.5)*bw}" y="${b+17}" text-anchor="middle" fill="var(--ink)" style="font-size:12px">${i+1}</text>`);
    return S(335,220,g+`<polyline points="${v.map((q,i)=>`${x0+(i+.5)*bw},${y(q)}`).join(' ')}" fill="none" stroke="var(--cold)" stroke-width="4"/><text x="6" y="22" fill="var(--ink)" style="font-size:12px">流量（橫軸：月）</text>`,'河川流量圖'); };
  const X=l=>50+(l-118)*64.7, Y=l=>20+(26-l)*73.5;
  return {
    flA:flow([35,30,40,60,150,430,400,620,430,190,80,45]), flB:flow([150,160,150,140,150,170,140,160,180,175,165,155]), flC:flow([560,520,400,260,150,90,60,50,80,190,360,500]), flD:flow([60,150,380,600,420,200,110,80,70,60,50,50]),
    storm(){ let g=''; for(let l=118;l<=126;l++) g+=`<line x1="${X(l)}" x2="${X(l)}" y1="${Y(26)}" y2="${Y(19)}" stroke="var(--line)"/>${l%2?'':`<text x="${X(l)}" y="${Y(19)+20}" text-anchor="middle" fill="var(--ink)" style="font-size:14px">${l}°E</text>`}`;
      for(let l=19;l<=26;l++) g+=`<line x1="${X(118)}" x2="${X(126)}" y1="${Y(l)}" y2="${Y(l)}" stroke="var(--line)"/><text x="${X(118)-5}" y="${Y(l)+5}" text-anchor="end" fill="var(--ink)" style="font-size:14px">${l}°N</text>`;
      g+=`<path transform="translate(${X(122)-338*.42},${Y(25.3)-17*.42}) scale(.42)" d="${TW}" fill="var(--land)" stroke="var(--ink)" stroke-width="4"/>`;
      const a=[X(124.3),Y(20.6)],b=[X(122.4),Y(22)]; g+=[a,b].map(c=>`<circle cx="${c[0]}" cy="${c[1]}" r="112" fill="none" stroke="var(--hot)" stroke-width="3" stroke-dasharray="9 7"/>`).join('');
      return S(600,570,mk('qs','ink')+g+ln('qs','ink',`M${a}L${b[0]+14},${b[1]+8}`,4)+[a,b].map(c=>`<circle cx="${c[0]}" cy="${c[1]}" r="8" fill="var(--ink)"/>`).join('')+tx(a[0],a[1]+34,'14 日 20 時')+tx(b[0]+6,b[1]-20,'15 日 20 時'),'颱風預報圖'); },
    town(){ const h=(x,y,s)=>`<rect x="${x-42}" y="${y-30}" width="84" height="60" rx="8" fill="var(--land)" stroke="var(--muted)"/>${tx(x,y+7,s+'棟')}`;
      return S(520,340,mk('qt','ink')+'<path d="M20,170H400M210,20V320" stroke="var(--line)" stroke-width="26"/><circle cx="210" cy="170" r="42" fill="var(--hot)"/><text x="210" y="177" text-anchor="middle" fill="var(--surface)" style="font-size:18px;font-weight:700">烤肉</text>'+h(75,65,'甲')+h(345,65,'乙')+h(75,275,'丙')+h(345,275,'丁')+ln('qt','ink','M465,120V200',5)+tx(465,232,'北')+tx(465,108,'南'),'社區平面圖，圖的下方是北'); },
    camp(){ const r=(d,w)=>`<path d="${d}" fill="none" stroke="var(--cold)" stroke-width="${w}" stroke-linecap="round"/>`;
      return S(600,460,mk('qm','ink')+'<rect width="70" height="460" fill="var(--sea)"/>'+tx(34,60,'海')+tx(560,250,'山區')+r('M70,210H250',13)+r('M250,210Q340,190 390,120T560,40',8)+r('M250,210Q340,235 420,290T570,330',8)+r('M70,415Q300,425 500,410',8)
        +'<path d="M80,330Q260,345 400,360T595,385" fill="none" stroke="var(--ink)" stroke-width="3" stroke-dasharray="4 8"/>'+tx(175,322,'分水嶺')+cl(425,62,1.15)+rain(385,95,80,9)+pt(560,40,'丁')+pt(325,184,'甲')+pt(400,277,'乙')+pt(300,420,'丙')+pt(150,210,'戊')+ln('qm','ink','M225,180H185',4),'河川與營地示意圖'); },
    prof(){ const x=d=>60+d*2.6,y=h=>240-h*.065; let g=''; [0,1000,2000,3000].forEach(h=>g+=`<line x1="60" x2="540" y1="${y(h)}" y2="${y(h)}" stroke="var(--line)"/><text x="54" y="${y(h)+5}" text-anchor="end" fill="var(--ink)" style="font-size:14px">${h}</text>`);
      [0,50,100,150].forEach(d=>g+=`<text x="${x(d)}" y="262" text-anchor="middle" fill="var(--ink)" style="font-size:14px">${d}</text>`);
      return S(570,290,g+`<path d="M${x(0)},${y(0)}Q${x(38)},${y(500)} ${x(55)},${y(3000)}" fill="none" stroke="var(--hot)" stroke-width="5"/><path d="M${x(0)},${y(0)}Q${x(130)},${y(200)} ${x(175)},${y(3000)}" fill="none" stroke="var(--cold)" stroke-width="5"/>`+tx(x(55)+22,y(2700),'甲')+tx(x(175)-34,y(2700),'乙')+'<text x="60" y="20" text-anchor="middle" fill="var(--ink)" style="font-size:14px">高度（公尺）</text><text x="300" y="284" text-anchor="middle" fill="var(--ink)" style="font-size:14px">到河口的距離（公里）</text>','河川縱剖面圖'); },
    cliA:cli(kl,kt), cliB:cli([18,28,38,79,174,369,355,392,178,28,18,14],[18,19,21,25,27,29,29,29,28,26,23,19]),
    cliC:cli([18,25,21,37,158,374,402,461,331,117,54,26],[21,21,23,25,27,28,28,28,27,26,24,22]), cliD:cli(kl,kt.map(v=>45-v)),
    iso(){ const e=[[205,150,45,38,980],[185,150,85,68,984],[165,150,125,98,988],[145,150,165,128,992]];
      return S(460,300,e.slice().reverse().map(([x,y,a,b,v])=>`<ellipse cx="${x+80}" cy="${y}" rx="${a}" ry="${b}" fill="none" stroke="var(--cold)" stroke-width="3"/>`).join('')
        +e.map(([x,y,a,b,v])=>`<rect x="${x+58}" y="${y+b-10}" width="44" height="20" fill="var(--surface)"/><text x="${x+80}" y="${y+b+5}" text-anchor="middle" fill="var(--ink)" style="font-size:14px">${v}</text>`).join('')
        +tx(285,157,'L')+dt(343,150,418,156,'甲')+dt(268,66,268,18,'乙')+dt(92,150,30,156,'丙')+'<text x="452" y="292" text-anchor="end" fill="var(--ink)" style="font-size:13px">單位：百帕</text>','等壓線圖'); },
    cross(){ return S(600,280,mk('qc','cold')+'<rect width="600" height="280" fill="var(--sea)" opacity=".35"/><path d="M0,235H130L300,70L450,235H600V280H0z" fill="var(--land)"/>'
        +ln('qc','cold','M585,215H470L370,118')+tx(520,195,'潮溼空氣')+pt(90,215,'甲')+pt(300,50,'乙')+pt(405,165,'丙')+tx(28,268,'西')+tx(572,268,'東'),'地形剖面圖'); },
    ride(){ const f=(y)=>ln('qr','cold',`M70,${y}H165`,6); return S(420,300,mk('qr','cold')+mk('qi','ink')+'<path d="M170,300L200,40H250L280,300z" fill="var(--line)"/>'+f(110)+f(170)+f(230)+tx(105,85,'風')
        +'<circle cx="225" cy="215" r="15" fill="var(--hot)"/><path d="M225,205v45" stroke="var(--hot)" stroke-width="12"/><path d="M235,210q22,-12 34,2q12,10 24,0" fill="none" stroke="var(--hot)" stroke-width="6"/>'+tx(330,205,'圍巾飄向右邊')
        +ln('qi','ink','M225,175V85')+tx(225,30,'前進方向：東'),'騎車時的風'); },
    sites(){ const p=[[250,62,'甲'],[88,368,'乙'],[172,388,'丙'],[92,505,'丁']], n=[[70,58,'甲　臺北（平地）'],[405,372,'乙　嘉義（平地）'],[405,402,'丙　玉山（高山）'],[405,508,'丁　高雄（平地）']];
      return S(560,640,`<path d="${TW}" fill="var(--land)" stroke="var(--muted)" stroke-width="2"/><line x1="0" x2="560" y1="378" y2="378" stroke="var(--muted)" stroke-dasharray="8 6"/>`+p.map(a=>pt(...a)).join('')
        +`<g transform="translate(360,60)">${n.map((a,i)=>`<text y="${i*30}" fill="var(--ink)" style="font-size:19px">${a[2]}</text>`).join('')}</g><text x="552" y="368" text-anchor="end" fill="var(--ink)" style="font-size:16px">北回歸線</text>`,'臺灣地點圖'); },
    rTopo(){ return S(350,220,mk('q1','cold')+land+'<path d="M110,180L215,60L300,180z" fill="var(--land)" stroke="var(--muted)"/>'+ln('q1','cold','M20,165H100L165,90')+cl(140,45,.8)+rain(110,72,60,7),'空氣碰到山'); },
    rConv(){ return S(350,220,mk('q2','hot')+land+'<circle cx="45" cy="42" r="20" fill="#e8a020"/>'+ln('q2','hot','M150,170V95')+ln('q2','hot','M200,170V95')+cl(175,50,1)+rain(140,82,70,8),'地面曬熱'); },
    rFront(){ return S(350,220,mk('q3','hot')+mk('q4','cold')+land+'<line x1="80" y1="180" x2="300" y2="60" stroke="var(--ink)" stroke-width="3" stroke-dasharray="9 6"/>'+ln('q3','hot','M20,150L100,130L200,72')+ln('q4','cold','M335,150H235')+cl(180,38,.8)+cl(245,38,.8)+rain(150,64,130,14)+tx(62,125,'暖')+tx(285,135,'冷'),'冷暖空氣相遇'); },
    rTyph(){ return S(350,220,'<rect width="350" height="220" fill="var(--sea)" opacity=".5"/><g fill="none" stroke="var(--ink)" stroke-width="9" stroke-linecap="round"><path d="M175,85a26,26 0 1 1 -24,34"/><path d="M190,60q55,20 50,65"/><path d="M160,162q-55,-20 -50,-65"/><path d="M225,40q60,35 45,100"/><path d="M125,182q-60,-35 -45,-100"/></g>'+tx(300,205,'颱風'),'漩渦狀雲系'); }
  };
})();
const optHTML=o=>o.p?QP[o.p]():o.t;
