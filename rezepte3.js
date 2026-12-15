/* Schnelle Rezepte bis 20 Minuten (Dezember 2026), lädt nach app.js und vor kochplan.js */
{const QC='{couscous} mit {salz} in eine Schüssel, pro Portion 100 ml kochendes Wasser drübergießen, zudecken und 5 Min. quellen lassen. Mit der Gabel auflockern.';
const R3=[
['r104','Puten-Gyros mit Couscous und Tzatziki','mi ab','salzig','fleisch','mediterran',20,4,'pute 160,couscous 70,joghurt 80,gurke 0.25,zwiebel 0.3,oel 8,paprikap 1.5,oregano 0.5,knobl 1,salz 1.2',[
'{pute} in dünne Streifen, {zwiebel} in Ringe schneiden. Mit {paprikap}, {oregano} und der Hälfte vom {oel} mischen.',
QC,
'Restliches Öl in einer Pfanne auf Stufe 9 von 9 sehr heiß werden lassen. Pute und Zwiebel 5–6 Min. braten, bis das Fleisch Röstspuren hat.',
'Tzatziki: {gurke} grob reiben, gut ausdrücken, mit {joghurt} und {knobl} (gepresst) verrühren. In eigene kleine Dosen, kalt dazu essen.',COOL,AUF]],
['r105','Garnelen-Mie-Nudeln mit Gemüse','mi ab','salzig','fisch','asiatisch',15,3,'garnelen 130,mienud 80,asiagem 180,soja 20,honig 5,knobl 1,ingwer 4,oel 10',[
'{garnelen} am Vorabend im Kühlschrank auftauen.',
'{mienud} nach Packung 4 Min. kochen, abgießen und kalt abspülen. {ingwer} und {knobl} fein reiben.',
'Die Hälfte vom {oel} in der größten Pfanne auf Stufe 9 von 9 erhitzen. Garnelen 2–3 Min. braten, bis sie rosa sind, herausnehmen.',
'Restliches Öl, {asiagem} (gefroren), Ingwer und Knoblauch 5 Min. auf höchster Stufe braten.',
'Nudeln, Garnelen, {soja} und {honig} dazu und 1 Min. durchschwenken.',COOL,AUF]],
['r106','Schinken-Erbsen-Nudeln in Oberssauce','mi ab','salzig','fleisch','österreichisch',20,4,'nudeln 110,schinken 70,erbsen 80,kochobers 60,kaese 20,salz 0.6,pfeffer 0.3',[NUD,
'{schinken} in Streifen schneiden.',
'In den letzten 3 Min. Kochzeit {erbsen} (gefroren) zu den Nudeln in den Topf geben, dann alles abgießen.',
'Topf zurück auf Stufe 4 von 9: {kochobers}, Schinken, {salz} und {pfeffer} 2 Min. köcheln lassen.',
'Nudeln und Erbsen unterheben, {kaese} einrühren.',COOL,AUF]],
['r107','Thunfisch-Couscous-Pfanne mit Paprika','mi ab','salzig','fisch','mediterran',15,3,'thun 100,couscous 70,paprika 0.5,zucchini 100,tomark 10,oel 8,kreuzk 0.5,zitrone 10,salz 0.8',[
'{paprika} und {zucchini} in 1 cm Würfel schneiden. {thun} abtropfen lassen.',
QC,
'{oel} in einer Pfanne auf Stufe 8 von 9 erhitzen, Paprika und Zucchini 5 Min. braten.',
'{tomark} und {kreuzk} 1 Min. mitrösten. Couscous und Thunfisch unterheben, mit {zitrone} abschmecken.',COOL,AUF]],
['r108','Quesadillas mit Huhn und Bohnen','mi ab','salzig','fleisch','mexikanisch',20,3,'wraps 2,haehnchen 110,kidney 50,mais 30,kaese 35,paprikap 1,kreuzk 0.5,oel 5,salz 0.8',[
'{haehnchen} in kleine Würfel schneiden, mit {paprikap}, {kreuzk} und {salz} würzen. {kidney} abspülen und leicht zerdrücken.',
'{oel} in einer Pfanne auf Stufe 8 von 9 erhitzen, Huhn 5 Min. braten, bis es durch ist. Bohnen und {mais} 1 Min. mitbraten.',
'Füllung auf eine Hälfte der {wraps} verteilen, {kaese} drüber, zuklappen.',
'In der trockenen Pfanne auf Stufe 6 pro Seite 2 Min. knusprig braten. Halbieren.',COOL,'Aufwärmen: ohne Wasser, Deckel lose, 800 W für 1,5–2 Min. Knuspriger wird es im Sandwichtoaster.']],
['r109','Gnocchi mit Faschiertem in Tomatensauce','mi ab','salzig','fleisch','italienisch',20,4,'gnocchi 220,rind 110,passiert 150,zwiebel 0.3,oel 5,basilikum 0.5,salz 1.2,pfeffer 0.3',[
'{zwiebel} fein würfeln.',
'{oel} in einer großen Pfanne auf Stufe 8 von 9 erhitzen, {rind} 5 Min. krümelig braten, Zwiebel 2 Min. mitbraten.',
'{passiert}, {basilikum}, {salz}, {pfeffer} und pro Portion 50 ml Wasser dazu, aufkochen.',
'{gnocchi} roh in die Sauce geben und zugedeckt auf Stufe 4 5 Min. köcheln lassen, bis sie weich sind.',COOL,AUF]],
['r110','Krautspätzle mit Speck','mi ab','salzig','fleisch','österreichisch',20,4,'spaetzle 200,speck 40,kraut 150,zwiebel 0.4,kuemmel 0.5,oel 5,kaese 20,salz 0.8,pfeffer 0.3',[
'{kraut} in sehr feine Streifen hobeln oder schneiden, {zwiebel} in Streifen.',
'{oel} in der größten Pfanne auf Stufe 7 von 9 erhitzen. {speck} und Zwiebel 3 Min. braten.',
'Kraut, {kuemmel}, {salz} und {pfeffer} dazu und 8 Min. braten, bis es weich ist und leicht bräunt.',
'{spaetzle} dazu und 4 Min. mitbraten. {kaese} unterheben.',COOL,AUF]],
['r111','Gebratene Mie-Nudeln mit Ei und Gemüse','mi ab','salzig','veggie','asiatisch',15,4,'mienud 85,eier 2,asiagem 200,soja 20,honig 5,knobl 1,oel 10,fruehl 15',[
'{mienud} nach Packung 4 Min. kochen, abgießen und kalt abspülen. {fruehl} in Ringe schneiden, {knobl} hacken. {eier} verquirlen.',
'Die Hälfte vom {oel} in der größten Pfanne auf Stufe 8 von 9 erhitzen, Eier 1 Min. stocken lassen, zerteilen, herausnehmen.',
'Restliches Öl, {asiagem} (gefroren) und Knoblauch 5 Min. auf Stufe 9 braten.',
'Nudeln, Ei, {soja} und {honig} dazu, 2 Min. durchschwenken. Frühlingszwiebeln drüber.',COOL,AUF]],
['r112','Puten-Paprika-Rahm mit Spätzle','mi ab','salzig','fleisch','österreichisch',20,4,'pute 150,spaetzle 180,paprika 0.5,zwiebel 0.3,kochobers 60,paprikap 2,oel 8,suppe 2,salz 0.8',[
'{pute} in Streifen, {paprika} in Streifen, {zwiebel} fein würfeln.',
'Die Hälfte vom {oel} in einer Pfanne auf Stufe 9 von 9 erhitzen, Pute 4 Min. braten, mit {salz} würzen, herausnehmen.',
'Restliches Öl, Zwiebel und Paprika 3 Min. braten. {paprikap} kurz einrühren, sofort {kochobers}, {suppe} und pro Portion 50 ml Wasser dazu, 2 Min. köcheln lassen. Pute zurück.',
'{spaetzle} in einer zweiten Pfanne ohne Fett auf Stufe 6 4 Min. erwärmen.',COOL,AUF]],
['r113','Seelachs mit Zitronen-Couscous und Erbsen','mi ab','salzig','fisch','mediterran',20,3,'seelachs 170,couscous 70,erbsen 80,zitrone 10,oel 10,petersilie 2,salz 1.2,pfeffer 0.3',[
'{seelachs} am Vorabend im Kühlschrank auftauen.',
'{erbsen} gefroren in die Schüssel geben, {couscous} und die Hälfte vom {salz} drauf, pro Portion 110 ml kochendes Wasser drübergießen, zudecken, 5 Min. quellen lassen. {zitrone} und {petersilie} untermischen.',
'Fisch trocken tupfen, in 4 cm Stücke schneiden, mit restlichem Salz und {pfeffer} würzen.',
'{oel} in einer Pfanne auf Stufe 7 von 9 erhitzen, Fisch pro Seite 2–3 Min. braten, bis er sich leicht zerpflücken lässt.',COOL,AUF]],
['r114','Pesto-Gnocchi mit Huhn und Spinat','mi ab','salzig','fleisch','italienisch',20,4,'gnocchi 200,haehnchen 130,spinat 100,pesto 20,oel 6,salz 0.8,pfeffer 0.2',[
'{haehnchen} in 2 cm Würfel schneiden.',
'{oel} in einer großen Pfanne auf Stufe 8 von 9 erhitzen. Huhn 5 Min. braten, mit {salz} und {pfeffer} würzen.',
'{gnocchi} roh dazu und 5 Min. mitbraten, bis sie leicht Farbe haben.',
'{spinat} gefroren und 2 EL Wasser pro Portion dazu, zudecken, 4 Min. dünsten. {pesto} unterrühren.',COOL,AUF]],
['r115','Mexikanische Couscous-Bowl mit Bohnen und Ei','mi ab','salzig','veggie','mexikanisch',15,4,'couscous 70,kidney 80,mais 50,eier 2,tomaten 80,sauerrahm 30,kreuzk 0.7,paprikap 1,zitrone 10,salz 0.8,oel 4',[
'{eier} in kochendes Wasser legen und auf Stufe 7 von 9 10 Min. hart kochen, kalt abschrecken.',
QC,
'{tomaten} würfeln, {kidney} abspülen.',
'Couscous mit Bohnen, {mais}, Tomaten, {oel}, {kreuzk}, {paprikap} und {zitrone} mischen. Eier schälen, halbieren und drauflegen. {sauerrahm} in eigene kleine Dosen. Kalt oder kurz warm essen.',COOL]],
['r116','Teriyaki-Pute mit Mie-Nudeln und Brokkoli','mi ab','salzig','fleisch','asiatisch',20,4,'pute 150,mienud 80,brokkoli 150,soja 20,honig 10,staerke 3,ingwer 4,oel 8',[
'{pute} in Streifen schneiden. {ingwer} fein reiben und mit {soja}, {honig}, {staerke} und 3 EL Wasser pro Portion verrühren.',
'{mienud} nach Packung 4 Min. kochen, in den letzten 3 Min. {brokkoli} gefroren dazugeben. Abgießen.',
'{oel} in einer Pfanne auf Stufe 9 von 9 erhitzen, Pute 4 Min. braten.',
'Sauce dazu, 1 Min. köcheln lassen, bis sie glänzt. Nudeln und Brokkoli unterschwenken.',COOL,AUF]],
['r117','Tacos mit Faschiertem zum Selberfüllen','mi ab','salzig','fleisch','mexikanisch',20,4,'wraps 2,rind 120,tomaten 80,mais 40,sauerrahm 30,kaese 20,zwiebel 0.3,oel 4,paprikap 1.5,kreuzk 1,salz 1',[
'{zwiebel} fein würfeln, {tomaten} würfeln.',
'{oel} in einer Pfanne auf Stufe 8 von 9 erhitzen, {rind} 5 Min. krümelig braten. Zwiebel, {paprikap}, {kreuzk}, {salz} und pro Portion 30 ml Wasser dazu, 2 Min. einkochen lassen.',
'Fleisch in die Boxen. Tomaten mit {mais} und {kaese} in eine zweite Dose, {sauerrahm} extra. {wraps} getrennt einpacken.',
'In der Arbeit nur das Fleisch aufwärmen und in die Wraps füllen.',COOL,AUF]],
['r118','Hühner-Bulgur-Bowl mit Joghurt-Sauce','mi ab','salzig','fleisch','mediterran',20,4,'haehnchen 150,bulgur 70,zucchini 100,joghurt 60,knobl 0.5,oel 8,kreuzk 1,paprikap 1,zitrone 10,salz 1.2',[
'{bulgur} mit der Hälfte vom {salz} und pro Portion 140 ml kochendem Wasser übergießen, zudecken, 15 Min. quellen lassen.',
'{haehnchen} und {zucchini} in 2 cm Würfel schneiden, mit {kreuzk}, {paprikap} und restlichem Salz mischen.',
'{oel} in einer Pfanne auf Stufe 8 von 9 erhitzen, Huhn und Zucchini 7 Min. braten, bis das Huhn durch ist.',
'Sauce: {joghurt}, {knobl} (gepresst) und {zitrone} verrühren, in eigene kleine Dosen, kalt dazu.',COOL,AUF]],
['r119','Tomaten-Feta-Nudeln mit Spinat','mi ab','salzig','veggie','mediterran',20,4,'nudeln 110,feta 60,tomaten 150,spinat 80,knobl 1,oel 8,oregano 0.5,salz 0.6,pfeffer 0.2',[NUD,
'{tomaten} würfeln, {knobl} hacken.',
'{oel} in einer Pfanne auf Stufe 6 von 9 erhitzen, Knoblauch 30 Sek. braten. Tomaten, {spinat} (gefroren), {oregano}, {salz} und {pfeffer} dazu und 6 Min. köcheln lassen.',
'{feta} hineinbröseln und schmelzen lassen. Nudeln mit einem Schuss Nudelwasser unterheben.',COOL,AUF]],
['r120','Rindsgeschnetzeltes mit Champignons und Spätzle','mi ab','salzig','fleisch','österreichisch',20,4,'rindstr 140,spaetzle 180,champ 100,zwiebel 0.3,kochobers 50,senf 5,oel 8,salz 1,pfeffer 0.3',[
'{rindstr} in dünne Streifen, {champ} in Scheiben, {zwiebel} fein würfeln.',
'Die Hälfte vom {oel} in einer Pfanne auf Stufe 9 von 9 sehr heiß werden lassen. Rind 2 Min. scharf anbraten, mit {salz} und {pfeffer} würzen, herausnehmen.',
'Restliches Öl, Zwiebel und Champignons 4 Min. braten. {kochobers}, {senf} und pro Portion 40 ml Wasser dazu, 2 Min. köcheln lassen. Rind zurück, nur noch kurz erwärmen.',
'{spaetzle} in einer zweiten Pfanne ohne Fett auf Stufe 6 4 Min. erwärmen.',COOL,AUF]],
['r121','Eiernockerl','mi ab','salzig','veggie','österreichisch',15,3,'spaetzle 200,eier 3,fruehl 10,oel 6,salz 0.6,pfeffer 0.2',[
'{fruehl} in feine Ringe schneiden. {eier} mit {salz} und {pfeffer} verquirlen.',
'{oel} in einer großen Pfanne auf Stufe 6 von 9 erhitzen, {spaetzle} 5 Min. braten, bis sie leicht Farbe haben.',
'Eier drübergießen und unter Wenden 2 Min. stocken lassen. Frühlingszwiebeln drüber. Mit Blattsalat dazu ein Klassiker.',COOL,AUF]],
['r122','Garnelen-Couscous mit Zucchini und Feta','mi ab','salzig','fisch','mediterran',15,3,'garnelen 130,couscous 70,zucchini 120,feta 30,knobl 1,oel 8,zitrone 10,salz 0.6',[
'{garnelen} am Vorabend im Kühlschrank auftauen.',
QC,
'{zucchini} in halbe Scheiben schneiden, {knobl} hacken.',
'{oel} in einer Pfanne auf Stufe 8 von 9 erhitzen, Zucchini 4 Min. braten. Garnelen und Knoblauch dazu, 3 Min. braten, bis die Garnelen rosa sind.',
'Mit Couscous und {zitrone} mischen, {feta} drüberbröseln.',COOL,AUF]],
['r123','Bohnen-Mais-Quesadillas','mi ab sn','salzig','veggie','mexikanisch',15,3,'wraps 2,kidney 80,mais 40,kaese 40,paprika 0.3,kreuzk 0.5,oel 5,salz 0.5',[
'{paprika} fein würfeln. {kidney} abspülen und mit der Gabel grob zerdrücken.',
'{oel} in einer Pfanne auf Stufe 7 von 9 erhitzen, Paprika 2 Min. braten. Bohnen, {mais}, {kreuzk} und {salz} 2 Min. mitbraten.',
'Füllung auf eine Hälfte der {wraps} verteilen, {kaese} drüber, zuklappen.',
'In der trockenen Pfanne auf Stufe 6 pro Seite 2 Min. knusprig braten. Halbieren.',COOL,'Aufwärmen: ohne Wasser, Deckel lose, 800 W für 1,5–2 Min.']],
['r124','Schinken-Käse-Omelett mit Vollkornbrot','fr','salzig','fleisch','international',10,3,'eier 3,schinken 40,kaese 15,brot 60,oel 4,salz 0.3,pfeffer 0.2',[
'{schinken} in Streifen schneiden. {eier} mit {salz} und {pfeffer} verquirlen.',
'{oel} in einer Pfanne auf Stufe 5 von 9 erhitzen, Eier hineingießen, Schinken und {kaese} drüberstreuen, zudecken und 3 Min. stocken lassen.',
'Zusammenklappen und in Dosen legen. {brot} extra einpacken. Aufwärmen: 1 Min. bei 600 W.']],
['r125','Apfel-Zimt-Couscous mit Skyr','fr sn','süß','veggie','international',10,3,'couscous 50,apfel 0.5,skyr 150,zimt 0.5,honig 8,walnuss 10,milch 100',[
'{milch} in einem kleinen Topf auf Stufe 7 von 9 aufkochen, vom Herd nehmen. {couscous} und {zimt} einrühren, zudecken, 5 Min. quellen lassen.',
'{apfel} entkernen und klein würfeln.',
'Couscous mit Apfel und {honig} mischen, in Gläser füllen, {skyr} obendrauf. {walnuss} extra einpacken. Kalt essen.']],
['r126','Apfel-Karotten-Rohkost mit Huhn','sn mi','salzig','fleisch','österreichisch',15,3,'haehnchen 100,apfel 0.5,karotten 100,joghurt 50,zitrone 10,oel 4,salz 0.5,pfeffer 0.2',[
'{haehnchen} in Streifen schneiden, mit der Hälfte vom {salz} würzen. {oel} in einer Pfanne auf Stufe 8 von 9 erhitzen, Huhn 5 Min. braten, bis es durch ist. Abkühlen lassen.',
'{apfel} entkernen, {karotten} schälen, beides grob reiben.',
'Mit {joghurt}, {zitrone}, restlichem Salz und {pfeffer} verrühren, Huhn drauflegen. Kalt essen.']]
];
for(const a of R3)BASE.push({id:a[0],n:a[1],s:a[2].split(' '),t:a[3],p:a[4],k:a[5],z:a[6],h:a[7],i:a[8].split(',').map(x=>{const q=x.split(' ');return[q[0],+q[1]]}),st:a[9]})}
