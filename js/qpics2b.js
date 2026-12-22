/* 二下題目用的自繪氣候圖。加進 qpics.js 的 QP。數值是依課本氣候圖的樣子取的約略值。 */
Object.assign(QP,(()=>{
  const cli=(r,t)=>()=>{ const x0=36,b=196,bw=23,y=v=>b-v*.32,z=v=>y(v*10); let g=`<rect width="350" height="232" fill="var(--surface)"/>`;
    [0,200,400].forEach(v=>g+=`<line x1="${x0}" x2="${x0+276}" y1="${y(v)}" y2="${y(v)}" stroke="var(--line)"/><text x="${x0-5}" y="${y(v)+5}" text-anchor="end" fill="var(--ink)" style="font-size:13px">${v/10}</text><text x="${x0+281}" y="${y(v)+5}" fill="var(--ink)" style="font-size:13px">${v}</text>`);
    r.forEach((v,i)=>g+=`<rect x="${x0+i*bw+2}" y="${y(Math.min(v,420))}" width="${bw-4}" height="${b-y(Math.min(v,420))}" fill="var(--rain)"/><text x="${x0+(i+.5)*bw}" y="${b+30}" text-anchor="middle" fill="var(--ink)" style="font-size:13px">${i+1}</text>`);
    g+=`<polyline points="${t.map((v,i)=>`${x0+(i+.5)*bw},${z(v)}`).join(' ')}" fill="none" stroke="var(--hot)" stroke-width="4"/><text x="20" y="30" text-anchor="middle" fill="var(--ink)" style="font-size:13px">℃</text><text x="330" y="30" text-anchor="middle" fill="var(--ink)" style="font-size:13px">mm</text>`;
    return `<svg viewBox="0 0 350 232" role="img" aria-label="氣候圖">${g}</svg>`; };
  return {
    b2med:cli([190,150,110,55,20,2,0,0,8,55,115,180],[11,11,13,16,20,23,26,26,25,21,16,12]),
    b2sav:cli([0,0,0,0,8,120,280,390,300,110,5,0],[24,26,27,28,28,28,27,27,27,28,27,25]),
    b2rain:cli([190,150,220,250,190,130,130,150,180,250,310,260],[27,27,28,28,28,28,28,28,27,27,27,27]),
    b2des:cli([5,4,4,2,1,0,0,0,0,1,3,5],[14,15,18,22,25,28,29,29,27,24,19,15]),
    b2mon:cli([12,5,10,50,215,305,290,270,325,265,115,45],[26,27,28,30,29,28,28,28,28,27,27,26]),
    b2delhi:cli([20,20,15,10,20,70,210,230,110,15,5,8],[14,17,22,29,33,33,31,30,29,26,20,15]),
    b2temp:cli([145,110,70,65,75,80,115,125,125,105,135,150],[-1,-1,2,8,13,17,21,23,19,13,7,1]),
    b2sth:cli([220,220,170,75,25,20,18,10,8,12,45,150],[26,26,26,25,22,20,20,21,23,26,27,27])
  }; })());
