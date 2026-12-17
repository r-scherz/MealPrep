/* ===== Heute: Ernährungs-Tagebuch (lädt nach kochplan.js) =====
   Trägt ein, was wirklich gegessen wird: Plan abhaken, Suche, Barcode (Open Food Facts), Schnell-Eintrag.
   Nährwerte pro 100 g bzw. ml, Mikronährstoffe als Richtwerte (Ballaststoffe g, Ca/Mg/Fe/Zn/K/Vit C mg, Vit D/B12 µg). */
const NXK=['bal','ca','mg','fe','zn','k','c','d','b12'];
const NXL={bal:['Ballaststoffe','g',30],ca:['Calcium','mg',1000],mg:['Magnesium','mg',350],fe:['Eisen','mg',11],zn:['Zink','mg',14],k:['Kalium','mg',4000],c:['Vitamin C','mg',110],d:['Vitamin D','µg',20],b12:['Vitamin B12','µg',4]};
const SPX=[35,1000,200,30,3,1500,0,0,0];
const NX={reis:[1.4,10,25,.8,1.1,115,0,0,0],nudeln:[3,20,50,1.3,1.3,220,0,0,0],haferfl:[10,50,140,4.5,4,360,0,0,0],couscous:[5,24,44,1.1,.8,166,0,0,0],linsen:[11,50,90,7,3.5,580,0,0,0],griess:[3.9,17,47,1.2,1,186,0,0,0],mehl:[4,15,20,1,.7,120,0,0,0],milchreis:[1.4,10,25,.8,1.1,115,0,0,0],walnuss:[6.7,98,158,2.9,3.1,441,1,0,0],chia:[34,630,335,7.7,4.6,407,1.6,0,0],honig:[.2,6,2,.4,.2,52,.5,0,0],
kartoffel:[2.1,10,23,.8,.3,420,17,0,0],paprika:[3.6,10,12,.4,.2,210,120,0,0],zwiebel:[1.8,23,10,.2,.2,145,7,0,0],karotten:[3.6,33,12,.3,.2,320,6,0,0],champ:[2,8,12,1.1,.4,390,3,1.9,0],banane:[2,7,30,.4,.2,380,10,0,0],apfel:[2.3,6,5,.2,.1,120,10,0,0],
haehnchen:[0,10,28,.6,.8,350,0,.1,.4],pute:[0,12,27,1,1.6,330,0,.1,.5],rind:[0,10,20,2.2,4.5,300,0,.1,2],gulasch:[0,5,22,2.3,4.5,360,0,.1,2],schinken:[0,10,20,1,2,300,0,.5,.7],lachs:[0,10,28,.4,.4,370,0,11,3],
brokkoli:[3,47,21,.7,.4,300,60,0,0],asiagem:[2.5,30,15,.7,.3,230,20,0,0],spinat:[2.5,120,60,2.7,.6,470,25,0,0],erbsen:[5,25,33,1.5,1,270,20,0,0],beeren:[4,25,18,.8,.3,180,30,0,0],
eier:[0,56,12,1.8,1.3,140,0,2.9,1.1],skyr:[0,150,11,.1,.5,150,0,0,.6],topfen:[0,90,12,.3,.5,130,0,0,.8],milch:[0,120,12,.05,.4,155,1,.1,.4],joghurt:[0,120,12,.1,.5,160,1,.1,.4],sauerrahm:[0,100,10,.1,.3,130,1,.1,.3],kaese:[0,800,30,.3,3.9,100,0,.3,1.5],feta:[0,490,19,.6,2.9,62,0,.4,1.7],tofu:[2,200,60,2.7,1.6,120,0,0,0],
wraps:[3,60,20,1.5,.6,130,0,0,0],brot:[7,25,60,2,1.8,250,0,0,0],passiert:[1.5,12,15,.6,.2,300,10,0,0],kicher:[5,40,25,1.3,1,120,0,0,0],kidney:[6,35,35,1.8,.7,260,0,0,0],mais:[3,4,20,.5,.5,200,3,0,0],thun:[0,15,30,1.2,.7,250,0,3,3],
soja:[.8,20,40,1.5,.4,210,0,0,0],knobl:[2,180,25,1.7,1.2,400,30,0,0],petersilie:[4,140,40,4,1,550,130,0,0],tomark:[4,36,42,3,.6,1000,20,0,0],staerke:[1,2,3,.5,.1,10,0,0,0],kakao:[33,130,500,12,6.8,1500,0,0,0],semmelbr:[4,40,30,1.8,.8,150,0,0,0],gnocchi:[2,15,15,.5,.3,200,5,0,0],
cottage:[0,90,8,.1,.4,100,0,0,.4],mozz:[0,450,20,.4,2.9,75,0,.4,1.5],frischk:[0,90,10,.2,.5,130,0,.3,.3],schwein:[0,6,27,1,2.2,400,0,.5,.6],speck:[0,7,18,.7,2,300,0,.5,.8],gurke:[.6,16,13,.3,.2,150,8,0,0],tomaten:[1.2,10,11,.3,.2,240,20,0,0],zucchini:[1.1,16,18,.4,.3,260,17,0,0],kraut:[2.5,45,12,.5,.2,230,45,0,0],pesto:[2,300,40,1.5,1,200,2,0,0],
gemfasch:[0,10,20,1.6,3.5,300,0,.3,1.5],rindstr:[0,5,22,2.3,4.3,360,0,.1,2],garnelen:[0,70,35,.5,1.3,180,0,.1,1.2],seelachs:[0,15,30,.4,.4,370,0,1,3.5],bohnengr:[3,50,25,.9,.3,230,15,0,0],mango:[1.6,11,10,.2,.1,170,36,0,0],mienud:[3,20,40,1.5,1,150,0,0,0],bulgur:[12,35,160,2.5,2,410,0,0,0],mandeln:[12,270,270,3.7,3.1,730,0,0,0],
spaetzle:[2,25,25,1.2,.8,120,0,.3,.3],kochobers:[0,90,9,.1,.3,120,.5,.2,.3],ingwer:[2,16,43,.6,.3,415,5,0,0],fruehl:[2.6,70,20,1.5,.4,275,19,0,0],weisse:[6,60,40,2,1,300,0,0,0],tomdose:[1.5,30,12,1,.2,200,12,0,0],sauerkraut:[2.9,30,13,1.5,.2,170,15,0,0],zitrone:[.3,6,6,.1,.05,100,40,0,0],senf:[3,60,50,1.5,.8,150,0,0,0],bohnen:[0,0,50,0,0,400,0,0,0]};
for(const id of['pfeffer','paprikap','kreuzk','chili','zimt','basilikum','rosmarin','kuemmel','majoran','oregano'])NX[id]=SPX;
const GPC={eier:55,lachs:125,wraps:60};
function nutX(items,f=1){const z=Z(),o={kcal:0,p:0,kh:0,f:0};for(const k of NXK)o[k]=0;
for(const[id,b]of items){const a=z[id];if(!a)continue;const q=qp(id,b,f),m=a[1]==='Stk'?q:q/100;o.kcal+=a[2]*m;o.p+=a[3]*m;o.kh+=a[4]*m;o.f+=a[5]*m;
const x=NX[id];if(x){const g=a[1]==='Stk'?q*(GPC[id]||X(id).gs||50):q;NXK.forEach((k,i)=>o[k]+=x[i]*g/100)}}return o}
const rnd=o=>{const r={};for(const k in o)r[k]=Math.round(o[k]*10)/10;return r};
const tgt=()=>{const n=need(),kg=S.prof.kg,F=Math.round(Math.max(.8*kg,.27*n.T/9)),KH=Math.max(0,Math.round((n.T-4*n.P-9*F)/4));const o={kcal:n.T,p:n.P,kh:KH,f:F};for(const k of NXK)o[k]=NXL[k][2];return o};
const dkey=t=>t.getFullYear()+'-'+String(t.getMonth()+1).padStart(2,'0')+'-'+String(t.getDate()).padStart(2,'0');
const kdate=k=>new Date(+k.slice(0,4),+k.slice(5,7)-1,+k.slice(8,10));
const WD=['So','Mo','Di','Mi','Do','Fr','Sa'];
let TD=dkey(new Date()),ADD=null,BC=null;
const LG=()=>{S.log=S.log||{};return S.log};
const dayL=k=>LG()[k]||[];
const sumL=l=>{const o={kcal:0,p:0,kh:0,f:0};for(const k of NXK)o[k]=0;for(const e of l)for(const k in o)o[k]+=(e.v&&e.v[k])||0;return o};
const addE=(k,e)=>{const L=LG();(L[k]=L[k]||[]).push(e);save()};
/* Plan-Einträge für einen Wochentag */
function planItems(k){const wd=(kdate(k).getDay()+6)%7;if(wd>4)return[];const o=[];
for(const s of active()){const r=R(S.plan[s][wd]);if(!r)continue;const f=fac(r,s);o.push({src:'p:'+s,n:r.n,a:SL[s]+' · 1 Portion',v:rnd(nutX(r.i,f)),k:'r',id:r.id,q:f})}
if(typeof shDay==='function')shDay(wd).forEach((id,i)=>{const x=SHR(id);o.push({src:'sh:'+i,n:x.n,a:'Shake',v:rnd(nutX(x.i)),k:'sh',id,q:1})});return o}
/* Suche über Rezepte, Shakes, Zutaten, gescannte Produkte, Schnell-Einträge */
function srcAll(){const z=Z(),o=[];for(const r of all())o.push({k:'r',id:r.id,n:r.n,t:'Rezept'});
if(typeof SHAKES!=='undefined')for(const x of SHAKES)o.push({k:'sh',id:x.id,n:x.n,t:'Shake'});
for(const id in z)if(!X(id).sp&&z[id][8]!=='Öl, Saucen & Gewürze'||['oel','honig','soja'].includes(id))o.push({k:'z',id,n:z[id][0],t:'Zutat'});
for(const c in S.bc||{})o.push({k:'bc',id:c,n:S.bc[c].n,t:'Gescannt'});for(const q of S.quick||[])o.push({k:'q',id:q.n,n:q.n,t:'Eigener Eintrag'});return o}
function addForm(it){const z=Z();let unit,def,step;
if(it.k==='r'){const r=R(it.id),sl=r.s.find(v=>S.slots[v])||r.s[0];unit='Portion(en)';def=fac(r,sl);step=.25}else if(it.k==='sh'||it.k==='q'){unit='Stück';def=1;step=.5}
else if(it.k==='bc'){unit='g';def=S.bc[it.id].sv||100;step=10}else{const a=z[it.id];unit=a[1]==='Stk'?X(it.id).pl||'Stk':a[1];def=a[1]==='Stk'?1:100;step=a[1]==='Stk'?.5:10}
ADD={it,unit};M=null;$('sheet').innerHTML=`<div class="hd"><h2>${esc(it.n)}</h2><button class="btn" data-a="close">Abbrechen</button></div><p class="small" style="margin:4px 0 10px">${esc(it.t||'')}${it.k==='r'?' · vorgeschlagen ist deine Portionsgröße aus dem Plan (1 = Grundrezept)':''}${it.k==='bc'?' · Werte pro 100 g laut Open Food Facts':''}</p>
<div class="row"><input type="number" id="tqa" data-c="tqa" inputmode="decimal" min="0" step="${step}" value="${def}" style="width:120px"><span>${esc(unit)}</span><button class="btn pri" data-a="tok">Eintragen</button></div><div id="tprev" style="margin-top:12px"></div>`;tprev();$('ov').hidden=false}
function itemVal(it,q){const z=Z();if(it.k==='r'){const r=R(it.id);return nutX(r.i,q)}if(it.k==='sh'){const x=SHR(it.id);const v=nutX(x.i);for(const k in v)v[k]*=q;return v}
if(it.k==='z'){const a=z[it.id];return nutX([[it.id,a[1]==='Stk'?q:q]],1)}if(it.k==='bc'){const p=S.bc[it.id],v={};for(const k in p.v)v[k]=p.v[k]*q/100;return v}
if(it.k==='q'){const p=(S.quick||[]).find(x=>x.n===it.id),v={};for(const k in p.v)v[k]=p.v[k]*q;return v}return{}}
function tprev(){if(!ADD)return;const q=+$('tqa').value||0,v=itemVal(ADD.it,q);$('tprev').innerHTML=`<div class="big"><div><b>${nf(v.kcal||0)}</b><span>kcal</span></div><div><b>${nf(v.p||0)} g</b><span>Eiweiß</span></div><div><b>${nf(v.kh||0)} g</b><span>KH</span></div><div><b>${nf(v.f||0)} g</b><span>Fett</span></div></div>${v.bal!=null?`<p class="small">Ballaststoffe ${nf(v.bal,1)} g</p>`:''}`}
const amtTxt=(it,q,unit)=>it.k==='r'?nf(q,q%1?2:0)+' Portion'+(q===1?'':'en'):it.k==='z'&&unit!=='g'&&unit!=='ml'?nf(q,q%1?1:0)+' '+unit:nf(q,q%1?1:0)+' '+(unit==='Stück'?'×':unit);
/* Ansicht */
const pbar=(l,v,t,u,cap)=>{const pc=t?v/t*100:0,cl=cap&&pc>112?'over':pc<70?'low':'';return`<div class="tb"><div class="tbh"><span>${l}</span><span class="num"><b>${nf(v,v<10&&v%1?1:0)}</b> / ${nf(t)} ${u}</span></div><div class="bar"><i class="${cl==='over'?'over':''}" style="width:${Math.min(100,pc)}%;${cl==='low'?'opacity:.55':''}"></i></div></div>`};
function heute(){const el=$('heute');if(!el)return;const k=TD,d=kdate(k),l=dayL(k),s=sumL(l),t=tgt(),isT=k===dkey(new Date());
const pl=planItems(k),done=new Set(l.filter(e=>e.src).map(e=>e.src));
let h=`<div class="row" style="justify-content:space-between;align-items:center;margin-bottom:8px"><button class="btn" data-a="tday" data-v="-1" aria-label="Vortag">‹</button><h2 style="margin:0;font-size:26px;text-align:center">${isT?'Heute':WD[d.getDay()]+', '+d.getDate()+'.'+(d.getMonth()+1)+'.'}${isT?`<span class="small" style="display:block;font-weight:400">${WD[d.getDay()]}, ${d.getDate()}.${d.getMonth()+1}.</span>`:''}</h2><button class="btn" data-a="tday" data-v="1" aria-label="Nächster Tag">›</button></div>
${isT?'':'<div class="row" style="justify-content:center;margin-bottom:8px"><button class="btn" data-a="tday" data-v="0">Zu heute</button></div>'}
<div class="kpd"><div class="tbh" style="font-size:15px"><span><b style="font-size:28px">${nf(s.kcal)}</b> / ${nf(t.kcal)} kcal</span><span class="small">${s.kcal<=t.kcal?'noch '+nf(t.kcal-s.kcal):nf(s.kcal-t.kcal)+' drüber'}</span></div><div class="bar" style="height:12px"><i class="${s.kcal>t.kcal*1.08?'over':''}" style="width:${Math.min(100,s.kcal/t.kcal*100)}%"></i></div>
${pbar('Eiweiß',s.p,t.p,'g')}${pbar('Kohlenhydrate',s.kh,t.kh,'g')}${pbar('Fett',s.f,t.f,'g',1)}${pbar('Ballaststoffe',s.bal,t.bal,'g')}
<details class="mik"${S.mikOpen?' open':''} data-t="mik"><summary>Vitamine und Mineralstoffe</summary>${['ca','mg','fe','zn','k','c','d','b12'].map(x=>pbar(NXL[x][0],s[x],t[x],NXL[x][1])).join('')}<p class="small" style="margin:6px 0 0">Richtwerte nach DGE/ÖGE für Männer. Die Werte der Lebensmittel sind Schätzungen. Vitamin D bildet der Körper großteils über Sonnenlicht, übers Essen schafft man selten mehr als ein Viertel.</p></details></div>`;
if(pl.length)h+=`<h3>Aus deinem Plan</h3><div class="tlist">${pl.map(p=>`<button class="trow${done.has(p.src)?' on':''}" data-a="tplan" data-src="${p.src}"><span class="cbx">${done.has(p.src)?'✓':''}</span><span class="tn"><b>${esc(p.n)}</b><span class="small">${esc(p.a)} · ${nf(p.v.kcal)} kcal · ${nf(p.v.p)} g E</span></span></button>`).join('')}</div>${pl.some(p=>!done.has(p.src))?'<div class="row" style="margin:6px 0"><button class="btn" data-a="tplanall">Alles aus dem Plan abhaken</button></div>':''}`;
h+=`<h3>Hinzufügen</h3><div class="row"><input type="search" id="tq" data-c="tq" placeholder="Suchen: Rezept, Shake, Zutat, z. B. Banane" style="flex:1 1 220px" autocomplete="off"><button class="btn pri" data-a="tbc">Barcode</button><button class="btn" data-a="tquick">Schnell-Eintrag</button></div><div id="tres" class="tlist" style="margin-top:6px"></div>`;
const rec=[];const seen=new Set();for(let i=0;i<21&&rec.length<8;i++){const dd=new Date(d);dd.setDate(dd.getDate()-i);for(const e of dayL(dkey(dd)).slice().reverse())if(!e.src&&e.k&&!seen.has(e.k+e.id+e.q)){seen.add(e.k+e.id+e.q);rec.push(e);if(rec.length>=8)break}}
if(rec.length)h+=`<div class="lab" style="margin-top:10px">Zuletzt gegessen (antippen zum Eintragen)</div><div class="chips" style="margin:6px 0">${rec.map((e,i)=>`<button class="chip" data-a="trec" data-i="${i}">${esc(e.n)} <span class="small">${esc(e.a)}</span></button>`).join('')}</div>`;
REC=rec;
h+=`<h3>Gegessen ${l.length?`<span class="small">(${l.length})</span>`:''}</h3>${l.length?`<table><tbody>${l.map((e,i)=>`<tr><td>${esc(e.n)}<br><span class="small">${esc(e.a||'')}</span></td><td class="r small">${nf(e.v.kcal)} kcal<br>${nf(e.v.p)} g E</td><td style="width:48px"><button class="btn" data-a="tdel" data-i="${i}" aria-label="Eintrag löschen" style="padding:4px 10px">×</button></td></tr>`).join('')}</tbody></table>`:'<p class="small">Noch nichts eingetragen.</p>'}`;
/* Woche */
const days=[];for(let i=6;i>=0;i--){const dd=new Date(d);dd.setDate(dd.getDate()-i);const kk=dkey(dd),ll=dayL(kk);days.push([dd,ll.length?sumL(ll):null])}
const wd=days.filter(x=>x[1]),av=wd.length?sumL(wd.map(x=>({v:x[1]}))):null;
h+=`<h3>Letzte 7 Tage</h3><div>${days.map(([dd,v])=>`<div style="display:grid;grid-template-columns:52px minmax(0,1fr) 120px;gap:10px;align-items:center;margin:5px 0"><span class="small">${WD[dd.getDay()]} ${dd.getDate()}.</span><div class="bar" style="height:14px;margin:0;position:relative"><i class="${v&&v.kcal>t.kcal*1.08?'over':''}" style="width:${v?Math.min(100,v.kcal/t.kcal*100):0}%"></i></div><span class="num small" style="text-align:right">${v?nf(v.kcal)+' kcal · '+nf(v.p)+' g E':'–'}</span></div>`).join('')}</div>
${av?`<p class="small">Schnitt an ${wd.length} ${wd.length===1?'Tag':'Tagen'} mit Einträgen: <b>${nf(av.kcal/wd.length)} kcal</b>, ${nf(av.p/wd.length)} g Eiweiß, ${nf(av.kh/wd.length)} g KH, ${nf(av.f/wd.length)} g Fett, ${nf(av.bal/wd.length)} g Ballaststoffe.</p>`:''}`;
el.innerHTML=h}
let REC=[];
function tsearch(){const q=($('tq').value||'').trim().toLowerCase(),el=$('tres');if(!q){el.innerHTML='';return}const w=q.split(/\s+/);
const r=srcAll().filter(x=>w.every(t=>x.n.toLowerCase().includes(t))).sort((a,b)=>(a.n.toLowerCase().startsWith(w[0])?0:1)-(b.n.toLowerCase().startsWith(w[0])?0:1)||a.n.length-b.n.length).slice(0,12);
TRES=r;el.innerHTML=r.length?r.map((x,i)=>`<button class="trow" data-a="tpick" data-i="${i}"><span class="tn"><b>${esc(x.n)}</b><span class="small">${esc(x.t)}</span></span><span class="small">+</span></button>`).join(''):'<p class="small">Nichts gefunden. Probier den Barcode oder einen Schnell-Eintrag.</p>'}
let TRES=[];
/* Barcode */
function bcSheet(){M=null;ADD=null;$('sheet').innerHTML=`<div class="hd"><h2>Barcode</h2><button class="btn" data-a="close">Schließen</button></div>
<video id="bcv" playsinline muted style="width:100%;max-height:300px;background:#000;border-radius:12px;margin-top:8px"></video><p class="small" id="bcm">Kamera startet … Barcode ins Bild halten.</p>
<div class="row"><input type="text" id="bce" inputmode="numeric" placeholder="oder Nummer eintippen" style="flex:1 1 180px"><button class="btn pri" data-a="bcgo">Suchen</button></div><div id="bcr"></div>`;$('ov').hidden=false;bcStart()}
async function bcStart(){const v=$('bcv'),m=$('bcm');try{
if('BarcodeDetector' in window){const det=new BarcodeDetector({formats:['ean_13','ean_8','upc_a','upc_e']}),st=await navigator.mediaDevices.getUserMedia({video:{facingMode:'environment'}});v.srcObject=st;await v.play();BC={stop:()=>st.getTracks().forEach(t=>t.stop())};
const loop=async()=>{if(!BC||$('ov').hidden)return;try{const r=await det.detect(v);if(r.length){bcStop();bcFind(r[0].rawValue);return}}catch(e){}setTimeout(loop,250)};loop()}
else{if(!window.ZXing)await new Promise((ok,no)=>{const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/@zxing/library@0.23.0/umd/index.min.js';s.onload=ok;s.onerror=no;document.head.appendChild(s)});
const rd=new ZXing.BrowserMultiFormatReader();BC={stop:()=>rd.reset()};rd.decodeFromConstraints({video:{facingMode:'environment'}},v,(res)=>{if(res&&BC){bcStop();bcFind(res.getText())}})}}
catch(e){m.textContent='Kamera geht hier nicht (Erlaubnis oder Internet fehlt). Tipp die Nummer unter dem Barcode ein.'}}
function bcStop(){if(BC){try{BC.stop()}catch(e){}BC=null}}
new MutationObserver(()=>{if($('ov').hidden){bcStop();ADD=null}}).observe($('ov'),{attributes:true,attributeFilter:['hidden']});
async function bcFind(code){code=String(code).replace(/\D/g,'');const r=$('bcr'),m=$('bcm');if(!code)return;if(m)m.textContent='Nummer '+code;
if(S.bc&&S.bc[code]){closeOv();addForm({k:'bc',id:code,n:S.bc[code].n,t:'Gescannt'});return}
r.innerHTML='<p class="small">Suche in Open Food Facts …</p>';
try{const j=await fetch('https://world.openfoodfacts.org/api/v2/product/'+code+'.json?fields=product_name,product_name_de,brands,nutriments,serving_quantity').then(x=>x.json());
if(!j||j.status!==1||!j.product)throw 0;const p=j.product,n=p.nutriments||{},g=x=>+n[x+'_100g']||0;
const v={kcal:g('energy-kcal')||g('energy')/4.184,p:g('proteins'),kh:g('carbohydrates'),f:g('fat'),bal:g('fiber'),ca:g('calcium')*1000,mg:g('magnesium')*1000,fe:g('iron')*1000,zn:g('zinc')*1000,k:g('potassium')*1000,c:g('vitamin-c')*1000,d:g('vitamin-d')*1e6,b12:g('vitamin-b12')*1e6};
const nm=((p.product_name_de||p.product_name||'Produkt')+(p.brands?' ('+p.brands.split(',')[0]+')':'')).trim();S.bc=S.bc||{};S.bc[code]={n:nm,v:rnd(v),sv:+p.serving_quantity||100};save();bcStop();closeOv();addForm({k:'bc',id:code,n:nm,t:'Gescannt'})}
catch(e){r.innerHTML=`<p class="small">Produkt ${esc(code)} nicht gefunden oder kein Internet. Trag es als Schnell-Eintrag ein.</p><button class="btn" data-a="tquick">Schnell-Eintrag</button>`}}
function quickSheet(){bcStop();M=null;ADD=null;$('sheet').innerHTML=`<div class="hd"><h2>Schnell-Eintrag</h2><button class="btn" data-a="close">Abbrechen</button></div>
<div class="form"><label>Was<input type="text" id="qn" maxlength="40" placeholder="z. B. Döner"></label><label>Kalorien (kcal)<input type="number" id="qk" inputmode="decimal" min="0"></label><label>Eiweiß g (optional)<input type="number" id="qp" inputmode="decimal" min="0"></label><label>Kohlenhydrate g (optional)<input type="number" id="qc" inputmode="decimal" min="0"></label><label>Fett g (optional)<input type="number" id="qf" inputmode="decimal" min="0"></label></div>
<label class="tog"><input type="checkbox" id="qs" checked> Für später merken (erscheint in der Suche)</label><p class="small" id="qm"></p><div class="row"><button class="btn pri" data-a="qok">Eintragen</button></div>`;$('ov').hidden=false}
/* Einbau in die App */
{const nb=document.querySelector('#tabs [data-v=woche]');if(nb&&!document.querySelector('#tabs [data-v=heute]'))nb.insertAdjacentHTML('beforebegin','<button data-a="tab" data-v="heute" role="tab">Heute</button>');const vw=$('v-woche');if(vw&&!$('v-heute'))vw.insertAdjacentHTML('beforebegin','<section class="band view" id="v-heute" hidden><div id="heute"></div></section>')}
{const st=document.createElement('style');st.textContent='.tb{margin:10px 0 0}.tbh{display:flex;justify-content:space-between;gap:10px;font-size:14px;margin-bottom:3px}.tb .bar{height:8px;margin:0}.mik{margin-top:12px}.mik summary{cursor:pointer;font-weight:600}.tlist{display:grid;gap:6px}.trow{display:flex;gap:10px;align-items:center;text-align:left;width:100%;padding:10px 12px;border-radius:12px;border:1px solid var(--line,#e5e0d8);background:var(--bg);font:inherit;color:inherit;cursor:pointer;min-height:48px}.trow .tn{flex:1;display:flex;flex-direction:column;gap:2px}.trow .cbx{flex:0 0 24px;height:24px;border:2px solid currentColor;border-radius:7px;display:inline-flex;align-items:center;justify-content:center;font-weight:700}.trow.on{background:var(--card,#f3efe8)}.trow.on .tn b{text-decoration:line-through;opacity:.6}';document.head.appendChild(st)}
{const _t=tabs,_r=render,_s=soft;tabs=function(){_t();const v=$('v-heute');if(v)v.hidden=S.tab!=='heute'};render=function(p){_r(p);heute()};soft=function(){_s();heute()}}
document.addEventListener('click',e=>{const t=e.target.closest('[data-a]');if(!t||e.target.closest('select,input,textarea'))return;const a=t.dataset.a;
if(a==='tab'&&t.dataset.v==='heute'){heute();return}
if(a==='tday'){const v=+t.dataset.v;if(!v)TD=dkey(new Date());else{const d=kdate(TD);d.setDate(d.getDate()+v);TD=dkey(d)}heute()}
else if(a==='tplan'){const src=t.dataset.src,L=LG(),l=L[TD]=L[TD]||[],i=l.findIndex(e=>e.src===src);if(i>=0)l.splice(i,1);else{const p=planItems(TD).find(x=>x.src===src);if(p)l.push(p)}save();heute()}
else if(a==='tplanall'){const L=LG(),l=L[TD]=L[TD]||[];for(const p of planItems(TD))if(!l.some(e=>e.src===p.src))l.push(p);save();heute()}
else if(a==='tpick'){const it=TRES[+t.dataset.i];if(it)addForm(it)}
else if(a==='tok'&&ADD){const q=+$('tqa').value||0;if(!(q>0))return;const it=ADD.it;addE(TD,{k:it.k,id:it.id,q,n:it.n,a:amtTxt(it,q,ADD.unit),v:rnd(itemVal(it,q))});closeOv();const s=$('tq');if(s)s.value='';heute()}
else if(a==='trec'){const e=REC[+t.dataset.i];if(e){addE(TD,{k:e.k,id:e.id,q:e.q,n:e.n,a:e.a,v:e.v});heute()}}
else if(a==='tdel'){const l=dayL(TD);l.splice(+t.dataset.i,1);save();heute()}
else if(a==='tbc')bcSheet();
else if(a==='bcgo')bcFind($('bce').value);
else if(a==='tquick')quickSheet();
else if(a==='qok'){const n=$('qn').value.trim(),k=+$('qk').value;if(!n||!(k>0)){$('qm').textContent='Bitte Name und Kalorien eingeben.';return}const v={kcal:k,p:+$('qp').value||0,kh:+$('qc').value||0,f:+$('qf').value||0};
if($('qs').checked){S.quick=(S.quick||[]).filter(x=>x.n!==n);S.quick.push({n,v})}addE(TD,{k:'q',id:n,q:1,n,a:'1 ×',v});closeOv();heute()}});
document.addEventListener('input',e=>{const c=e.target.dataset&&e.target.dataset.c;if(c==='tq')tsearch();else if(c==='tqa')tprev()});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='bce')bcFind(e.target.value)});
document.addEventListener('toggle',e=>{const t=e.target;if(t.dataset&&t.dataset.t==='mik'){S.mikOpen=t.open;save()}},true);
tabs();heute();
