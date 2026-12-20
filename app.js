const SL={fr:'Frühstück',mi:'Mittag',ab:'Abend',sn:'Snack'},SH={fr:.25,mi:.35,ab:.3,sn:.1},DAYS=['Mo','Di','Mi','Do','Fr'];
const KU=['österreichisch','italienisch','asiatisch','mexikanisch','orientalisch','mediterran','international'];
const AIS=['Obst & Gemüse','Kühlregal','Fleisch & Fisch','Tiefkühl','Trockenwaren','Konserven','Brot','Öl, Saucen & Gewürze','Sonstiges'];
const PC={fleisch:'var(--redi)',fisch:'var(--blu)',veggie:'var(--grn)'};
const VER=3;
const blankPlan=()=>({fr:[null,null,null,null,null],mi:[null,null,null,null,null],ab:[null,null,null,null,null],sn:[null,null,null,null,null]});
let S={ver:VER,tab:'woche',prof:{sex:'m',age:30,cm:180,kg:75,act:1.55,goal:300,pkg:2},shake:true,shakeShop:true,fruit:'beeren',slots:{fr:false,mi:true,ab:true,sn:true},taste:{fr:'süß',mi:'salzig',ab:'salzig',sn:''},pf:{fr:'',mi:'',ab:'',sn:''},use:[],f:{p:'',k:'',z:0},varty:2,useHome:true,home:Object.assign({},HOME0),plan:blankPlan(),locks:{},fav:[],own:[],ownZ:{},got:{},rf:{s:'',t:'',p:'',k:'',z:0,q:'',fav:false},rid:null,budget:100,spent:[],extra:[],smon:'',price:{}};
try{const d=JSON.parse(localStorage.getItem('mealprep-ricardo')||'null');if(d){if(d.ver===2){S=Object.assign(S,d);S.ver=VER;delete S.home.gew;for(const k of SPICE0)if(S.home[k]==null)S.home[k]=HOME0[k];S.spent=S.spent||[];for(const k in S.plan)S.plan[k]=S.plan[k].map(x=>x);}else if(d.ver!==VER){S.prof=d.prof||S.prof;S.fav=d.fav||[];S.own=d.own||[];S.ownZ=d.ownZ||{};S.slots=d.slots||S.slots;S.taste=d.taste||S.taste}else S=Object.assign(S,d)}}catch(e){}
{const p0=S.f.p||'';S.pf=Object.assign({fr:p0,mi:p0,ab:p0,sn:p0},S.pf||{});S.f.p='';S.use=Array.isArray(S.use)?S.use:[]}
let useNeed=null;
const save=()=>{try{localStorage.setItem('mealprep-ricardo',JSON.stringify(S))}catch(e){}};
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const nf=(n,d=0)=>n.toLocaleString('de-AT',{minimumFractionDigits:d,maximumFractionDigits:d});
const eur=n=>nf(n,2)+' €';
const Z=()=>{const z=Object.assign({},Z0,S.ownZ);for(const id in S.price||{})if(z[id]){z[id]=z[id].slice();z[id][7]=S.price[id]}return z};
const basePrice=id=>(Z0[id]||S.ownZ[id]||[])[7];
const GS={paprika:150,zwiebel:100,banane:120,apfel:150,knobl:4,gurke:400};/* Gramm pro Stück, für Mengen in Gramm */
const X=id=>{const x=(Z()[id]||[])[9]||{};return GS[id]&&!S.ownZ[id]?Object.assign({gs:GS[id]},x):x};
const all=()=>BASE.concat(S.own);
/* nicht zum Einfrieren: wird bei späteren Tagen frisch gemacht statt eingefroren */
const NOFRZ=new Set('r14 r17 r34 r23 r28 r29 r30 r32 r33 r37 r42 r56 r60 r61 r63 r93 r94 r95 r96 r97 r98 r99 r101 r102 r103 r115 r124 r125 r126'.split(' '));
const FRESH=r=>NOFRZ.has(r.id)||r.st.some(t=>/frisch essen/i.test(t));
const R=id=>all().find(r=>r.id===id);
const qp=(id,b,f)=>X(id).w?Math.max(1,Math.round(b*f)):b*f;
const nut=(items,f=1)=>{const z=Z();let o={kcal:0,p:0,kh:0,f:0};for(const[id,b]of items){const a=z[id];if(!a)continue;const q=qp(id,b,f),m=a[1]==='Stk'?q:q/100;o.kcal+=a[2]*m;o.p+=a[3]*m;o.kh+=a[4]*m;o.f+=a[5]*m}return o};
const need=()=>{const p=S.prof,bmr=10*p.kg+6.25*p.cm-5*p.age+(p.sex==='m'?5:-161),tdee=bmr*p.act;return{bmr,tdee,T:Math.round((tdee+ +p.goal)/10)*10,P:Math.round(p.kg*p.pkg)}};
/* Shakes: Logik in shakes.js (shWeek, shDayI) */
const shakeN=d=>{if(d!=null)return nut(shDayI(d));const t=nut(shWeek());return{kcal:t.kcal/5,p:t.p/5,kh:t.kh/5,f:t.f/5}};
const active=()=>Object.keys(SL).filter(s=>S.slots[s]);
const slotT=s=>{const a=active(),sum=a.reduce((x,k)=>x+SH[k],0)||1,rest=need().T-(S.shake?shakeN().kcal:0);return Math.max(200,rest*SH[s]/sum)};
const fac=(r,s)=>{const k=nut(r.i).kcal||1;return Math.min(3,Math.max(.5,Math.round(slotT(s)/k*4)/4))};
const groups=()=>S.varty==1?[[0,1,2,3,4]]:S.varty==2?[[0,1,2],[3,4]]:[[0],[1],[2],[3],[4]];
const gOf=d=>groups().find(g=>g.includes(d));
const lk=(s,d)=>s+gOf(d)[0];
/* Mengen sinnvoll runden */
const rg=g=>g<100?Math.round(g/5)*5:g<1000?Math.round(g/10)*10:Math.round(g/50)*50;
const half=n=>{const h=Math.round(n*2)/2,f=Math.floor(h);return h%1?(f?nf(f):'')+'½':nf(h)};
const short=id=>{const a=Z()[id];return X(id).lb||a[0].replace(/\s*\(.*\)/,'')};
const amtOnly=(id,q)=>{const a=Z()[id],x=X(id);if(!a)return'';if(x.sp)return'nach Rezept';if(x.gs){const g=q*x.gs;return(g<20?nf(Math.max(1,Math.round(g))):nf(rg(g)))+' g'}if(a[1]==='Stk'){const k=Math.max(1,Math.ceil(q-0.15));return k+' '+(k===1?x.sg:x.pl)}
if(x.gw){const g=q<10?Math.max(.5,Math.round(q*2)/2):Math.round(q),t=q/x.gw;return nf(g,g%1?1:0)+' g'+(t<0.4?' (1 Prise)':t<3?' (≈ '+half(t)+' TL)':' (≈ '+half(t/3)+' EL)')}
if(x.el){const e=Math.max(1,Math.round(q/x.el));return e+' EL'}let g=rg(q);const s=g>=1000?nf(g/1000,2).replace(/,?0+$/,'')+(a[1]==='ml'?' l':' kg'):nf(g)+' '+a[1];
if(x.d){const n=q/x.d[0];return s+' (≈ '+half(Math.max(.5,n))+' '+(n>1.25?x.d[2]:x.d[1])+')'}return s};
const amtPc=(id,q)=>{const x=X(id),k=Math.max(1,Math.ceil(q-0.15));return k+' '+(k===1?x.sg:x.pl)};
const amtS=(id,q)=>X(id).gs?amtOnly(id,q)+' (≈ '+amtPc(id,q)+')':amtOnly(id,q);
const label=(id,q)=>{const a=Z()[id],x=X(id);if(!a)return id;if(x.sp)return'Gewürze';if(a[1]==='Stk')return x.gs?amtOnly(id,q)+' '+short(id):amtOnly(id,q);if(x.gw){const m=amtOnly(id,q).match(/^(.*?) (\(.*\))$/);return m[1]+' '+short(id)+' '+m[2]}return amtOnly(id,q).replace(/ \(≈.*\)$/,'')+' '+short(id)};
const fits=(r,s)=>r.s.includes(s)&&(!S.taste[s]||r.t===S.taste[s])&&(!S.pf[s]||r.p===S.pf[s])&&(!S.f.k||r.k===S.f.k)&&(!S.f.z||r.z<=S.f.z);
/* wie viel vom Rezept (für 5 Portionen) aus dem Vorrat kommt */
const cover=(r,s,left)=>{let have=0,tot=0;const f=fac(r,s);for(const[id,b]of r.i){if(Z()[id]&&Z()[id][8]==='Öl, Saucen & Gewürze')continue;const nd=qp(id,b,f)*5,k=Z()[id][1]==='Stk'?nd*60:nd;tot+=k;have+=Math.min(left[id]||0,nd)/nd*k}return tot?have/tot:0};
/* Einmal kochen: Gerichte, die man nicht einfrieren kann, nur dort einplanen, wo sie bis zum letzten Tag halten */
const keepOK=(r,g)=>!g||!FRESH(r)||r.h>=Math.max(...g)+1;
const pick=(s,ex,left,g)=>{const c=all().filter(r=>fits(r,s)&&keepOK(r,g));if(!c.length)return null;const fr=c.filter(r=>!ex.has(r.id));const pool=fr.length?fr:c;
const w=pool.map(r=>{const un=useNeed?r.i.filter(([z])=>useNeed.has(z)).length:0,uh=r.i.filter(([z])=>S.use.includes(z)).length;return(S.fav.includes(r.id)?1.6:1)*(S.useHome?1+5*cover(r,s,left)**1.5:1)*(un?1+60*un:uh?(useNeed?2:10):1)});let t=Math.random()*w.reduce((a,b)=>a+b,0);for(let i=0;i<pool.length;i++){t-=w[i];if(t<=0)return pool[i].id}return pool[pool.length-1].id};
const useLeft=(left,id,s,n)=>{const r=R(id);if(!r)return;const f=fac(r,s);for(const[z,b]of r.i)if(left[z])left[z]=Math.max(0,left[z]-qp(z,b,f)*n)};
const rollSlot=(s,only,left)=>{left=left||Object.assign({},S.home);const used=new Set();for(const t of Object.keys(SL))for(const id of S.plan[t])if(id&&t!==s)used.add(id);
for(const g of groups()){if(S.locks[s+g[0]]||(only!=null&&!g.includes(only))){const id=S.plan[s][g[0]];if(id){used.add(id);useLeft(left,id,s,g.length)}continue}const id=pick(s,used,left,g);for(const d of g)S.plan[s][d]=id;if(id){used.add(id);useLeft(left,id,s,g.length);if(useNeed)for(const[z]of R(id).i)useNeed.delete(z)}}};
const rollAll=()=>{useNeed=new Set(S.use);try{rollAll0()}finally{useNeed=null}};
const rollAll0=()=>{const left=Object.assign({},S.home);if(S.shake)for(const[z,b]of shWeek())if(left[z])left[z]=Math.max(0,left[z]-b);for(const s of['mi','ab','fr','sn'].filter(x=>S.slots[x]))rollSlot(s,null,left)};
const setGroup=(s,d,id)=>{for(const x of gOf(d))S.plan[s][x]=id};
const regroup=()=>{for(const s of Object.keys(SL))for(const g of groups()){const id=S.plan[s][g[0]];for(const d of g)S.plan[s][d]=id}};
const tags=r=>r.s.map(s=>SL[s]).join(', ')+' · '+r.k[0].toUpperCase()+r.k.slice(1)+' · '+r.z+' min';
const chip=(a,g,v,l,on)=>`<button class="chip" data-a="${a}" data-g="${g}" data-v="${esc(v)}" aria-pressed="${on}">${esc(l)}</button>`;
const sel=(id,opts,cur)=>`<select id="${id}" data-c="${id}">${opts.map(o=>`<option value="${esc(o[0])}"${String(o[0])===String(cur)?' selected':''}>${esc(o[1])}</option>`).join('')}</select>`;
const today=()=>{const t=new Date();return t.getFullYear()+'-'+String(t.getMonth()+1).padStart(2,'0')+'-'+String(t.getDate()).padStart(2,'0')};
const MON=['Jänner','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'];
const monName=k=>MON[+k.slice(5,7)-1]+' '+k.slice(0,4);
const monSum=k=>(S.spent||[]).filter(e=>e.d.slice(0,7)===k).reduce((x,e)=>x+e.a,0);
const prevKey=k=>{let y=+k.slice(0,4),m=+k.slice(5,7)-1;if(m<1){m=12;y--}return y+'-'+String(m).padStart(2,'0')};
const kuO=()=>[['','Alle Küchen']].concat(KU.map(k=>[k,k[0].toUpperCase()+k.slice(1)]));

function kpis(){const n=need(),sh=shop();$('kpis').innerHTML=`<div class="kpi"><b>${nf(n.T)} kcal</b><span>Tagesziel</span></div><div class="kpi"><b>${n.P} g</b><span>Eiweiß pro Tag</span></div><div class="kpi"><b>${eur(sh.sum)}</b><span>Einkauf diese Woche</span></div><div class="kpi"><b>${eur(monSum(today().slice(0,7)))}</b><span>ausgegeben im ${MON[new Date().getMonth()]}</span></div>`}
function tabs(){for(const b of document.querySelectorAll('.tabs button'))b.setAttribute('aria-selected',b.dataset.v===S.tab);for(const v of['woche','kochplan','rezepte','einkauf','stat','home','bedarf'])$('v-'+v).hidden=S.tab!==v}
function wctl(){
$('wctl').innerHTML=`<div class="grp"><span class="lab">Mahlzeiten</span><div class="chips">${Object.keys(SL).map(s=>chip('slot','',s,SL[s],!!S.slots[s])).join('')}</div></div>
<div class="grp"><span class="lab">Küche</span>${sel('wk',kuO(),S.f.k)}</div>
<div class="grp"><span class="lab">Kochzeit</span>${sel('wz',[[0,'Egal'],[20,'bis 20 min'],[30,'bis 30 min'],[45,'bis 45 min']],S.f.z)}</div>
<div class="grp"><span class="lab">Abwechslung</span>${sel('wv',[[1,'1 Rezept pro Mahlzeit'],[2,'2 Rezepte (Mo–Mi, Do–Fr)'],[5,'Jeden Tag anders']],S.varty)}</div>
<div class="grp" style="flex-basis:100%"><span class="lab">Geschmack und Eiweißquelle je Mahlzeit</span><div class="pfg">${active().map(s=>`<span class="pfn">${SL[s]}</span><div class="chips">${[['','egal'],['süß','süß'],['salzig','salzig']].map(o=>chip('wt',s,o[0],o[1],S.taste[s]===o[0])).join('')}</div><div class="chips">${[['','alle'],['fleisch','Fleisch'],['fisch','Fisch'],['veggie','Veggie']].map(o=>chip('wp',s,o[0],o[1],(S.pf[s]||'')===o[0])).join('')}</div>`).join('')}</div></div>
${useBox()}
<label class="tog"><input type="checkbox" data-c="useHome" ${S.useHome?'checked':''}> Vorrat zuerst verbrauchen</label>
<div class="row"><button class="btn pri" data-a="roll">Woche würfeln</button><button class="btn" data-a="clear">Leeren</button><button class="btn pri" data-a="ckopen">Fertig gekocht</button></div>${ckBanner()}`}
function useBox(){const z=Z(),inR=new Set(all().flatMap(r=>r.i.map(x=>x[0]))),ok=id=>z[id]&&!X(id).sp&&z[id][8]!=='Öl, Saucen & Gewürze'&&inR.has(id);
const opts=[...new Set(Object.keys(S.home).filter(id=>S.home[id]>0&&ok(id)).concat(S.use.filter(id=>z[id])))].sort((a,b)=>short(a).localeCompare(short(b),'de'));
const rest=Object.keys(z).filter(id=>ok(id)&&!opts.includes(id)).sort((a,b)=>short(a).localeCompare(short(b),'de'));
let st='';if(S.use.length){const u=used(!!S.shake);st='<ul class="usest">'+S.use.filter(id=>z[id]).map(id=>{const rs=[...new Set(active().flatMap(s=>S.plan[s].filter(Boolean)).filter(rid=>R(rid)&&R(rid).i.some(x=>x[0]===id)))].map(rid=>R(rid).n);const fit=active().some(s=>all().some(r=>fits(r,s)&&r.i.some(x=>x[0]===id)));
const h=S.home[id]||0,amt=u[id]?' · Plan braucht '+amtS(id,u[id])+(h?' von '+amtS(id,h)+' zu Hause':''):'';
return rs.length?`<li><span class="ok">✓</span> <b>${esc(short(id))}</b>: ${esc(rs.join(', '))}<span class="small">${esc(amt)}</span></li>`:`<li><span class="warn">✗</span> <b>${esc(short(id))}</b>: ${fit?'noch in keinem Rezept im Plan. „Woche würfeln“ drücken.':'kein Rezept mit dieser Zutat passt zu deinen Filtern (Geschmack, Eiweißquelle, Küche, Kochzeit).'}</li>`}).join('')+'</ul>'}
return`<details class="usebox" data-t="use"${S.useOpen?' open':''}><summary>Muss weg: Zutaten gezielt verbrauchen${S.use.length?' <span class="small">('+S.use.length+' gewählt)</span>':''}</summary>
<p class="small" style="margin-top:0">Antippen, was bald schlecht wird oder weg soll. Beim Würfeln kommen dann gezielt Rezepte mit diesen Zutaten in den Plan. Oben stehen die Sachen, die du laut „Zu Hause“ daheim hast.</p>
${opts.length?`<div class="chips">${opts.map(id=>chip('use','',id,short(id),S.use.includes(id))).join('')}</div>`:''}
<div class="row" style="margin:8px 0">${sel('useadd',[['','Andere Zutat wählen …']].concat(rest.map(id=>[id,short(id)])),'')}${S.use.length?'<button class="btn" data-a="useclr">Auswahl leeren</button><button class="btn pri" data-a="roll">Jetzt würfeln</button>':''}</div>${st}</details>`}
function week(pop){const n=need();
$('days').innerHTML=DAYS.map((dn,d)=>{const sk=S.shake?shakeN(d):{kcal:0,p:0};let k=sk.kcal,p=sk.p;const cells=active().map(s=>{const r=R(S.plan[s][d]);if(!r)return`<button class="cell empty" data-a="cell" data-s="${s}" data-d="${d}"><span class="sl">${SL[s]}</span><span>Kein Rezept passt. Antippen zum Auswählen.</span></button>`;const f=fac(r,s),nu=nut(r.i,f);k+=nu.kcal;p+=nu.p;const fr=d+1>r.h,fz=fr&&FRESH(r);
return`<button class="cell${pop?' pop':''}" style="--c:${r.t==='süß'?'var(--sun)':PC[r.p]}" data-a="cell" data-s="${s}" data-d="${d}"><span class="sl"><span>${SL[s]}</span><span>${S.locks[lk(s,d)]?'gesperrt':''}</span></span><span class="nm">${esc(r.n)}</span><span class="mt">×${nf(f,2)} · ${nf(nu.kcal)} kcal · ${nf(nu.p)} g E</span>${fr?`<span class="flag">${fz?'Frisch machen':'Einfrieren'}</span>`:''}</button>`}).join('')+shCell(d,pop);
const pc=Math.min(100,k/n.T*100);return`<div class="day"><h3>${dn}</h3><div><div class="cells">${cells}</div><div class="tot"><span class="num"><b>${nf(k)}</b> / ${nf(n.T)} kcal</span> · ${nf(p)} / ${n.P} g Eiweiß<div class="bar"><i class="${k>n.T*1.08?'over':''}" style="width:${pc}%"></i></div></div></div></div>`}).join('')}
function rctl(){const f=S.rf;
$('rctl').innerHTML=`<div class="grp" style="flex:1 1 220px"><span class="lab">Suche</span><input type="search" id="rq" data-c="rq" value="${esc(f.q)}" placeholder="z. B. Gulasch, Pute, Topfen"></div>
<div class="grp"><span class="lab">Mahlzeit</span><div class="chips">${[['','Alle']].concat(Object.entries(SL)).map(o=>chip('rf','s',o[0],o[1],f.s===o[0])).join('')}</div></div>
<div class="grp"><span class="lab">Geschmack</span><div class="chips">${[['','Alle'],['süß','Süß'],['salzig','Salzig']].map(o=>chip('rf','t',o[0],o[1],f.t===o[0])).join('')}</div></div>
<div class="grp"><span class="lab">Eiweißquelle</span><div class="chips">${[['','Alle'],['fleisch','Fleisch'],['fisch','Fisch'],['veggie','Veggie']].map(o=>chip('rf','p',o[0],o[1],f.p===o[0])).join('')}</div></div>
<div class="grp"><span class="lab">Küche</span>${sel('rk',kuO(),f.k)}</div>
<div class="grp"><span class="lab">Kochzeit</span>${sel('rz',[[0,'Egal'],[20,'bis 20 min'],[30,'bis 30 min'],[45,'bis 45 min']],f.z)}</div>
<div class="row">${chip('rfav','','','Nur Favoriten',f.fav)}<button class="btn pri" data-a="rand">Zufallsrezept</button></div>`}
const rmatch=()=>{const f=S.rf,q=f.q.trim().toLowerCase(),z=Z();return all().filter(r=>(!f.s||r.s.includes(f.s))&&(!f.t||r.t===f.t)&&(!f.p||r.p===f.p)&&(!f.k||r.k===f.k)&&(!f.z||r.z<=f.z)&&(!f.fav||S.fav.includes(r.id))&&(!q||r.n.toLowerCase().includes(q)||r.i.some(x=>(z[x[0]]||[''])[0].toLowerCase().includes(q))))};
const homeHit=r=>{const z=Z();return r.i.filter(([id])=>(S.home[id]||0)>0&&z[id]&&z[id][8]!=='Öl, Saucen & Gewürze').map(([id])=>short(id))};
const card=r=>{const nu=nut(r.i),h=homeHit(r);return`<div class="rc" style="--c:${r.t==='süß'?'var(--sun)':PC[r.p]}" data-a="open" data-id="${esc(r.id)}" tabindex="0"><div class="hd"><h3>${esc(r.n)}</h3><button class="star${S.fav.includes(r.id)?' on':''}" data-a="fav" data-id="${esc(r.id)}" aria-label="Favorit">★</button></div><div class="tg">${esc(tags(r))}${r.own?' · eigenes':''}</div>${h.length?`<div class="small"><span class="ok">Zu Hause:</span> ${esc(h.join(', '))}</div>`:''}<div class="nu">${nf(nu.kcal)} kcal · ${nf(nu.p)} g Eiweiß <span class="small">pro Basisportion</span></div></div>`};
function rlist(){const m=rmatch();$('rlist').innerHTML=m.length?m.map(card).join(''):'<p class="small">Kein Rezept passt zu diesen Filtern. Lockere einen Filter.</p>';const r=R(S.rid);$('rand').innerHTML=r?`<div class="lab" style="margin-bottom:6px">Zufallsrezept</div>`+card(r):''}
function used(shk){const tot={};const add=(id,q)=>{tot[id]=(tot[id]||0)+q};
for(const s of active())for(let d=0;d<5;d++){const r=R(S.plan[s][d]);if(!r)continue;const f=fac(r,s);for(const[id,b]of r.i)add(id,qp(id,b,f))}
if(shk===undefined?S.shake&&S.shakeShop:shk)for(const[id,b]of shWeek())add(id,b);return tot}
function shop(){const z=Z(),tot=used();
const rows=Object.keys(tot).filter(id=>z[id]).map(id=>{const a=z[id],q=a[1]==='Stk'?Math.ceil(tot[id]-0.15):tot[id],have=S.home[id]||0,sp=X(id).sp,buy=sp?0:Math.max(0,q-have),packs=buy>0.01*a[6]?Math.ceil(buy/a[6]-0.02):0;return{id,a,q,have,buy,packs,price:packs*a[7],sp}});
const ex=(S.extra||[]),xs=ex.reduce((x,e)=>x+e.p,0);return{rows,ex,xs,food:rows.reduce((x,r)=>x+r.price,0),sum:rows.reduce((x,r)=>x+r.price,0)+xs}}
function shopv(){const sh=shop(),pc=Math.min(100,sh.sum/S.budget*100),buy=sh.rows.filter(r=>r.packs>0),home=sh.rows.filter(r=>r.packs===0);
if(!$('shopcss')){const st=document.createElement('style');st.id='shopcss';st.textContent='.shl{display:grid;gap:0}.shr{display:flex;gap:12px;align-items:flex-start;padding:12px 2px;border-bottom:1px solid var(--line,#e5e0d8);cursor:pointer}.shr .box{flex:0 0 24px;height:24px;margin-top:1px}.shm{flex:1;min-width:0}.sht{display:flex;justify-content:space-between;gap:10px;align-items:baseline}.sht b:first-child{overflow-wrap:anywhere}.sht .num{white-space:nowrap}.shd{font-size:14px;opacity:.75;margin-top:3px;line-height:1.5}.shr.got .sht,.shr.got .shd{opacity:.4;text-decoration:line-through}.pin{width:64px!important;min-height:32px!important;padding:2px 6px!important;font-size:15px!important;text-align:right;border-radius:8px}.shbtn{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0}.shbtn .btn{padding:8px 12px;font-size:15px}.shh{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:4px 12px;font-size:14px;padding:8px 0}.shh span:nth-child(even){text-align:right;opacity:.75}';document.head.appendChild(st)}
const grp=a=>(AIS.includes(a)?a:'Sonstiges'),done=buy.filter(r=>S.got[r.id]).length+sh.ex.filter(e=>e.g).length,tot=buy.length+sh.ex.length;
const pIn=r=>`<input type="text" class="pin" data-c="pp" data-id="${esc(r.id)}" inputmode="decimal" value="${r.a[7].toFixed(2).replace('.',',')}" aria-label="Preis pro Packung"${S.price[r.id]!=null?' style="border-color:var(--sun)"':''}>`;
const row=r=>`<div class="shr${S.got[r.id]?' got':''}" data-a="got" data-id="${esc(r.id)}"><span class="box">${S.got[r.id]?'✓':''}</span><div class="shm"><div class="sht"><b>${esc(r.a[0])}</b><b class="num">${eur(r.price)}</b></div><div class="shd">${amtS(r.id,r.q)}${r.have>0?` <span style="white-space:nowrap">(${amtS(r.id,r.have)} da)</span>`:''}</div><div class="shd">${r.packs} × ${r.a[1]==='Stk'?amtPc(r.id,r.a[6]):nf(r.a[6])+' '+r.a[1]} à ${pIn(r)} €</div></div></div>`;
$('shop').innerHTML=`<div class="sum"><div><div class="hero">${eur(sh.sum)}</div><span class="small">für Mo–Fr, Budget ${eur(S.budget)}</span></div><div style="flex:1 1 220px"><div class="bar" style="height:14px"><i class="${sh.sum>S.budget?'over':''}" style="width:${pc}%"></i></div><p class="small" style="margin:6px 0 0">${sh.sum>S.budget?`<span class="warn">${eur(sh.sum-S.budget)} über Budget.</span> Tausch teure Rezepte (Lachs, Rind) gegen Linsen, Eier oder Huhn.`:`Noch ${eur(S.budget-sh.sum)} Luft.`}${sh.xs?' Davon Extras: '+eur(sh.xs)+'.':''}</p></div></div>
${tot?`<div class="tbh" style="margin-top:10px;font-size:14px"><span>Im Wagen</span><span class="num">${done} von ${tot}</span></div><div class="bar" style="height:8px;margin:2px 0 0"><i style="width:${done/tot*100}%"></i></div>`:''}
<div class="shbtn"><button class="btn pri" data-a="tostat">Als Ausgabe eintragen</button><button class="btn" data-a="copy">Liste kopieren</button><button class="btn" data-a="ungot">Häkchen weg</button>${Object.keys(S.price||{}).length?'<button class="btn" data-a="preset">Preise zurücksetzen</button>':''}<span class="small" id="cpmsg"></span></div>
<label class="tog" style="margin-bottom:4px"><input type="checkbox" data-c="shakeShop" ${S.shakeShop?'checked':''}> Shake-Zutaten mitrechnen</label>
${sh.rows.length?'':'<p>Noch nichts geplant. Würfle zuerst eine Woche.</p>'}
${AIS.map(a=>{const rs=buy.filter(r=>grp(r.a[8])===a);if(!rs.length)return'';return`<div class="aisle"><h3>${a}</h3><div class="shl">${rs.map(row).join('')}</div></div>`}).join('')}
<div class="aisle"><h3>Extras</h3>
${sh.ex.length?`<div class="shl">${sh.ex.map((e,i)=>`<div class="shr${e.g?' got':''}" data-a="xgot" data-i="${i}"><span class="box">${e.g?'✓':''}</span><div class="shm"><div class="sht"><b>${esc(e.n)}</b><b class="num">${eur(e.p)}</b></div>${e.q?`<div class="shd">${esc(e.q)}</div>`:''}</div><button class="btn" data-a="xdel" data-i="${i}" aria-label="Extra entfernen" style="padding:2px 10px">×</button></div>`).join('')}</div>`:''}
<div class="row" style="margin:8px 0"><input type="text" id="xn" maxlength="40" placeholder="z. B. Klopapier" style="flex:1 1 110px;min-width:0" aria-label="Was"><input type="text" id="xq" maxlength="15" placeholder="Anz." style="width:72px" aria-label="Menge"><input type="number" id="xp" inputmode="decimal" min="0" step="0.01" placeholder="€" style="width:64px" aria-label="Preis in Euro"><button class="btn pri" data-a="xadd">+</button></div><p class="small" id="xmsg" style="margin:0"></p></div>
${home.length?`<details class="aisle"><summary><h3 style="display:inline">Schon zu Hause</h3> <span class="small">(${home.length}, nicht kaufen)</span></summary><div class="shh">${home.map(r=>`<span>${esc(r.a[0])}</span><span>${r.sp?'vorhanden':amtS(r.id,r.q)+' von '+amtS(r.id,r.have)}</span>`).join('')}</div></details>`:''}
<div class="row" style="margin-top:18px"><button class="btn pri" data-a="ckopen">Fertig gekocht: Vorrat aktualisieren</button></div>${ckBanner()}
<p class="note">Richtpreise Hofer/Lidl/Penny, ganze Packungen. Preis falsch? Antippen und ändern, geänderte Preise sind gelb umrandet. Artikel antippen = im Wagen.</p>`}
function statv(){const sh=shop(),cur=today().slice(0,7),mk=S.smon||cur,sp=S.spent||[],ms=monSum(mk),pk=prevKey(mk),ps=monSum(pk),mb=S.budget*52/12;
const ents=sp.map((e,i)=>[e,i]).filter(([e])=>e.d.slice(0,7)===mk).sort((a,b)=>b[0].d.localeCompare(a[0].d));
const xsum=ents.reduce((x,[e])=>x+(e.x||0),0);
const days=mk===cur?new Date().getDate():new Date(+mk.slice(0,4),+mk.slice(5,7),0).getDate(),perW=ms/Math.max(1,days/7);
const six=[];let k=cur;for(let i=0;i<6;i++){six.unshift(k);k=prevKey(k)}const mx=Math.max(mb,...six.map(monSum),1);
const yr=sp.filter(e=>e.d.slice(0,4)===mk.slice(0,4)).reduce((x,e)=>x+e.a,0);
const by={};for(const[e]of ents){const n=(e.n||'ohne Notiz').trim();by[n]=(by[n]||0)+e.a}const byS=Object.entries(by).sort((a,b)=>b[1]-a[1]);
const allM=[...new Set(sp.map(e=>e.d.slice(0,7)).concat([cur]))].sort().reverse();
const ch=ps?Math.round((ms-ps)/ps*100):null;
$('stat').innerHTML=`<div class="row" style="justify-content:space-between;align-items:end;margin-bottom:12px"><h2 style="margin:0;font-size:32px">Ausgaben</h2><label class="grp"><span class="lab">Monat</span>${sel('smon',allM.map(m=>[m,monName(m)]),mk)}</label></div>
<div class="sum"><div><div class="hero">${eur(ms)}</div><span class="small">im ${monName(mk)} · ${ents.length} ${ents.length===1?'Einkauf':'Einkäufe'}${xsum?' · davon Extras '+eur(xsum):''}</span></div><div style="flex:1 1 220px"><div class="bar" style="height:14px"><i class="${ms>mb?'over':''}" style="width:${Math.min(100,ms/mb*100)}%"></i></div><p class="small" style="margin:6px 0 0">Monatsbudget ca. ${eur(mb)} (${eur(S.budget)} pro Woche) · ${ms<=mb?'noch '+eur(mb-ms)+' frei':eur(ms-mb)+' drüber'}</p></div></div>
<div class="big" style="grid-template-columns:repeat(auto-fit,minmax(140px,1fr))"><div><b>${eur(perW)}</b><span>Schnitt pro Woche</span></div><div><b>${ents.length?eur(ms/ents.length):'–'}</b><span>pro Einkauf</span></div><div><b>${ch==null?'–':(ch>0?'+':'')+ch+' %'}</b><span>zum ${MON[+pk.slice(5,7)-1]}${ps?' ('+eur(ps)+')':''}</span></div><div><b>${eur(yr)}</b><span>im Jahr ${mk.slice(0,4)}</span></div></div>
<div style="background:var(--card);border-radius:14px;padding:16px;margin:18px 0"><div class="lab" style="margin-bottom:8px">Einkauf eintragen</div>
<div class="row"><input type="number" id="spa" inputmode="decimal" min="0" step="0.01" value="${sh.sum.toFixed(2)}" style="width:120px" aria-label="Betrag in Euro"><span>€</span><input type="date" id="spd" value="${today()}" aria-label="Datum"><input type="text" id="spn" maxlength="40" placeholder="Geschäft, z. B. Hofer" style="flex:1 1 140px"><button class="btn pri" data-a="spadd">Eintragen</button></div>
${sh.ex.length?`<label class="tog"><input type="checkbox" id="spx" checked> Extras (${eur(sh.xs)}) danach von der Einkaufsliste nehmen</label>`:''}
<p class="small" id="spmsg" style="margin:6px 0 0">Betrag vom Kassenbon. Vorgeschlagen ist die Summe der Einkaufsliste inkl. Extras.</p></div>
<h3>Letzte 6 Monate</h3><div>${six.map(m=>{const v=monSum(m);return`<div style="display:grid;grid-template-columns:72px minmax(0,1fr) 90px;gap:10px;align-items:center;margin:6px 0"><span class="small">${MON[+m.slice(5,7)-1].slice(0,3)} ${m.slice(2,4)}</span><div class="bar" style="height:18px;margin:0;position:relative"><i class="${v>mb?'over':''}" style="width:${v/mx*100}%"></i><span style="position:absolute;top:0;bottom:0;left:${mb/mx*100}%;border-left:2px dashed var(--ink);opacity:.5"></span></div><span class="num" style="text-align:right;white-space:nowrap">${eur(v)}</span></div>`}).join('')}</div>
<p class="small">Gestrichelte Linie: Monatsbudget.</p>
${byS.length?`<h3>Wo eingekauft (${monName(mk)})</h3>${byS.map(([n,v])=>`<div style="display:grid;grid-template-columns:110px minmax(0,1fr) 90px;gap:10px;align-items:center;margin:6px 0"><span class="small">${esc(n)}</span><div class="bar" style="height:14px;margin:0"><i style="width:${v/byS[0][1]*100}%"></i></div><span class="num" style="text-align:right;white-space:nowrap">${eur(v)}</span></div>`).join('')}`:''}
<h3>Einkäufe im ${monName(mk)}</h3>${ents.length?`<table><tbody>${ents.map(([e,i])=>`<tr><td>${esc(e.d.slice(8,10)+'.'+e.d.slice(5,7)+'.')}</td><td>${esc(e.n||'Einkauf')}${e.x?`<br><span class="small">davon Extras ${eur(e.x)}</span>`:''}</td><td class="r">${eur(e.a)}</td><td style="width:52px"><button class="btn" data-a="spdel" data-i="${i}" aria-label="Eintrag löschen" style="padding:4px 10px">×</button></td></tr>`).join('')}</tbody></table>`:'<p class="small">Noch keine Einkäufe in diesem Monat.</p>'}`}
function homev(){const z=Z(),ids=Object.keys(z),zo=ids.slice().sort((a,b)=>z[a][0].localeCompare(z[b][0],'de')).filter(id=>!X(id).sp).map(id=>[id,z[id][0]]);if(!z[lastAdd])lastAdd='reis';
$('home').innerHTML=`<h2 style="margin-top:0;font-size:32px">Zu Hause</h2><p class="small" style="max-width:70ch">Trag ein, was du daheim hast (Gramm, Milliliter oder Stück, 0 heißt nichts da). Beim Würfeln kommen bevorzugt Rezepte dran, die das verbrauchen, und die Einkaufsliste zieht es ab. Vorausgefüllt mit dem Vorrat vom 06.12.</p>
<div class="row" style="margin:12px 0"><button class="btn pri" data-a="roll2">Woche mit Vorrat würfeln</button><button class="btn pri" data-a="ckopen">Fertig gekocht</button><button class="btn" data-a="hzero">Alles auf 0</button></div>${ckBanner()}
<div class="row" style="margin:4px 0 12px"><input type="search" id="hq" value="${esc(hq)}" placeholder="Zutat suchen, z. B. Reis, Kartoffel, Skyr" aria-label="Zutat suchen" style="flex:1 1 260px"><span class="small" id="hqn"></span></div>
<div style="background:var(--card);border-radius:14px;padding:14px 16px;margin:8px 0 18px"><div class="lab" style="margin-bottom:6px">Zum Vorrat hinzufügen (wird zur vorhandenen Menge dazugezählt)</div>
<div class="row">${sel('hadd',zo,lastAdd)}<input type="number" id="haddq" inputmode="decimal" min="0" step="any" placeholder="Menge" style="width:120px"><span class="small" id="haddu" style="min-width:28px">${unitOf(lastAdd)}</span><button class="btn pri" data-a="hadd">Hinzufügen</button></div>
<p class="small" id="hmsg" style="margin:6px 0 0">${esc(hmsg)}</p>
<details style="margin-top:10px;background:var(--bg)"><summary>Nicht in der Liste? Neue Zutat anlegen</summary><div class="form">
<label>Name<input type="text" id="hnn" maxlength="40" placeholder="z. B. Mozzarella"></label>
<label>Einheit${sel('hnu',[['g','g'],['ml','ml'],['Stk','Stk']],'g')}</label>
<label>Menge zu Hause<input type="number" id="hnq" min="0" step="any"></label>
<label>Regal${sel('hna',AIS.map(a=>[a,a]),'Sonstiges')}</label>
<label>kcal pro 100 g/ml bzw. Stk (optional)<input type="number" id="hnk" min="0"></label>
<label>Eiweiß g (optional)<input type="number" id="hnp" min="0" step="0.1"></label>
<label>Packungsgröße (optional)<input type="number" id="hns" min="1"></label>
<label>Packungspreis € (optional)<input type="number" id="hnpr" min="0" step="0.01"></label></div>
<div class="row" style="margin-bottom:14px"><button class="btn pri" data-a="hnew">Anlegen und hinzufügen</button></div></details></div>
${AIS.map(a=>{const its=ids.filter(id=>(AIS.includes(z[id][8])?z[id][8]:'Sonstiges')===a);if(!its.length)return'';return`<div class="aisle"><h3>${a}</h3><div class="hgrid">${its.map(id=>{const x=X(id),v=S.home[id]||0;return`<label class="hrow${v>0?' has':''}" data-q="${esc((z[id][0]+' '+id+' '+(x.lb||'')).toLowerCase())}"><span>${esc(z[id][0])}</span>${x.sp?`<select data-c="h" data-id="${id}"><option value="0"${v?'':' selected'}>nein</option><option value="1"${v?' selected':''}>ja</option></select><span></span>`:`<input type="number" inputmode="decimal" min="0" step="${z[id][1]==='Stk'?1:50}" data-c="h" data-id="${id}" value="${v||''}" placeholder="0">${S.ownZ[id]?`<button class="btn" data-a="hdel" data-id="${id}" aria-label="Zutat entfernen" title="Eigene Zutat entfernen" style="padding:4px">×</button>`:`<span class="small">${z[id][1]==='Stk'?'Stk':z[id][1]}</span>`}`}</label>`}).join('')}</div></div>`}).join('')}`;hfilter()}
function hfilter(){const q=hq.trim().toLowerCase(),w=q.split(/\s+/).filter(Boolean);let n=0;for(const r of document.querySelectorAll('#home .hrow')){const ok=w.every(t=>r.dataset.q.includes(t));r.hidden=!ok;if(ok)n++}for(const a of document.querySelectorAll('#home .aisle'))a.hidden=!a.querySelector('.hrow:not([hidden])');const m=$('hqn');if(m)m.textContent=q?(n?n+' gefunden':'Nichts gefunden. Unten „Neue Zutat anlegen“.'):''}
{const st=document.createElement('style');st.textContent='.hrow[hidden],.aisle[hidden]{display:none!important}.pfg{display:grid;grid-template-columns:auto auto 1fr;gap:6px 14px;align-items:center}.pfn{font-size:14px;min-width:68px}.usebox{flex-basis:100%;margin-top:0}.usest{list-style:none;padding:0;margin:6px 0 10px}.usest li{padding:4px 0}.usest .small{margin-left:4px}@media(max-width:620px){.pfg{grid-template-columns:1fr}.pfn{font-weight:700;margin-top:6px}}';document.head.appendChild(st)}
function needv(){const p=S.prof,n=need(),sk=shakeN();
$('need').innerHTML=`<div class="calc"><div><h2 style="margin-top:0;font-size:32px">Dein Bedarf</h2><div class="form">
<label>Geschlecht${sel('nsex',[['m','Männlich'],['w','Weiblich']],p.sex)}</label>
<label>Alter<input type="number" id="nage" data-c="nage" value="${p.age}" min="14" max="90"></label>
<label>Größe (cm)<input type="number" id="ncm" data-c="ncm" value="${p.cm}" min="120" max="230"></label>
<label>Gewicht (kg)<input type="number" id="nkg" data-c="nkg" value="${p.kg}" min="35" max="200" step="0.5"></label></div>
<div class="form"><label>Aktivität${sel('nact',[[1.375,'Bürojob, 1–3× Sport'],[1.55,'Leichte Arbeit, 3–5× Sport'],[1.725,'Körperliche Arbeit + Sport'],[1.9,'Schwere Arbeit + tägl. Training']],p.act)}</label>
<label>Ziel${sel('ngoal',[[500,'Aufbau zügig (+500)'],[300,'Aufbau sauber (+300)'],[0,'Gewicht halten'],[-400,'Abnehmen (−400)']],p.goal)}</label>
<label>Eiweiß pro kg: <b>${nf(p.pkg,1)} g</b><input type="range" id="npkg" data-c="npkg" min="1.4" max="2.4" step="0.1" value="${p.pkg}"></label></div>
<p class="small">Grundumsatz nach Mifflin-St Jeor: ${nf(n.bmr)} kcal. Mal Aktivitätsfaktor ergibt den Gesamtumsatz von ${nf(n.tdee)} kcal, plus Ziel. Für Muskelaufbau gelten 1,6 bis 2,2 g Eiweiß pro kg als gut belegt. Wiege dich 2 Wochen lang: nimmst du weniger als 0,25 kg pro Woche zu, erhöhe um 200 kcal.</p></div>
<div class="res"><div class="small" style="color:#fff;opacity:.9">Tagesziel</div><div class="hero">${nf(n.T)}</div><div>kcal · ${n.P} g Eiweiß</div>
<table style="margin-top:16px"><tbody>${S.shake?`<tr><td>Shakes (Ø pro Tag)</td><td class="r">${nf(sk.kcal)} kcal</td></tr>`:''}${active().map(s=>`<tr><td>${SL[s]}</td><td class="r">${nf(slotT(s))} kcal</td></tr>`).join('')}</tbody></table>
<p class="small" style="color:#fff;opacity:.9;margin-bottom:0">Die Rezeptportionen im Wochenplan werden auf diese Werte skaliert.</p></div></div>`}
let F={rows:[['haehnchen',150],['reis',80]]};
function ownf(){const z=Z(),zo=Object.keys(z).sort((a,b)=>z[a][0].localeCompare(z[b][0],'de')).map(id=>[id,z[id][0]+' ('+z[id][1]+')']);
$('ownf').innerHTML=`<div class="form"><label>Name<input type="text" id="on" maxlength="60"></label><label>Geschmack${sel('ot',[['salzig','Salzig'],['süß','Süß']],'salzig')}</label><label>Eiweißquelle${sel('op',[['fleisch','Fleisch'],['fisch','Fisch'],['veggie','Veggie']],'fleisch')}</label><label>Küche${sel('ok',KU.map(k=>[k,k]),'österreichisch')}</label><label>Kochzeit (min)<input type="number" id="oz" value="30" min="1"></label><label>Hält (Tage)<input type="number" id="oh" value="4" min="1" max="7"></label></div>
<div class="lab">Passt zu</div><div class="row" style="margin-bottom:12px">${Object.keys(SL).map(s=>`<label class="tog"><input type="checkbox" id="os-${s}" ${s==='mi'||s==='ab'?'checked':''}> ${SL[s]}</label>`).join('')}</div>
<div class="lab">Zutaten pro Portion (g, ml oder Stk)</div><div id="orows">${F.rows.map((r,i)=>`<div class="irow">${sel('oi-'+i,zo,r[0])}<input type="number" id="oq-${i}" value="${r[1]}" min="0"><button class="btn" data-a="odel" data-i="${i}" aria-label="Zutat entfernen">−</button></div>`).join('')}</div>
<button class="btn" data-a="oadd">Zutat hinzufügen</button>
<label class="lab" style="display:flex;flex-direction:column;gap:5px;margin-top:12px">Schritte (eine Zeile pro Schritt). Mit {zwiebel}, {reis} usw. wird die passende Menge eingesetzt.<textarea id="ost" rows="5"></textarea></label>
<div class="row" style="margin:12px 0 16px"><button class="btn pri" data-a="osave">Rezept speichern</button><span class="small" id="omsg"></span></div>`}
function zf(){$('zf').innerHTML=`<div class="form"><label>Name<input type="text" id="zn" maxlength="40"></label><label>Einheit${sel('zu',[['g','g'],['ml','ml'],['Stk','Stk']],'g')}</label><label>kcal (pro 100 g/ml bzw. Stk)<input type="number" id="zk" min="0"></label><label>Eiweiß g<input type="number" id="zp" min="0" step="0.1"></label><label>Kohlenhydrate g<input type="number" id="zc" min="0" step="0.1"></label><label>Fett g<input type="number" id="zfat" min="0" step="0.1"></label><label>Packungsgröße<input type="number" id="zs" min="1"></label><label>Packungspreis €<input type="number" id="zpr" min="0" step="0.01"></label></div><div class="row" style="margin-bottom:16px"><button class="btn pri" data-a="zsave">Zutat speichern</button><span class="small" id="zmsg"></span></div>`}
let M=null,lastAdd='reis',hmsg='',hq='';
const unitOf=id=>{const a=Z()[id];return a?(a[1]==='Stk'?'Stk':a[1]):''};
function stepH(r,t){const m={};for(const[id,b]of r.i)m[id]=qp(id,b,M.f)*M.n;return fill(t,m)}
function sheet(){const r=R(M.id);if(!r){closeOv();return}const f=M.f,nu=nut(r.i,f),ctx=M.s!=null&&M.d!=null,z=Z();
const alt=ctx?all().filter(x=>x.s.includes(M.s)&&(x.id===r.id||keepOK(x,gOf(M.d)))).sort((a,b)=>a.n.localeCompare(b.n,'de')):[];
$('sheet').innerHTML=`<div class="hd"><h2>${esc(r.n)}</h2><div class="row"><button class="star${S.fav.includes(r.id)?' on':''}" data-a="fav" data-id="${esc(r.id)}" aria-label="Favorit">★</button><button class="btn" data-a="close">Schließen</button></div></div>
<p class="small" style="margin:6px 0 0">${esc(tags(r))} · hält ca. ${r.h} Tage im Kühlschrank${ctx?' · '+SL[M.s]+' '+gOf(M.d).map(d=>DAYS[d]).join(', '):''}</p>
<div class="row" style="margin-top:14px;gap:16px"><span>Portionsgröße <span class="step"><button data-a="mf" data-v="-0.25" aria-label="kleiner">−</button><b>×${nf(f,2)}</b><button data-a="mf" data-v="0.25" aria-label="größer">+</button></span></span><span>Portionen <span class="step"><button data-a="mn" data-v="-1" aria-label="weniger">−</button><b>${M.n}</b><button data-a="mn" data-v="1" aria-label="mehr">+</button></span></span></div>
<div class="big"><div><b>${nf(nu.kcal)}</b><span>kcal pro Portion</span></div><div><b>${nf(nu.p)} g</b><span>Eiweiß</span></div><div><b>${nf(nu.kh)} g</b><span>Kohlenhydrate</span></div><div><b>${nf(nu.f)} g</b><span>Fett</span></div></div>
<h3>Zutaten für ${M.n} ${M.n===1?'Portion':'Portionen'}</h3><table><tbody>${r.i.map(([id,b])=>z[id]?`<tr><td>${esc(z[id][0])}${(S.home[id]||0)>0&&!X(id).sp?' <span class="ok">· zu Hause</span>':''}</td><td class="r">${amtOnly(id,qp(id,b,f)*M.n)}</td></tr>`:'').join('')}</tbody></table>
<h3>Zubereitung</h3><ol class="steps">${r.st.map(s=>`<li>${stepH(r,s)}</li>`).join('')}</ol>
${(()=>{const q={};for(const[id,b]of r.i)q[id]=qp(id,b,f)*M.n;return boxHtml(r,q,M.n)})()}
${ctx?`<div class="row" style="margin:16px 0"><button class="btn pri" data-a="mroll">Neu würfeln</button><button class="btn" data-a="mlock">${S.locks[lk(M.s,M.d)]?'Entsperren':'Sperren'}</button><label class="grp" style="flex:1 1 220px"><span class="lab">Oder gezielt tauschen</span>${sel('mswap',alt.map(x=>[x.id,x.n]),r.id)}</label></div>`:''}
${keepOK(r,[0,1,2,3,4])?'':`<p class="small">Hält nur ${r.h} Tage und lässt sich nicht einfrieren. Beim Würfeln kommt es darum nur an Tage, bis zu denen es hält, damit du nur einmal kochen musst.</p>`}<div class="row">${keepOK(r,[0,1,2,3,4])?r.s.map(s=>`<button class="btn" data-a="plan" data-s="${s}">Für ${SL[s]} Mo–Fr einplanen</button>`).join(''):''}<button class="btn" data-a="ckone">Gekocht: ${M.n} ${M.n===1?'Portion':'Portionen'} vom Vorrat abziehen</button>${r.own?'<button class="btn" data-a="odelr">Eigenes Rezept löschen</button>':''}</div>`}
function openR(id,s,d){const r=R(id);if(!r)return;const sl=s!=null?s:(r.s.find(x=>S.slots[x])||r.s[0]);M={id,s,d,f:fac(r,sl),n:d!=null?gOf(d).length:5};sheet();$('ov').hidden=false}
function closeOv(){$('ov').hidden=true;M=null}
function fixFresh(){const used=new Set(Object.values(S.plan).flat().filter(Boolean));for(const s of active())for(const g of groups()){const r=R(S.plan[s][g[0]]);if(!r||keepOK(r,g)||S.locks[s+g[0]])continue;const id=pick(s,used,Object.assign({},S.home),g);for(const d of g)S.plan[s][d]=id;if(id)used.add(id)}}
function emptyPick(s,d){const c=all().filter(r=>r.s.includes(s)&&keepOK(r,gOf(d)));if(c.length){setGroup(s,d,c[0].id);soft();openR(c[0].id,s,d)}}
let armed=false;
function render(pop){fixFresh();tabs();kpis();wctl();week(pop);shakev();kochplan();rctl();rlist();shopv();statv();homev();needv();save()}
function soft(){kpis();week();shakev();kochplan();rlist();shopv();statv();needv();save()}
document.addEventListener('click',e=>{if(e.target.closest('input,select,textarea'))return;const t=e.target.closest('[data-a]');if(!t)return;const a=t.dataset.a,v=t.dataset.v,g=t.dataset.g;
switch(a){
case'tab':S.tab=v;tabs();if(v==='kochplan')kochplan();save();window.scrollTo(0,0);break;
case'slot':S.slots[v]=!S.slots[v];if(S.slots[v]&&!S.plan[v].some(Boolean))rollSlot(v);render();break;
case'wf':S.f[g]=v;render();break;
case'wt':S.taste[g]=v;render();break;
case'wp':S.pf[g]=v;render();break;
case'use':{const i=S.use.indexOf(v);if(i<0)S.use.push(v);else S.use.splice(i,1);wctl();save();break}
case'useclr':S.use=[];wctl();save();break;
case'roll':rollAll();render(true);break;
case'roll2':rollAll();S.tab='woche';render(true);window.scrollTo(0,0);break;
case'clear':S.plan=blankPlan();S.locks={};render();break;
case'cell':{const s=t.dataset.s,d=+t.dataset.d,id=S.plan[s][d];if(id)openR(id,s,d);else emptyPick(s,d);break}
case'rf':S.rf[g]=v;rctl();rlist();save();break;
case'rfav':S.rf.fav=!S.rf.fav;rctl();rlist();save();break;
case'rand':{const m=rmatch();if(!m.length){S.rid=null;$('rand').innerHTML='<p class="small">Kein Rezept passt zu diesen Filtern.</p>';break}let c=m.filter(r=>r.id!==S.rid);if(!c.length)c=m;S.rid=c[Math.floor(Math.random()*c.length)].id;rlist();save();break}
case'fav':{const id=t.dataset.id,i=S.fav.indexOf(id);if(i<0)S.fav.push(id);else S.fav.splice(i,1);rlist();save();if(M)sheet()}break;
case'open':openR(t.dataset.id);break;
case'close':closeOv();break;
case'cpd':{const cp=cpS(),k=t.dataset.k;cp.d=cp.d||{};if(cp.d[k])delete cp.d[k];else cp.d[k]=1;t.classList.toggle('dn',!!cp.d[k]);t.querySelector('.cbx').textContent=cp.d[k]?'✓':'';save();break}
case'cpr':{cpS().d={};kochplan();save();break}
case'cpx':{const cp=cpS(),id=t.dataset.id;if(cp.ex[id])delete cp.ex[id];else cp.ex[id]=1;kochplan();save();break}
case'mf':M.f=Math.min(3,Math.max(.25,M.f+ +v));sheet();break;
case'mn':M.n=Math.min(14,Math.max(1,M.n+ +v));sheet();break;
case'mroll':{delete S.locks[lk(M.s,M.d)];rollSlot(M.s,M.d);const id=S.plan[M.s][M.d];soft();if(id){M.id=id;M.f=fac(R(id),M.s);sheet()}else closeOv();break}
case'mlock':{const key=lk(M.s,M.d);if(S.locks[key])delete S.locks[key];else S.locks[key]=true;soft();sheet();break}
case'plan':{const s=t.dataset.s;S.slots[s]=true;for(let d=0;d<5;d++)S.plan[s][d]=M.id;for(const g0 of groups())S.locks[s+g0[0]]=true;closeOv();S.tab='woche';render(true);break}
case'odelr':S.own=S.own.filter(r=>r.id!==M.id);for(const s of Object.keys(SL))S.plan[s]=S.plan[s].map(x=>x===M.id?null:x);closeOv();render();break;
case'got':{const id=t.dataset.id;if(S.got[id])delete S.got[id];else S.got[id]=1;shopv();save();break}
case'preset':S.price={};save();kpis();shopv();statv();break;
case'ungot':S.got={};for(const x of S.extra||[])x.g=false;shopv();save();break;
case'spadd':{const a=Math.round((+$('spa').value||0)*100)/100,d=$('spd').value||today();if(!(a>0)){$('spmsg').textContent='Bitte einen Betrag eingeben.';break}const xs=shop().xs,clr=!!($('spx')&&$('spx').checked);S.spent=S.spent||[];S.spent.push({d,a,n:$('spn').value.trim(),x:Math.round(Math.min(xs,a)*100)/100});if(clr)S.extra=[];S.smon=d.slice(0,7);save();kpis();shopv();statv();$('spmsg').textContent=eur(a)+' eingetragen'+(clr?', Extras von der Liste genommen.':'.');break}
case'spdel':{S.spent.splice(+t.dataset.i,1);save();kpis();statv();break}
case'tostat':S.tab='stat';S.smon='';tabs();statv();save();window.scrollTo(0,0);break;
case'xadd':{const n=$('xn').value.trim(),pr=Math.round((+$('xp').value||0)*100)/100;if(!n||!(pr>0)){$('xmsg').textContent='Bitte Name und Preis eingeben.';break}S.extra=S.extra||[];S.extra.push({n,q:$('xq').value.trim(),p:pr});save();kpis();shopv();statv();$('xmsg').textContent=n+' ('+eur(pr)+') hinzugefügt.';break}
case'xdel':{S.extra.splice(+t.dataset.i,1);save();kpis();shopv();statv();break}
case'xgot':{const x=S.extra[+t.dataset.i];if(x){x.g=!x.g;save();shopv()}break}
case'hzero':S.home={};homev();soft();break;
case'hadd':{const id=$('hadd').value,q=+$('haddq').value;lastAdd=id;if(!(q>0)){hmsg='Bitte eine Menge eingeben.';homev();break}S.home[id]=Math.round(((S.home[id]||0)+q)*10)/10;hmsg='+ '+(X(id).gs?amtPc(id,q):label(id,q))+' → jetzt '+(X(id).gs?amtPc(id,S.home[id]):label(id,S.home[id]))+' zu Hause.';homev();soft();break}
case'hnew':{const n=$('hnn').value.trim(),u=$('hnu').value,q=+$('hnq').value||0;if(!n){hmsg='Bitte einen Namen eingeben.';homev();break}const id='z'+Date.now();S.ownZ[id]=[n,u,+$('hnk').value||0,+$('hnp').value||0,0,0,+$('hns').value||(u==='Stk'?1:500),+$('hnpr').value||0,$('hna').value,u==='Stk'?{sg:n,pl:n}:{}];if(q>0)S.home[id]=q;lastAdd=id;hmsg=n+' angelegt'+(q>0?' ('+nf(q)+' '+u+' zu Hause)':'')+'. Du findest es auch bei den Zutaten für eigene Rezepte.';render();ownf();break}
case'hdel':{e.preventDefault();const id=t.dataset.id,u=S.own.find(r=>r.i.some(x=>x[0]===id));if(u){hmsg=Z()[id][0]+' wird im Rezept „'+u.n+'“ verwendet und bleibt deshalb.';homev();break}hmsg=Z()[id][0]+' entfernt.';delete S.ownZ[id];delete S.home[id];if(lastAdd===id)lastAdd='reis';render();ownf();break}
case'ckopen':M=null;cookv();$('ov').hidden=false;break;
case'ckok':{const rows=ckRows();S.undo={home:JSON.parse(JSON.stringify(S.home)),d:Date.now(),w:'Wochenplan'};for(const r of rows){if(r.after>0)S.home[r.id]=r.after;else delete S.home[r.id]}S.cookSig=planSig();S.cookAt=new Date().toLocaleDateString('de-AT');S.got={};closeOv();render();break}
case'ckone':{const r=R(M.id);if(!r)break;S.undo={home:JSON.parse(JSON.stringify(S.home)),d:Date.now(),w:r.n+' ('+M.n+' Port.)'};const z=Z();for(const[id,b]of r.i){if(!z[id]||X(id).sp||!S.home[id])continue;let c=qp(id,b,M.f)*M.n;if(z[id][1]==='Stk')c=Math.max(1,Math.ceil(c-0.15));const v=Math.round(Math.max(0,S.home[id]-c)*10)/10;if(v>0)S.home[id]=v;else delete S.home[id]}closeOv();render();break}
case'ckundo':{if(!S.undo)break;S.home=S.undo.home;if(S.undo.w==='Wochenplan')S.cookSig=null;delete S.undo;render();break}
case'copy':{const sh=shop(),txt='Einkauf Meal Prep ('+eur(sh.sum)+')\n'+sh.rows.filter(r=>r.packs>0&&!S.got[r.id]).map(r=>'- '+r.a[0]+': '+amtS(r.id,r.buy)+' → '+r.packs+' Pkg.').concat((S.extra||[]).filter(e=>!e.g).map(e=>'- '+e.n+(e.q?' ('+e.q+')':'')+': '+eur(e.p))).join('\n');const m=$('cpmsg');try{navigator.clipboard.writeText(txt).then(()=>{m.textContent='Kopiert.'},()=>{m.textContent='Kopieren nicht erlaubt.'})}catch(err){m.textContent='Kopieren nicht erlaubt.'}break}
case'oadd':readRows();F.rows.push(['zwiebel',0.5]);ownf();break;
case'odel':readRows();F.rows.splice(+t.dataset.i,1);ownf();break;
case'osave':{readRows();const n=$('on').value.trim(),sl=Object.keys(SL).filter(s=>$('os-'+s).checked),rows=F.rows.filter(r=>r[1]>0),msg=$('omsg');if(!n||!sl.length||!rows.length){msg.textContent='Name, mindestens eine Mahlzeit und eine Zutat angeben.';break}
S.own.push({id:'o'+Date.now(),own:1,n,s:sl,t:$('ot').value,p:$('op').value,k:$('ok').value,z:+$('oz').value||30,h:+$('oh').value||4,i:rows.map(r=>[r[0],r[1]]),st:$('ost').value.split('\n').map(x=>x.trim()).filter(Boolean)});F={rows:[['haehnchen',150],['reis',80]]};render();ownf();$('omsg').textContent='Gespeichert: '+n;break}
case'zsave':{const n=$('zn').value.trim(),msg=$('zmsg');if(!n||$('zk').value===''){msg.textContent='Name und kcal angeben.';break}const u=$('zu').value;S.ownZ['z'+Date.now()]=[n,u,+$('zk').value,+$('zp').value||0,+$('zc').value||0,+$('zfat').value||0,+$('zs').value||1,+$('zpr').value||0,'Sonstiges',u==='Stk'?{sg:n,pl:n}:{}];save();ownf();zf();homev();$('zmsg').textContent='Gespeichert: '+n+'. Steht jetzt bei den Rezept-Zutaten und unter „Zu Hause“.';break}
}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&M)closeOv();const t=e.target;if(e.key==='Enter'&&t.classList&&t.classList.contains('rc'))openR(t.dataset.id)});
function readRows(){F.rows=F.rows.map((r,i)=>{const s=$('oi-'+i),q=$('oq-'+i);return[s?s.value:r[0],q?+q.value:r[1]]})}
document.addEventListener('change',e=>{const t=e.target,c=t.dataset.c;if(!c)return;const p=S.prof;
switch(c){
case'cpon':cpS().on=t.checked;kochplan();save();break;
case'ckbuy':CK.buy=t.checked;cookv();break;case'ckshake':CK.shake=t.checked;cookv();break;
case'wk':S.f.k=t.value;render();break;case'wz':S.f.z=+t.value;render();break;
case'wv':S.varty=+t.value;S.locks={};regroup();render();break;
case'shake':S.shake=t.checked;render();break;case'shakeShop':S.shakeShop=t.checked;render();break;
case'useHome':S.useHome=t.checked;save();break;
case'useadd':if(t.value&&!S.use.includes(t.value)){S.use.push(t.value);wctl();save()}break;
case'hadd':lastAdd=t.value;$('haddu').textContent=unitOf(t.value);break;
case'h':{const id=t.dataset.id,v=Math.max(0,+t.value||0);if(v)S.home[id]=v;else delete S.home[id];t.closest('.hrow').classList.toggle('has',v>0);soft();break}
case'smon':S.smon=t.value;statv();save();break;
case'pp':{const id=t.dataset.id,v=Math.round((parseFloat(String(t.value).replace(',','.'))||0)*100)/100;S.price=S.price||{};if(v>0&&Math.abs(v-basePrice(id))>0.001)S.price[id]=v;else delete S.price[id];save();kpis();shopv();statv();break}
case'rk':S.rf.k=t.value;rlist();save();break;case'rz':S.rf.z=+t.value;rlist();save();break;
case'nsex':p.sex=t.value;soft();break;case'nage':p.age=+t.value||p.age;soft();break;case'ncm':p.cm=+t.value||p.cm;soft();break;case'nkg':p.kg=+t.value||p.kg;soft();break;
case'nact':p.act=+t.value;soft();break;case'ngoal':p.goal=+t.value;soft();break;case'npkg':p.pkg=+t.value;soft();break;
case'mswap':if(M){setGroup(M.s,M.d,t.value);S.locks[lk(M.s,M.d)]=true;M.id=t.value;M.f=fac(R(t.value),M.s);soft();sheet()}break}});
document.addEventListener('input',e=>{const t=e.target;if(t.dataset.c==='bw'){const n=+t.dataset.n,v=+t.value,o=t.parentNode.querySelector('.bwo');if(o)o.innerHTML=v>0?'→ je Box <b>'+nf(r5(v/n))+' g</b>':'';return}if(e.target.dataset.c==='rq'){S.rf.q=e.target.value;rlist();save()}if(e.target.id==='hq'){hq=e.target.value;hfilter()}});
$('ov').addEventListener('click',e=>{if(e.target.id==='ov')closeOv()});
document.addEventListener('toggle',e=>{const t=e.target;if(t.dataset&&t.dataset.t==='use'){S.useOpen=t.open;save()}},true);
/* Weitere Teile nachladen (in der Web-App; im Artefakt sind sie schon eingebettet) */
if(document.currentScript&&document.currentScript.src)for(const f of['rezepte3.js','shakes.js','kochplan.js','tracker.js']){const s=document.createElement('script');s.src=f+'?v=12';s.async=false;document.head.appendChild(s)}
