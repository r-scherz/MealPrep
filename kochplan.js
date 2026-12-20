/* ===== Kochplan, Boxen, Aufbewahrung, Fertig gekocht (lädt nach app.js und shakes.js) ===== */
/* Datenkorrektur: Tofu-Schritt ohne Subjekt */
{const r=BASE.find(x=>x.id==='r15');if(r&&r.st[2]&&r.st[2].startsWith('In 2 cm'))r.st[2]='Den Tofu in 2 cm Würfel schneiden und nach Wunsch in {staerke} wälzen.'}
{const nb=document.querySelector('#tabs [data-v=rezepte]');if(nb&&!document.querySelector('#tabs [data-v=kochplan]'))nb.insertAdjacentHTML('beforebegin','<button data-a="tab" data-v="kochplan" role="tab">Kochplan</button>');const vr=$('v-rezepte');if(vr&&!$('v-kochplan'))vr.insertAdjacentHTML('beforebegin','<section class="band view" id="v-kochplan" hidden><div id="kplan"></div></section>')}
{const st=document.createElement('style');st.textContent='.kp{list-style:none;padding:0;margin:6px 0 10px}.kp li{display:flex;gap:10px;align-items:flex-start;padding:9px 4px;border-bottom:1px solid var(--line,#e5e0d8);cursor:pointer;line-height:1.45}.kp li .cbx{flex:0 0 22px;height:22px;border:2px solid currentColor;border-radius:6px;display:inline-flex;align-items:center;justify-content:center;font-weight:700;opacity:.7;margin-top:1px}.kp li.dn{opacity:.45}.kp li.dn>span:last-child{text-decoration:line-through}.kp .nr{margin-right:2px}.tagd{display:inline-block;font-size:12px;font-weight:600;padding:1px 7px;border-radius:999px;background:var(--card,#f3efe8);margin-right:2px}.ph{display:flex;align-items:baseline;gap:10px;flex-wrap:wrap;margin-top:26px}.ph>span:first-child{display:inline-flex;width:30px;height:30px;border-radius:50%;background:var(--ink,#222);color:var(--bg,#fff);align-items:center;justify-content:center;font-size:16px;flex:0 0 30px}.kpd{background:var(--card,#f3efe8);border-radius:14px;padding:12px 14px;margin:10px 0}.kph{display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;align-items:baseline}.kpn{margin:6px 0 0}.kpd .kp li{border-color:rgba(0,0,0,.08)}.kpsum{margin:12px 0;background:var(--card,#f3efe8);border-radius:14px;padding:10px 14px}.kpsum summary{cursor:pointer}.kpsum table{margin-top:6px}.boxl{margin:8px 0 2px}.bwd summary{cursor:pointer;font-size:14px;opacity:.8}.stor{margin-top:8px;display:grid;gap:4px;font-size:15px}.bdg{display:inline-block;font-size:12px;font-weight:700;padding:1px 8px;border-radius:999px;background:#d7efe0;color:#14532d}.bdg.tk{background:#1e3a8a;color:#fff}.bdg.fr{background:#fde68a;color:#78350f}.sgrid{width:100%}.sgrid th,.sgrid td{padding:6px 4px;vertical-align:top;text-align:left}';document.head.appendChild(st)}
/* ===== Einfrieren und Auftauen ===== */
/* Gerichte, bei denen nur ein Teil in den Tiefkühler darf */
const FZT={r4:'Sauerrahm und Käse nicht mit einfrieren. Am Kochtag gleich in eine kleine Extra-Box, im Kühlschrank halten sie bis Freitag.',r13:'Nur die Tomaten-Paprika-Sauce einfrieren. Für die Tiefkühl-Tage die Eier am Kochtag 9 Min. hart kochen und ungeschält in den Kühlschrank (halten eine Woche). Beim Aufwärmen halbiert in die heiße Sauce legen. Brot in Scheiben mit einfrieren.',r16:'Nur das Gröstl einfrieren. Die hart gekochten Eier ungeschält in den Kühlschrank, sie halten eine Woche.',r54:'Nur Huhn und Reis einfrieren. Feta und Tzatziki (ohne Gurke, die macht ihn wässrig) am Kochtag in kleine Extra-Boxen, halten im Kühlschrank bis Freitag. Tomaten ganz lassen und in der Arbeit halbieren.',r71:'Hackschnitten und Reis einfrieren. Das Tzatziki für diese Tage ohne Gurke anrühren (Joghurt, Knoblauch, Salz) und in eine kleine Extra-Box, hält im Kühlschrank bis Freitag.',r104:'Pute und Couscous einfrieren. Das Tzatziki für diese Tage ohne Gurke anrühren (Joghurt, Knoblauch, Salz) und in eine kleine Extra-Box, hält im Kühlschrank bis Freitag.',r80:'Sauerrahm nicht mit einfrieren. Am Kochtag in eine kleine Extra-Box, hält im Kühlschrank bis Freitag.',r117:'Nur die Faschiertes-Füllung einfrieren. Käse, Mais und Sauerrahm am Kochtag in Extra-Boxen (halten bis Freitag), Tomaten ganz lassen und in der Arbeit schneiden. Wraps erst beim Essen füllen.',r121:'Eiernockerl im Ganzen einfrieren. Das Ei wird beim Aufwärmen etwas fester, schmeckt aber gut.',r118:'Huhn, Bulgur und Zucchini einfrieren. Die Joghurt-Sauce am Kochtag in eine kleine Extra-Box, hält im Kühlschrank bis Freitag.'};
const fzCat=r=>{const ids=r.i.map(x=>x[0]);if(FRESH(r))return'nein';if(FZT[r.id])return'teil';if(/suppe|eintopf/i.test(r.n))return'suppe';if(r.p==='fisch')return'fisch';if(/muffin|frittata|omelett/i.test(r.n))return'ei';if(ids.includes('wraps'))return'wrap';
if(r.t==='süß'&&ids.some(x=>['milchreis','griess','haferfl'].includes(x))&&!/muffin|baked|gebacken|auflauf|riegel|kugel|pancake/i.test(r.n))return'brei';if(r.t==='süß')return'suess';if(/auflauf|blech|ofen/i.test(r.n))return'ofen';if(ids.some(x=>['sauerrahm','kochobers','frischk'].includes(x)))return'rahm';return'pfanne'};
const FZ1='Am Vorabend die Box vom Tiefkühler in den Kühlschrank stellen, nicht bei Zimmertemperatur auftauen.';
const FZH={pfanne:['Mikrowelle 600–800 W: Deckel locker drauf, 3 Min., umrühren, noch 1–2 Min., bis es in der Mitte dampft.','Reis oder Nudeln vorher mit 1 EL Wasser beträufeln, dann werden sie nicht trocken.'],
rahm:['Mikrowelle 600 W: 2 Min., kräftig umrühren, noch 1–2 Min.','Rahmsaucen trennen sich nach dem Einfrieren manchmal. Gut umrühren und einen Schuss Milch dazu, dann wird sie wieder cremig.'],
suppe:['Mikrowelle 800 W: 3 Min., umrühren, noch 2–3 Min., bis sie überall kocht. Gefäß nur zu zwei Dritteln füllen.','Ist sie zu dick geworden, einen Schuss Wasser dazu.'],
fisch:['Mikrowelle nur 450–600 W: 2 Min., umrühren bzw. wenden, noch 1–2 Min. Zu viel Leistung macht Fisch trocken und zäh.','Fisch nach dem Auftauen am selben Tag essen.'],
ofen:['Mikrowelle 600 W: 3 Min., kurz rasten lassen, noch 1–2 Min.','Zu Hause schmeckt es besser im Backofen: 180 °C, abgedeckt, 15–20 Min. Erdäpfel werden nach dem Einfrieren etwas weicher, das ist normal.'],
wrap:['Mikrowelle 600 W: 1–1,5 Min. Zu Hause besser in der Pfanne ohne Fett, 2–3 Min. pro Seite, dann wird er wieder knusprig.'],
ei:['Kalt essen oder Mikrowelle 600 W: 45–60 Sek. Nicht zu lange, sonst wird das Ei gummiartig.'],
brei:['Vor dem Aufwärmen einen Schuss Milch dazu und umrühren.','Mikrowelle 600 W: 1 Min., umrühren, noch 30–60 Sek.'],
suess:['Kalt essen oder kurz aufwärmen: Mikrowelle 600 W, 30–60 Sek.','Pancakes, Palatschinken und Muffins gehen auch direkt aus dem Tiefkühler: 1–1,5 Min. Mikrowelle oder im Toaster.']};
function fzHow(r){const c=fzCat(r);if(c==='nein')return'<p class="small">Nicht zum Einfrieren geeignet (rohes Gemüse, Joghurt- oder Topfensaucen, Eier oder Salat werden nach dem Auftauen wässrig bzw. gummiartig). Diese Portionen frisch machen.</p>';
const h=FZH[c==='teil'?'pfanne':c];return`${c==='teil'?`<p class="small"><b>Nur teilweise:</b> ${esc(FZT[r.id])}</p>`:''}<ol class="steps" style="font-size:15px;margin:6px 0">
<li><b>Einfrieren:</b> ganz auskühlen lassen (höchstens 2 Std.), Box zu, mit Gericht und Datum beschriften. Hält im Tiefkühler 2–3 Monate.</li><li><b>Auftauen:</b> ${FZ1}</li>${h.map((x,i)=>`<li>${i?'':'<b>Aufwärmen:</b> '}${x}</li>`).join('')}
<li>Vergessen aufzutauen? Direkt aus dem Tiefkühler: Auftaustufe der Mikrowelle 6–8 Min., dann wie oben aufwärmen.</li><li>Aufgetautes nicht wieder einfrieren und innerhalb von 24 Std. essen.</li></ol>`}
/* Im Rezept: Abschnitt „Einfrieren“ */
{const _sh=sheet;sheet=function(){_sh();const r=M&&R(M.id);if(!r)return;const p=[...$('sheet').querySelectorAll('p.small')].find(x=>x.textContent.startsWith('Schätzung'));const c=fzCat(r);
const html=`<h3>Einfrieren${c==='nein'?': nein':c==='teil'?': teilweise':': ja'}</h3>${c==='nein'?fzHow(r):`<details class="bwd"><summary>Vom Tiefkühler bis aufs Teller</summary>${fzHow(r)}</details>`}`;if(p)p.insertAdjacentHTML('afterend',html)}}
/* Hinweis im Kochplan, wenn Portionen später frisch gemacht werden */
const lateNote=D=>{if(!FRESH(D.r))return'';const late=D.days.filter(([s,d])=>d+1>D.r.h&&d>0).map(([s,d])=>DAYS[d]);if(!late.length)return'';const early=D.n-late.length;return`<b>Frisch machen:</b> Für ${esc(late.join(', '))} nicht einfrieren. ${early>0?`Heute nur ${early} ${early===1?'Portion':'Portionen'} fertig machen, die`:'Die'} Zutaten dafür kühl lagern und am Vorabend bzw. Morgen frisch zubereiten.`};
/* ===== Aufteilen in Boxen ===== */
const YF={reis:2.5,nudeln:2.2,couscous:2.2,linsen:2.3,haehnchen:.75,pute:.75,rind:.75,gulasch:.7,schwein:.75,speck:.6,champ:.6,zwiebel:.6,zucchini:.8,spinat:.6,kraut:.6,passiert:.8,milch:.9,karotten:.9,paprika:.85,brokkoli:.9,asiagem:.85,tomaten:.8,erbsen:.95};
const PCW={eier:55,banane:120,apfel:150,paprika:150,zwiebel:100,gurke:400,knobl:4};
const PIECE=['lachs','wraps'];
const r5=g=>Math.max(5,Math.round(g/5)*5);
/* Was getrennt in die Box kommt (Topping, Extra-Box, ganz mitnehmen): pro Box ausweisen statt im Gericht verstecken */
const EXS=/extra|Extra-|mitnehmen|einpacken|dazupacken|beim Essen/i,EXT=/(?<!Deckel )\b(obendrauf|drauf|drauflegen|drüberträufeln|drüberbröseln|drüber)\b/i;
function boxExtras(r,q){const groups=[],seen=new Set();let boxed=false;const ids=s=>[...s.matchAll(/\{(\w+)\}/g)].map(m=>m[1]).filter(id=>q[id]&&!X(id).sp&&!X(id).gw&&!PIECE.includes(id)&&!seen.has(id));
const add=l=>{for(const id of l){seen.add(id);groups.push({l:null,ids:[id]})}};
for(const t of r.st){if(t===COOL||t===AUF||t.includes(COOL)||/^Aufwärmen/.test(t))continue;
const lm=t.match(/^([A-ZÄÖÜ][\wäöüß-]{2,18}):\s/);
if(lm&&(/Box/.test(t)||EXS.test(t))){const g=ids(t);if(g.length){g.forEach(id=>seen.add(id));groups.push({l:lm[1],ids:g})}continue}
for(const sn of t.split(/(?<=\.)\s+(?=[A-ZÄÖÜ{])/)){const bi=sn.search(/Box/);
if(EXS.test(sn))add(ids(sn));
else if(bi>=0)add(ids(sn.slice(bi)));
else if(boxed&&EXT.test(sn))add(ids(sn));
if(bi>=0)boxed=true}}
return groups}
const exW=(id,q)=>{const a=Z()[id];return(a[1]==='Stk'?q*(PCW[id]||X(id).gs||50):q)*(YF[id]||1)};
const gR=g=>g<20?Math.max(1,Math.round(g)):g<100?Math.round(g/5)*5:Math.round(g/10)*10;
const exTxt=(e,q,n)=>{if(e.l)return`${esc(e.l)} ca. ${nf(gR(e.ids.reduce((x,id)=>x+exW(id,q[id]),0)/n))} g`;const id=e.ids[0],a=Z()[id],k=q[id]/n;
if(a[1]==='Stk'&&!X(id).gs)return`${half(k)} ${esc(k<=1?X(id).sg:X(id).pl)}`;if(X(id).gs)return`${esc(short(id))} ${nf(gR(k*X(id).gs))} g`+(k>=.4?` (≈ ${half(k)} ${esc(k<=1?X(id).sg:X(id).pl)})`:'');
return`${esc(short(id))} ${nf(gR(k))} ${a[1]==='ml'?'ml':'g'}`};
function boxParts(r,q){const z=Z(),side=r.st.includes(REIS)&&q.reis?'reis':r.st.includes(NUD)&&q.nudeln?'nudeln':null;let main=0,sd=0;const pcs=[],ex=boxExtras(r,q),exS=new Set(ex.flatMap(e=>e.ids));
for(const id in q){const a=z[id];if(!a||X(id).sp||exS.has(id))continue;if(PIECE.includes(id)){pcs.push(id);continue}const g=(a[1]==='Stk'?q[id]*(PCW[id]||X(id).gs||50):q[id])*(YF[id]||1);if(id===side)sd+=g;else main+=g}
return{side,sd,main,pcs,ex}}
const bwIn=n=>`<span class="row" style="gap:6px;margin-top:4px"><span class="small">Selbst gewogen:</span><input type="number" data-c="bw" data-n="${n}" inputmode="decimal" min="0" step="10" placeholder="g gesamt" style="width:110px;min-height:36px;padding:4px 6px" aria-label="Gewogene Gesamtmenge in Gramm"><span class="bwo small"></span></span>`;
function boxHtml(r,q,n,compact){const b=boxParts(r,q),z=Z(),row=(l,g)=>`<tr><td>${l}<br>${bwIn(n)}</td><td class="r">ca. ${nf(rg(g))} g</td><td class="r"><b>ca. ${nf(r5(g/n))} g</b></td></tr>`;
let t=`<table style="margin-top:6px"><thead><tr><th>Was</th><th class="r">gesamt</th><th class="r">je Box</th></tr></thead><tbody>`;
if(b.side)t+=row(b.side==='reis'?'Reis (gekocht)':'Nudeln (gekocht)',b.sd);
if(b.main>1)t+=row(b.side?'Alles andere (Pfanne, Sauce)':'Fertiges Gericht',b.main);
for(const id of b.pcs){const k=q[id]/n;t+=`<tr><td>${esc(z[id][0])}</td><td class="r">${amtOnly(id,q[id])}</td><td class="r"><b>${nf(k,k%1?1:0)} ${esc(k===1?X(id).sg:X(id).pl)}</b></td></tr>`}
for(const e of b.ex)t+=`<tr><td>${e.l?esc(e.l):esc(z[e.ids[0]][0])} <span class="small">(extra)</span></td><td class="r">${e.l?'':amtOnly(e.ids[0],q[e.ids[0]])}</td><td class="r"><b>${exTxt(e,q,n)}</b></td></tr>`;
t+='</tbody></table>';
return`${compact?'':`<h3>Aufteilen in ${n} ${n===1?'Box':'Boxen'}</h3>`}${t}<p class="small" style="margin:6px 0 0">Schätzung aus den Rohmengen: Reis und Nudeln nehmen Wasser auf, Fleisch und Gemüse verlieren beim Braten. Am genauesten: leeren Topf wiegen, nach dem Kochen voll wiegen, die Differenz bei „Selbst gewogen“ eintragen. Dann wird genau durch ${n} geteilt.</p>`}
/* ===== Gesamt-Kochplan: alle Gerichte der Woche in einem Ablauf ===== */
const PREPW=/(schneiden|würfeln|hacken|reiben|schälen|halbieren|vierteln|entkernen|putzen|abwiegen|trocken tupfen|abspülen)/i;
const HEATW=/(brat|koch|Pfanne|Topf|Ofen|Blech|erhitz|köchel|röst|gar(en|t)|dünst|anbrat|aufkoch|schmor|back|Mikrowelle|verrühr|vermisch|mischen|lassen|füllen|Boxen)/i;
const AUFW=t=>t===AUF||/^Aufwärmen/.test(t)||/\b(600|800)\s*W\b/.test(t);
const COOKW=/(brat|koch|Ofen|back|köchel|erhitz|gar(en|t)|dünst|schmor|röst)/i;
const ovT=D=>{for(const t of D.r.st){const m=t.match(/(\d{3})\s*°C\s*(Umluft|Ober-\/Unterhitze)?/);if(m)return m[1]+' °C'+(m[2]?' '+m[2]:'')}return''};
const OVENW=/(Backofen|Ofen|Blech|vorheizen)/;
const cpS=()=>{S.cp=S.cp||{on:true,ex:{}};S.cp.ex=S.cp.ex||{};return S.cp};
function cpDishes(){const m={};for(const s of active())for(const g of groups()){const id=S.plan[s][g[0]],r=R(id);if(!r)continue;const f=fac(r,s),n=g.length;
if(!m[id])m[id]={r,n:0,q:{},w:[],days:[]};const D=m[id];D.n+=n;for(const d of g)D.days.push([s,d]);D.w.push(SL[s]+' '+g.map(d=>DAYS[d]).join(', '));for(const[z,b]of r.i)D.q[z]=(D.q[z]||0)+qp(z,b,f)*n}
return Object.values(m)}
const FR={'2/3':2/3,'1/3':1/3,'3/4':3/4,'1/4':1/4,'der Hälfte':.5};
/* Realistische Mengen: Hinweise, wenn Pfanne, Blech oder Auflaufform für die Menge zu klein sind */
const RW=(m,ids)=>ids.reduce((x,id)=>x+(m[id]?(id==='lachs'?m[id]*125:(X(id).gs?m[id]*X(id).gs:(Z()[id]&&Z()[id][1]==='Stk'?m[id]*60:m[id]))):0),0);
const MEATI=['haehnchen','pute','rind','gulasch','schwein','gemfasch','rindstr','garnelen','seelachs','lachs','tofu'];
const BLECHI=MEATI.concat(['kartoffel','zucchini','brokkoli','karotten','kicher','paprika','bohnengr','tomaten','zwiebel']);
const realHint=(t,m)=>{let h='';const meat=RW(m,MEATI);
if(/Pfanne|Wok/.test(t)&&/brat/.test(t)&&!/Durchg|ohne Fett|Blech/.test(t)&&/Huhn|Pute|Rind|Fleisch|Faschiert|Fisch|Garnelen|Tofu|Schwein|Medaillon|\{(haehnchen|pute|rind|rindstr|schwein|gemfasch|garnelen|seelachs|tofu)\}/.test(t)&&meat>650){const n=Math.ceil(meat/500);h+=` <span class="small">→ Bei ${nf(rg(meat))} g Fleisch/Fisch in ${n} Durchgängen braten, sonst kocht es im eigenen Saft statt zu braten.</span>`}
if(/Blech/.test(t)&&/auslegen|vorheizen/.test(t)){const w=RW(m,BLECHI),n=Math.ceil(w/1500);if(n>1)h+=` <span class="small">→ ${nf(rg(w))} g passen nicht auf ein Blech: auf ${Math.min(n,3)} Bleche verteilen, alles in einer Lage, Umluft, alle gleichzeitig. Nach der halben Zeit die Bleche tauschen.${n>3?' Mehr als 3 Bleche gehen nicht: in 2 Runden backen.':''}</span>`}
if(/Auflaufform/.test(t)&&/vorheizen|bereit|auslegen/.test(t)){const w=Object.keys(m).reduce((x,id)=>x+RW(m,[id]),0);if(w>2600)h+=` <span class="small">→ Das sind ca. ${nf(Math.round(w/100)/10,1)} kg, das passt nicht in eine Auflaufform: auf die Auflaufform und ein Blech mit hohem Rand (oder eine zweite Form) aufteilen.</span>`}
return h};
const fill=(t,m)=>realHint(t,m)?fill0(t,m)+realHint(t,m):fill0(t,m);
const fill0=(t,m)=>esc(t).replace(/(2\/3|1\/3|3\/4|1\/4|der Hälfte) vom \{(\w+)\}/g,(w,f,id)=>m[id]!=null?'<b>'+esc(label(id,m[id]*FR[f]))+'</b>':w).replace(/\{(\w+)\}/g,(_,id)=>m[id]!=null?'<b>'+esc(label(id,m[id]))+'</b>':Z()[id]?esc(short(id)):'');
const stepD=(D,t)=>fill(t,D.q);
const isOven=D=>D.r.st.some(t=>OVENW.test(t));
const passive=t=>{const m=t.match(/(\d+)\s*(?:–\d+\s*)?Min\.?[^.]*?(köcheln|schmoren|backen|im Ofen|garen|ziehen)/i)||t.match(/(köcheln|schmoren|backen)[^.]*?(\d+)\s*Min/i);if(!m)return 0;const n=+(m[1].match(/\d/)?m[1]:m[2]);return n>=15?n:0};
/* Box-Zeile für den Kochplan: kurz, Waage aufklappbar */
function boxLine(r,q,n){const b=boxParts(r,q),z=Z(),parts=[];
if(b.side)parts.push(`<b>${b.side==='reis'?'Reis':'Nudeln'} ca. ${nf(r5(b.sd/n))} g</b>`);
if(b.main>1)parts.push(`<b>${b.side?'Rest':'Gericht'} ca. ${nf(r5(b.main/n))} g</b>`);
for(const id of b.pcs){const k=q[id]/n;parts.push(`<b>${nf(k,k%1?1:0)} ${esc(k===1?X(id).sg:X(id).pl)}</b>`)}
for(const e of b.ex)parts.push(`<b>${exTxt(e,q,n)}</b>`);
const rows=[];if(b.side)rows.push([b.side==='reis'?'Reis gekocht':'Nudeln gekocht',b.sd]);if(b.main>1)rows.push([b.side?'Rest':'Gericht',b.main]);
return`<p class="boxl">Je Box: ${parts.join(' + ')}</p><details class="bwd"><summary>Mit Waage genau teilen</summary>${rows.map(([l,g])=>`<div style="margin:6px 0"><span class="small">${l}: geschätzt ca. ${nf(rg(g))} g gesamt</span>${bwIn(n)}</div>`).join('')}</details>`}
function kochplan(){const cp=cpS(),all=cpDishes(),z=Z(),el=$('kplan');if(!el)return;cp.d=cp.d||{};
const head=`<div class="ctl"><label class="tog"><input type="checkbox" data-c="cpon" ${cp.on?'checked':''}> Gesamt-Kochplan verwenden (alle Gerichte der Woche in einem Ablauf)</label></div>`;
if(!cp.on){el.innerHTML=head+'<p class="small">Aus. Du kochst jedes Rezept einzeln: im Wochenplan antippen.</p>';return}
const shc={};for(let d=0;d<5;d++)for(const id of shDay(d))shc[id]=(shc[id]||0)+1;const shIds=Object.keys(shc),shN=Object.values(shc).reduce((a,b)=>a+b,0);
if(!all.length&&!shN){el.innerHTML=head+'<p class="small">Im Wochenplan ist noch nichts geplant.</p>';return}
const sel=all.filter(D=>!cp.ex[D.r.id]),out=all.filter(D=>cp.ex[D.r.id]);
let h=head+`<div class="lab" style="margin-top:4px">Gerichte (antippen zum Ab- oder Zuwählen)</div><div class="chips" style="margin:6px 0">${all.map(D=>`<button class="chip" data-a="cpx" data-id="${esc(D.r.id)}" aria-pressed="${!cp.ex[D.r.id]}">${esc(D.r.n)} · ${D.n}</button>`).join('')}</div>${out.length?`<p class="small" style="margin:0">Einzeln gekocht: ${esc(out.map(D=>D.r.n).join(', '))}.</p>`:''}`;
const sumZ=sel.reduce((x,D)=>x+D.r.z,0),mx=sel.length?Math.max(...sel.map(D=>D.r.z)):0,est=Math.round((mx+0.45*(sumZ-mx))/5)*5;
/* Hilfen */
let no=0,dn0=0;const li=(key,html,dish)=>{const dn=!!cp.d[key];no++;if(dn)dn0++;return`<li class="${dn?'dn':''}" data-a="cpd" data-k="${esc(key)}"><span class="cbx">${dn?'✓':''}</span><span>${dish?`<span class="tagd">${esc(dish)}</span> `:''}${html}</span></li>`};
const card=(title,sub,inner,note)=>`<div class="kpd"><div class="kph"><b>${title}</b>${sub?`<span class="small">${sub}</span>`:''}</div>${note?`<p class="small kpn">${note}</p>`:''}${inner}</div>`;
const phases=[];let body='';const ph=(t,sub)=>{phases.push(t);body+=`<h3 class="ph" id="kp${phases.length}"><span>${phases.length}</span>${t}${sub?` <span class="small">${sub}</span>`:''}</h3>`};
const VORT=t=>(/Vorabend/.test(t)&&/auftauen/.test(t)&&!/(schneiden|würfeln|braten)/.test(t))||/am Vortag kochen/.test(t);
const skip=t=>t===REIS||t===NUD||AUFW(t)||t.includes(COOL)||VORT(t);
const noPre=t=>t.replace(/(Back)?[Oo]fen auf \d{3}\s*°C( Umluft| Ober-\/Unterhitze)? vorheizen(, | und |\. ?)?/,'').replace(/^\s*([a-zäöü])/,(m,c)=>c.toUpperCase()).trim();
const PREP2=/(schneiden|würfeln|hacken|reiben|schälen|halbieren|vierteln|entkernen|putzen|abwiegen|trocken tupfen|abspülen|beschweren|abtropfen)/i;
/* nur die Vorbereitungs-Schritte am Anfang eines Rezepts, damit die Reihenfolge stimmt */
const prepOf=D=>{const o=[];for(let i=0;i<D.r.st.length;i++){const t0=D.r.st[i];if(skip(t0))continue;const t=isOven(D)?noPre(t0):t0;if(t.length<3)continue;if(PREP2.test(t)&&!(HEATW.test(t)&&!/beschweren/.test(t))&&!/\bHält\b/.test(t))o.push(i);else if(COOKW.test(t)||OVENW.test(t))break}return o};
const prepI=new Map(sel.map(D=>[D,prepOf(D)]));
const sides=[['reis',REIS,2.5],['nudeln',NUD,2.2]].map(([id,c,k])=>{const ds=sel.filter(D=>D.r.st.includes(c)&&D.q[id]);return{id,k,ds,t:ds.reduce((x,D)=>x+D.q[id],0)}}).filter(x=>x.ds.length);
const rice=sides.find(x=>x.id==='reis'),pasta=sides.find(x=>x.id==='nudeln');
const cold=sel.filter(D=>!isOven(D)&&!D.r.st.some(t=>!skip(t)&&COOKW.test(t))),ovens=sel.filter(isOven).sort((a,b)=>(parseInt(ovT(a))||0)-(parseInt(ovT(b))||0)),stove=sel.filter(D=>!isOven(D)&&!cold.includes(D)).sort((a,b)=>b.r.z-a.r.z);
const units=[...new Set(ovens.map(ovT))].map(tp=>ovens.filter(D=>ovT(D)===tp)),order=[];
for(let i=0;i<Math.max(units.length,stove.length);i++){if(units[i])order.push(...units[i]);if(stove[i])order.push(stove[i])}
const split=x=>x.ds.length>1?'<br><span class="small">Gekocht aufteilen: '+x.ds.map(D=>esc(D.r.n)+' <b>ca. '+esc(nf(rg(D.q[x.id]*x.k)))+' g</b>').join(' · ')+'</span>':'';
const rest=(D,from)=>D.r.st.map((t,i)=>[t,i]).filter(([t,i])=>!skip(t)&&!prepI.get(D).includes(i)).map(([t,i])=>[from?from(t):t,i]).filter(([t])=>t.length>2);
/* Vortag */
const vt=[];for(const D of sel)D.r.st.forEach((t,i)=>{if(VORT(t))vt.push(li(D.r.id+':'+i,stepD(D,t),D.r.n))});
const frz=[];for(const D of sel)for(const[s,d]of D.days)if(d+1>D.r.h&&d>0&&!FRESH(D.r))frz.push([D,s,d]);
if(vt.length){ph('Am Vortag','geht in 10 Minuten');body+=`<ol class="kp">${vt.join('')}</ol>`}
/* Vorbereiten */
if(sel.length){ph('Vorbereiten','alles schneiden und abwiegen, bevor der Herd angeht');
const use={};for(const D of sel)for(const id in D.q){const a=z[id];if(!a||X(id).sp||(a[8]==='Öl, Saucen & Gewürze'&&!X(id).gs))continue;(use[id]=use[id]||[]).push(D)}
const shared=Object.keys(use).filter(id=>use[id].length>1).sort((a,b)=>AIS.indexOf(z[a][8])-AIS.indexOf(z[b][8])||z[a][0].localeCompare(z[b][0],'de'));
if(shared.length)body+=`<details class="kpsum"><summary><b>Zutaten für mehrere Gerichte</b> <span class="small">(${shared.length}) einmal abwiegen, dann aufteilen</span></summary><table><tbody>${shared.map(id=>{const t=use[id].reduce((x,D)=>x+D.q[id],0);return`<tr><td><b>${esc(short(id))}</b><br><span class="num">${esc(amtOnly(id,t))}</span></td><td class="small">${use[id].map(D=>esc(D.r.n)+': <b>'+esc(amtOnly(id,D.q[id]))+'</b>').join('<br>')}</td></tr>`}).join('')}</tbody></table></details>`;
for(const D of sel){const ps=prepI.get(D);if(ps.length)body+=card(esc(D.r.n),D.n+' Port.',`<ol class="kp">${ps.map(i=>li(D.r.id+':'+i,stepD(D,isOven(D)?noPre(D.r.st[i]):D.r.st[i]))).join('')}</ol>`)}
body+=`<ol class="kp">${li('p:schuessel','Geschnittenes pro Gericht in eine eigene Schüssel. Rohes Fleisch bis zum Braten in den Kühlschrank.')}</ol>`}
/* Starten */
const st2=[];
if(units.length)st2.push(li('o:'+ovT(units[0][0]),`<b>Backofen auf ${esc(ovT(units[0][0])||'laut Rezept')} vorheizen</b> (für ${esc(units[0].map(D=>D.r.n).join(' und '))}).${units[0].length>1?' Beide gleichzeitig auf zwei Schienen.':''}`));
if(rice)st2.push(li('reis',`<b>Reis im Reiskocher: ${esc(amtOnly('reis',rice.t))}</b> 2–3 Mal waschen, Wasser bis zur Markierung, einschalten. Nach dem Klick 10 Min. warmhalten, dann auflockern. Er wartet warm, bis alles fertig ist.${rice.t>700?' <b>Mehr als ca. 700 g Reis passt in die meisten Reiskocher nicht:</b> den Rest im Topf kochen (gewaschen, 1,5-fache Menge Wasser, aufkochen, zugedeckt kleinste Stufe 12 Min., dann 10 Min. ziehen lassen).':''}${split(rice)}`));
if(st2.length){ph('Starten, was lange dauert','läuft dann von allein');body+=`<ol class="kp">${st2.join('')}</ol>`}
/* Kochen */
if(order.length||pasta){ph('Kochen','Gericht für Gericht, von oben nach unten');
order.forEach((D,k)=>{const prev=order[k-1],pv=prev?Math.max(0,...prev.r.st.map(passive)):0,oi=ovens.indexOf(D),sameT=oi>0&&ovT(ovens[oi-1])===ovT(D);let note='';
if(isOven(D)&&oi>0&&!sameT)note=`<b>Ofen umstellen:</b> sobald alles bei ${esc(ovT(ovens[oi-1]))} draußen ist, auf ${esc(ovT(D))} stellen.`;
else if(sameT)note=`<b>Gleicher Ofen:</b> mit ${esc(ovens[oi-1].r.n)} gleichzeitig auf die zweite Schiene.`;
else if(prev&&(isOven(prev)||pv))note=`<b>Parallel:</b> während ${esc(prev.r.n)} ${isOven(prev)?'im Ofen ist':'köchelt ('+pv+' Min.)'}.`;
const steps=rest(D,isOven(D)?noPre:null);
body+=card(String.fromCharCode(65+k)+' · '+esc(D.r.n),D.n+' Port. · '+(isOven(D)?'Ofen '+esc(ovT(D)):'Herd'),`<ol class="kp">${steps.length?steps.map(([t,i])=>li(D.r.id+':'+i,stepD(D,t))).join(''):li(D.r.id+':z','Nur noch zusammenstellen.')}</ol>`,[note,lateNote(D)].filter(Boolean).join('<br>'))});
if(pasta)body+=card('Nudeln für alle: '+esc(amtOnly('nudeln',pasta.t)),pasta.t>500?Math.ceil(pasta.t/500)+' Töpfe, zum Schluss':'ein Topf, zum Schluss',`<ol class="kp">${li('nud','Erst kochen, wenn die Saucen fast fertig sind. '+esc(NUD.replace('{nudeln}',amtOnly('nudeln',pasta.t)+' Nudeln'))+(pasta.ds.length>1?' Vor dem Abgießen pro Sauce eine Tasse Nudelwasser aufheben.':'')+split(pasta))}</ol>`)}
/* Ohne Herd */
const coldS=cold.map(D=>[D,rest(D)]).filter(x=>x[1].length);
if(coldS.length){ph('Ohne Herd','geht auch, während etwas köchelt');for(const[D,steps]of coldS){body+=card(esc(D.r.n),D.n+' Port.',`<ol class="kp">${steps.map(([t,i])=>li(D.r.id+':'+i,stepD(D,t))).join('')}</ol>`,lateNote(D))}}
/* Shakes */
if(shN){ph('Shakes vorbereiten','trocken in Becher, am Vorabend mixen');
for(const id of shIds){const s=SHR(id),n=shc[id],dry=s.i.filter(([k])=>SHDRY.includes(k)),wet=s.i.filter(([k])=>!SHDRY.includes(k));
const days=DAYS.filter((_,d)=>shDay(d).includes(id)).join(', ');
body+=card(esc(s.n),n+' '+(n===1?'Shake':'Shakes')+' · '+days,`<ol class="kp">${dry.length?li('sh:'+id,`${n} Becher beschriften und in jeden trocken abfüllen: ${dry.map(([k,q])=>'<b>'+esc(label(k,q))+'</b>').join(', ')}. Abdecken, in den Küchenschrank.`):''}${li('shm:'+id,`Am Vorabend: ${dry.length?'Becher-Inhalt und ':''}${wet.map(([k,q])=>'<b>'+esc(label(k,q))+'</b>').join(', ')} in den Mixer, mixen, in den Shaker füllen und ab in den Kühlschrank. Morgens kurz schütteln und mitnehmen. Mit 2 Shakern kannst du auch gleich für 2 Tage mixen.`)}</ol>`)}}
/* Portionieren und Aufbewahren */
if(sel.length){ph('Portionieren und aufbewahren');
body+=`<p class="small" style="margin:4px 0 8px">${esc(COOL)} Boxen mit Gericht und Tag beschriften. Was in den Tiefkühler kommt: ganz auskühlen lassen (höchstens 2 Std.), dann sofort hinein.</p>`;
for(const D of sel){const t=D.r.st.find(x=>x.includes(COOL)),pt=t?t.replace(COOL,'').trim():'',k=[],f=[];
const fr=[];for(const[s,d]of D.days)(d+1>D.r.h&&d>0?(FRESH(D.r)?fr:f):k).push(DAYS[d]+' '+SL[s]);
const stor=`<div class="stor">${k.length?`<div><span class="bdg kue">Kühlschrank</span> ${esc(k.join(' · '))} <span class="small">(hält ${D.r.h} ${D.r.h===1?'Tag':'Tage'})</span></div>`:''}${f.length?`<div><span class="bdg tk">Tiefkühler</span> ${esc(f.join(' · '))} <span class="small">(am Vorabend in den Kühlschrank)</span></div>`:''}${fr.length?`<div><span class="bdg fr">Frisch</span> ${esc(fr.join(' · '))} <span class="small">(am Morgen zusammenstellen)</span></div>`:''}</div>`;
body+=card(esc(D.r.n),D.n+' '+(D.n===1?'Box':'Boxen'),boxLine(D.r,D.q,D.n)+(pt.length>2?`<ol class="kp">${li(D.r.id+':port',stepD(D,pt))}</ol>`:'')+stor+(f.length?`${FZT[D.r.id]?`<p class="small" style="margin:6px 0 0"><b>Nur teilweise einfrieren:</b> ${esc(FZT[D.r.id])}</p>`:''}<details class="bwd"><summary>Vom Tiefkühler bis aufs Teller</summary>${fzHow(D.r)}</details>`:''))}
/* Übersicht */
const cols=active(),grid=DAYS.map((dn,d)=>`<tr><td><b>${dn}</b></td>${cols.map(s=>{const D=sel.find(x=>x.days.some(([a,b])=>a===s&&b===d));if(!D)return'<td class="small">–</td>';const tk=d+1>D.r.h&&d>0,fs=tk&&FRESH(D.r);return`<td><span class="bdg ${fs?'fr':tk?'tk':'kue'}">${fs?'Frisch':tk?'TK':'Kühl'}</span><br><span class="small">${esc(D.r.n)}</span></td>`}).join('')}</tr>`).join('');
const nk=sel.reduce((x,D)=>x+D.days.filter(([s,d])=>!(d+1>D.r.h&&d>0)).length,0),nt=frz.length;
body+=`<div class="kpd"><div class="kph"><b>Packliste: Was in jede Box kommt</b><span class="small">pro Box, schon durch die Anzahl geteilt</span></div><div style="overflow-x:auto"><table><thead><tr><th>Gericht</th><th class="r">Boxen</th><th>Je Box</th></tr></thead><tbody>${sel.map(D=>{const b=boxParts(D.r,D.q),n=D.n,p=[];if(b.side)p.push((b.side==='reis'?'Reis':'Nudeln')+' ca. '+nf(r5(b.sd/n))+' g');if(b.main>1)p.push((b.side?'Rest':'Gericht')+' ca. '+nf(r5(b.main/n))+' g');for(const id of b.pcs){const x=D.q[id]/n;p.push(nf(x,x%1?1:0)+' '+(x===1?X(id).sg:X(id).pl))}for(const e of b.ex)p.push(exTxt(e,D.q,n));return`<tr><td>${esc(D.r.n)}</td><td class="r">${n}</td><td>${p.join(' + ')}</td></tr>`}).join('')}${Object.keys(shc).map(id=>{const s=SHR(id),dry=s.i.filter(([x])=>SHDRY.includes(x));return dry.length?`<tr><td>Shake ${esc(s.n)} <span class="small">(Becher)</span></td><td class="r">${shc[id]}</td><td>${dry.map(([x,q])=>esc(label(x,q))).join(' + ')}</td></tr>`:''}).join('')}</tbody></table></div></div>`;
body+=`<div class="kpd"><div class="kph"><b>Aufbewahrung auf einen Blick</b><span class="small">${nk} Boxen Kühlschrank${nt?' · '+nt+' Tiefkühler':''}${shN?' · '+Object.values(shc).reduce((a,b)=>a+b,0)+' Shake-Becher':''}</span></div><div style="overflow-x:auto"><table class="sgrid"><thead><tr><th></th>${cols.map(s=>`<th>${SL[s]}</th>`).join('')}</tr></thead><tbody>${grid}</tbody></table></div>
${frz.length?`<p class="small" style="margin:10px 0 4px"><b>Auftau-Erinnerungen</b></p><ol class="kp">${frz.sort((a,b)=>a[2]-b[2]).map(([D,s,d])=>li('tk:'+D.r.id+s+d,`<b>${DAYS[d-1]}-Abend:</b> ${esc(D.r.n)} (für ${DAYS[d]} ${SL[s]}) vom Tiefkühler in den Kühlschrank.`)).join('')}</ol>`:''}</div>`;
const auf={};for(const D of sel)for(const t of D.r.st)if(AUFW(t))(auf[t]=auf[t]||[]).push(D.r.n);
if(Object.keys(auf).length)body+=`<details class="kpsum"><summary><b>Aufwärmen in der Arbeit</b></summary><ul>${Object.entries(auf).map(([t,ns])=>`<li><span class="small">${esc(ns.join(', '))}:</span> ${esc(t.replace(/^Aufwärmen[^:]*:\s*/,''))}</li>`).join('')}</ul></details>`}
/* Kopf mit Überblick und Fortschritt */
const pc=no?Math.round(dn0/no*100):0;
h+=`<div class="big" style="margin:12px 0"><div><b>${sel.length}</b><span>Gerichte · ${sel.reduce((x,D)=>x+D.n,0)} Boxen</span></div>${shN?`<div><b>${shN}</b><span>Shakes</span></div>`:''}<div><b>ca. ${est} min</b><span>Kochzeit (grob)</span></div><div><b>${dn0}/${no}</b><span>Schritte erledigt</span></div></div>
<div class="bar" style="height:10px;margin:0 0 10px"><i style="width:${pc}%"></i></div>
<div class="chips" style="margin-bottom:4px">${phases.map((p,i)=>`<a class="chip" href="#kp${i+1}" style="text-decoration:none">${i+1} ${esc(p)}</a>`).join('')}</div>`;
h+=body+`<div class="row" style="margin-top:14px"><button class="btn pri" data-a="ckopen">Fertig gekocht: Vorrat buchen</button><button class="btn" data-a="cpr">Häkchen zurücksetzen</button></div><p class="small">Erledigte Schritte antippen, dann werden sie durchgestrichen.</p>`;
el.innerHTML=h}
/* ===== Fertig gekocht: Vorrat buchen ===== */
let CK={buy:true,shake:true};
const planSig=()=>JSON.stringify([S.plan,S.shake&&S.sh?S.sh:0]);
const ckFm=(id,q)=>q>0.001?(X(id).gs?amtPc(id,q):amtOnly(id,q).replace(/ \(≈.*\)$/,'')):'–';
function ckBanner(){if(!S.undo)return'';const d=new Date(S.undo.d);return`<div class="kpd" style="flex-basis:100%;display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center"><span class="small"><span class="ok">✓</span> Vorrat gebucht: ${esc(S.undo.w)}, ${esc(d.toLocaleDateString('de-AT'))} ${esc(d.toLocaleTimeString('de-AT',{hour:'2-digit',minute:'2-digit'}))}</span><button class="btn" data-a="ckundo">Rückgängig</button></div>`}
function ckRows(){const z=Z(),sh=shop(),u=used(!!(S.shake&&CK.shake)),buy={};if(CK.buy)for(const r of sh.rows)if(r.packs)buy[r.id]=r.packs*r.a[6];
const ids=[...new Set(Object.keys(u).concat(Object.keys(buy)))].filter(id=>z[id]&&!X(id).sp);
return ids.map(id=>{const stk=z[id][1]==='Stk',c0=u[id]||0,c=stk?(c0>0?Math.max(1,Math.ceil(c0-0.15)):0):c0,have=S.home[id]||0,b=buy[id]||0,raw=have+b-c;return{id,have,b,c,after:Math.max(0,Math.round(raw*10)/10),miss:raw<-0.01}}).sort((x,y)=>AIS.indexOf(z[x.id][8])-AIS.indexOf(z[y.id][8])||z[x.id][0].localeCompare(z[y.id][0],'de'))}
function cookv(){const z=Z(),rows=ckRows(),dup=S.cookSig&&S.cookSig===planSig(),nm=rows.filter(r=>r.miss).length;
$('sheet').innerHTML=`<div class="hd"><h2>Fertig gekocht?</h2><button class="btn" data-a="close">Abbrechen</button></div>
<p class="small" style="margin:6px 0 10px">So wird dein Vorrat gebucht: Was du laut Einkaufsliste gekauft hast, kommt dazu (ganze Packungen), was die Rezepte im Wochenplan verbrauchen, geht weg. Übrig bleibt der echte Stand zu Hause. Danach kannst du alles rückgängig machen.</p>
${dup?`<p class="warn" style="margin:0 0 10px">Diesen Wochenplan hast du am ${esc(S.cookAt||'')} schon gebucht. Nochmal buchen zieht alles doppelt ab.</p>`:''}
<label class="tog"><input type="checkbox" data-c="ckbuy" ${CK.buy?'checked':''}> Eingekauftes aus der Einkaufsliste zum Vorrat dazurechnen</label>
${S.shake?`<label class="tog"><input type="checkbox" data-c="ckshake" ${CK.shake?'checked':''}> Shake-Zutaten für Mo–Fr gleich mit abziehen</label>`:''}
<table style="margin-top:8px;font-size:14px"><thead><tr><th>Zutat</th><th class="r">vorher</th><th class="r">+ gekauft</th><th class="r">− gekocht</th><th class="r">danach</th></tr></thead><tbody>${rows.map(r=>`<tr><td>${esc(z[r.id][0])}${r.miss?'<br><span class="small warn">mehr verbraucht als da war</span>':''}</td><td class="r small">${ckFm(r.id,r.have)}</td><td class="r small">${r.b?'+ '+ckFm(r.id,r.b):'–'}</td><td class="r small">${r.c?'− '+ckFm(r.id,r.c):'–'}</td><td class="r"><b>${ckFm(r.id,r.after)}</b></td></tr>`).join('')}</tbody></table>
${nm?`<p class="small">Bei ${nm} Zutaten reicht der Vorrat rechnerisch nicht. Die werden auf 0 gesetzt. Hast du mehr gekauft als auf der Liste, trag den Rest danach unter „Zu Hause“ nach.</p>`:''}
<div class="row" style="margin-top:14px"><button class="btn pri" data-a="ckok">Bestätigen und Vorrat buchen</button><button class="btn" data-a="close">Abbrechen</button></div>`}
/* Fortschritt im Kochplan live mitzählen */
document.addEventListener('click',e=>{if(!e.target.closest('[data-a=cpd]'))return;const el=$('kplan'),a=el.querySelectorAll('li[data-a=cpd]').length,b=el.querySelectorAll('li.dn[data-a=cpd]').length,big=el.querySelectorAll('.big b');for(const x of big)if(/^\d+\/\d+$/.test(x.textContent))x.textContent=b+'/'+a;const i=el.querySelector('.bar i');if(i)i.style.width=(a?Math.round(b/a*100):0)+'%'});
{let miss=false;for(const s of Object.keys(SL))S.plan[s]=S.plan[s].map(id=>id&&!R(id)?(miss=true,null):id);
if(!Object.values(S.plan).some(a=>a.some(Boolean)))rollAll();else if(miss){const used=new Set(Object.values(S.plan).flat().filter(Boolean)),left=Object.assign({},S.home);for(const s of active())for(const g of groups())if(!S.plan[s][g[0]]){const id=pick(s,used,left);for(const d of g)S.plan[s][d]=id;if(id)used.add(id)}}}
render();ownf();zf();
