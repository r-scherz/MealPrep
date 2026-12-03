{
/* Zutat: [Name, Einheit, kcal, Eiweiß, KH, Fett (pro 100 g/ml bzw. pro Stk), Packungsgröße, Packungspreis, Regal, extra]
   extra: w=ganze Stück pro Portion, sg/pl=Einzahl/Mehrzahl, el=ml pro EL, d=[Inhalt, Gebinde] */
const Z0={
reis:['Reis','g',350,7,78,0.6,1000,1.79,'Trockenwaren'],
nudeln:['Nudeln (Penne, Spaghetti, Mezze Maniche …)','g',355,12.5,71,1.8,500,0.99,'Trockenwaren',{lb:'Nudeln'}],
haferfl:['Haferflocken','g',370,13.5,59,7,500,0.89,'Trockenwaren'],
couscous:['Couscous','g',360,12,72,2,500,1.49,'Trockenwaren'],
linsen:['Rote Linsen','g',340,24,50,1.5,500,1.99,'Trockenwaren'],
griess:['Weizengrieß','g',340,11,70,1,500,0.89,'Trockenwaren'],
mehl:['Mehl glatt','g',345,10,72,1,1000,0.79,'Trockenwaren'],
milchreis:['Milchreis','g',350,7,78,0.8,500,1.29,'Trockenwaren'],
walnuss:['Walnüsse','g',665,15,11,65,200,2.99,'Trockenwaren'],
chia:['Chiasamen','g',490,17,8,31,200,2.49,'Trockenwaren'],
honig:['Honig','g',305,0.4,80,0,500,3.49,'Trockenwaren'],
kartoffel:['Erdäpfel','g',75,2,15,0.1,2000,2.49,'Obst & Gemüse'],
paprika:['Paprika','Stk',45,1.5,7.5,0.5,3,1.99,'Obst & Gemüse',{sg:'Paprika',pl:'Paprika'}],
zwiebel:['Zwiebeln','Stk',40,1.2,8,0.2,10,1.29,'Obst & Gemüse',{sg:'Zwiebel',pl:'Zwiebeln'}],
karotten:['Karotten','g',40,0.8,8,0.2,1000,0.99,'Obst & Gemüse'],
champ:['Champignons','g',22,3,0.5,0.3,500,2.49,'Obst & Gemüse'],
banane:['Bananen','Stk',108,1.4,24,0.2,6,1.49,'Obst & Gemüse',{sg:'Banane',pl:'Bananen'}],
apfel:['Äpfel','Stk',78,0.5,18,0.3,6,1.99,'Obst & Gemüse',{sg:'Apfel',pl:'Äpfel'}],
haehnchen:['Hühnerbrust','g',110,23,0,1.5,1000,9.49,'Fleisch & Fisch'],
pute:['Pute (Brust/Geschnetzeltes)','g',107,24,0,1,500,6.99,'Fleisch & Fisch',{lb:'Pute'}],
rind:['Rinderfaschiertes','g',200,20,0,13,500,4.99,'Fleisch & Fisch'],
gulasch:['Rindsgulasch','g',150,21,0,7,500,6.99,'Fleisch & Fisch'],
schinken:['Kochschinken','g',110,20,1,3,200,1.99,'Fleisch & Fisch'],
lachs:['Lachsfilet (TK, je 125 g)','Stk',250,25,0,16,2,4.49,'Tiefkühl',{w:1,sg:'Lachsfilet',pl:'Lachsfilets'}],
brokkoli:['Brokkoli (TK)','g',30,3,3,0.3,750,1.79,'Tiefkühl',{lb:'Brokkoli'}],
asiagem:['TK-Gemüse (Pfannen-/Asia-Mix)','g',40,2,5,0.5,750,1.99,'Tiefkühl',{lb:'TK-Gemüse'}],
spinat:['Blattspinat (TK)','g',25,2.5,1,0.4,750,1.49,'Tiefkühl',{lb:'Blattspinat'}],
erbsen:['Erbsen (TK)','g',80,5.5,11,0.5,750,1.69,'Tiefkühl',{lb:'Erbsen'}],
beeren:['Beeren (TK)','g',45,1,8,0.4,750,3.29,'Tiefkühl',{lb:'TK-Beeren'}],
eier:['Eier','Stk',85,7.5,0.4,5.8,10,3.29,'Kühlregal',{w:1,sg:'Ei',pl:'Eier'}],
skyr:['Skyr','g',63,11,4,0.2,450,1.79,'Kühlregal'],
topfen:['Magertopfen','g',70,12,4,0.3,250,0.95,'Kühlregal'],
milch:['Milch 3,5 %','ml',64,3.3,4.8,3.5,1000,1.29,'Kühlregal',{lb:'Milch'}],
joghurt:['Naturjoghurt','g',62,4.5,4.5,3,500,0.99,'Kühlregal'],
sauerrahm:['Sauerrahm','g',160,3,4,15,250,0.89,'Kühlregal'],
kaese:['Käse gerieben','g',350,25,0,27,200,1.99,'Kühlregal',{lb:'geriebener Käse'}],
feta:['Feta','g',260,17,0.5,21,200,1.99,'Kühlregal'],
tofu:['Tofu natur','g',125,13,1.5,7.5,400,1.99,'Kühlregal',{lb:'Tofu'}],
wraps:['Tortilla-Wraps','Stk',190,5.5,31,4.5,6,1.59,'Brot',{w:1,sg:'Wrap',pl:'Wraps'}],
brot:['Vollkornbrot','g',230,7.5,40,2,500,1.69,'Brot'],
passiert:['Passierte Tomaten','g',30,1.4,5,0.2,500,0.69,'Konserven',{d:[500,'Packung','Packungen']}],
kokos:['Kokosmilch','ml',180,1.5,3,18,400,1.49,'Konserven',{d:[400,'Dose','Dosen']}],
kicher:['Kichererbsen (Dose)','g',120,7,16,2.5,240,0.89,'Konserven',{lb:'Kichererbsen',d:[240,'Dose','Dosen']}],
kidney:['Kidneybohnen (Dose)','g',105,8,14,0.5,250,0.79,'Konserven',{lb:'Kidneybohnen',d:[250,'Dose','Dosen']}],
mais:['Mais (Dose)','g',90,3,16,1.5,285,0.89,'Konserven',{lb:'Mais',d:[285,'Dose','Dosen']}],
thun:['Thunfisch im Saft (Dose)','g',110,25,0,1,140,1.49,'Konserven',{lb:'Thunfisch',d:[140,'Dose','Dosen']}],
oel:['Öl','ml',820,0,0,92,1000,2.49,'Öl, Saucen & Gewürze',{el:10}],
soja:['Sojasauce','ml',60,8,5,0,250,1.49,'Öl, Saucen & Gewürze',{el:15}],
knobl:['Knoblauch','Stk',7,0.3,1.4,0,30,0.99,'Öl, Saucen & Gewürze',{sg:'Knoblauchzehe',pl:'Knoblauchzehen'}],
salz:['Salz','g',0,0,0,0,500,0.39,'Öl, Saucen & Gewürze',{gw:6}],
pfeffer:['Pfeffer gemahlen','g',255,10,39,3,50,1.49,'Öl, Saucen & Gewürze',{gw:2.5}],
paprikap:['Paprikapulver edelsüß','g',280,14,20,13,50,1.29,'Öl, Saucen & Gewürze',{gw:2.5}],
curry:['Currypulver','g',325,13,25,14,50,1.49,'Öl, Saucen & Gewürze',{gw:2}],
kreuzk:['Kreuzkümmel gemahlen','g',375,18,44,22,40,1.79,'Öl, Saucen & Gewürze',{gw:2}],
chili:['Chiliflocken','g',300,12,50,14,30,1.49,'Öl, Saucen & Gewürze',{gw:1}],
zimt:['Zimt gemahlen','g',250,4,80,1,50,1.29,'Öl, Saucen & Gewürze',{gw:2.5}],
basilikum:['Basilikum getrocknet','g',230,23,48,4,10,0.99,'Öl, Saucen & Gewürze',{gw:1}],
rosmarin:['Rosmarin getrocknet','g',330,5,64,15,15,0.99,'Öl, Saucen & Gewürze',{gw:1}],
kuemmel:['Kümmel ganz','g',330,20,50,15,50,0.99,'Öl, Saucen & Gewürze',{gw:3}],
majoran:['Majoran getrocknet','g',270,13,60,7,10,0.99,'Öl, Saucen & Gewürze',{gw:0.7}],
petersilie:['Petersilie (TK)','g',40,3,5,0.8,75,0.99,'Öl, Saucen & Gewürze',{gw:1.5,lb:'TK-Petersilie'}],
tomark:['Tomatenmark','g',80,4,13,0.5,200,0.79,'Öl, Saucen & Gewürze',{gw:5}],
suppe:['Suppenwürfel/-pulver','g',250,10,20,15,100,1.29,'Öl, Saucen & Gewürze',{gw:4,lb:'Suppenpulver'}],
staerke:['Speisestärke','g',350,0.3,86,0.1,400,0.99,'Trockenwaren',{gw:3}]};
const AUF='Aufwärmen: 1 EL Wasser drüber, Deckel lose auflegen, 600–800 W für 2,5–3 Min., nach der Hälfte umrühren.';
const REIS='{reis} in einem Sieb 2–3 Mal kalt waschen, bis das Wasser klar ist. Mit der 1,5-fachen Menge Wasser und 1 Prise Salz aufkochen, Deckel drauf, kleinste Stufe 12 Min. garen, dann vom Herd nehmen und 10 Min. zugedeckt ziehen lassen. Mit der Gabel auflockern.';
const NUD='{nudeln} in reichlich Salzwasser (1 l Wasser pro 100 g, 6 g Salz pro Liter) 1 Min. kürzer kochen als auf der Packung steht, sie garen beim Aufwärmen nach. Vor dem Abgießen 1 Tasse Nudelwasser aufheben.';
const COOL='In die Boxen füllen und offen abkühlen lassen (höchstens 2 Std. bei Raumtemperatur), dann verschließen und in den Kühlschrank.';
const R0=[
['r1','Teriyaki-Hühner-Bowl','mi ab','salzig','fleisch','asiatisch',30,4,'haehnchen 180,reis 90,asiagem 150,soja 15,honig 10,oel 8,knobl 1,salz 1,pfeffer 0.3',[REIS,'Sauce anrühren: {soja}, {honig}, {knobl} (fein gehackt) und 2 EL Wasser pro Portion in einer Tasse verrühren.','{haehnchen} trocken tupfen und in 2 cm große Würfel schneiden. Danach Hände und Brett waschen.','{oel} in einer großen Pfanne auf hoher Stufe 2 Min. heiß werden lassen. Das Huhn in einer Lage einlegen und 2 Min. nicht bewegen, damit es Farbe bekommt. Dann rundum 4–5 Min. braten, bis innen nichts mehr rosa ist.','{asiagem} gefroren dazugeben und 5–6 Min. mitbraten, bis das Wasser verdampft ist.','Sauce dazugießen und 1–2 Min. einkochen, bis alles glänzt. Mit {salz} und {pfeffer} abschmecken.','Reis in die Boxen, Huhn mit Gemüse daneben. '+COOL,AUF]],
['r2','Hühner-Kokos-Curry','mi ab','salzig','fleisch','indisch',35,4,'haehnchen 170,reis 85,kokos 80,erbsen 60,zwiebel 0.5,knobl 1,oel 8,curry 2,paprikap 1,chili 0.3,salz 1.5',[REIS,'{zwiebel} fein würfeln, {knobl} hacken, {haehnchen} in 2 cm Würfel schneiden.','{oel} in einem breiten Topf auf mittlerer Stufe erhitzen, Zwiebel 4 Min. glasig braten. Knoblauch, {curry} und {paprikap} 30 Sek. mitrösten, bis es duftet. Nicht anbrennen lassen, sonst wird es bitter.','Hitze hoch, Huhn dazu und 4 Min. rundum anbraten.','Mit {kokos} ablöschen, pro Portion 50 ml Wasser dazu, aufkochen und 10 Min. leise köcheln lassen.','{erbsen} gefroren einrühren und 3 Min. mitkochen. Mit {salz} und {chili} abschmecken. Ist die Sauce zu dünn, offen 2 Min. einkochen.','Reis und Curry in zweiteilige Boxen. '+COOL,AUF]],
['r3','Chili con Carne','mi ab','salzig','fleisch','mexikanisch',45,5,'rind 150,kidney 80,mais 50,passiert 150,zwiebel 0.5,paprika 0.5,knobl 1,reis 75,oel 5,paprikap 2.5,kreuzk 1,tomark 5,chili 0.3,salz 1.5',['{zwiebel} und {knobl} fein würfeln. {paprika} entkernen und in 1 cm Würfel schneiden.','{oel} in einem großen Topf auf hoher Stufe heiß werden lassen. {rind} hineingeben, 2 Min. liegen lassen, dann mit dem Kochlöffel zerteilen und krümelig braten, bis nichts mehr rosa ist (ca. 6 Min.).','Zwiebel, Knoblauch und Paprika dazu, 4 Min. mitbraten. {paprikap}, {kreuzk}, {tomark} und {chili} einrühren, 1 Min. rösten.','{passiert} und pro Portion 50 ml Wasser und {salz} dazu. Aufkochen und mit Deckel 20 Min. leise köcheln, ab und zu umrühren.','{kidney} und {mais} in einem Sieb abspülen und dazugeben, 5 Min. mitköcheln.',REIS,'Abschmecken, mit Reis portionieren. '+COOL+' Chili lässt sich bis zu 3 Monate einfrieren.',AUF]],
['r4','Burrito-Bowl mit Huhn','mi ab','salzig','fleisch','mexikanisch',30,4,'haehnchen 160,reis 80,kidney 60,mais 50,paprika 0.5,sauerrahm 30,kaese 20,oel 6,paprikap 2.5,kreuzk 1,salz 1.5,pfeffer 0.3',[REIS,'{haehnchen} in 1,5 cm breite Streifen schneiden. Mit {paprikap}, {kreuzk}, {pfeffer}, 2/3 vom {salz} und 1 TL Öl pro Portion vermischen.','Restliches Öl (insgesamt {oel}) in der Pfanne auf hoher Stufe erhitzen, Huhn 5–6 Min. braten, bis es durch ist. Herausnehmen.','{paprika} würfeln und in derselben Pfanne 3 Min. braten. {kidney} (abgespült) und {mais} dazu, 2 Min. warm schwenken, mit dem restlichen Salz würzen.','Boxen füllen: Reis, daneben Huhn und Bohnen-Mais-Mischung. {sauerrahm} und {kaese} in kleine extra Döschen, sie kommen erst nach dem Aufwärmen drauf. '+COOL,'Aufwärmen ohne Sauerrahm: 1 EL Wasser drüber, Deckel lose, 600–800 W für 2,5–3 Min. Dann Sauerrahm und Käse drauf.']],
['r5','Bolognese','mi ab','salzig','fleisch','italienisch',40,4,'rind 140,nudeln 110,passiert 150,zwiebel 0.5,karotten 50,knobl 1,kaese 20,oel 5,tomark 5,basilikum 0.5,salz 1.5,pfeffer 0.3',['{zwiebel}, {karotten} (geschält) und {knobl} sehr fein würfeln. Je feiner, desto besser bindet die Sauce.','{oel} in einem großen Topf auf hoher Stufe erhitzen. {rind} krümelig braten, bis es richtig braun ist (6–8 Min.). Die Bräune bringt den Geschmack.','Gemüse dazu, auf mittlerer Stufe 5 Min. weich braten. {tomark} einrühren und 1 Min. rösten.','{passiert}, pro Portion 50 ml Wasser, {salz}, {pfeffer} und {basilikum} dazu. Aufkochen, Deckel halb drauf, 25 Min. leise köcheln.',NUD,'Nudeln in die Sauce geben und mit etwas Nudelwasser sämig mischen. {kaese} drüber oder extra. '+COOL,AUF]],
['r6','Rindsgulasch mit Erdäpfeln','mi ab','salzig','fleisch','österreichisch',100,5,'gulasch 170,zwiebel 1,kartoffel 300,knobl 0.5,oel 8,paprikap 3.5,tomark 5,kuemmel 1,majoran 0.3,salz 2',['{zwiebel} halbieren und in feine Streifen schneiden. Faustregel fürs Gulasch: etwa gleich viel Zwiebel wie Fleisch.','{oel} in einem schweren Topf auf mittlerer Stufe erhitzen. Die Zwiebeln 15 Min. langsam goldbraun rösten und oft umrühren. Sie dürfen nicht schwarz werden.','Topf kurz vom Herd nehmen. {paprikap} und {tomark} einrühren und sofort mit einem Schuss Wasser ablöschen, sonst wird der Paprika bitter.','{gulasch} (3 cm Würfel), {knobl} (gehackt), {kuemmel}, {majoran} und {salz} dazu. So viel Wasser angießen, dass das Fleisch knapp bedeckt ist.','Mit Deckel auf kleinster Stufe 75–90 Min. schmoren, bis das Fleisch weich ist. Bei Bedarf Wasser nachgießen. Zum Schluss offen einkochen, bis die Sauce sämig ist.','{kartoffel} schälen, vierteln und in Salzwasser 20 Min. kochen.','Portionieren. '+COOL+' Gulasch schmeckt am 2. Tag besser und lässt sich gut einfrieren.','Aufwärmen: Deckel lose, 600–800 W für 3 Min., nach der Hälfte umrühren.']],
['r7','Puten-Rahmgeschnetzeltes mit Reis','mi ab','salzig','fleisch','österreichisch',30,4,'pute 180,reis 85,champ 100,zwiebel 0.5,sauerrahm 40,oel 8,suppe 2,staerke 3,paprikap 1,salz 1,pfeffer 0.3',[REIS,'{champ} in Scheiben schneiden, {zwiebel} fein würfeln, {pute} in Streifen (1 cm breit, 5 cm lang). Gefrorene Pute am Vorabend im Kühlschrank auftauen.','{oel} in der Pfanne auf hoher Stufe erhitzen. Die Pute in 2 Durchgängen je 3 Min. scharf anbraten. Nicht alles auf einmal, sonst kocht sie im eigenen Saft. Herausnehmen.','Zwiebel und Champignons in derselben Pfanne 5 Min. braten, bis die Pilze Farbe haben. Pro Portion 80 ml Wasser und {suppe} dazu, 3 Min. köcheln.','Pfanne vom Herd nehmen. {sauerrahm} mit {staerke} glatt rühren und einrühren. Nicht mehr kochen lassen, sonst flockt er.','Pute samt Saft zurück in die Pfanne, mit {salz}, {pfeffer} und {paprikap} würzen, 1 Min. ziehen lassen. Mit dem Reis in zweiteilige Boxen. '+COOL,AUF]],
['r8','Lachs mit Ofen-Erdäpfeln und Brokkoli','mi ab','salzig','fisch','mediterran',50,3,'lachs 1,kartoffel 300,brokkoli 150,oel 10,paprikap 1,rosmarin 0.3,salz 1.5,pfeffer 0.3',['{lachs} am Vorabend im Kühlschrank auftauen, oder verpackt 20 Min. in kaltes Wasser legen.','Backofen auf 200 °C Umluft vorheizen, Blech mit Backpapier auslegen.','{kartoffel} gut waschen und mit Schale in 2 cm Würfel schneiden. Mit 2/3 vom {oel}, {paprikap}, {rosmarin} und der Hälfte vom {salz} mischen, auf dem Blech verteilen und 25 Min. backen.','Blech herausnehmen, die Würfel wenden. Lachs und {brokkoli} (gefroren) dazulegen, mit dem restlichen Öl beträufeln, mit dem restlichen Salz und {pfeffer} würzen.','Weitere 12–15 Min. backen, bis sich der Lachs mit der Gabel leicht zerteilen lässt und die Erdäpfel knusprig sind.',COOL+' Fisch hält nur 3 Tage: Portionen für Do und Fr gleich einfrieren.','Aufwärmen: Deckel lose, nur 600 W für 2 Min., sonst wird der Lachs trocken. Schmeckt auch lauwarm.']],
['r9','Thunfisch-Tomaten-Pasta','mi ab','salzig','fisch','italienisch',25,4,'thun 120,nudeln 110,passiert 150,zwiebel 0.5,knobl 1,kaese 20,oel 6,basilikum 0.5,chili 0.3,salz 1,pfeffer 0.3',[NUD,'{zwiebel} und {knobl} fein würfeln und in {oel} auf mittlerer Stufe 4 Min. glasig braten.','{passiert} dazu, mit {salz}, {pfeffer}, {basilikum} und {chili} würzen, 10 Min. offen köcheln.','{thun} gut abtropfen lassen, mit der Gabel zerpflücken und erst am Ende unterheben. Nur 1 Min. warm werden lassen, sonst wird er trocken.','Nudeln mit etwas Nudelwasser untermischen, {kaese} drüber. '+COOL,AUF]],
['r10','Gebratener Eier-Reis mit Huhn','mi ab','salzig','fleisch','asiatisch',30,4,'reis 85,eier 1,haehnchen 120,erbsen 60,karotten 50,soja 15,oel 8,knobl 1,pfeffer 0.3',['{reis} schon am Vortag kochen (siehe unten) und offen im Kühlschrank auskühlen lassen. Frischer Reis wird beim Braten matschig. '+REIS.replace('{reis} ',''),'{haehnchen} in 1 cm Würfel schneiden, {karotten} klein würfeln, {knobl} hacken.','{oel} in der größten Pfanne auf höchster Stufe erhitzen. Huhn 4 Min. braten, Karotten und Knoblauch dazu und 2 Min. mitbraten.','Alles an den Rand schieben, {eier} in die Mitte schlagen, 30 Sek. stocken lassen, dann zerrühren.','Reis und {erbsen} (gefroren) dazu und 4–5 Min. unter ständigem Wenden braten, bis der Reis leicht knistert.','{soja} drüber, gut mischen, mit {pfeffer} würzen. '+COOL,AUF]],
['r11','Rote-Linsen-Dal mit Reis','mi ab','salzig','veggie','indisch',35,5,'linsen 90,kokos 60,passiert 100,zwiebel 0.5,knobl 1,spinat 80,reis 70,oel 5,curry 2,kreuzk 1,salz 1.5',[REIS,'{linsen} in einem Sieb waschen, bis das Wasser klar ist.','{zwiebel} würfeln, {knobl} hacken, in {oel} auf mittlerer Stufe 4 Min. anschwitzen. {curry} und {kreuzk} 30 Sek. mitrösten.','Linsen, {passiert}, {kokos} und pro Portion 300 ml Wasser dazu. Aufkochen, 20 Min. leise köcheln und oft umrühren, bis die Linsen zerfallen.','{spinat} gefroren einrühren, 5 Min. mitkochen, mit {salz} würzen. Das Dal dickt beim Abkühlen stark ein, also eher etwas flüssiger lassen.','Mit Reis portionieren. '+COOL,'Aufwärmen: 2 EL Wasser dazu, Deckel lose, 600–800 W für 3 Min., nach der Hälfte umrühren.']],
['r12','Kichererbsen-Spinat-Curry','mi ab','salzig','veggie','indisch',30,5,'kicher 180,kokos 70,spinat 100,passiert 100,reis 80,zwiebel 0.5,knobl 1,oel 5,curry 2,kreuzk 1,chili 0.3,salz 1.5',[REIS,'{zwiebel} würfeln, {knobl} hacken. {kicher} in einem Sieb abspülen.','{oel} im Topf auf mittlerer Stufe erhitzen, Zwiebel 4 Min. glasig braten. Knoblauch, {curry} und {kreuzk} 30 Sek. mitrösten.','Kichererbsen, {passiert} und {kokos} dazu, aufkochen und 10 Min. köcheln. Ein paar Kichererbsen mit dem Löffel zerdrücken, das macht die Sauce cremig.','{spinat} gefroren einrühren, 5 Min. mitkochen, mit {salz} und {chili} abschmecken.','Mit Reis portionieren. '+COOL,AUF]],
['r13','Shakshuka mit Feta','mi ab','salzig','veggie','orientalisch',30,3,'eier 2,passiert 200,paprika 0.7,zwiebel 0.5,knobl 1,feta 40,brot 100,oel 8,paprikap 2.5,kreuzk 1,chili 0.3,salz 1.5',['{zwiebel} würfeln, {paprika} in Streifen schneiden, {knobl} hacken.','{oel} in einer großen Pfanne auf mittlerer Stufe erhitzen, Zwiebel und Paprika 8 Min. weich braten.','Knoblauch, {paprikap}, {kreuzk} und {chili} 1 Min. mitrösten.','{passiert} und {salz} dazu, 10 Min. offen köcheln, bis die Sauce dick ist.','Mit dem Löffel Mulden drücken und {eier} hineinschlagen. Deckel drauf, kleine Stufe 8–10 Min., bis die Eier ganz durch sind. Für Mealprep müssen sie fest sein.','{feta} drüber bröseln. Portionieren, {brot} extra einpacken. '+COOL+' Hält nur 3 Tage.','Aufwärmen: Deckel lose, 600 W für 1,5–2 Min.']],
['r14','Couscous-Hühner-Salat','mi ab','salzig','fleisch','orientalisch',25,4,'haehnchen 150,couscous 90,kicher 80,paprika 0.5,feta 30,oel 10,paprikap 1,kreuzk 0.5,petersilie 3,salz 1.5,pfeffer 0.3',['{haehnchen} mit {paprikap}, {pfeffer} und der Hälfte vom {salz} würzen. In 1/3 vom {oel} auf mittlerer Stufe je Seite 5–6 Min. braten, bei dicken Stücken mit Deckel, bis es durch ist. 5 Min. rasten lassen, dann würfeln.','{couscous} in eine Schüssel geben, 1 Prise vom Salz dazu und mit genauso viel kochendem Wasser übergießen. Teller drauf, 5 Min. quellen lassen, mit der Gabel auflockern.','{paprika} würfeln, {kicher} abspülen.','Dressing: restliches Öl, pro Portion 1 EL (15 ml) Zitronensaft oder Essig, das restliche Salz, {kreuzk} und {petersilie} verrühren.','Alles mischen, {feta} drüber bröseln. In Boxen füllen. Der Salat zieht über Nacht durch, am Tag eventuell nachsalzen.','Kalt essen, Aufwärmen nicht nötig.']],
['r15','Teriyaki-Tofu mit Reis','mi ab','salzig','veggie','asiatisch',30,4,'tofu 200,reis 90,asiagem 150,soja 15,honig 10,oel 10,knobl 1,staerke 3',[REIS,'{tofu} zwischen Küchenpapier legen und 10 Min. mit einem Topf beschweren. Ausgedrückt wird er knusprig.','In 2 cm Würfel schneiden und nach Wunsch in {staerke} wälzen.','{oel} auf hoher Stufe erhitzen. Tofu 8–10 Min. rundum goldbraun braten, nicht zu oft wenden.','{asiagem} gefroren dazu und 5 Min. mitbraten.','{soja}, {honig}, {knobl} (gehackt) und 2 EL Wasser pro Portion verrühren, dazugießen und 1–2 Min. glasieren.','Mit Reis portionieren. '+COOL,AUF]],
['r16','Erdäpfel-Gröstl mit Ei','mi ab','salzig','fleisch','österreichisch',40,3,'kartoffel 350,schinken 80,zwiebel 0.5,eier 2,oel 12,kuemmel 0.5,majoran 0.3,salz 1.5,pfeffer 0.3',['{kartoffel} mit Schale 20 Min. kochen und ausdampfen lassen, am besten am Vortag. So zerfallen sie beim Braten nicht.','Schälen und in 5 mm dicke Scheiben schneiden. {zwiebel} und {schinken} in Streifen schneiden.','{oel} in der größten Pfanne auf mittel-hoher Stufe erhitzen. Die Erdäpfel in einer Lage 8–10 Min. braten und erst wenden, wenn sie unten braun sind.','Zwiebel und Schinken dazu, 4 Min. mitbraten. Mit {kuemmel}, {majoran}, {salz} und {pfeffer} würzen.','{eier} 9 Min. hart kochen, kalt abschrecken und ungeschält dazupacken. Ein Spiegelei wird beim Aufwärmen gummig.',COOL+' Hält 3 Tage.',AUF]],
['r17','Hühner-Wraps','mi ab sn','salzig','fleisch','mexikanisch',25,3,'wraps 2,haehnchen 140,paprika 0.5,mais 40,kaese 25,joghurt 50,oel 5,knobl 0.3,paprikap 2,kreuzk 0.5,salz 1.5,pfeffer 0.3',['{haehnchen} in Streifen schneiden, mit 3/4 vom {paprikap}, {kreuzk}, 3/4 vom {salz} und {pfeffer} würzen.','{oel} auf hoher Stufe erhitzen, Huhn 5–6 Min. braten, bis es durch ist.','{paprika} in Streifen schneiden und 3 Min. mitbraten, {mais} abtropfen lassen und dazugeben.','Dip: {joghurt} mit dem restlichen Salz und Paprikapulver und {knobl} (gerieben) verrühren.','Füllung, {kaese} und Dip getrennt in Boxen. {wraps} in der Packung lassen, damit sie nicht durchweichen. Hält 3 Tage.','Am Tag: Füllung 600 W für 2 Min. erwärmen, auf den Wrap geben, Dip und Käse drauf, einrollen.']],
['r18','Rind-Brokkoli-Nudeln','mi ab','salzig','fleisch','asiatisch',25,4,'rind 130,nudeln 100,brokkoli 150,soja 15,honig 5,knobl 1,oel 5,pfeffer 0.3',[NUD+' {brokkoli} die letzten 4 Min. mitkochen.','{oel} in der Pfanne auf hoher Stufe erhitzen, {rind} krümelig braten, bis es braun ist (6 Min.).','{knobl} hacken und dazugeben, 30 Sek. mitbraten. {soja} und {honig} einrühren.','Nudeln und Brokkoli mit etwas Nudelwasser untermischen und mit {pfeffer} würzen. '+COOL,AUF]],
['r19','Linsen-Bolognese','mi ab','salzig','veggie','italienisch',40,5,'linsen 70,nudeln 100,passiert 150,karotten 50,zwiebel 0.5,knobl 1,kaese 20,oel 5,tomark 5,basilikum 0.5,salz 1.5,pfeffer 0.3',['{zwiebel}, {karotten} und {knobl} sehr fein würfeln, in {oel} auf mittlerer Stufe 5 Min. anschwitzen. {tomark} 1 Min. mitrösten.','{linsen} waschen und mit {passiert} und pro Portion 200 ml Wasser dazugeben.','20 Min. köcheln, bis die Linsen weich sind. Mit {salz}, {pfeffer} und {basilikum} würzen, eventuell etwas Wasser nachgießen.',NUD,'Nudeln untermischen, {kaese} drüber. '+COOL,AUF]],
['r20','Lachs-Reis-Bowl','mi ab','salzig','fisch','asiatisch',30,3,'lachs 1,reis 85,brokkoli 120,soja 10,honig 5,oel 5',['{lachs} am Vorabend im Kühlschrank auftauen.',REIS,'{brokkoli} gefroren in einem Topf mit 2 cm Wasser und Deckel 5 Min. dämpfen.','{oel} in der Pfanne auf mittel-hoher Stufe erhitzen. Lachs mit der Hautseite nach unten 4 Min. braten, wenden, 2 Min. weiterbraten.','{soja} und {honig} dazu und den Lachs 1 Min. darin glasieren.','Reis, Brokkoli und Lachs in die Boxen. '+COOL+' Do- und Fr-Portionen einfrieren.','Aufwärmen: Deckel lose, nur 600 W für 2 Min.']],
['r21','Kaiserschmarrn mit Topfen und Beeren','mi ab','süß','veggie','österreichisch',30,3,'mehl 90,eier 2,milch 180,topfen 100,beeren 80,oel 8,honig 10',['{eier} trennen. Eiklar mit 1 Prise Salz steif schlagen.','{mehl}, {milch}, Dotter und {topfen} glatt verrühren. Den Schnee vorsichtig unterheben.','{oel} in einer großen Pfanne auf mittlerer Stufe erhitzen, den Teig 2 cm hoch eingießen und 4 Min. backen, bis er unten goldbraun ist.','Vierteln, wenden, weitere 3 Min. backen, dann mit 2 Gabeln in Stücke zerreißen und 1 Min. weiterbacken.','{beeren} kurz in einem Topf auftauen und mit {honig} vermischen.','Schmarrn in Boxen, Beeren extra. Hält 3 Tage.','Aufwärmen: Deckel lose, 600 W für 1,5 Min., dann die Beeren drüber.']],
['r22','Milchreis mit Beeren und Skyr','fr mi ab','süß','veggie','österreichisch',40,4,'milch 400,milchreis 80,honig 15,beeren 100,skyr 100,zimt 0.5',['{milch} mit 1 Prise Salz in einem Topf aufkochen. Sie kocht leicht über, also dabeibleiben.','{milchreis} einrühren und auf kleinster Stufe 30–35 Min. leise köcheln. Alle 5 Min. umrühren, damit nichts anbrennt.','Mit {honig} und {zimt} süßen. Er wird beim Abkühlen fester.','In Gläser füllen, {skyr} drauf und {beeren} gefroren obendrauf. Sie tauen bis zum Essen auf. Hält 4 Tage.','Kalt essen, oder ohne Beeren 1,5 Min. bei 600 W aufwärmen.']],
['r23','Overnight Oats mit Beeren','fr sn','süß','veggie','international',10,4,'haferfl 80,skyr 150,milch 150,beeren 100,honig 10,chia 10',['Pro Glas: {haferfl} und {chia} hineingeben.','{milch} und {skyr} dazu, {honig} drüber und gut umrühren, bis nichts Trockenes mehr am Boden ist.','{beeren} gefroren obendrauf.','Verschließen, über Nacht in den Kühlschrank. Hält 4 Tage, wird aber mit der Zeit weicher.','Kalt essen. Bei Bedarf einen Schuss Milch einrühren.']],
['r24','Apfel-Zimt-Porridge','fr','süß','veggie','international',15,4,'haferfl 90,milch 300,apfel 1,walnuss 15,honig 10,zimt 1.5',['{apfel} schälen, entkernen und in kleine Würfel schneiden.','{haferfl} und {milch} in einen Topf geben, aufkochen und auf mittlerer Stufe 3 Min. rühren.','Apfel und {zimt} dazu, weitere 3 Min. köcheln.','Mit {honig} süßen und in Gläser füllen. {walnuss} grob hacken und extra mitnehmen. Hält 4 Tage.','Aufwärmen: 2 EL Milch dazu, 600 W für 1,5 Min., umrühren.']],
['r25','Eiermuffins mit Schinken','fr sn','salzig','fleisch','international',35,4,'eier 3,schinken 50,paprika 0.5,kaese 20,spinat 40,salz 0.5,pfeffer 0.2',['Ofen auf 180 °C Ober-/Unterhitze vorheizen. Muffinblech einfetten (3 Mulden pro Portion).','{spinat} auftauen und gut ausdrücken. {schinken} und {paprika} klein würfeln und auf die Mulden verteilen.','{eier} mit {salz} und {pfeffer} verquirlen und in die Mulden gießen, bis sie zu 3/4 voll sind. {kaese} drüber.','20–22 Min. backen, bis sie in der Mitte fest sind.','5 Min. auskühlen lassen und aus der Form lösen. Hält 4 Tage.','Kalt essen oder 600 W für 40 Sek. aufwärmen.']],
['r26','Grießbrei mit Beeren','fr','süß','veggie','österreichisch',15,3,'milch 350,griess 60,honig 10,beeren 80',['{milch} mit 1 Prise Salz aufkochen.','{griess} unter ständigem Rühren mit dem Schneebesen einrieseln lassen.','Auf kleiner Stufe 2 Min. weiterrühren, dann vom Herd nehmen und 5 Min. quellen lassen. Mit {honig} süßen.','In Gläser füllen, {beeren} drauf. Hält 3 Tage, er wird kalt fest.','Aufwärmen: 2 EL Milch dazu, 600 W für 1,5 Min., umrühren.']],
['r27','Topfen-Bananen-Pancakes','fr','süß','veggie','international',30,3,'haferfl 70,eier 2,topfen 125,banane 1,milch 50,oel 4',['{haferfl}, {eier}, {topfen}, {banane} und {milch} im Mixer glatt mixen.','5 Min. quellen lassen, der Teig soll dickflüssig sein.','Eine beschichtete Pfanne auf mittlerer Stufe mit etwas von {oel} auspinseln.','Pro Pancake 2 EL Teig, 2 Min. backen, bis oben Blasen kommen, wenden, 1 Min. weiterbacken.','Auf einem Gitter abkühlen lassen und mit Backpapier dazwischen in Boxen schichten. Hält 3 Tage, lässt sich auch einfrieren.','Aufwärmen: 600 W für 40 Sek. oder im Toaster.']],
['r28','Vollkornbrot mit Rührei','fr','salzig','veggie','österreichisch',10,2,'brot 100,eier 3,kaese 20,oel 5,salz 0.5,pfeffer 0.2',['Das schmeckt nur frisch, also morgens machen oder am Vorabend fürs nächste Mittag.','{eier} mit {salz} und {pfeffer} verquirlen.','{oel} in der Pfanne auf mittlerer Stufe erhitzen, Eier hineingeben und mit dem Pfannenwender langsam zusammenschieben, bis sie gerade gestockt sind (2–3 Min.).','{kaese} unterheben und mit {brot} essen.']],
['r29','Skyr-Becher mit Beeren und Walnüssen','sn fr','süß','veggie','international',5,4,'skyr 250,beeren 80,honig 10,walnuss 10',['{skyr} in Gläser füllen.','{beeren} gefroren drauf, sie tauen bis Mittag auf.','{honig} drüberträufeln.','{walnuss} extra mitnehmen, damit sie knackig bleiben. Hält 4 Tage.']],
['r30','Topfen-Bananen-Creme','sn','süß','veggie','international',5,3,'topfen 250,banane 1,honig 8,zimt 0.5',['{banane} mit der Gabel zerdrücken.','Mit {topfen}, {honig} und {zimt} glatt rühren. Ein Schuss Milch macht sie cremiger.','In Gläser füllen und kühl lagern. Hält 3 Tage, die Banane wird leicht braun.']],
['r31','Hafer-Bananen-Riegel','sn','süß','veggie','international',35,5,'haferfl 60,banane 0.5,walnuss 10,honig 8,chia 5,zimt 0.3',['Ofen auf 180 °C Ober-/Unterhitze vorheizen, eine kleine Form mit Backpapier auslegen.','{banane} sehr fein zerdrücken, mit {haferfl}, gehackten {walnuss}, {chia}, {honig} und {zimt} mischen.','Die Masse 1,5 cm hoch fest in die Form drücken.','20–25 Min. backen, bis der Rand goldbraun ist.','In der Form ganz auskühlen lassen, erst dann in Riegel schneiden. Luftdicht 5 Tage haltbar.']],
['r32','Eier mit Gemüsesticks und Joghurt-Dip','sn','salzig','veggie','international',20,4,'eier 2,karotten 100,paprika 0.5,joghurt 60,salz 0.5,pfeffer 0.2,petersilie 2',['{eier} in kochendes Wasser legen und 9 Min. kochen. Kalt abschrecken und ungeschält lagern, so halten sie die ganze Woche.','{karotten} schälen, {paprika} entkernen, beides in Sticks schneiden.','Dip: {joghurt} mit {salz}, {pfeffer} und {petersilie} verrühren.','Getrennt in kleine Boxen packen.']],
['r33','Thunfisch-Wrap','sn mi','salzig','fisch','international',10,2,'wraps 1,thun 70,joghurt 30,mais 30,paprika 0.3,salz 0.5,pfeffer 0.2',['{thun} gut abtropfen lassen und zerpflücken.','Mit {joghurt}, {mais} und fein gewürfelter {paprika} mischen, mit {salz} und {pfeffer} würzen.','Füllung in eine Box. Hält 2 Tage.','{wraps} erst am Tag füllen und einrollen.']],
['r34','Geröstete Kichererbsen','sn','salzig','veggie','international',35,5,'kicher 130,oel 8,paprikap 2,kreuzk 0.5,salz 1',['Ofen auf 200 °C Umluft vorheizen.','{kicher} abspülen und mit Küchenpapier richtig trocken tupfen. Lose Häutchen entfernen, dann werden sie knuspriger.','Mit {oel}, {paprikap}, {kreuzk} und {salz} mischen.','In einer Lage auf dem Blech 25–30 Min. rösten, nach der Hälfte schütteln.','Ganz auskühlen lassen und luftdicht aufbewahren. 5 Tage haltbar.']],
['r35','Puten-Gemüse-Reispfanne','mi ab','salzig','fleisch','asiatisch',30,4,'pute 170,reis 85,asiagem 180,soja 15,honig 5,knobl 1,oel 8,pfeffer 0.3',['Gefrorene {pute} am Vorabend im Kühlschrank auftauen.',REIS,'Pute in 1 cm breite Streifen schneiden, {knobl} hacken.','{oel} auf hoher Stufe erhitzen, Pute in 2 Durchgängen je 3 Min. scharf anbraten, herausnehmen.','{asiagem} gefroren in die Pfanne, 6 Min. braten, bis das Wasser verdampft ist.','Pute, Knoblauch, {soja} und {honig} dazu, 1 Min. durchschwenken, mit {pfeffer} würzen.','Mit Reis portionieren. '+COOL,AUF]],
['r36','Apfel-Beeren-Topfenauflauf','fr sn','süß','veggie','österreichisch',50,4,'topfen 200,eier 1,griess 25,apfel 0.5,beeren 50,honig 10,zimt 1',['Ofen auf 180 °C Ober-/Unterhitze vorheizen, eine Auflaufform einfetten.','{apfel} schälen, entkernen und in dünne Spalten schneiden.','{topfen}, {eier}, {griess}, {honig}, {zimt} und 1 Prise Salz mit dem Schneebesen glatt rühren.','Äpfel und {beeren} (gefroren) unterheben und in die Form streichen.','40–45 Min. backen. Fertig ist er, wenn er goldbraun ist und an einem Holzspieß in der Mitte nichts Flüssiges mehr hängt.','10 Min. in der Form stehen lassen, sonst zerfällt er, dann in Stücke schneiden. Hält 4 Tage.','Kalt essen oder 600 W für 1 Min.']]];
const BASE=R0.map(a=>({id:a[0],n:a[1],s:a[2].split(' '),t:a[3],p:a[4],k:a[5],z:a[6],h:a[7],i:a[8].split(',').map(x=>{const q=x.split(' ');return[q[0],+q[1]]}),st:a[9]}));
const SHK={banane:[['milch',400],['skyr',300],['haferfl',100],['banane',1],['chia',15]],beeren:[['milch',400],['skyr',300],['haferfl',120],['beeren',150],['chia',15]]};
const HOME0={milch:1000,skyr:1000,pute:650,asiagem:1350,beeren:2000,spinat:600,zwiebel:5,knobl:30,apfel:9,reis:1600,nudeln:5000,haferfl:650,chia:375,walnuss:200,honig:350,soja:200,oel:700,salz:500,pfeffer:50,paprikap:50,kreuzk:30,chili:20,rosmarin:15,basilikum:15,tomark:177,staerke:300,suppe:40,petersilie:150};
const SPICE0=['salz','pfeffer','paprikap','kreuzk','chili','rosmarin','basilikum','tomark','staerke','suppe','petersilie'];
const SL={fr:'Frühstück',mi:'Mittag',ab:'Abend',sn:'Snack'},SH={fr:.25,mi:.35,ab:.3,sn:.1},DAYS=['Mo','Di','Mi','Do','Fr'];
const KU=['österreichisch','italienisch','asiatisch','indisch','mexikanisch','orientalisch','mediterran','international'];
const AIS=['Obst & Gemüse','Kühlregal','Fleisch & Fisch','Tiefkühl','Trockenwaren','Konserven','Brot','Öl, Saucen & Gewürze','Sonstiges'];
const PC={fleisch:'var(--redi)',fisch:'var(--blu)',veggie:'var(--grn)'};
const VER=3;
const blankPlan=()=>({fr:[null,null,null,null,null],mi:[null,null,null,null,null],ab:[null,null,null,null,null],sn:[null,null,null,null,null]});
let S={ver:VER,tab:'woche',prof:{sex:'m',age:30,cm:180,kg:75,act:1.55,goal:300,pkg:2},shake:true,shakeShop:true,fruit:'beeren',slots:{fr:false,mi:true,ab:true,sn:true},taste:{fr:'süß',mi:'salzig',ab:'salzig',sn:''},f:{p:'',k:'',z:0},varty:2,useHome:true,home:Object.assign({},HOME0),plan:blankPlan(),locks:{},fav:[],own:[],ownZ:{},got:{},rf:{s:'',t:'',p:'',k:'',z:0,q:'',fav:false},rid:null,budget:100,spent:[]};
try{const d=JSON.parse(localStorage.getItem('mealprep-ricardo')||'null');if(d){if(d.ver===2){S=Object.assign(S,d);S.ver=VER;delete S.home.gew;for(const k of SPICE0)if(S.home[k]==null)S.home[k]=HOME0[k];S.spent=S.spent||[];for(const k in S.plan)S.plan[k]=S.plan[k].map(x=>x);}else if(d.ver!==VER){S.prof=d.prof||S.prof;S.fav=d.fav||[];S.own=d.own||[];S.ownZ=d.ownZ||{};S.slots=d.slots||S.slots;S.taste=d.taste||S.taste}else S=Object.assign(S,d)}}catch(e){}
const save=()=>{try{localStorage.setItem('mealprep-ricardo',JSON.stringify(S))}catch(e){}};
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const nf=(n,d=0)=>n.toLocaleString('de-AT',{minimumFractionDigits:d,maximumFractionDigits:d});
const eur=n=>nf(n,2)+' €';
const Z=()=>Object.assign({},Z0,S.ownZ);
const X=id=>(Z()[id]||[])[9]||{};
const all=()=>BASE.concat(S.own);
const R=id=>all().find(r=>r.id===id);
const qp=(id,b,f)=>X(id).w?Math.max(1,Math.round(b*f)):b*f;
const nut=(items,f=1)=>{const z=Z();let o={kcal:0,p:0,kh:0,f:0};for(const[id,b]of items){const a=z[id];if(!a)continue;const q=qp(id,b,f),m=a[1]==='Stk'?q:q/100;o.kcal+=a[2]*m;o.p+=a[3]*m;o.kh+=a[4]*m;o.f+=a[5]*m}return o};
const need=()=>{const p=S.prof,bmr=10*p.kg+6.25*p.cm-5*p.age+(p.sex==='m'?5:-161),tdee=bmr*p.act;return{bmr,tdee,T:Math.round((tdee+ +p.goal)/10)*10,P:Math.round(p.kg*p.pkg)}};
const shakeI=()=>SHK[S.fruit]||SHK.beeren;
const shakeN=()=>nut(shakeI());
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
const amtOnly=(id,q)=>{const a=Z()[id],x=X(id);if(!a)return'';if(x.sp)return'nach Rezept';if(a[1]==='Stk'){const k=Math.max(1,Math.ceil(q-0.15));return k+' '+(k===1?x.sg:x.pl)}
if(x.gw){const g=q<10?Math.max(.5,Math.round(q*2)/2):Math.round(q),t=q/x.gw;return nf(g,g%1?1:0)+' g'+(t<0.4?' (1 Prise)':t<3?' (≈ '+half(t)+' TL)':' (≈ '+half(t/3)+' EL)')}
if(x.el){const e=Math.max(1,Math.round(q/x.el));return e+' EL'}let g=rg(q);const s=g>=1000?nf(g/1000,2).replace(/,?0+$/,'')+(a[1]==='ml'?' l':' kg'):nf(g)+' '+a[1];
if(x.d){const n=q/x.d[0];return s+' (≈ '+half(Math.max(.5,n))+' '+(n>1.25?x.d[2]:x.d[1])+')'}return s};
const label=(id,q)=>{const a=Z()[id],x=X(id);if(!a)return id;if(x.sp)return'Gewürze';if(a[1]==='Stk')return amtOnly(id,q);if(x.gw){const m=amtOnly(id,q).match(/^(.*?) (\(.*\))$/);return m[1]+' '+short(id)+' '+m[2]}return amtOnly(id,q).replace(/ \(≈.*\)$/,'')+' '+short(id)};
const fits=(r,s)=>r.s.includes(s)&&(!S.taste[s]||r.t===S.taste[s])&&(!S.f.p||r.p===S.f.p)&&(!S.f.k||r.k===S.f.k)&&(!S.f.z||r.z<=S.f.z);
/* wie viel vom Rezept (für 5 Portionen) aus dem Vorrat kommt */
const cover=(r,s,left)=>{let have=0,tot=0;const f=fac(r,s);for(const[id,b]of r.i){if(Z()[id]&&Z()[id][8]==='Öl, Saucen & Gewürze')continue;const nd=qp(id,b,f)*5,k=Z()[id][1]==='Stk'?nd*60:nd;tot+=k;have+=Math.min(left[id]||0,nd)/nd*k}return tot?have/tot:0};
const pick=(s,ex,left)=>{const c=all().filter(r=>fits(r,s));if(!c.length)return null;const fr=c.filter(r=>!ex.has(r.id));const pool=fr.length?fr:c;
const w=pool.map(r=>(S.fav.includes(r.id)?1.6:1)*(S.useHome?1+5*cover(r,s,left)**1.5:1));let t=Math.random()*w.reduce((a,b)=>a+b,0);for(let i=0;i<pool.length;i++){t-=w[i];if(t<=0)return pool[i].id}return pool[pool.length-1].id};
const useLeft=(left,id,s,n)=>{const r=R(id);if(!r)return;const f=fac(r,s);for(const[z,b]of r.i)if(left[z])left[z]=Math.max(0,left[z]-qp(z,b,f)*n)};
const rollSlot=(s,only,left)=>{left=left||Object.assign({},S.home);const used=new Set();for(const t of Object.keys(SL))for(const id of S.plan[t])if(id&&t!==s)used.add(id);
for(const g of groups()){if(S.locks[s+g[0]]||(only!=null&&!g.includes(only))){const id=S.plan[s][g[0]];if(id){used.add(id);useLeft(left,id,s,g.length)}continue}const id=pick(s,used,left);for(const d of g)S.plan[s][d]=id;if(id){used.add(id);useLeft(left,id,s,g.length)}}};
const rollAll=()=>{const left=Object.assign({},S.home);if(S.shake)for(const[z,b]of shakeI())if(left[z])left[z]=Math.max(0,left[z]-b*5);for(const s of['mi','ab','fr','sn'].filter(x=>S.slots[x]))rollSlot(s,null,left)};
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
function tabs(){for(const b of document.querySelectorAll('.tabs button'))b.setAttribute('aria-selected',b.dataset.v===S.tab);for(const v of['woche','rezepte','einkauf','home','bedarf'])$('v-'+v).hidden=S.tab!==v}
function wctl(){
$('wctl').innerHTML=`<div class="grp"><span class="lab">Mahlzeiten</span><div class="chips">${Object.keys(SL).map(s=>chip('slot','',s,SL[s],!!S.slots[s])).join('')}</div></div>
<div class="grp"><span class="lab">Eiweißquelle</span><div class="chips">${[['','Alle'],['fleisch','Fleisch'],['fisch','Fisch'],['veggie','Veggie']].map(o=>chip('wf','p',o[0],o[1],S.f.p===o[0])).join('')}</div></div>
<div class="grp"><span class="lab">Küche</span>${sel('wk',kuO(),S.f.k)}</div>
<div class="grp"><span class="lab">Kochzeit</span>${sel('wz',[[0,'Egal'],[20,'bis 20 min'],[30,'bis 30 min'],[45,'bis 45 min']],S.f.z)}</div>
<div class="grp"><span class="lab">Abwechslung</span>${sel('wv',[[1,'1 Rezept pro Mahlzeit'],[2,'2 Rezepte (Mo–Mi, Do–Fr)'],[5,'Jeden Tag anders']],S.varty)}</div>
<div class="grp" style="flex-basis:100%"><span class="lab">Geschmack je Mahlzeit</span><div class="row">${active().map(s=>`<span class="small" style="min-width:68px">${SL[s]}</span><div class="chips" style="margin-right:12px">${[['','egal'],['süß','süß'],['salzig','salzig']].map(o=>chip('wt',s,o[0],o[1],S.taste[s]===o[0])).join('')}</div>`).join('')}</div></div>
<label class="tog"><input type="checkbox" data-c="shake" ${S.shake?'checked':''}> Shake jeden Tag (${nf(shakeN().kcal)} kcal, ${nf(shakeN().p)} g Eiweiß) mit ${sel('fruit',[['beeren','TK-Beeren'],['banane','Banane']],S.fruit)}</label>
<label class="tog"><input type="checkbox" data-c="useHome" ${S.useHome?'checked':''}> Vorrat zuerst verbrauchen</label>
<div class="row"><button class="btn pri" data-a="roll">Woche würfeln</button><button class="btn" data-a="clear">Leeren</button></div>`}
function week(pop){const n=need(),sk=S.shake?shakeN():{kcal:0,p:0};
$('days').innerHTML=DAYS.map((dn,d)=>{let k=sk.kcal,p=sk.p;const cells=active().map(s=>{const r=R(S.plan[s][d]);if(!r)return`<button class="cell empty" data-a="cell" data-s="${s}" data-d="${d}"><span class="sl">${SL[s]}</span><span>Kein Rezept passt. Antippen zum Auswählen.</span></button>`;const f=fac(r,s),nu=nut(r.i,f);k+=nu.kcal;p+=nu.p;const fr=d+1>r.h;
return`<button class="cell${pop?' pop':''}" style="--c:${r.t==='süß'?'var(--sun)':PC[r.p]}" data-a="cell" data-s="${s}" data-d="${d}"><span class="sl"><span>${SL[s]}</span><span>${S.locks[lk(s,d)]?'gesperrt':''}</span></span><span class="nm">${esc(r.n)}</span><span class="mt">×${nf(f,2)} · ${nf(nu.kcal)} kcal · ${nf(nu.p)} g E</span>${fr?'<span class="flag">Einfrieren</span>':''}</button>`}).join('');
const pc=Math.min(100,k/n.T*100);return`<div class="day"><h3>${dn}</h3><div><div class="cells">${cells}</div><div class="tot"><span class="num"><b>${nf(k)}</b> / ${nf(n.T)} kcal</span> · ${nf(p)} / ${n.P} g Eiweiß<div class="bar"><i class="${k>n.T*1.08?'over':''}" style="width:${pc}%"></i></div></div></div></div>`}).join('')}
function rctl(){const f=S.rf;
$('rctl').innerHTML=`<div class="grp" style="flex:1 1 220px"><span class="lab">Suche</span><input type="search" id="rq" data-c="rq" value="${esc(f.q)}" placeholder="z. B. Curry, Pute, Topfen"></div>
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
function used(){const tot={};const add=(id,q)=>{tot[id]=(tot[id]||0)+q};
for(const s of active())for(let d=0;d<5;d++){const r=R(S.plan[s][d]);if(!r)continue;const f=fac(r,s);for(const[id,b]of r.i)add(id,qp(id,b,f))}
if(S.shake&&S.shakeShop)for(const[id,b]of shakeI())add(id,b*5);return tot}
function shop(){const z=Z(),tot=used();
const rows=Object.keys(tot).filter(id=>z[id]).map(id=>{const a=z[id],q=a[1]==='Stk'?Math.ceil(tot[id]-0.15):tot[id],have=S.home[id]||0,sp=X(id).sp,buy=sp?0:Math.max(0,q-have),packs=buy>0.01*a[6]?Math.ceil(buy/a[6]-0.02):0;return{id,a,q,have,buy,packs,price:packs*a[7],sp}});
return{rows,sum:rows.reduce((x,r)=>x+r.price,0)}}
function shopv(){const sh=shop(),pc=Math.min(100,sh.sum/S.budget*100),buy=sh.rows.filter(r=>r.packs>0),home=sh.rows.filter(r=>r.packs===0);
const grp=a=>(AIS.includes(a)?a:'Sonstiges');const mk=today().slice(0,7),ms=monSum(mk),pk=prevKey(mk),ps=monSum(pk),mb=S.budget*52/12,ents=(S.spent||[]).map((e,i)=>[e,i]).filter(([e])=>e.d.slice(0,7)===mk).sort((a,b)=>b[0].d.localeCompare(a[0].d));
const months=[...new Set((S.spent||[]).map(e=>e.d.slice(0,7)))].sort().reverse().slice(0,6);
$('shop').innerHTML=`<div style="background:var(--card);border-radius:14px;padding:16px;margin-bottom:22px"><div class="sum"><div><div class="hero">${eur(ms)}</div><span class="small">ausgegeben im ${monName(mk)} · ${ents.length} ${ents.length===1?'Einkauf':'Einkäufe'}</span></div><div style="flex:1 1 220px"><div class="bar" style="height:14px"><i class="${ms>mb?'over':''}" style="width:${Math.min(100,ms/mb*100)}%"></i></div><p class="small" style="margin:6px 0 0">Monatsbudget ca. ${eur(mb)} (${eur(S.budget)} pro Woche)${ps?' · '+monName(pk)+': '+eur(ps):''}</p></div></div>
<div class="row" style="margin-top:10px"><input type="number" id="spa" inputmode="decimal" min="0" step="0.01" value="${sh.sum.toFixed(2)}" style="width:120px" aria-label="Betrag in Euro"><span>€</span><input type="date" id="spd" value="${today()}" aria-label="Datum"><input type="text" id="spn" maxlength="40" placeholder="Notiz, z. B. Hofer" style="flex:1 1 140px"><button class="btn pri" data-a="spadd">Einkauf eintragen</button></div>
<p class="small" id="spmsg" style="margin:6px 0 0">Betrag vom Kassenbon eintragen. Vorgeschlagen ist die Summe der aktuellen Liste.</p>
${ents.length?`<details style="background:var(--bg)"><summary>Einkäufe im ${monName(mk)}</summary><table><tbody>${ents.map(([e,i])=>`<tr><td>${esc(e.d.slice(8,10)+'.'+e.d.slice(5,7)+'.')}</td><td>${esc(e.n||'Einkauf')}</td><td class="r">${eur(e.a)}</td><td style="width:52px"><button class="btn" data-a="spdel" data-i="${i}" aria-label="Eintrag löschen" style="padding:4px 10px">×</button></td></tr>`).join('')}</tbody></table></details>`:''}
${months.length>1?`<details style="background:var(--bg)"><summary>Letzte Monate</summary><table><tbody>${months.map(k=>`<tr><td>${monName(k)}</td><td class="r">${eur(monSum(k))}</td></tr>`).join('')}</tbody></table></details>`:''}</div>
<div class="sum"><div><div class="hero">${eur(sh.sum)}</div><span class="small">für Mo–Fr, Budget ${eur(S.budget)}</span></div><div style="flex:1 1 220px"><div class="bar" style="height:14px"><i class="${sh.sum>S.budget?'over':''}" style="width:${pc}%"></i></div><p class="small" style="margin:6px 0 0">${sh.sum>S.budget?`<span class="warn">${eur(sh.sum-S.budget)} über Budget.</span> Tausch teure Rezepte (Lachs, Rind) gegen Linsen, Eier oder Huhn.`:`Noch ${eur(S.budget-sh.sum)} Luft.`} ${home.length?home.length+' Zutaten hast du schon zu Hause.':''}</p></div></div>
<div class="row" style="margin:10px 0"><label class="tog"><input type="checkbox" data-c="shakeShop" ${S.shakeShop?'checked':''}> Shake-Zutaten mitrechnen</label><button class="btn" data-a="copy">Liste kopieren</button><button class="btn" data-a="ungot">Häkchen zurücksetzen</button><span class="small" id="cpmsg"></span></div>
${sh.rows.length?'':'<p>Noch nichts geplant. Würfle zuerst eine Woche.</p>'}
${AIS.map(a=>{const rs=buy.filter(r=>grp(r.a[8])===a);if(!rs.length)return'';return`<div class="aisle"><h3>${a}</h3><table class="sh"><tbody>${rs.map(r=>`<tr class="${S.got[r.id]?'got':''}" data-a="got" data-id="${esc(r.id)}"><td style="width:32px"><span class="box">${S.got[r.id]?'✓':''}</span></td><td>${esc(r.a[0])}${r.have>0?`<br><span class="small">${amtOnly(r.id,r.have)} da, ${amtOnly(r.id,r.buy)} fehlen</span>`:''}</td><td class="r">${amtOnly(r.id,r.q)}</td><td class="r small">${r.packs} × ${r.a[1]==='Stk'?amtOnly(r.id,r.a[6]):nf(r.a[6])+' '+r.a[1]}</td><td class="r">${eur(r.price)}</td></tr>`).join('')}</tbody></table></div>`}).join('')}
${home.length?`<div class="aisle"><h3>Schon zu Hause, nicht kaufen</h3><table><tbody>${home.map(r=>`<tr><td><span class="ok">✓</span> ${esc(r.a[0])}</td><td class="r">${r.sp?'vorhanden':amtOnly(r.id,r.q)+' von '+amtOnly(r.id,r.have)}</td></tr>`).join('')}</tbody></table></div>`:''}
<div class="row" style="margin-top:18px"><button class="btn" data-a="cooked" id="cooked">Woche gekocht: Verbrauchtes vom Vorrat abziehen</button></div>
<p class="note">Richtpreise für Hofer/Lidl/Penny, auf ganze Packungen gerundet. Angebote und Preise ändern sich, rechne mit ±10 %. Was du zu Hause hast, trägst du im Tab „Zu Hause“ ein.</p>`}
function homev(){const z=Z(),ids=Object.keys(z),zo=ids.slice().sort((a,b)=>z[a][0].localeCompare(z[b][0],'de')).filter(id=>!X(id).sp).map(id=>[id,z[id][0]]);if(!z[lastAdd])lastAdd='reis';
$('home').innerHTML=`<h2 style="margin-top:0;font-size:32px">Zu Hause</h2><p class="small" style="max-width:70ch">Trag ein, was du daheim hast (Gramm, Milliliter oder Stück, 0 heißt nichts da). Beim Würfeln kommen bevorzugt Rezepte dran, die das verbrauchen, und die Einkaufsliste zieht es ab. Vorausgefüllt mit dem Vorrat vom 06.12.</p>
<div class="row" style="margin:12px 0"><button class="btn pri" data-a="roll2">Woche mit Vorrat würfeln</button><button class="btn" data-a="hzero">Alles auf 0</button></div>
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
${AIS.map(a=>{const its=ids.filter(id=>(AIS.includes(z[id][8])?z[id][8]:'Sonstiges')===a);if(!its.length)return'';return`<div class="aisle"><h3>${a}</h3><div class="hgrid">${its.map(id=>{const x=X(id),v=S.home[id]||0;return`<label class="hrow${v>0?' has':''}"><span>${esc(z[id][0])}</span>${x.sp?`<select data-c="h" data-id="${id}"><option value="0"${v?'':' selected'}>nein</option><option value="1"${v?' selected':''}>ja</option></select><span></span>`:`<input type="number" inputmode="decimal" min="0" step="${z[id][1]==='Stk'?1:50}" data-c="h" data-id="${id}" value="${v||''}" placeholder="0">${S.ownZ[id]?`<button class="btn" data-a="hdel" data-id="${id}" aria-label="Zutat entfernen" title="Eigene Zutat entfernen" style="padding:4px">×</button>`:`<span class="small">${z[id][1]==='Stk'?'Stk':z[id][1]}</span>`}`}</label>`}).join('')}</div></div>`}).join('')}`}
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
<table style="margin-top:16px"><tbody>${S.shake?`<tr><td>Shake</td><td class="r">${nf(sk.kcal)} kcal</td></tr>`:''}${active().map(s=>`<tr><td>${SL[s]}</td><td class="r">${nf(slotT(s))} kcal</td></tr>`).join('')}</tbody></table>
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
let M=null,lastAdd='reis',hmsg='';
const unitOf=id=>{const a=Z()[id];return a?(a[1]==='Stk'?'Stk':a[1]):''};
function stepH(r,t){const m={};for(const[id,b]of r.i)m[id]=qp(id,b,M.f)*M.n;return esc(t).replace(/\{(\w+)\}/g,(_,id)=>m[id]!=null?'<b>'+esc(label(id,m[id]))+'</b>':Z()[id]?esc(short(id)):'')}
function sheet(){const r=R(M.id);if(!r){close();return}const f=M.f,nu=nut(r.i,f),ctx=M.s!=null&&M.d!=null,z=Z();
const alt=ctx?all().filter(x=>x.s.includes(M.s)).sort((a,b)=>a.n.localeCompare(b.n,'de')):[];
$('sheet').innerHTML=`<div class="hd"><h2>${esc(r.n)}</h2><div class="row"><button class="star${S.fav.includes(r.id)?' on':''}" data-a="fav" data-id="${esc(r.id)}" aria-label="Favorit">★</button><button class="btn" data-a="close">Schließen</button></div></div>
<p class="small" style="margin:6px 0 0">${esc(tags(r))} · hält ca. ${r.h} Tage im Kühlschrank${ctx?' · '+SL[M.s]+' '+gOf(M.d).map(d=>DAYS[d]).join(', '):''}</p>
<div class="row" style="margin-top:14px;gap:16px"><span>Portionsgröße <span class="step"><button data-a="mf" data-v="-0.25" aria-label="kleiner">−</button><b>×${nf(f,2)}</b><button data-a="mf" data-v="0.25" aria-label="größer">+</button></span></span><span>Portionen <span class="step"><button data-a="mn" data-v="-1" aria-label="weniger">−</button><b>${M.n}</b><button data-a="mn" data-v="1" aria-label="mehr">+</button></span></span></div>
<div class="big"><div><b>${nf(nu.kcal)}</b><span>kcal pro Portion</span></div><div><b>${nf(nu.p)} g</b><span>Eiweiß</span></div><div><b>${nf(nu.kh)} g</b><span>Kohlenhydrate</span></div><div><b>${nf(nu.f)} g</b><span>Fett</span></div></div>
<h3>Zutaten für ${M.n} ${M.n===1?'Portion':'Portionen'}</h3><table><tbody>${r.i.map(([id,b])=>z[id]?`<tr><td>${esc(z[id][0])}${(S.home[id]||0)>0&&!X(id).sp?' <span class="ok">· zu Hause</span>':''}</td><td class="r">${amtOnly(id,qp(id,b,f)*M.n)}</td></tr>`:'').join('')}</tbody></table>
<h3>Zubereitung</h3><ol class="steps">${r.st.map(s=>`<li>${stepH(r,s)}</li>`).join('')}</ol>
${ctx?`<div class="row" style="margin:16px 0"><button class="btn pri" data-a="mroll">Neu würfeln</button><button class="btn" data-a="mlock">${S.locks[lk(M.s,M.d)]?'Entsperren':'Sperren'}</button><label class="grp" style="flex:1 1 220px"><span class="lab">Oder gezielt tauschen</span>${sel('mswap',alt.map(x=>[x.id,x.n]),r.id)}</label></div>`:''}
<div class="row">${r.s.map(s=>`<button class="btn" data-a="plan" data-s="${s}">Für ${SL[s]} Mo–Fr einplanen</button>`).join('')}${r.own?'<button class="btn" data-a="odelr">Eigenes Rezept löschen</button>':''}</div>`}
function openR(id,s,d){const r=R(id);if(!r)return;const sl=s!=null?s:(r.s.find(x=>S.slots[x])||r.s[0]);M={id,s,d,f:fac(r,sl),n:d!=null?gOf(d).length:5};sheet();$('ov').hidden=false}
function close(){$('ov').hidden=true;M=null}
function emptyPick(s,d){const c=all().filter(r=>r.s.includes(s));if(c.length){setGroup(s,d,c[0].id);soft();openR(c[0].id,s,d)}}
let armed=false;
function render(pop){tabs();kpis();wctl();week(pop);rctl();rlist();shopv();homev();needv();save()}
function soft(){kpis();week();rlist();shopv();needv();save()}
document.addEventListener('click',e=>{const t=e.target.closest('[data-a]');if(!t)return;const a=t.dataset.a,v=t.dataset.v,g=t.dataset.g;
switch(a){
case'tab':S.tab=v;tabs();save();window.scrollTo(0,0);break;
case'slot':S.slots[v]=!S.slots[v];if(S.slots[v]&&!S.plan[v].some(Boolean))rollSlot(v);render();break;
case'wf':S.f[g]=v;render();break;
case'wt':S.taste[g]=v;render();break;
case'roll':rollAll();render(true);break;
case'roll2':rollAll();S.tab='woche';render(true);window.scrollTo(0,0);break;
case'clear':S.plan=blankPlan();S.locks={};render();break;
case'cell':{const s=t.dataset.s,d=+t.dataset.d,id=S.plan[s][d];if(id)openR(id,s,d);else emptyPick(s,d);break}
case'rf':S.rf[g]=v;rctl();rlist();save();break;
case'rfav':S.rf.fav=!S.rf.fav;rctl();rlist();save();break;
case'rand':{const m=rmatch();if(!m.length){S.rid=null;$('rand').innerHTML='<p class="small">Kein Rezept passt zu diesen Filtern.</p>';break}let c=m.filter(r=>r.id!==S.rid);if(!c.length)c=m;S.rid=c[Math.floor(Math.random()*c.length)].id;rlist();save();break}
case'fav':{const id=t.dataset.id,i=S.fav.indexOf(id);if(i<0)S.fav.push(id);else S.fav.splice(i,1);rlist();save();if(M)sheet()}break;
case'open':openR(t.dataset.id);break;
case'close':close();break;
case'mf':M.f=Math.min(3,Math.max(.25,M.f+ +v));sheet();break;
case'mn':M.n=Math.min(14,Math.max(1,M.n+ +v));sheet();break;
case'mroll':{delete S.locks[lk(M.s,M.d)];rollSlot(M.s,M.d);const id=S.plan[M.s][M.d];soft();if(id){M.id=id;M.f=fac(R(id),M.s);sheet()}else close();break}
case'mlock':{const key=lk(M.s,M.d);if(S.locks[key])delete S.locks[key];else S.locks[key]=true;soft();sheet();break}
case'plan':{const s=t.dataset.s;S.slots[s]=true;for(let d=0;d<5;d++)S.plan[s][d]=M.id;for(const g0 of groups())S.locks[s+g0[0]]=true;close();S.tab='woche';render(true);break}
case'odelr':S.own=S.own.filter(r=>r.id!==M.id);for(const s of Object.keys(SL))S.plan[s]=S.plan[s].map(x=>x===M.id?null:x);close();render();break;
case'got':{const id=t.dataset.id;if(S.got[id])delete S.got[id];else S.got[id]=1;shopv();save();break}
case'ungot':S.got={};shopv();save();break;
case'spadd':{const a=Math.round((+$('spa').value||0)*100)/100,d=$('spd').value||today();if(!(a>0)){$('spmsg').textContent='Bitte einen Betrag eingeben.';break}S.spent=S.spent||[];S.spent.push({d,a,n:$('spn').value.trim()});save();kpis();shopv();$('spmsg').textContent=eur(a)+' eingetragen.';break}
case'spdel':{S.spent.splice(+t.dataset.i,1);save();kpis();shopv();break}
case'hzero':S.home={};homev();soft();break;
case'hadd':{const id=$('hadd').value,q=+$('haddq').value;lastAdd=id;if(!(q>0)){hmsg='Bitte eine Menge eingeben.';homev();break}S.home[id]=Math.round(((S.home[id]||0)+q)*10)/10;hmsg='+ '+label(id,q)+' → jetzt '+label(id,S.home[id])+' zu Hause.';homev();soft();break}
case'hnew':{const n=$('hnn').value.trim(),u=$('hnu').value,q=+$('hnq').value||0;if(!n){hmsg='Bitte einen Namen eingeben.';homev();break}const id='z'+Date.now();S.ownZ[id]=[n,u,+$('hnk').value||0,+$('hnp').value||0,0,0,+$('hns').value||(u==='Stk'?1:500),+$('hnpr').value||0,$('hna').value,u==='Stk'?{sg:n,pl:n}:{}];if(q>0)S.home[id]=q;lastAdd=id;hmsg=n+' angelegt'+(q>0?' ('+nf(q)+' '+u+' zu Hause)':'')+'. Du findest es auch bei den Zutaten für eigene Rezepte.';render();ownf();break}
case'hdel':{e.preventDefault();const id=t.dataset.id,u=S.own.find(r=>r.i.some(x=>x[0]===id));if(u){hmsg=Z()[id][0]+' wird im Rezept „'+u.n+'“ verwendet und bleibt deshalb.';homev();break}hmsg=Z()[id][0]+' entfernt.';delete S.ownZ[id];delete S.home[id];if(lastAdd===id)lastAdd='reis';render();ownf();break}
case'cooked':{if(!armed){armed=true;t.textContent='Sicher? Nochmal tippen zum Abziehen';setTimeout(()=>{armed=false;const b=$('cooked');if(b)b.textContent='Woche gekocht: Verbrauchtes vom Vorrat abziehen'},4000);break}armed=false;const u=used();for(const id in u)if(S.home[id]&&!X(id).sp)S.home[id]=Math.max(0,Math.round((S.home[id]-u[id])*10)/10);S.got={};render();$('cpmsg').textContent='Vorrat aktualisiert.';break}
case'copy':{const sh=shop(),txt='Einkauf Meal Prep ('+eur(sh.sum)+')\n'+sh.rows.filter(r=>r.packs>0&&!S.got[r.id]).map(r=>'- '+r.a[0]+': '+amtOnly(r.id,r.buy)+' → '+r.packs+' Pkg.').join('\n');const m=$('cpmsg');try{navigator.clipboard.writeText(txt).then(()=>{m.textContent='Kopiert.'},()=>{m.textContent='Kopieren nicht erlaubt.'})}catch(err){m.textContent='Kopieren nicht erlaubt.'}break}
case'oadd':readRows();F.rows.push(['zwiebel',0.5]);ownf();break;
case'odel':readRows();F.rows.splice(+t.dataset.i,1);ownf();break;
case'osave':{readRows();const n=$('on').value.trim(),sl=Object.keys(SL).filter(s=>$('os-'+s).checked),rows=F.rows.filter(r=>r[1]>0),msg=$('omsg');if(!n||!sl.length||!rows.length){msg.textContent='Name, mindestens eine Mahlzeit und eine Zutat angeben.';break}
S.own.push({id:'o'+Date.now(),own:1,n,s:sl,t:$('ot').value,p:$('op').value,k:$('ok').value,z:+$('oz').value||30,h:+$('oh').value||4,i:rows.map(r=>[r[0],r[1]]),st:$('ost').value.split('\n').map(x=>x.trim()).filter(Boolean)});F={rows:[['haehnchen',150],['reis',80]]};render();ownf();$('omsg').textContent='Gespeichert: '+n;break}
case'zsave':{const n=$('zn').value.trim(),msg=$('zmsg');if(!n||$('zk').value===''){msg.textContent='Name und kcal angeben.';break}const u=$('zu').value;S.ownZ['z'+Date.now()]=[n,u,+$('zk').value,+$('zp').value||0,+$('zc').value||0,+$('zfat').value||0,+$('zs').value||1,+$('zpr').value||0,'Sonstiges',u==='Stk'?{sg:n,pl:n}:{}];save();ownf();zf();homev();$('zmsg').textContent='Gespeichert: '+n+'. Steht jetzt bei den Rezept-Zutaten und unter „Zu Hause“.';break}
}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&M)close();const t=e.target;if(e.key==='Enter'&&t.classList&&t.classList.contains('rc'))openR(t.dataset.id)});
function readRows(){F.rows=F.rows.map((r,i)=>{const s=$('oi-'+i),q=$('oq-'+i);return[s?s.value:r[0],q?+q.value:r[1]]})}
document.addEventListener('change',e=>{const t=e.target,c=t.dataset.c;if(!c)return;const p=S.prof;
switch(c){
case'wk':S.f.k=t.value;render();break;case'wz':S.f.z=+t.value;render();break;
case'wv':S.varty=+t.value;S.locks={};regroup();render();break;
case'shake':S.shake=t.checked;render();break;case'shakeShop':S.shakeShop=t.checked;render();break;
case'fruit':S.fruit=t.value;render();break;case'useHome':S.useHome=t.checked;save();break;
case'hadd':lastAdd=t.value;$('haddu').textContent=unitOf(t.value);break;
case'h':{const id=t.dataset.id,v=Math.max(0,+t.value||0);if(v)S.home[id]=v;else delete S.home[id];t.closest('.hrow').classList.toggle('has',v>0);soft();break}
case'rk':S.rf.k=t.value;rlist();save();break;case'rz':S.rf.z=+t.value;rlist();save();break;
case'nsex':p.sex=t.value;soft();break;case'nage':p.age=+t.value||p.age;soft();break;case'ncm':p.cm=+t.value||p.cm;soft();break;case'nkg':p.kg=+t.value||p.kg;soft();break;
case'nact':p.act=+t.value;soft();break;case'ngoal':p.goal=+t.value;soft();break;case'npkg':p.pkg=+t.value;soft();break;
case'mswap':if(M){setGroup(M.s,M.d,t.value);S.locks[lk(M.s,M.d)]=true;M.id=t.value;M.f=fac(R(t.value),M.s);soft();sheet()}break}});
document.addEventListener('input',e=>{if(e.target.dataset.c==='rq'){S.rf.q=e.target.value;rlist();save()}});
$('ov').addEventListener('click',e=>{if(e.target.id==='ov')close()});
if(!Object.values(S.plan).some(a=>a.some(Boolean)))rollAll();
render();ownf();zf();
}
