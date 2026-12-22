/* 打散選項：資料檔裡正解常寫在第一個，這裡依題目 id 固定打散，每次打開順序都一樣（錯題本才對得起來）。 */
CH.forEach(c=>{
  const perm=(key,n)=>{
    let h=2166136261;
    for(const ch of String(key)) h=Math.imul(h^ch.codePointAt(0),16777619)>>>0;
    const r=()=>{ h=(Math.imul(h^(h>>>15),2246822507)+0x9e3779b9)>>>0; return ((h^(h>>>13))>>>0)/4294967296; };
    const a=[...Array(n).keys()];
    for(let i=n-1;i>0;i--){ const j=Math.floor(r()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; }
    return a;
  };
  const mv=(arr,p)=>p.map(i=>arr[i]);
  const steps=(s,k)=>s.forEach((x,i)=>{ const p=perm(k+x[0]+i,x[1].length); x[1]=mv(x[1],p); x[2]=p.indexOf(x[2]); });
  c.practice.forEach(q=>{
    q.opts=mv(q.opts,perm(q.id+'o',4));
    const p=perm(q.id+'c',2); q.clue.o=mv(q.clue.o,p); q.clue.a=p.indexOf(q.clue.a);
  });
  c.figs.forEach(f=>f.steps.forEach(s=>{ if(s.o){ const p=perm(f.id+s.q,s.o.length); s.o=mv(s.o,p); s.a=p.indexOf(s.a); } }));
  Object.values(c.read).forEach(r=>r.blocks.forEach(b=>{
    const z=b.quiz,p=perm(b.id+z.q,z.opts.length),h={};
    p.forEach((o,n)=>{ if(z.hints[o]) h[n]=z.hints[o]; });
    z.opts=mv(z.opts,p); z.ans=p.indexOf(z.ans); z.hints=h;
    if(b.chain) steps(b.chain.s,b.id);
  }));
  c.life.forEach((l,i)=>steps(l.steps,'life'+i));
});
