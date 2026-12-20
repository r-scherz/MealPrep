/* ===== Shakes: Auswahl pro Tag, lädt nach app.js ===== */
Object.assign(Z0,{
mango:['Mango (TK)','g',60,0.8,14,0.4,750,2.79,'Tiefkühl',{lb:'TK-Mango'}],
bohnen:['Kaffeebohnen','g',10,0,0,0,1000,14.99,'Sonstiges',{}]});
const MIX='Alles 30–45 Sek. auf höchster Stufe mixen und in den Shaker füllen. Zu dick? Einen Schuss Milch oder Wasser dazu.';
const SHAKES=[
{id:'beeren',n:'Beeren-Hafer',t:'fruchtig',i:SHK.beeren,st:['{milch} und {skyr} in den Mixer.','{haferfl}, {chia} und {beeren} (gefroren) dazu.',MIX]},
{id:'banane',n:'Bananen-Hafer',t:'fruchtig',i:SHK.banane,st:['{milch} und {skyr} in den Mixer.','{banane} in Stücken, {haferfl} und {chia} dazu.',MIX]},
{id:'schoko',n:'Schoko-Banane',t:'schoko',i:[['milch',400],['skyr',250],['haferfl',80],['banane',1],['kakao',10],['honig',10]],st:['{milch} und {skyr} in den Mixer.','{banane} in Stücken, {haferfl}, {kakao} und {honig} dazu.',MIX]},
{id:'mango',n:'Mango-Joghurt',t:'fruchtig',i:[['milch',300],['joghurt',200],['skyr',200],['mango',150],['haferfl',60],['honig',10]],st:['{milch}, {joghurt} und {skyr} in den Mixer.','{mango} (gefroren), {haferfl} und {honig} dazu.',MIX]},
{id:'kaffee',n:'Eiskaffee-Protein',t:'kaffee',i:[['bohnen',18],['milch',400],['skyr',250],['haferfl',60],['kakao',5],['honig',10]],st:['Mit {bohnen} einen doppelten Espresso ziehen (ca. 60 ml) und 2 Min. abkühlen lassen.','Espresso, {milch}, {skyr}, {haferfl}, {kakao} und {honig} in den Mixer. Für Eiskaffee-Gefühl 3–4 Eiswürfel dazu.',MIX]},
{id:'apfel',n:'Apfel-Zimt',t:'fruchtig',i:[['milch',400],['topfen',250],['haferfl',80],['apfel',1],['zimt',2],['walnuss',20]],st:['{apfel} entkernen und grob würfeln, Schale bleibt dran.','Mit {milch}, {topfen}, {haferfl}, {zimt} und {walnuss} in den Mixer.',MIX]},
{id:'gruen',n:'Grüner Shake',t:'grün',i:[['milch',300],['skyr',250],['spinat',60],['banane',1],['apfel',1],['haferfl',50],['honig',10]],st:['{apfel} entkernen und würfeln, {banane} in Stücke brechen.','Mit {milch}, {skyr}, {spinat} (gefroren), {haferfl} und {honig} in den Mixer.','Etwas länger mixen (60 Sek.), damit der Spinat ganz fein wird.']},
{id:'leicht',n:'Beeren-Topfen leicht',t:'leicht',i:[['milch',300],['topfen',250],['beeren',150],['honig',10]],st:['{milch}, {topfen}, {beeren} (gefroren) und {honig} in den Mixer.',MIX]},
{id:'schokobeeren',n:'Schoko-Beeren',t:'schoko',i:[['milch',400],['skyr',250],['beeren',150],['haferfl',70],['kakao',10],['honig',10]],st:['{milch} und {skyr} in den Mixer.','{beeren} (gefroren), {haferfl}, {kakao} und {honig} dazu.',MIX]},
{id:'mandel',n:'Mandel-Banane-Zimt',t:'nussig',i:[['milch',400],['skyr',250],['banane',1],['mandeln',20],['haferfl',60],['zimt',1]],st:['{milch} und {skyr} in den Mixer.','{banane} in Stücken, {mandeln}, {haferfl} und {zimt} dazu. Etwas länger mixen, bis die Mandeln fein sind.',MIX]},
{id:'tropic',n:'Mango-Banane',t:'fruchtig',i:[['milch',300],['joghurt',150],['topfen',200],['mango',120],['banane',1],['haferfl',50]],st:['{milch}, {joghurt} und {topfen} in den Mixer.','{mango} (gefroren), {banane} in Stücken und {haferfl} dazu.',MIX]}];
const SHR=id=>SHAKES.find(x=>x.id===id);
const SHDRY=['haferfl','chia','kakao','zimt','walnuss','mandeln'];
const shS=()=>{if(!S.sh||!Array.isArray(S.sh.plan)){const f=SHR(S.fruit)?S.fruit:'beeren';S.sh={n:1,pool:SHAKES.map(x=>x.id),plan:[0,1,2,3,4].map(()=>[f,f])}}const sh=S.sh;sh.lock=sh.lock||{};sh.pool=(sh.pool||[]).filter(SHR);for(let d=0;d<5;d++){sh.plan[d]=sh.plan[d]||[];for(let k=0;k<2;k++)if(!SHR(sh.plan[d][k]))sh.plan[d][k]=sh.pool[0]||'beeren'}return sh};
function shDay(d){if(!S.shake)return[];const sh=shS();return sh.plan[d].slice(0,sh.n)}
const shDayI=d=>{const m={};for(const id of shDay(d))for(const[z,q]of SHR(id).i)m[z]=(m[z]||0)+q;return Object.entries(m)};
const shWeek=()=>{const m={};for(let d=0;d<5;d++)for(const[z,q]of shDayI(d))m[z]=(m[z]||0)+q;return Object.entries(m)};
function shRoll(){const sh=shS(),pool=sh.pool.length?sh.pool:SHAKES.map(x=>x.id);for(let d=0;d<5;d++)for(let k=0;k<2;k++){if(sh.lock[d+'-'+k])continue;let c=pool.filter(id=>id!==(d?sh.plan[d-1][k]:'')&&(k===0||id!==sh.plan[d][0]));if(!c.length)c=pool;sh.plan[d][k]=c[Math.floor(Math.random()*c.length)]}}
function shCell(d,pop){return shDay(d).map((id,k)=>{const s=SHR(id),nu=nut(s.i);return`<button class="cell${pop?' pop':''}" style="--c:var(--ink)" data-a="shopen" data-id="${id}" data-d="${d}" data-k="${k}"><span class="sl"><span>Shake</span><span>${shS().lock[d+'-'+k]?'gesperrt':''}</span></span><span class="nm">${esc(s.n)}</span><span class="mt">${nf(nu.kcal)} kcal · ${nf(nu.p)} g E</span></button>`}).join('')}
function shakev(){let el=$('shk');if(!el){const days=$('days');if(!days)return;days.insertAdjacentHTML('afterend','<div id="shk" style="margin-top:22px"></div>');el=$('shk')}
const sh=shS();let h=`<h3 style="margin-bottom:6px">Shakes</h3><label class="tog"><input type="checkbox" data-c="shake" ${S.shake?'checked':''}> Shakes einplanen (zählen zu Kalorien, Einkaufsliste und Vorrat)</label>`;
if(S.shake){h+=`<div class="row" style="margin:8px 0"><label class="grp"><span class="lab">Pro Tag</span>${sel('shn',[[1,'1 Shake'],[2,'2 Shakes']],sh.n)}</label><button class="btn pri" data-a="shroll">Shakes würfeln</button></div>
<div class="lab" style="margin-top:6px">Beim Würfeln dabei (antippen zum Ab- oder Zuwählen)</div><div class="chips" style="margin:6px 0 12px">${SHAKES.map(s=>`<button class="chip" data-a="shpool" data-id="${s.id}" aria-pressed="${sh.pool.includes(s.id)}">${esc(s.n)} <span class="small">${nf(nut(s.i).kcal)} kcal</span></button>`).join('')}</div>
<table><tbody>${DAYS.map((dn,d)=>{const nu=nut(shDayI(d));return`<tr><td style="width:40px"><b>${dn}</b></td><td>${[...Array(sh.n).keys()].map(k=>`<div class="row" style="gap:6px;margin:2px 0">${sel('shd'+d+k,SHAKES.map(s=>[s.id,s.n]),sh.plan[d][k]).replace('data-c="shd'+d+k+'"','data-c="shd" data-d="'+d+'" data-k="'+k+'"')}<button class="btn" data-a="shopen" data-id="${sh.plan[d][k]}" data-d="${d}" data-k="${k}" style="padding:4px 10px">Rezept</button>${sh.lock[d+'-'+k]?'<span class="small">gesperrt</span>':''}</div>`).join('')}</td><td class="r small">${nf(nu.kcal)} kcal<br>${nf(nu.p)} g E</td></tr>`}).join('')}</tbody></table>`}
el.innerHTML=h}
let SHC=null;
function shSheet(id,d,k){const s=SHR(id);if(!s)return;M=null;const ctx=d!=null&&d!=='';SHC={id,d:ctx?+d:null,k:ctx?+k:0};const nu=nut(s.i),z=Z(),m={};for(const[k,q]of s.i)m[k]=q;
const dry=s.i.filter(([k])=>SHDRY.includes(k));
$('sheet').innerHTML=`<div class="hd"><h2>${esc(s.n)}</h2><button class="btn" data-a="close">Schließen</button></div>
<div class="big"><div><b>${nf(nu.kcal)}</b><span>kcal pro Shake</span></div><div><b>${nf(nu.p)} g</b><span>Eiweiß</span></div><div><b>${nf(nu.kh)} g</b><span>Kohlenhydrate</span></div><div><b>${nf(nu.f)} g</b><span>Fett</span></div></div>
<h3>Zutaten für 1 Shake</h3><table><tbody>${s.i.map(([k,q])=>`<tr><td>${esc(z[k][0])}${(S.home[k]||0)>0?' <span class="ok">· zu Hause</span>':''}</td><td class="r">${amtOnly(k,q)}</td></tr>`).join('')}</tbody></table>
<h3>Zubereitung</h3><ol class="steps">${s.st.map(t=>`<li>${fill(t,m)}</li>`).join('')}</ol>
${dry.length?`<p class="small">Zeit sparen: Am Kochtag ${esc(dry.map(([k])=>short(k)).join(', '))} für alle Tage trocken in Becher abfüllen. Am Vorabend nur noch den Rest dazu, mixen, in den Shaker füllen und kühl stellen.</p>`:''}
${ctx?`<p class="small" style="margin:12px 0 0">${DAYS[SHC.d]}, ${SHC.k?'2.':'1.'} Shake</p><div class="row" style="margin:6px 0 12px"><button class="btn pri" data-a="shre">Neu würfeln</button><button class="btn" data-a="shlock">${shS().lock[SHC.d+'-'+SHC.k]?'Entsperren':'Sperren'}</button><label class="grp" style="flex:1 1 220px"><span class="lab">Oder gezielt tauschen</span>${sel('shsw',SHAKES.map(x=>[x.id,x.n]),s.id)}</label></div>`:`<p class="small" style="margin:12px 0 4px">Einplanen für:</p><div class="chips" style="margin-bottom:10px">${DAYS.map((dn,i)=>`<button class="chip" data-a="shday" data-d="${i}" aria-pressed="${S.shake&&shDay(i).includes(s.id)}">${dn}</button>`).join('')}</div>`}
<div class="row"><button class="btn${ctx?'':' pri'}" data-a="shall" data-id="${s.id}">An allen Tagen nehmen</button></div>`;$('ov').hidden=false}
document.addEventListener('click',e=>{const t=e.target.closest('[data-a]');if(!t||e.target.closest('select,input'))return;const a=t.dataset.a,sh=shS();
if(a==='shopen')shSheet(t.dataset.id,t.dataset.d,t.dataset.k);
else if(a==='shlock'&&SHC&&SHC.d!=null){const key=SHC.d+'-'+SHC.k;if(sh.lock[key])delete sh.lock[key];else sh.lock[key]=true;soft();shSheet(SHC.id,SHC.d,SHC.k)}
else if(a==='shre'&&SHC){delete sh.lock[SHC.d+'-'+SHC.k];const pool=(sh.pool.length?sh.pool:SHAKES.map(x=>x.id)).filter(x=>x!==SHC.id),id=pool.length?pool[Math.floor(Math.random()*pool.length)]:SHC.id;sh.plan[SHC.d][SHC.k]=id;soft();shSheet(id,SHC.d,SHC.k)}
else if(a==='shday'&&SHC){const d=+t.dataset.d;S.shake=true;sh.plan[d][0]=SHC.id;sh.lock[d+'-0']=true;render();shSheet(SHC.id)}
else if(a==='rand'&&S.rf.s==='sh'){const m=shMatch();if(m.length)$('rand').innerHTML='<div class="lab" style="margin-bottom:6px">Zufalls-Shake</div>'+shCard(m[Math.floor(Math.random()*m.length)])}
else if(a==='shroll'){shRoll();soft()}
else if(a==='shpool'){const i=sh.pool.indexOf(t.dataset.id);if(i<0)sh.pool.push(t.dataset.id);else sh.pool.splice(i,1);shakev();save()}
else if(a==='shall'){S.shake=true;for(let d=0;d<5;d++){sh.plan[d][0]=t.dataset.id;sh.lock[d+'-0']=true}closeOv();render()}});
document.addEventListener('change',e=>{const t=e.target,c=t.dataset.c,sh=shS();
if(c==='shn'){sh.n=+t.value;soft()}else if(c==='shsw'&&SHC&&SHC.d!=null){sh.plan[SHC.d][SHC.k]=t.value;sh.lock[SHC.d+'-'+SHC.k]=true;soft();shSheet(t.value,SHC.d,SHC.k)}else if(c==='shd'){sh.plan[+t.dataset.d][+t.dataset.k]=t.value;sh.lock[t.dataset.d+'-'+t.dataset.k]=true;soft()}});
/* Shakes auch im Tab Rezepte: eigener Filter „Shakes“, Karten wie bei den Gerichten */
const shMatch=()=>{const q=(S.rf.q||'').trim().toLowerCase(),z=Z();return SHAKES.filter(x=>!q||x.n.toLowerCase().includes(q)||x.i.some(([k])=>(z[k]||[''])[0].toLowerCase().includes(q)))};
const shCard=x=>{const nu=nut(x.i),on=S.shake?DAYS.filter((_,d)=>shDay(d).includes(x.id)):[];return`<div class="rc" style="--c:var(--ink)" data-a="shopen" data-id="${x.id}" tabindex="0"><div class="hd"><h3>${esc(x.n)}</h3></div><div class="tg">Shake · ${esc(x.t)} · 5 min</div>${on.length?`<div class="small"><span class="ok">Eingeplant:</span> ${esc(on.join(', '))}</div>`:''}<div class="nu">${nf(nu.kcal)} kcal · ${nf(nu.p)} g Eiweiß <span class="small">pro Shake</span></div></div>`};
{const _rctl=rctl,_rlist=rlist;
rctl=function(){_rctl();const c=[...document.querySelectorAll('#rctl [data-a=rf][data-g=s]')].pop();if(c)c.insertAdjacentHTML('afterend',chip('rf','s','sh','Shakes',S.rf.s==='sh'))};
rlist=function(){if(S.rf.s==='sh'){const m=shMatch();$('rlist').innerHTML=m.length?m.map(shCard).join(''):'<p class="small">Kein Shake passt zur Suche.</p>';$('rand').innerHTML='';return}_rlist();if(!S.rf.s&&!S.rf.t&&!S.rf.p&&!S.rf.k&&!S.rf.fav){const m=shMatch();if(m.length)$('rlist').insertAdjacentHTML('beforeend',m.map(shCard).join(''))}}}
/* „Woche würfeln“ würfelt die Shakes mit (vor dem Würfeln der Gerichte, damit der Vorrat stimmt) */
document.addEventListener('click',e=>{const t=e.target.closest('[data-a=roll],[data-a=roll2]');if(t&&S.shake&&!e.target.closest('select,input'))shRoll()},true);
