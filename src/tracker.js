var EQ=(()=>{
let s=null,c=null;const K='ecoquest',FL=8192,q=[],d=document,
f=b=>b<1024?Math.round(b)+' o':(b/1024).toFixed(b<10240?2:1).replace('.',',')+' Ko',
pc=(a,b)=>{const v=Math.round((1-a/b)*100);return(v<0?'+':'−')+Math.abs(v)+' %'},
ss=()=>s||[c],
lim=i=>i?Math.max(ss()[i-1].e*2/3,FL):0,
ok=i=>!i||ss()[i].e<=lim(i),
tot=()=>ss().reduce((a,x)=>a+x.e,0),
run=()=>{
 const p=performance,n=p.getEntriesByType('navigation')[0];let t=0,e=0;
 n&&[n,...p.getEntriesByType('resource')].forEach(x=>{t+=x.transferSize||0;e+=x.encodedBodySize||0});
 c=e?{t,e,m:t?'':' · en cache'}:{t:0,e:new Blob([d.documentElement.outerHTML]).size,m:' · estimé'};
 c.p=P;c.n=PN;
 try{s=JSON.parse(sessionStorage.getItem(K)||'[]')}catch(x){}
 if(s){P<2?s=[]:s.length&&s[s.length-1].p==P&&s.pop();s.push(c);try{sessionStorage.setItem(K,JSON.stringify(s))}catch(x){}}
 const i=ss().length-1,w=d.querySelector('.wt'),a=d.getElementById('wn'),b=d.getElementById('wl'),o=i?ss()[i-1].e:c.e,z=p.now(),
 L=v=>(i?'Cette page ':'Page de référence ')+f(v)+(i?' · '+pc(c.e,o):''),
 g=()=>{const v=matchMedia('(prefers-reduced-motion:reduce)').matches?1:Math.min(1,(p.now()-z)/900);a.textContent=L(o+(c.e-o)*(1-(1-v)**3));v<1&&requestAnimationFrame(g)};
 b.textContent='Session '+f(tot())+(i?' · '+(ok(i)?'✓ sous ':'✗ dépasse ')+f(lim(i)):' · seuil 8 Ko')+c.m;
 w.setAttribute('aria-label',L(c.e)+'. '+b.textContent);
 w.querySelector('i').style.transform=`scale(${Math.max(.4,Math.sqrt(c.e/ss()[0].e))})`;
 g();q.forEach(g=>g())};
addEventListener('load',()=>(d.fonts?d.fonts.ready:Promise.resolve()).then(()=>setTimeout(run,80)));
return{s:ss,c:()=>c,f,pc,lim,ok,tot,FL,ns:()=>!s,on:g=>c?g():q.push(g)}})();
