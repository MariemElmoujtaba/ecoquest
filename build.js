// Build: inline shared parts into each self-contained page, minify, report sizes.
const fs=require('fs'),zlib=require('zlib'),{minify}=require('html-minifier-terser');
const S=__dirname+'/src/',D=__dirname+'/docs/',eco=require('./src/eco.js');
const B=fs.readFileSync(S+'base.css','utf8'),T=fs.readFileSync(S+'tracker.js','utf8');
const NAMES=['Landing','Discover','EROOM','Quest','Dashboard','Finale'];
const st=n=>`<div class="st"><span>Étape ${n} sur 6</span>${[1,2,3,4,5,6].map(i=>`<i${i<n?' class="d"':i==n?' class="on"':''}></i>`).join('')}</div>`;
const logo=`<a class="logo" href="index.html"><i></i>EcoQuest</a>`;
const mb=`<style>.st{margin-left:auto}.mb{min-height:40px;padding:0 14px;border:var(--b);border-radius:99px;background:none;font:600 14px var(--hf);color:var(--ch)}.ps .lp{animation-play-state:paused!important}@media(prefers-reduced-motion:reduce){.mb{display:none}}</style><button class="mb" id="mb" aria-pressed="false" aria-label="Pause des animations">⏸ Animations</button>`;
const mj=`{const b=document.getElementById('mb'),u=v=>{document.documentElement.classList.toggle('ps',v);b.ariaPressed=v;b.textContent=(v?'▶':'⏸')+' Animations'};let v=!1;try{v=sessionStorage.eqm=='1'}catch(e){}u(v);b.onclick=()=>{u(v=!v);try{sessionStorage.eqm=+v}catch(e){}}}`;
const wt=`<aside class="wt" aria-label="Poids de la page"><i></i><div aria-hidden="true"><b id="wn">Mesure en cours…</b><small id="wl"><noscript>Activez JavaScript pour mesurer.</noscript></small></div></aside>`;
(async()=>{const rows=[];
for(const f of fs.readdirSync(S).filter(f=>f.endsWith('.html')).sort()){
 let h=fs.readFileSync(S+f,'utf8').replace('<meta charset="utf-8">','<meta charset="utf-8"><link rel="icon" href="data:,">')
  .replace('/*@B*/',B).replace('/*@T*/',T).replace('<!--@LOGO-->',logo).replace('<!--@WT-->',wt).replace('<!--@MB-->',mb).replace('/*@MJ*/',mj)
  .replace(/<!--@ST:(\d)-->/g,(m,n)=>st(+n))
  .replace(/<!--@ECO:(\w+):?([\w -]*)-->/g,(m,s,c)=>eco(s,c));
 const out=await minify(h,{collapseWhitespace:true,conservativeCollapse:false,removeComments:true,minifyCSS:{level:2},minifyJS:{mangle:{toplevel:true},compress:{passes:2}},removeAttributeQuotes:true,removeRedundantAttributes:true,collapseBooleanAttributes:true,useShortDoctype:true,decodeEntities:true,removeOptionalTags:true,removeEmptyAttributes:true});
 const name=f.replace(/^\d-/,'');fs.writeFileSync(D+name,out);
 rows.push([name,Buffer.byteLength(out),zlib.gzipSync(out,{level:9}).length,zlib.brotliCompressSync(out).length]);}
const font=fs.statSync(D+'nunito-800.woff2').size;
rows[0][1]+=font;rows[0][2]+=font;rows[0][3]+=font;rows[0][0]+=' (+font '+font+')';
const FL=8192;let prev={};
for(const [n,r,g,b] of rows){const chk=k=>prev[k]==null?'ref':(v=>({v,l:Math.max(prev[k]*2/3,FL)}))(k=='r'?r:k=='g'?g:b);
 const fmt=(k,v)=>{const c=chk(k);return c=='ref'?v+' ref':`${v}/${Math.round(c.l)} ${v<=c.l?'OK':'FAIL'}`};
 console.log(n.padEnd(34),'raw',fmt('r',r).padEnd(18),'gz',fmt('g',g).padEnd(18),'br',fmt('b',b));prev={r,g,b};}
})();
