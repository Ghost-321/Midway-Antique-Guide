// Catalogue, filters and local collection tracking. Previous saved codes are retained.
const allItems=Array.from(document.querySelectorAll('.item-card'));
const q=document.getElementById('q'),hero=document.getElementById('hero'),kind=document.getElementById('kind'),unknown=document.getElementById('include-unknown');
const newHeroes=new Set(['Bex & Bogg','Dawnbreaker']);
const legacyCodes=new Set(['BA','BD','DW','ET','FB','GR','HH','KH','MH','PS','PE','PK','SA','SP','TE','TR','ER','TC','WB','WG','VA']);
const status=c=>c.dataset.achievementStatus||(legacyCodes.has(c.dataset.code)?'legacy':'');
const checks=Array.from(document.querySelectorAll('[data-check]'));
function apply(){
 const h=hero.value, query=q.value.trim().toLowerCase(), k=kind.value;
 let count=0, priorCount=0, unknownCount=0;
 for(const c of allItems){
  const special=c.dataset.pool==='special', unverified=!special&&(c.dataset.pool==='unknown'||newHeroes.has(h));
  const prior=!!h&&c.dataset.heroes.split('|').includes(h);
  const allowed=!h||prior||unverified&&(unknown?.checked??true);
  const type=!k||(k==='Achievement'?['legacy','candidate'].includes(status(c)):k==='New'?c.dataset.pool==='unknown':c.dataset.kind===k);
  const visible=allowed&&type&&(!query||c.textContent.toLowerCase().includes(query));
  c.hidden=!visible;
  if(visible){count++;if(prior&&!unverified)priorCount++;if(unverified)unknownCount++;}
 }
 document.getElementById('result-count').textContent=count+' / '+allItems.length+' entries shown'+(h?' · '+h:'');
 document.getElementById('empty').classList.toggle('show',count===0);
 const note=document.getElementById('pool-note');
 if(note)note.textContent=h?(newHeroes.has(h)?'No historical pool for '+h+'. All displayed recipes are unverified candidates; check the live shop.':priorCount+' prior matches · '+unknownCount+' unverified candidates. Prior matches are not current-game confirmations.'):'Hero pools from build 7010 are historical; new eligibility is unknown.';
}
for(const e of [q,hero,kind,unknown].filter(Boolean))e.addEventListener('input',apply);
document.getElementById('reset').addEventListener('click',()=>{q.value='';hero.value='';kind.value='';if(unknown)unknown.checked=true;apply()});
document.querySelectorAll('[data-pickhero]').forEach(b=>b.addEventListener('click',()=>{hero.value=b.dataset.pickhero;q.value='';kind.value='';if(unknown)unknown.checked=true;apply();document.getElementById('catalog').scrollIntoView({behavior:'smooth'})}));
document.querySelectorAll('a[href^="#item-"]').forEach(a=>a.addEventListener('click',()=>{const target=document.getElementById(a.getAttribute('href').slice(1));if(target?.hidden){q.value='';hero.value='';kind.value='';apply()}}));
const allowedCodes=new Set(checks.map(x=>x.dataset.check));
let saved=[];try{const parsed=JSON.parse(localStorage.getItem('midway-antique-7010')||'[]');if(Array.isArray(parsed))saved=parsed}catch(e){}
const checked=new Set(saved.filter(x=>allowedCodes.has(x)));
function update(){
 const legacy=[...checked].filter(x=>legacyCodes.has(x)).length, candidate=checked.has('AP')?1:0, other=[...checked].filter(x=>!legacyCodes.has(x)&&x!=='AP').length;
 const progress=document.getElementById('progress');progress.value=legacy+candidate;
 document.getElementById('progress-label').textContent=progress.max===22?legacy+' legacy + '+candidate+' reported / 22 provisional'+(other?' · '+other+' other tracked':''):legacy+' / 21 crafted';
 try{localStorage.setItem('midway-antique-7010',JSON.stringify([...checked]))}catch(e){}
}
checks.forEach(x=>{x.checked=checked.has(x.dataset.check);x.addEventListener('change',()=>{if(x.checked)checked.add(x.dataset.check);else checked.delete(x.dataset.check);update()})});
update();apply();
// Parse the existing remote artwork payload as JSON; never execute its code.
(async()=>{try{const r=await fetch('https://raw.githubusercontent.com/MCDAW/miluan-chart/main/index.html',{cache:'force-cache'});if(!r.ok)return;const t=await r.text();const line=t.split('\n').find(x=>x.startsWith('const DATA = '));if(!line)return;const d=JSON.parse(line.slice(line.indexOf('{'),line.lastIndexOf('}')+1));document.querySelectorAll('img[data-asset]').forEach(im=>{const x=d.icons?.[im.dataset.asset];if(typeof x==='string'&&x.startsWith('data:image/webp;base64,')){im.src=x;im.classList.remove('missing')}})}catch(e){/* Local text remains usable. */}})();
