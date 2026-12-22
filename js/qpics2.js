/* 第 1～4 章題目用的自繪圖。加進 qpics.js 的 QP。 */
/* 一座山的等高線：以山頂為中心，每個方向的線距由 B 決定（線距小＝陡；突然凹進＝河谷；突然凸出＝山脊） */
const MTN=(()=>{ const P=[[0,27],[22,30],[45,54],[66,40],[110,38],[150,47],[172,40],[180,24],[188,40],[212,47],[240,27],[270,25],[330,26],[360,27]],C=[300,190];
  const base=a=>{ for(let i=1;i<P.length;i++) if(a<=P[i][0]){ const [a0,b0]=P[i-1],[a1,b1]=P[i],t=(a-a0)/(a1-a0); return b0+(b1-b0)*(1-Math.cos(t*Math.PI))/2; } };
  const at=(a,k)=>{ const r=base(a)*k,q=a*Math.PI/180; return [C[0]+r*Math.cos(q),C[1]+r*Math.sin(q)]; };
  const lines=()=>[1,2,3,4,5].map(k=>{ let d=''; for(let a=0;a<360;a+=3) d+=(a?'L':'M')+at(a,k).map(v=>v.toFixed(1)); const [x,y]=at(100,k);
    return `<path d="${d}Z" fill="none" stroke="var(--muted)" stroke-width="2"/><rect x="${x-21}" y="${y-10}" width="42" height="20" fill="var(--surface)"/><text x="${x}" y="${y+5}" text-anchor="middle" fill="var(--ink)" style="font-size:14px">${1100-k*100}</text>`; }).join('');
  return {C,at,lines}; })();
Object.assign(QP,(()=>{
  const S=(w,h,g,label)=>`<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}"><rect width="${w}" height="${h}" fill="var(--surface)"/>${g}</svg>`;
  const tx=(x,y,s,z=18,o='')=>`<text x="${x}" y="${y}" text-anchor="middle" fill="var(--ink)" style="font-size:${z}px;font-weight:700" ${o}>${s}</text>`;
  const pt=(x,y,s)=>`<circle cx="${x}" cy="${y}" r="16" fill="var(--ink)"/><text x="${x}" y="${y+6}" text-anchor="middle" fill="var(--surface)" style="font-size:17px;font-weight:700">${s}</text>`;
  const ln=(x1,y1,x2,y2,c='line',w=2,o='')=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="var(--${c})" stroke-width="${w}" ${o}/>`;
  const mk=id=>`<defs><marker id="${id}" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0,0L10,5L0,10z" fill="var(--ink)"/></marker></defs>`;
  const ship=(x,y,s)=>`<path d="M${x-20},${y}H${x+20}L${x+12},${y+13}H${x-12}Z" fill="var(--ink)"/><path d="M${x},${y-2}V${y-22}L${x+13},${y-6}Z" fill="var(--hot)"/>${tx(x,y+34,s)}`;
  const sc=(n,t)=>()=>{ let g=''; for(let i=0;i<=5;i++) g+=ln(40+i*50,30,40+i*50,130); for(let i=0;i<=2;i++) g+=ln(40,30+i*50,290,30+i*50); return S(330,165,g+ln(40,80,40+n*50,80,'ink',7)+ln(40,68,40,92,'ink',3)+ln(40+n*50,68,40+n*50,92,'ink',3)+tx(40,60,'0')+tx(40+n*50+(n>3?-8:12),60,t,16),'比例尺線段'); };
  const pr=d=>()=>S(350,170,ln(30,145,325,145,'muted')+`<path d="${d}" fill="var(--land)" stroke="var(--ink)" stroke-width="3"/>`+tx(30,164,'甲',15)+tx(325,164,'乙',15),'地形剖面圖');
  const route=(a,s)=>{ const p=MTN.at(a,5.7),q=MTN.at(a,.25),l=MTN.at(a,6.1); return `<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" stroke="var(--hot)" stroke-width="5" stroke-dasharray="12 7"/>${pt(l[0],l[1],s)}`; };
  const top=`<path d="M${MTN.C[0]},${MTN.C[1]-11}l11,19h-22z" fill="var(--ink)"/>`;
  return {
    tilt(){ return S(420,300,mk('p1')+'<rect x="20" y="20" width="290" height="260" rx="14" fill="var(--land)" opacity=".5"/><path d="M165,20V280M20,150H310" stroke="var(--line)" stroke-width="20"/><circle cx="165" cy="150" r="32" fill="var(--cold)"/>'+tx(165,205,'噴水池')+'<rect x="125" y="36" width="80" height="44" rx="8" fill="var(--surface)" stroke="var(--ink)"/>'+tx(165,65,'餐廳')+`<path d="M330,150H385" stroke="var(--ink)" stroke-width="6" marker-end="url(#p1)"/>`+tx(402,156,'N',22),'園區地圖，N 指向右邊'); },
    grid(){ let g=''; [10,20,30,40].forEach((v,i)=>g+=ln(60,50+i*60,340,50+i*60,'muted')+tx(36,56+i*60,v+'°',16)); [110,120,130,140].forEach((v,i)=>g+=ln(80+i*80,30,80+i*80,250,'muted')+tx(80+i*80,274,v+'°',16)); return S(370,290,g+pt(240,110,'甲'),'經緯線方格圖'); },
    boat(){ let g=''; [25,24,23,22,21].forEach((v,i)=>g+=ln(70,40+i*55,390,40+i*55,'muted')+tx(38,46+i*55,v+'°N',15)); [118,119,120,121,122].forEach((v,i)=>g+=ln(90+i*70,25,90+i*70,275,'muted')+tx(90+i*70,297,v+'°E',14)); return S(420,310,'<rect x="60" y="20" width="340" height="260" fill="var(--sea)" opacity=".45"/>'+g+ship(300,90,'甲船'),'海圖'); },
    scA:sc(2,'1 公里'), scB:sc(2,'500 公尺'), scC:sc(1,'1 公里'), scD:sc(4,'1 公里'),
    seaz(){ const x=v=>70+v*2; return S(600,250,'<rect width="600" height="250" fill="var(--sea)" opacity=".35"/><path d="M0,0H62Q80,60 66,125T70,250H0Z" fill="var(--land)" stroke="var(--ink)"/>'+tx(32,130,'A 國')+ln(x(12),0,x(12),250,'cold',3,'stroke-dasharray="7 5"')+ln(x(200),0,x(200),250,'hot',3,'stroke-dasharray="7 5"')+tx(x(12)+26,20,'12 浬',14)+tx(x(200)-32,20,'200 浬',14)+ship(x(8)+2,64,'甲')+ship(x(90),110,'乙')+ship(x(180),165,'丙')+ship(x(230),90,'丁'),'A 國外海的四艘船'); },
    cont(){ const L=[[100,40,400],[200,62,345],[300,82,295],[400,102,245],[500,122,200]]; return S(470,250,L.map(([v,a,b])=>`<ellipse cx="${(a+b)/2+15}" cy="120" rx="${(b-a)/2}" ry="${(b-a)*.27}" fill="none" stroke="var(--muted)" stroke-width="2.5"/>`).join('')+L.map(([v,a,b])=>`<rect x="${b-4}" y="93" width="38" height="18" fill="var(--surface)"/>`+tx(b+15,107,v,14)).join('')+ln(30,120,440,120,'hot',4)+tx(16,126,'甲')+tx(454,126,'乙'),'等高線圖，左密右疏'); },
    prA:pr('M30,145C130,130 200,70 250,30C275,28 290,90 325,145Z'), prB:pr('M30,145C65,90 80,28 105,30C155,70 225,130 325,145Z'), prC:pr('M30,145V35C90,45 120,120 178,122C235,120 265,45 325,35V145Z'), prD:pr('M30,145C45,140 50,50 70,48H285C305,50 310,140 325,145Z'),
    hike(){ return S(600,452,MTN.lines()+route(285,'甲')+route(180,'乙')+route(45,'丙')+route(0,'丁')+top,'四條登山路線的等高線圖'); },
    camp3(){ const v=MTN.at(180,5.6),u=MTN.at(180,1.4),p=(a,k,s)=>pt(...MTN.at(a,k),s); return S(600,452,MTN.lines()+`<path d="M${u}L${v}H20" fill="none" stroke="var(--cold)" stroke-width="6"/>`+tx(50,175,'溪流',15)+p(180,3.6,'甲')+p(270,3,'乙')+p(45,3.5,'丙')+p(180,7.2,'丁')+top,'露營地點的等高線圖'); },
    coast4(){ return S(420,640,`<g transform="translate(40,10)"><path d="${TW}" fill="var(--land)" stroke="var(--muted)" stroke-width="2"/>${pt(300,38,'甲')}${pt(82,215,'乙')}${pt(262,300,'丙')}${pt(26,405,'丁')}</g>`,'臺灣海岸的四個地點'); }
  };
})());
