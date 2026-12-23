/* 三下題目用的自繪圖。加進 qpics.js 的 QP。等高線數字是公尺。 */
Object.assign(QP,(()=>{
  const S=(g,l)=>`<svg viewBox="0 0 350 232" role="img" aria-label="${l}"><rect width="350" height="232" fill="var(--surface)"/>${g}</svg>`;
  const ln=d=>`<path d="${d}" fill="none" stroke="var(--mud)" stroke-width="3"/>`;
  const n=(x,y,t)=>`<rect x="${x-20}" y="${y-13}" width="40" height="20" fill="var(--surface)"/><text x="${x}" y="${y+3}" text-anchor="middle" fill="var(--ink)" style="font-size:15px">${t}</text>`;
  const p=(x,y)=>`<circle cx="${x}" cy="${y}" r="9" fill="var(--ink)"/>`;
  /* s=-1：上方是高處，線往上（高處）凹＝山谷；s=1：線往下（低處）凸＝山脊 */
  const v=s=>[0,1,2,3].map(i=>{const y=(s<0?72:28)+i*44; return ln(`M10,${y}C90,${y} 130,${y} 175,${y+s*48}C220,${y} 260,${y} 340,${y}`)+n(40,y,400-i*50);}).join('');
  const bars=a=>()=>{ const x0=48,b=196,h=v=>v*6.6; let g=''; [0,10,20].forEach(q=>g+=`<line x1="${x0}" x2="336" y1="${b-h(q)}" y2="${b-h(q)}" stroke="var(--line)"/><text x="${x0-5}" y="${b-h(q)+5}" text-anchor="end" fill="var(--ink)" style="font-size:13px">${q?q+'千':0}</text>`);
    a.forEach((q,i)=>g+=`<rect x="${x0+8+i*47}" y="${b-h(q)}" width="32" height="${h(q)}" fill="var(--good-land)"/><text x="${x0+24+i*47}" y="${b+20}" text-anchor="middle" fill="var(--ink)" style="font-size:13px">${2010+i*3}</text>`);
    return S(g+'<text x="6" y="20" fill="var(--ink)" style="font-size:13px">公頃</text>','長條圖'); };
  return {
    cwo:()=>S(v(-1)+p(175,96),'等高線往高處凹'), cridge:()=>S(v(1)+p(175,142),'等高線往低處凸'),
    cdong:()=>S([[150,95,250],[105,66,300],[60,36,350]].map(([a,b,t])=>`<ellipse cx="175" cy="116" rx="${a}" ry="${b}" fill="none" stroke="var(--mud)" stroke-width="3"/>`+n(175,116+b,t)).join('')+p(175,112),'一圈一圈，中間最高'),
    cpu:()=>S(ln('M10,30C100,60 240,10 340,40')+n(60,42,30)+ln('M10,205C120,180 220,220 340,190')+n(60,195,20)+p(190,118),'等高線很少'),
    orgup:bars([3.5,5.5,6.5,8.5,11.5,19]), orgflat:bars([4,11,15,17.5,19,19.6]), orgdown:bars([19,15,11,8,6,4]), orgwave:bars([5,14,7,17,9,19])
  }; })());
