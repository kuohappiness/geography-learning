// 檢查資料：node tools/check.js
const fs=require('fs'),vm=require('vm'),p=require('path').join(__dirname,'..');const w={};w.window=w;vm.createContext(w);
vm.runInContext('window.CH=[];window.G={};window.TCAT={};window.T=w=>{(window.USED=window.USED||[]).push(w);return w}',w);
for(const n of fs.readdirSync(p+"/data").filter(f=>f.endsWith(".js")))vm.runInContext(fs.readFileSync(p+'/data/'+n,'utf8'),w);
let e=0;const bad=m=>{e++;console.log('✘',m)};const ids=new Set(),tags={},cards=new Set(),subs=new Set(),figs=new Map();
w.CH.forEach(c=>{Object.assign(tags,c.tags);c.cards.forEach(k=>cards.add(k.id));c.map.forEach(s=>s.subs.forEach(x=>subs.add(x[0])));c.figs.forEach(f=>figs.set(f.id,f))});
new Set(w.USED).forEach(t=>w.G[t]||bad('名詞沒有定義 '+t));Object.entries(w.G).forEach(([k,g])=>subs.has(g.at)||bad('名詞位置 '+k));
Object.entries(tags).forEach(([k,t])=>{subs.has(t[1])||bad('tag 位置 '+k);cards.has(t[2])||bad('tag 卡 '+k)});
const chain=(c,n,id)=>{const l=w.STEPTXT[id]||[];l.length===c.s.length||bad('觀念拆解的句子數（data/steps.js） '+id);l.forEach(x=>/^[^*]*\*[^*]+\*[^*]*$/.test(x)||bad('觀念拆解的句子要有一個 *答案* '+id));return c.s.forEach(s=>s.length===4&&s[1][s[2]]!=null||bad('因果鏈 '+n))};
w.CH.forEach(c=>{const pos={};c.practice.forEach(q=>{ids.has(q.id)&&bad('重複 '+q.id);ids.add(q.id);const r=q.opts.filter(o=>o.ok);r.length===1||bad('正解數 '+q.id);q.opts.length===4||bad('選項數 '+q.id);tags[q.tag]||bad('tag '+q.id);cards.has(q.rule)||bad('rule '+q.id);subs.has(q.ans)||bad('ans '+q.id);q.stem.includes(q.dir)||bad('dir '+q.id);q.fig&&!figs.has(q.fig)&&bad('fig '+q.id);pos['ABCD'[q.opts.findIndex(o=>o.ok)]]=(pos['ABCD'[q.opts.findIndex(o=>o.ok)]]||0)+1});
c.figs.forEach(f=>{fs.existsSync(p+'/img/'+f.src+'.jpg')||bad('圖檔 '+f.src);tags[f.tag]||bad('fig tag '+f.id);f.steps.forEach((s,i)=>{if(s.at)s.at.forEach(a=>(a[0]>=f.crop[0]-4&&a[1]>=f.crop[1]-6&&a[2]<=f.crop[2]+4&&a[3]<=f.crop[3]+4&&a[0]<a[2]&&a[1]<a[3])||bad('熱區超出 '+f.id+' '+(i+1)));else s.o[s.a]!=null||bad('選項 '+f.id)})});
Object.values(c.read).forEach(r=>r.blocks.forEach(b=>{subs.has(b.id)||bad('block '+b.id);(b.figs||[]).forEach(f=>figs.has(f)||bad('block fig '+f));tags[b.quiz.tag]||bad('quiz tag '+b.id);b.quiz.opts[b.quiz.ans]||bad('quiz '+b.id);b.chain&&chain(b.chain,b.id,b.id)}));
c.life.forEach((l,i)=>chain({s:l.steps},l.t,`life${c.no}-${i}`));c.sorters.forEach(s=>{tags[s.tag]||bad('sorter tag '+s.id);s.items.forEach(i=>s.buckets[i.a]||bad('sorter '+s.id))});c.cards.forEach(k=>k.quick.forEach(q=>q[1][q[2]]||bad('quick '+k.id)));
console.log(`${c.vol||"1a"} ${c.label||c.no}: 圖 ${c.figs.length}、讀圖步驟 ${c.figs.reduce((a,f)=>a+f.steps.length,0)}、實驗 ${c.labs.length}、情境題 ${c.practice.length} ${JSON.stringify(pos)}、比較卡 ${c.cards.length}、生活 ${c.life.length}`)});
console.log(e?e+' 個問題':'✔ 資料檢查通過');process.exit(e?1:0);
