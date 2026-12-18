'use strict';
const $=id=>document.getElementById(id);
const {pages,report,notation}=window.FLTPROOF;
const safe=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const href=d=>d.key==='fermat'?'#p=fermat':'#r='+d.key;
const link=(p,title)=>'<a href="'+href(p)+'">'+safe(title||p.short)+'</a>';
const smallName=n=>n.replace(/^_private\..*?\.0\./,'').replace(/^(FermatGap\.|OAI\.NumberTheory\.(Beal\.|ExtendedRiemannHypothesis\.|Transcendence\.)?)/,'');
const listing=pages.map((p,j)=>((!j||pages[j-1].section!==p.section)?'<h2>'+safe(p.section)+'</h2>':'')+'<a id="toc-'+p.key+'" href="'+href(p)+'"><span>'+String(j+1).padStart(2,'0')+'</span>'+safe(p.short)+'</a>').join('');
$('toc').innerHTML=listing;
let pos=0,num=0,step=0,active,archive,loading,trail=[];
const start='<div class="status"><strong>Complete proof · checked in Lean 4</strong>Every case has a formal proof, including the spectral estimates. We are working to shorten the argument. <a href="#r=exact">What changed</a> · <a href="#r=verify">How to verify it</a></div>';
const explain='<h3>How the proof closes</h3><p>The Lean theorem <code>fermat_of_local</code> separates the last deduction from one estimate on integral tensors. The lemma <code>local_input</code> proves that estimate. Applying the first theorem to the second gives <code>fermat</code>, with no hypothesis left.</p><div class="controls"><button data-pick="1">Follow the five cases</button><button data-pick="2">See the local estimate</button><button data-pick="4">Start at n ≥ 7</button></div><p class="below">Read the <a href="#r=gap">integer argument</a> first, then the <a href="#r=compare">spectral comparison</a>. For the small exponents, go directly to <a href="#r=five">five</a> or <a href="#r=small">three, four and six</a>.</p>';
function source(s,mark){
 const lines=s.code.split('\n').map((line,i)=>{
  const j=s.start+i,lit=mark&&j>=mark[0]&&j<=mark[1];
  const text=safe(line).replace(/\b(theorem|def|instance|example|lemma|public|private|by|where|fun|let|have|exact|apply|obtain|intro|refine|rcases|rw|from|show)\b/g,'<i>$1</i>').replace(/\b(False|True|Prop|FermatLastTheorem|FermatLastTheoremFor|LocalInput)\b/g,'<em>$1</em>');
  return '<span'+(lit?' class="lit"':'')+'><b>'+j+'</b>'+text+'</span>';
 }).join('');
 return '<pre class="source" tabindex="0" aria-label="Lean source">'+lines+'</pre>';
}
function origin(s){
 let f=safe(s.file)+' · '+s.start+(s.end===s.start?'':'–'+s.end);
 if(s.origin==='Mathlib')f='<a href="https://github.com/leanprover-community/mathlib4/blob/'+report.mathlib+'/'+s.file+'#L'+s.start+'-L'+s.end+'">'+f+'</a>';
 return '<div class="srcname">'+f+'</div><div class="badge">'+safe(s.origin)+'</div>';
}
function showCode(j,k=0){
 num=j;step=k;
 let s=active.code[num],r=s.reading,t=r&&r.steps[step];
 $('chooser').selectedIndex=num;
 $('counter').textContent=(j+1)+' of '+active.code.length;
 $('prev').disabled=num===0;$('next').disabled=num===active.code.length-1;
 let guide=pos===0&&j===0?'<div class="controls"><button id="cases">Read the five cases →</button><button id="input">How the hypothesis is proved</button></div>':'';
 if(r){
  const n=r.steps.length;
  guide+='<div class="reading"><span class="eyebrow">Readback · statement</span><p>'+safe(r.text)+'</p><div class="steps"><button aria-label="Previous step" id="earlier" '+(k?'':'disabled')+'>←</button><span>Step '+(k+1)+' of '+n+'</span><button aria-label="Next step" id="later" '+(k<n-1?'':'disabled')+'>→</button></div><div class="linehint">Line'+(t.lines[0]===t.lines[1]?' '+t.lines[0]:'s '+t.lines.join('–'))+'</div><p id="claim">'+safe(t.claim)+'</p></div><details><summary>Notation in the proof</summary><p>'+safe(notation)+'</p></details>';
 }
 $('panel').innerHTML=origin(s)+source(s,t&&t.lines)+'<div class="controls">'+(s.index!==undefined?'<button id="uses">Direct dependencies</button>':'')+'<button id="copy">Copy Lean</button></div>'+guide+
   '<h3 class="eyebrow">In this section</h3><div id="allnames">'+active.code.map((q,i)=>'<button class="edge" data-choice="'+i+'" '+(i===j?'aria-current="true"':'')+'>'+safe(smallName(q.name))+'</button>').join('')+'</div><p class="hint">Line numbers refer to the files in the download, or to the pinned Mathlib source. A passage may use imports and variables declared earlier in the file.</p>';
 if($('cases')){$('cases').onclick=()=>selectCode(1);$('input').onclick=()=>selectCode(2)}
 if(r){
  $('earlier').onclick=()=>showCode(j,k-1);$('later').onclick=()=>showCode(j,k+1);
  const a=$('panel').querySelector('.lit'),b=$('panel').querySelector('.source');
  if(a)b.scrollTop=Math.max(0,a.offsetTop-56);
 }
 $('copy').onclick=async()=>{try{await navigator.clipboard.writeText(s.code);$('copy').textContent='Copied'}catch{const sel=window.getSelection();sel.selectAllChildren($('panel').querySelector('.source'));$('copy').textContent='Select and copy'}};
 if($('uses'))$('uses').onclick=()=>browse(s.index);
 $('allnames').onclick=e=>{let b=e.target.closest('[data-choice]');if(b)selectCode(Number(b.dataset.choice))};
}
function selectCode(i,focus=false){
 showCode(i);$('lean').scrollTop=0;
 if(window.innerWidth<=820)$('lean').scrollIntoView({block:'start'});else if(focus)$('chooser').focus({preventScroll:true});
}
function closeRail(){$('rail').classList.remove('show');$('menu').setAttribute('aria-expanded','false')}
function render(){
 if(location.hash==='#article')return;
 if(location.hash.startsWith('#p=')&&location.hash!=='#p=fermat')return;
 const [key,name]=location.hash.replace(/^#(?:r|p)=/,'').split('/');
 pos=Math.max(0,pages.findIndex(p=>p.key===key));active=pages[pos];
 closeRail();
 let p=active,previous=pages[pos-1],next=pages[pos+1];
 document.title=p.title+' · FLT Short';
 document.querySelectorAll('#toc a').forEach(a=>a.removeAttribute('aria-current'));
 const entry=$('toc-'+p.key);entry.setAttribute('aria-current','page');
 if(entry.offsetTop<$('rail').scrollTop||entry.offsetTop>$('rail').scrollTop+$('rail').clientHeight-30)$('rail').scrollTop=Math.max(0,entry.offsetTop-100);
 const more=p.details.length?'<h3>Detailed argument</h3><p class="below">Expand a section for definitions and calculations. The numbering follows the longer derivation. A quoted estimate has a formal proof in the sources.</p>'+p.details.map(([title,text])=>'<details><summary>'+safe(title)+'</summary>'+text+'</details>').join(''):'';
 $('article').innerHTML='<div class="crumb"><span>'+safe(p.section)+' &nbsp; / &nbsp; '+String(pos+1).padStart(2,'0')+'</span><button id="goCode">View Lean ↓</button></div><h1>'+safe(p.title)+'</h1>'+(p.subtitle?'<div class="subtitle">'+safe(p.subtitle)+'</div>':'')+p.lead+(pos===0?start:'')+'<div class="context"><b>'+safe(p.label)+'</b>'+safe(p.note)+'</div>'+p.body+(!pos?explain:'')+more+
 '<div class="pager">'+(previous?link(previous,'← '+previous.short):'<span></span>')+(next?link(next,next.short+' →'):link(pages[0],'Back to theorem ↑'))+'</div>';
 $('goCode').onclick=()=>{if(window.innerWidth<=820)$('lean').scrollIntoView();else {$('chooser').focus();$('lean').scrollTop=0}};
 $('chooser').innerHTML=p.code.map((a,j)=>'<option value="'+j+'">'+safe(smallName(a.name))+'</option>').join('');
 document.querySelectorAll('[data-pick]').forEach(b=>b.onclick=()=>selectCode(+b.dataset.pick,true));
 const first=0;
 selectDefault(name===undefined?first:Math.max(0,p.code.findIndex(s=>s.name.endsWith('.'+name))));
 function selectDefault(i){showCode(i);$('lean').scrollTop=0}
 window.scrollTo(0,0);
}
$('chooser').onchange=()=>selectCode($('chooser').selectedIndex);
$('prev').onclick=()=>selectCode(num-1);$('next').onclick=()=>selectCode(num+1);
$('widen').onclick=()=>{$('widen').textContent=$('layout').classList.toggle('wide')?'Restore':'Expand'};
$('menu').onclick=()=>{$('menu').setAttribute('aria-expanded',String($('rail').classList.toggle('show')))};
$('rail').onclick=closeRail;
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeRail()});
document.querySelector('main').addEventListener('click',closeRail);
window.addEventListener('hashchange',render);
async function getGraph(){
 if(archive)return archive;
 if(!window.FLTARCHIVE)await new Promise((ok,no)=>{
  const tag=document.createElement('script');tag.src='readback-library.js?v=e2a6771454';tag.onload=ok;tag.onerror=no;document.head.appendChild(tag)
 });
 const packed=atob(window.FLTARCHIVE);
 const bytes=new Uint8Array(packed.length);
 for(let i=0;i<bytes.length;i++)bytes[i]=packed.charCodeAt(i);
 const stream=new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
 archive=await new Response(stream).json();
 window.FLTARCHIVE=null;
 return archive;
}
function edge(i){return '<button class="edge" data-node="'+i+'">'+safe(archive.nodes[i][0])+'</button>'}
function inspect(i,push=true){
 if(push)trail.push(i);
 $('libback').disabled=trail.length<2;
 const [n,j,kind,b,e,grp]=archive.nodes[i], [mod,origin]=archive.mods[j],file=mod.replaceAll('.','/')+'.lean',bundle=archive.files[mod];
 let body='<p class="srcname"><strong>'+safe(n)+'</strong></p><div class="badge">'+safe(bundle?bundle[0]:origin)+' · '+safe(kind)+'</div><div class="srcname">'+safe(file)+(b?' · '+b+'–'+e:'')+'</div>';
 if(bundle&&b)body+=source({code:bundle[1].split('\n').slice(b-1,e).join('\n'),start:b});
 else if(origin==='Mathlib'&&b)body+='<p><a href="https://github.com/leanprover-community/mathlib4/blob/'+report.mathlib+'/'+file+'#L'+b+'-L'+e+'">Read in the pinned Mathlib source ↗</a></p>';
 else body+='<p class="hint">'+(!b?'Lean recorded no separate source range for this declaration.':'This module belongs to the pinned Lean toolchain or an external library.')+'</p>';
 const groups=['In the statement','In the proof or definition','Related inductive types'];
 for(let g=0;g<3;g++){
  const list=grp[g].slice().sort((x,y)=>Number(!!archive.files[archive.mods[archive.nodes[y][1]][0]])-Number(!!archive.files[archive.mods[archive.nodes[x][1]][0]]));
  if(list.length)body+='<h3>'+groups[g]+' · '+list.length+'</h3>'+list.map(edge).join('');
 }
 $('view').innerHTML=body;
 $('results').innerHTML='';$('search').value='';$('library').scrollTop=0;
}
async function browse(j){
 if(!$('library').open)$('library').showModal();
 $('view').innerHTML='<p>Opening the complete dependency graph…</p>';$('results').innerHTML='';$('search').disabled=true;$('libback').disabled=true;
 try{
  loading=loading||getGraph();const a=await loading;
  trail=[];$('search').disabled=false;
  inspect(j===undefined?a.root:a.lookup[j]);$('search').focus();
 }catch(e){loading=null;$('view').innerHTML='<p>Could not open the graph. Use a current browser with gzip support, or <a href="fermat-lean.zip">download the sources</a> and generate the graph locally.</p>';console.error(e)}
}
$('search').oninput=()=>{
 let term=$('search').value.toLowerCase().trim(),found=[];
 if(term)for(let i=0;i<archive.nodes.length&&found.length<35;i++)if(archive.nodes[i][0].toLowerCase().includes(term))found.push(i);
 $('results').innerHTML=term?(found.length?found.map(edge).join(''):'No matching name in the main proof.'):'';
};
$('library').addEventListener('click',e=>{const el=e.target.closest('[data-node]');if(el)inspect(Number(el.dataset.node))});
$('explore').onclick=()=>browse();
$('close').onclick=()=>$('library').close();
$('libback').onclick=()=>{if(trail.length>1){trail.pop();inspect(trail[trail.length-1],false)}};
render();
