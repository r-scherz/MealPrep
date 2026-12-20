/* Erweiterung Dezember 2026: neue Zutaten, 40 neue Rezepte, mehr Shake-Sorten (ohne Whey) */
Object.assign(Z0,{
gemfasch:['Faschiertes gemischt','g',230,18,0,17,500,3.99,'Fleisch & Fisch'],
rindstr:['Rindfleisch zum Kurzbraten','g',130,22,0,4.5,400,7.99,'Fleisch & Fisch',{lb:'Rindfleisch'}],
garnelen:['Garnelen (TK)','g',70,16,0,0.8,400,5.99,'Tiefkühl',{lb:'Garnelen'}],
seelachs:['Seelachsfilet (TK)','g',75,17,0,0.8,400,3.99,'Tiefkühl',{lb:'Seelachs'}],
bohnengr:['Grüne Bohnen (TK)','g',30,2,4,0.2,750,1.79,'Tiefkühl',{lb:'grüne Bohnen'}],
mango:['Mango (TK)','g',60,0.8,13,0.3,500,2.49,'Tiefkühl',{lb:'TK-Mango'}],
mienud:['Mie-Nudeln','g',360,12,70,2.5,250,1.29,'Trockenwaren'],
bulgur:['Bulgur','g',350,12,69,1.5,500,1.49,'Trockenwaren'],
mandeln:['Mandeln','g',600,24,6,52,200,2.99,'Trockenwaren'],
spaetzle:['Spätzle (Kühlregal)','g',160,6,29,2,500,1.79,'Kühlregal',{lb:'Spätzle'}],
kochobers:['Kochobers 15 %','ml',160,3,4,15,250,0.89,'Kühlregal',{lb:'Kochobers'}],
ingwer:['Ingwer','g',80,1.8,16,0.8,100,0.99,'Obst & Gemüse'],
fruehl:['Frühlingszwiebeln','g',30,1.8,5,0.2,100,0.79,'Obst & Gemüse'],
weisse:['Weiße Bohnen (Dose)','g',100,7,14,0.5,250,0.79,'Konserven',{lb:'weiße Bohnen',d:[250,'Dose','Dosen']}],
tomdose:['Gehackte Tomaten (Dose)','g',22,1.2,3.5,0.2,400,0.69,'Konserven',{lb:'gehackte Tomaten',d:[400,'Dose','Dosen']}],
sauerkraut:['Sauerkraut','g',20,1.5,1,0.3,500,0.99,'Konserven'],
zitrone:['Zitronensaft','ml',25,0.4,2,0,200,0.79,'Öl, Saucen & Gewürze',{el:15}],
senf:['Senf','g',90,6,5,5,200,0.79,'Öl, Saucen & Gewürze',{el:15}]});

/* Hüttenkäse-Rezepte raus (mag er nicht) */
for(const id of['r40','r59']){const i=BASE.findIndex(r=>r.id===id);if(i>=0)BASE.splice(i,1)}

{const R2=[
/* ===== Mittag & Abend: Hausmannskost ===== */
['r64','Szegediner Gulasch mit Erdäpfeln','mi ab','salzig','fleisch','österreichisch',70,4,'schwein 160,sauerkraut 150,zwiebel 0.7,kartoffel 250,sauerrahm 30,oel 8,paprikap 3,kuemmel 0.8,tomark 5,salz 1.5,pfeffer 0.3',[
'{zwiebel} fein würfeln. {schwein} in 2 cm Würfel schneiden. {kartoffel} schälen und in 3 cm Stücke schneiden, in kaltes Wasser legen.',
'{oel} in einem großen Topf auf Stufe 6 von 9 erhitzen. Zwiebeln 8 Min. goldgelb rösten, dabei öfter umrühren.',
'Fleisch dazu, Stufe 7, 5 Min. rundum anbraten. Topf kurz vom Herd ziehen, {paprikap} und {tomark} einrühren (Paprika verbrennt sonst bitter).',
'{sauerkraut} (abgetropft), {kuemmel}, {salz}, {pfeffer} und pro Portion 150 ml Wasser dazu. Aufkochen, Deckel drauf, auf Stufe 3 von 9 40 Min. köcheln lassen.',
'In der Zwischenzeit die Erdäpfel in Salzwasser auf Stufe 7 aufkochen und 20 Min. weich kochen, abgießen.',
'Gulasch vom Herd nehmen, {sauerrahm} unterrühren. Mit den Erdäpfeln in die Boxen.',COOL,AUF]],
['r65','Hühnerfrikassee mit Reis','mi ab','salzig','fleisch','österreichisch',40,4,'haehnchen 160,reis 80,karotten 60,erbsen 60,champ 60,kochobers 50,mehl 8,suppe 3,oel 6,salz 1,pfeffer 0.3',[REIS,
'{haehnchen} in 2 cm Würfel schneiden. {karotten} schälen und in dünne Scheiben schneiden, {champ} vierteln.',
'{oel} in einem breiten Topf auf Stufe 7 von 9 erhitzen. Huhn 5 Min. rundum hell anbraten, herausnehmen.',
'Karotten und Champignons in den Topf, 4 Min. braten. {mehl} drüberstauben und 1 Min. umrühren.',
'Pro Portion 150 ml Wasser und {suppe} einrühren, aufkochen. Karotten 8 Min. auf Stufe 4 köcheln lassen.',
'Huhn, {erbsen} (gefroren), {kochobers}, {salz} und {pfeffer} dazu und 5 Min. weiterköcheln, bis das Huhn durch ist. Mit dem Reis in die Boxen.',COOL,AUF]],
['r66','Hühnergeschnetzeltes mit Champignons und Spätzle','mi ab','salzig','fleisch','österreichisch',30,4,'haehnchen 160,spaetzle 180,champ 100,zwiebel 0.5,kochobers 60,oel 8,suppe 2,petersilie 2,salz 1,pfeffer 0.3',[
'{haehnchen} in 1 cm dünne Streifen schneiden. {champ} in Scheiben, {zwiebel} fein würfeln.',
'Die Hälfte vom {oel} in einer großen Pfanne auf Stufe 8 von 9 erhitzen. Huhn 4 Min. anbraten, mit {salz} und {pfeffer} würzen, herausnehmen.',
'Restliches Öl, Zwiebel und Champignons in die Pfanne, Stufe 6, 5 Min. braten, bis die Pilze Farbe haben.',
'{kochobers}, {suppe} und pro Portion 60 ml Wasser dazu, Huhn zurück in die Pfanne, 3 Min. köcheln lassen. {petersilie} unterrühren.',
'{spaetzle} in einer zweiten Pfanne ohne Fett auf Stufe 6 5 Min. erwärmen, bis sie leicht Farbe bekommen. Mit dem Geschnetzelten in die Boxen.',COOL,AUF]],
['r67','Linseneintopf mit Speck','mi ab','salzig','fleisch','österreichisch',40,4,'linsen 70,speck 30,kartoffel 150,karotten 80,zwiebel 0.5,suppe 4,oel 4,majoran 0.3,salz 0.8,pfeffer 0.3',[
'{zwiebel} fein würfeln. {kartoffel} und {karotten} schälen und in 1 cm Würfel schneiden. {linsen} in einem Sieb abspülen.',
'{oel} in einem großen Topf auf Stufe 6 von 9 erhitzen. {speck} und Zwiebel 4 Min. anbraten.',
'Erdäpfel, Karotten, Linsen, {suppe} und pro Portion 300 ml Wasser dazu. Aufkochen, dann auf Stufe 3 20 Min. köcheln lassen, bis alles weich ist. Ab und zu umrühren, rote Linsen setzen sich gern an.',
'{majoran}, {salz} und {pfeffer} einrühren. Ist er zu dick, einen Schuss Wasser dazu.',COOL,AUF]],
['r68','Schweinsmedaillons mit Senf, Ofen-Erdäpfeln und Bohnen','mi ab','salzig','fleisch','österreichisch',45,4,'schwein 160,kartoffel 300,bohnengr 150,oel 12,senf 10,rosmarin 0.3,knobl 1,salz 1.5,pfeffer 0.3',[
'Backofen auf 200 °C Umluft vorheizen, Blech mit Backpapier auslegen.',
'{kartoffel} waschen und mit Schale in 2 cm Würfel schneiden. Mit der Hälfte vom {oel}, {rosmarin} und der Hälfte vom {salz} mischen, aufs Blech und 20 Min. backen.',
'{schwein} in 2 cm dicke Medaillons schneiden. {senf}, {knobl} (gepresst), {pfeffer}, restliches Öl und restliches Salz verrühren und das Fleisch damit einstreichen.',
'Erdäpfel wenden. Medaillons und {bohnengr} (gefroren) aufs Blech legen und 15 Min. weiterbacken, bis das Fleisch innen nur noch leicht rosa ist.',COOL,AUF]],
['r87','Paprikahendl mit Spätzle','mi ab','salzig','fleisch','österreichisch',40,4,'haehnchen 170,spaetzle 180,zwiebel 0.6,paprika 0.5,sauerrahm 40,mehl 5,paprikap 3,tomark 5,suppe 2,oel 8,salz 1',[
'{zwiebel} fein würfeln, {paprika} in 1 cm Würfel. {haehnchen} in 3 cm Stücke schneiden.',
'{oel} in einem Topf auf Stufe 6 von 9 erhitzen, Zwiebel 6 Min. goldgelb rösten. Huhn dazu und 4 Min. rundum anbraten.',
'Topf kurz vom Herd, {paprikap} und {tomark} einrühren. Paprika, {suppe}, {salz} und pro Portion 150 ml Wasser dazu, aufkochen und auf Stufe 3 15 Min. köcheln lassen.',
'{sauerrahm} mit {mehl} glatt rühren, in die Sauce rühren und 2 Min. köcheln lassen, bis sie bindet.',
'{spaetzle} in einer Pfanne ohne Fett auf Stufe 6 5 Min. erwärmen. Mit dem Paprikahendl in die Boxen.',COOL,AUF]],
['r88','Seelachs in Senfsauce mit Erdäpfeln und Erbsen','mi ab','salzig','fisch','österreichisch',35,3,'seelachs 170,kartoffel 300,erbsen 80,kochobers 50,senf 15,mehl 5,oel 5,petersilie 2,salz 1.5,pfeffer 0.3',[
'{seelachs} am Vorabend im Kühlschrank auftauen.',
'{kartoffel} schälen, in 3 cm Stücke schneiden und in Salzwasser auf Stufe 7 von 9 20 Min. weich kochen. In den letzten 3 Min. {erbsen} dazugeben, dann abgießen.',
'Fisch trocken tupfen, in 4 cm Stücke schneiden, mit der Hälfte vom {salz} und {pfeffer} würzen.',
'{oel} in einer Pfanne auf Stufe 6 erhitzen, Fisch pro Seite 2 Min. braten, herausnehmen.',
'{kochobers}, {senf}, {mehl}, restliches Salz und pro Portion 50 ml Wasser in der Pfanne glatt rühren und 2 Min. köcheln lassen. Fisch wieder einlegen, {petersilie} drüber.',COOL,AUF]],
['r70','Nudelauflauf mit Schinken und Brokkoli','mi ab','salzig','fleisch','österreichisch',40,4,'nudeln 100,schinken 60,brokkoli 150,milch 120,kochobers 40,kaese 30,salz 1,pfeffer 0.3',[
'Backofen auf 200 °C Umluft vorheizen, Auflaufform bereitstellen.',NUD,
'{schinken} in kleine Würfel schneiden. {brokkoli} gefroren in kleine Röschen teilen.',
'Nudeln abgießen und in der Auflaufform mit Schinken und Brokkoli mischen.',
'{milch}, {kochobers}, {salz} und {pfeffer} verrühren und darübergießen. {kaese} drüberstreuen.',
'25 Min. backen, bis der Käse goldbraun ist.',COOL,AUF]],
/* ===== Mittag & Abend: Italienisch & Mediterran ===== */
['r69','Penne all\'arrabbiata mit Huhn','mi ab','salzig','fleisch','italienisch',30,4,'haehnchen 140,nudeln 110,tomdose 200,knobl 1,oel 8,chili 0.3,oregano 0.5,kaese 15,salz 1.2',[NUD,
'{haehnchen} in 2 cm Würfel schneiden, {knobl} in feine Scheiben.',
'{oel} in einer großen Pfanne auf Stufe 7 von 9 erhitzen. Huhn 5 Min. rundum anbraten.',
'Knoblauch und {chili} 30 Sek. mitbraten, dann {tomdose}, {oregano} und {salz} dazu. Auf Stufe 4 10 Min. köcheln lassen.',
'Nudeln mit einem Schuss Nudelwasser unterheben. In die Boxen, {kaese} drüber.',COOL,AUF]],
['r71','Griechische Hackschnitten vom Blech mit Reis und Tzatziki','mi ab','salzig','fleisch','mediterran',35,4,'rind 140,reis 80,zwiebel 0.3,semmelbr 10,oregano 0.7,kreuzk 0.5,joghurt 80,gurke 0.25,knobl 1,oel 8,salz 1.5,pfeffer 0.3',[
'Backofen auf 200 °C Umluft vorheizen, Blech mit Backpapier auslegen.',REIS,
'{zwiebel} sehr fein würfeln. In einer großen Schüssel mit {rind}, {semmelbr}, {oregano}, {kreuzk}, {pfeffer}, 2/3 vom {salz} und 2 EL Wasser pro Portion verkneten.',
'Die Masse auf dem Blech mit nassen Händen etwa 2 cm dick flach drücken. Mit {oel} bepinseln und 18–20 Min. backen. Danach in Quadrate schneiden.',
'Tzatziki: {gurke} grob reiben und gut ausdrücken. Mit {joghurt}, {knobl} (gepresst) und dem restlichen Salz verrühren. In eigene kleine Boxen füllen, kalt dazu essen.',COOL,AUF]],
['r72','Seelachs mit Tomaten, Zucchini und Reis','mi ab','salzig','fisch','mediterran',35,3,'seelachs 170,reis 80,zucchini 150,tomaten 100,oel 10,oregano 0.5,knobl 1,zitrone 10,salz 1.2,pfeffer 0.3',[
'{seelachs} am Vorabend im Kühlschrank auftauen.',
'Backofen auf 200 °C Umluft vorheizen.',REIS,
'{zucchini} in halbe Scheiben, {tomaten} in Achtel schneiden. In der Auflaufform mit der Hälfte vom {oel}, {knobl} (gepresst), {oregano} und der Hälfte vom {salz} mischen, 10 Min. backen.',
'Fisch trocken tupfen, mit {zitrone}, restlichem Öl, restlichem Salz und {pfeffer} einreiben, aufs Gemüse legen und 12–15 Min. weiterbacken, bis er sich leicht zerpflücken lässt.',COOL,AUF]],
['r73','Hühnerrisotto mit Erbsen','mi ab','salzig','fleisch','italienisch',35,4,'haehnchen 140,reis 85,erbsen 70,zwiebel 0.4,kaese 20,suppe 4,oel 8,salz 0.5,pfeffer 0.3',[
'{zwiebel} fein würfeln, {haehnchen} in 1,5 cm Würfel schneiden. {suppe} in pro Portion 300 ml heißem Wasser auflösen.',
'Die Hälfte vom {oel} in einem breiten Topf auf Stufe 7 von 9 erhitzen, Huhn 4 Min. anbraten, mit {salz} würzen und herausnehmen.',
'Restliches Öl in den Topf, Zwiebel 3 Min. glasig dünsten. {reis} (ungewaschen) dazu und 1 Min. mitrösten.',
'Auf Stufe 4 schalten. Etwa ein Drittel der Suppe angießen und unter Rühren einkochen lassen, dann nach und nach den Rest. Insgesamt 18 Min.',
'Huhn und {erbsen} (gefroren) unterrühren, 3 Min. ziehen lassen. {kaese} und {pfeffer} unterrühren. Lieber etwas zu flüssig lassen, Risotto zieht im Kühlschrank nach.',COOL,AUF]],
['r74','Gnocchi-Auflauf mit Faschiertem','mi ab','salzig','fleisch','italienisch',35,4,'gnocchi 220,rind 110,passiert 150,mozz 40,zwiebel 0.3,oel 5,oregano 0.5,salz 1.2,pfeffer 0.3',[
'Backofen auf 200 °C Umluft vorheizen.',
'{zwiebel} fein würfeln. {mozz} in kleine Würfel schneiden.',
'{oel} in einer Pfanne auf Stufe 8 von 9 erhitzen, {rind} 5 Min. krümelig braten. Zwiebel 2 Min. mitbraten.',
'{passiert}, {oregano}, {salz} und {pfeffer} dazu und 3 Min. köcheln lassen. {gnocchi} roh unterheben.',
'Alles in die Auflaufform, Mozzarella drüberstreuen und 20 Min. backen.',COOL,AUF]],
['r84','Spaghetti mit Garnelen, Tomaten und Knoblauch','mi ab','salzig','fisch','italienisch',25,3,'garnelen 130,nudeln 110,tomaten 150,knobl 1.5,oel 10,chili 0.3,petersilie 3,zitrone 10,salz 1',[
'{garnelen} am Vorabend im Kühlschrank auftauen.',NUD,
'{tomaten} würfeln, {knobl} in feine Scheiben schneiden. Garnelen trocken tupfen.',
'{oel} in einer großen Pfanne auf Stufe 7 von 9 erhitzen. Garnelen pro Seite 1,5 Min. braten, bis sie rosa sind, herausnehmen.',
'Knoblauch und {chili} 30 Sek. braten, Tomaten und {salz} dazu, 4 Min. köcheln lassen.',
'Nudeln, Garnelen, {zitrone}, {petersilie} und einen Schuss Nudelwasser unterheben.',COOL,AUF]],
['r85','Bulgur-Pfanne mit Faschiertem und Feta','mi ab','salzig','fleisch','mediterran',30,4,'rind 130,bulgur 75,zucchini 120,paprika 0.5,zwiebel 0.4,tomark 10,feta 30,oel 6,kreuzk 1,paprikap 1.5,salz 1.2,pfeffer 0.3',[
'{zwiebel} fein würfeln, {zucchini} und {paprika} in 1 cm Würfel schneiden.',
'{oel} in einer großen Pfanne mit Deckel auf Stufe 8 von 9 erhitzen. {rind} 5 Min. krümelig braten, Zwiebel, Zucchini und Paprika 4 Min. mitbraten.',
'{tomark}, {kreuzk} und {paprikap} 1 Min. mitrösten.',
'{bulgur}, {salz}, {pfeffer} und pro Portion 160 ml Wasser dazu. Aufkochen, Deckel drauf, Herd aus und 15 Min. ziehen lassen.',
'Auflockern, in die Boxen, {feta} drüberbröseln.',COOL,AUF]],
['r86','Toskanischer Bohneneintopf mit Huhn und Spinat','mi ab','salzig','fleisch','italienisch',35,4,'haehnchen 130,weisse 120,tomdose 150,spinat 100,zwiebel 0.4,karotten 60,knobl 1,oel 6,rosmarin 0.3,suppe 3,salz 0.5,pfeffer 0.3,kaese 15',[
'{zwiebel} und {karotten} (geschält) fein würfeln, {knobl} hacken. {haehnchen} in 2 cm Würfel schneiden.',
'{oel} in einem Topf auf Stufe 7 von 9 erhitzen, Huhn 4 Min. anbraten. Zwiebel, Karotten und Knoblauch 3 Min. mitbraten.',
'{weisse} (abgespült), {tomdose}, {rosmarin}, {suppe} und pro Portion 150 ml Wasser dazu. Aufkochen, auf Stufe 3 15 Min. köcheln lassen.',
'{spinat} gefroren dazu, 5 Min. weiterköcheln. Mit {salz} und {pfeffer} abschmecken, in den Boxen {kaese} drüber.',COOL,AUF]],
/* ===== Mittag & Abend: Asiatisch ===== */
['r75','Mie-Nudeln mit Rindfleisch und Gemüse','mi ab','salzig','fleisch','asiatisch',25,4,'rindstr 140,mienud 85,asiagem 180,soja 20,honig 6,ingwer 5,knobl 1,oel 10,staerke 3,salz 0.3',[
'{rindstr} quer zur Faser in dünne Streifen schneiden und mit {staerke}, {salz} und der Hälfte von {soja} mischen. {ingwer} und {knobl} fein reiben.',
'{mienud} nach Packung 4 Min. kochen, abgießen und kalt abspülen, damit sie nicht kleben.',
'Die Hälfte vom {oel} im Wok oder der größten Pfanne auf Stufe 9 von 9 sehr heiß werden lassen. Rind 2 Min. scharf anbraten, herausnehmen.',
'Restliches Öl, {asiagem} (gefroren), Ingwer und Knoblauch 5 Min. auf höchster Stufe braten.',
'Nudeln, Rind, restliche Sojasauce und {honig} dazu und 2 Min. durchschwenken.',COOL,AUF]],
['r76','Gebratener Reis mit Garnelen','mi ab','salzig','fisch','asiatisch',30,3,'garnelen 150,reis 85,eier 1,erbsen 60,fruehl 20,soja 18,oel 10,knobl 1,salz 0.3',[
'{garnelen} am Vorabend im Kühlschrank auftauen.',REIS,
'Reis auf einem Teller ausbreiten und abkühlen lassen, so wird er beim Braten nicht matschig.',
'{fruehl} in Ringe schneiden, {knobl} hacken. {eier} verquirlen.',
'Die Hälfte vom {oel} in der größten Pfanne auf Stufe 9 von 9 erhitzen. Garnelen 3 Min. braten, herausnehmen. Eier hineingeben, 1 Min. stocken lassen, zerteilen, herausnehmen.',
'Restliches Öl, Knoblauch, Reis und {erbsen} (gefroren) 5 Min. auf höchster Stufe braten. Garnelen, Ei, {soja}, {salz} und Frühlingszwiebeln unterheben.',COOL,AUF]],
['r77','Koreanisches Rindfaschiertes mit Reis und Brokkoli','mi ab','salzig','fleisch','asiatisch',30,4,'rind 140,reis 85,brokkoli 150,soja 20,honig 10,ingwer 5,knobl 1,chili 0.3,fruehl 15,oel 5',[REIS,
'{ingwer} und {knobl} fein reiben, {fruehl} in Ringe schneiden.',
'{brokkoli} gefroren in einem Topf mit 2 cm Wasser zugedeckt auf Stufe 7 von 9 5 Min. dämpfen, abgießen.',
'{oel} in einer Pfanne auf Stufe 8 erhitzen. {rind} 6 Min. braten, bis es krümelig und braun ist.',
'Ingwer, Knoblauch und {chili} 1 Min. mitbraten. {soja} und {honig} dazu und 2 Min. einkochen lassen, bis es glänzt. Mit Reis und Brokkoli in die Boxen, Frühlingszwiebeln drüber.',COOL,AUF]],
['r78','Knuspriger Tofu mit Mie-Nudeln und Brokkoli','mi ab','salzig','veggie','asiatisch',30,4,'tofu 160,mienud 80,brokkoli 150,soja 20,honig 8,staerke 8,ingwer 4,knobl 1,oel 12',[
'{tofu} gut ausdrücken (in ein Geschirrtuch wickeln und 5 Min. mit einem Topf beschweren), dann in 2 cm Würfel schneiden und in {staerke} wälzen.',
'{ingwer} und {knobl} fein reiben, mit {soja}, {honig} und 2 EL Wasser pro Portion verrühren.',
'{mienud} nach Packung 4 Min. kochen, in den letzten 3 Min. {brokkoli} gefroren dazugeben. Abgießen.',
'{oel} in einer Pfanne auf Stufe 8 von 9 erhitzen, Tofu 8 Min. rundum knusprig braten.',
'Sauce dazu, 1 Min. einkochen lassen. Nudeln und Brokkoli unterschwenken.',COOL,AUF]],
['r79','Pute mit Paprika in Sojasauce und Reis','mi ab','salzig','fleisch','asiatisch',25,4,'pute 160,reis 85,paprika 1,zwiebel 0.4,soja 18,honig 6,staerke 3,oel 8,ingwer 4,knobl 1',[REIS,
'{pute} in dünne Streifen, {paprika} und {zwiebel} in Streifen schneiden. {ingwer} und {knobl} fein reiben.',
'{soja}, {honig}, {staerke} und 3 EL Wasser pro Portion verrühren.',
'{oel} in einer großen Pfanne auf Stufe 9 von 9 erhitzen. Pute 4 Min. braten, herausnehmen.',
'Paprika, Zwiebel, Ingwer und Knoblauch 4 Min. braten. Pute und Sauce dazu und 1 Min. köcheln lassen, bis sie bindet.',COOL,AUF]],
/* ===== Mittag & Abend: Mexikanisch ===== */
['r80','Fajita-Pfanne mit Huhn und Reis','mi ab','salzig','fleisch','mexikanisch',30,4,'haehnchen 160,reis 80,paprika 1,zwiebel 0.5,oel 8,paprikap 2,kreuzk 1,chili 0.3,oregano 0.3,zitrone 10,salz 1.3,sauerrahm 30',[REIS,
'{haehnchen} in 1 cm Streifen schneiden, mit {paprikap}, {kreuzk}, {chili}, {oregano}, {salz} und {zitrone} mischen.',
'{paprika} und {zwiebel} in Streifen schneiden.',
'Die Hälfte vom {oel} in einer großen Pfanne auf Stufe 9 von 9 erhitzen. Huhn 5 Min. braten, herausnehmen.',
'Restliches Öl, Paprika und Zwiebel 5 Min. braten, bis sie Röstspuren haben. Huhn zurück, 1 Min. durchschwenken. Mit Reis in die Boxen, {sauerrahm} in eigene kleine Boxen.',COOL,AUF]],
['r81','Chili sin Carne mit Reis','mi ab','salzig','veggie','mexikanisch',40,5,'kidney 120,mais 50,linsen 30,tomdose 200,zwiebel 0.5,paprika 0.5,knobl 1,reis 75,oel 6,paprikap 2,kreuzk 1.5,chili 0.3,salz 1.3,sauerrahm 30',[REIS,
'{zwiebel} und {knobl} fein würfeln, {paprika} in 1 cm Würfel schneiden.',
'{oel} in einem Topf auf Stufe 6 von 9 erhitzen, Zwiebel, Knoblauch und Paprika 5 Min. braten.',
'{paprikap}, {kreuzk} und {chili} 30 Sek. mitrösten. {tomdose}, {linsen} (abgespült), {salz} und pro Portion 120 ml Wasser dazu, auf Stufe 3 15 Min. köcheln lassen.',
'{kidney} (abgespült) und {mais} dazu und 5 Min. weiterköcheln. Mit Reis in die Boxen, {sauerrahm} extra.',COOL,AUF]],
['r82','Enchilada-Auflauf mit Huhn und Bohnen','mi ab','salzig','fleisch','mexikanisch',40,4,'wraps 2,haehnchen 120,kidney 60,mais 40,passiert 120,kaese 30,zwiebel 0.3,oel 6,paprikap 1.5,kreuzk 1,salz 1',[
'Backofen auf 200 °C Umluft vorheizen, Auflaufform bereitstellen.',
'{haehnchen} in kleine Würfel, {zwiebel} fein würfeln.',
'{oel} in einer großen Pfanne auf Stufe 8 von 9 erhitzen, Huhn und Zwiebel 6 Min. braten. {paprikap}, {kreuzk}, {salz}, {kidney} (abgespült), {mais} und die Hälfte von {passiert} dazu, 2 Min. köcheln lassen.',
'Schichten wie eine Lasagne: etwas restliche Sauce auf den Boden, {wraps} überlappend einlegen (zurechtreißen), Füllung, wieder Wraps. Mit Wraps abschließen, restliche passierte Tomaten drüber, {kaese} drüberstreuen.',
'20 Min. backen. 10 Min. abkühlen lassen und in so viele Stücke schneiden, wie du Portionen hast.',COOL,AUF]],
['r83','Mexikanische Hühnersuppe mit Reis und Bohnen','mi ab','salzig','fleisch','mexikanisch',35,4,'haehnchen 140,reis 50,mais 60,kidney 60,tomdose 150,zwiebel 0.4,paprika 0.5,suppe 4,oel 5,kreuzk 1,chili 0.3,salz 0.5,zitrone 10',[
'{zwiebel} würfeln, {paprika} in 1 cm Würfel, {haehnchen} in 2 cm Würfel schneiden.',
'{oel} in einem großen Topf auf Stufe 7 von 9 erhitzen, Huhn, Zwiebel und Paprika 5 Min. anbraten. {kreuzk} und {chili} 30 Sek. mitrösten.',
'{tomdose}, {suppe} und pro Portion 350 ml Wasser dazu und aufkochen. {reis} (gewaschen) einrühren, auf Stufe 3 15 Min. köcheln lassen.',
'{kidney} (abgespült) und {mais} dazu, 3 Min. weiterköcheln. Mit {salz} und {zitrone} abschmecken.',COOL,AUF]],
/* ===== Frühstück ===== */
['r89','Gebackener Hafer mit Apfel und Topfen','fr','süß','veggie','österreichisch',35,4,'haferfl 60,topfen 100,apfel 0.5,milch 120,eier 1,zimt 0.5,honig 10,backp 1',[
'Backofen auf 180 °C Umluft vorheizen, Auflaufform leicht einfetten.',
'{apfel} entkernen und in kleine Würfel schneiden.',
'{eier}, {topfen}, {milch} und {honig} glatt verrühren. {haferfl}, {zimt}, {backp} und Apfel unterrühren.',
'In die Form streichen und 25 Min. backen, bis die Mitte fest ist. Abkühlen lassen und in Stücke schneiden.',
'Kalt essen oder 1 Min. bei 600 W aufwärmen.']],
['r92','Baked Oats Schoko-Banane','fr sn','süß','veggie','international',30,4,'haferfl 60,banane 1,milch 100,skyr 100,eier 1,kakao 6,backp 1,honig 5',[
'Backofen auf 180 °C Umluft vorheizen.',
'{banane} mit der Gabel zerdrücken. Mit {eier}, {milch}, {skyr} und {honig} verrühren.',
'{haferfl}, {kakao} und {backp} unterrühren. In eine Auflaufform füllen.',
'25 Min. backen. Abkühlen lassen, in Stücke schneiden und in Boxen füllen. Kalt oder 1 Min. bei 600 W warm essen.']],
['r90','Frühstücks-Burrito mit Rührei und Bohnen','fr','salzig','veggie','mexikanisch',20,3,'wraps 1,eier 2,kidney 40,kaese 20,paprika 0.3,oel 4,salz 0.4,paprikap 0.5',[
'{paprika} fein würfeln, {kidney} abspülen und leicht zerdrücken.',
'{eier} mit {salz} und {paprikap} verquirlen.',
'{oel} in einer Pfanne auf Stufe 5 von 9 erhitzen, Paprika 2 Min. braten. Eier dazu und unter Rühren 2 Min. weich stocken lassen.',
'Auf die {wraps} Bohnen, Rührei und {kaese} geben, Seiten einschlagen und fest einrollen.',
'Einzeln in Frischhaltefolie wickeln und in den Kühlschrank. Aufwärmen: ohne Folie 1 Min. bei 800 W.']],
['r91','Frittata mit Erdäpfeln und Zucchini','fr mi','salzig','veggie','mediterran',35,3,'eier 3,kartoffel 100,zucchini 80,kaese 20,oel 6,salz 0.6,pfeffer 0.2',[
'Backofen auf 180 °C Umluft vorheizen, Auflaufform mit der Hälfte vom {oel} einfetten.',
'{kartoffel} schälen und in 1 cm Würfel schneiden, {zucchini} ebenso.',
'Restliches Öl in einer Pfanne auf Stufe 7 von 9 erhitzen. Erdäpfel 8 Min. braten, Zucchini 3 Min. mitbraten.',
'{eier} mit {salz}, {pfeffer} und {kaese} verquirlen. Gemüse in die Form, Eier drübergießen.',
'20 Min. backen, bis die Mitte fest ist. Abkühlen lassen und in Stücke schneiden. Kalt oder 1 Min. bei 600 W.']],
['r93','Vollkornbrot mit Eiaufstrich','fr sn','salzig','veggie','österreichisch',20,3,'brot 100,eier 2,joghurt 40,senf 5,fruehl 10,salz 0.4,pfeffer 0.2',[
'{eier} in kochendes Wasser legen und auf Stufe 7 von 9 10 Min. hart kochen, kalt abschrecken und schälen.',
'{fruehl} in feine Ringe schneiden.',
'Eier mit der Gabel fein zerdrücken, mit {joghurt}, {senf}, Frühlingszwiebeln, {salz} und {pfeffer} verrühren.',
'Aufstrich in Boxen füllen, {brot} extra einpacken und erst in der Arbeit bestreichen, sonst wird es weich.']],
['r94','Feta-Topfen-Aufstrich mit Vollkornbrot und Tomaten','fr sn','salzig','veggie','mediterran',10,4,'brot 100,feta 50,topfen 80,tomaten 60,oregano 0.3,oel 3,pfeffer 0.2',[
'{feta} mit der Gabel fein zerdrücken. Mit {topfen}, {oel}, {oregano} und {pfeffer} glatt rühren.',
'{tomaten} in Spalten schneiden und extra einpacken.',
'Aufstrich in Boxen füllen. {brot} extra einpacken und erst in der Arbeit bestreichen.']],
['r95','Mango-Skyr-Bowl mit Hafer und Mandeln','fr sn','süß','veggie','international',5,4,'skyr 200,mango 100,haferfl 30,mandeln 10,honig 5',[
'{skyr} mit {honig} in Boxen füllen.',
'{mango} gefroren drauf, sie taut bis zum Essen auf.',
'{haferfl} und {mandeln} (grob gehackt) in eine kleine Extra-Box, damit sie knackig bleiben.']],
['r96','Eierspeis mit Speck und Vollkornbrot','fr','salzig','fleisch','österreichisch',15,3,'eier 3,speck 20,brot 70,fruehl 10,salz 0.3,pfeffer 0.2',[
'{fruehl} in Ringe schneiden.',
'{speck} in einer Pfanne ohne Fett auf Stufe 6 von 9 3 Min. knusprig braten.',
'{eier} mit {salz} und {pfeffer} verquirlen, dazugeben und auf Stufe 4 unter Rühren 2 Min. weich stocken lassen. Lieber etwas zu weich, es gart beim Aufwärmen nach.',
'Frühlingszwiebeln drüber, in Boxen füllen. {brot} extra einpacken. Aufwärmen: 1 Min. bei 600 W.']],
/* ===== Snacks ===== */
['r97','Schoko-Topfen mit Banane','sn','süß','veggie','international',5,3,'topfen 200,banane 0.5,kakao 5,honig 8,milch 30',[
'{topfen}, {milch}, {kakao} und {honig} glatt rühren.',
'In Boxen füllen. {banane} erst beim Essen in Scheiben schneiden, sonst wird sie braun.']],
['r98','Thunfisch-Bohnen-Salat','sn mi','salzig','fisch','mediterran',10,3,'thun 70,weisse 100,tomaten 80,fruehl 15,oel 6,zitrone 10,salz 0.4,pfeffer 0.2',[
'{weisse} abspülen und abtropfen lassen. {thun} abtropfen lassen.',
'{tomaten} würfeln, {fruehl} in Ringe schneiden.',
'Alles mit {oel}, {zitrone}, {salz} und {pfeffer} mischen und in Boxen füllen. Kalt essen.']],
['r99','Hühner-Wrap mit Gurken-Joghurt','sn','salzig','fleisch','international',20,3,'wraps 1,haehnchen 80,joghurt 30,gurke 0.25,paprikap 0.5,oel 3,salz 0.4',[
'{haehnchen} in dünne Streifen schneiden, mit {paprikap} und {salz} würzen.',
'{oel} in einer Pfanne auf Stufe 8 von 9 erhitzen, Huhn 5 Min. braten, bis es durch ist. Abkühlen lassen.',
'{gurke} in dünne Stifte schneiden.',
'{wraps} mit {joghurt} bestreichen, Huhn und Gurke drauf, fest einrollen und in Folie wickeln. Kalt essen.']],
['r100','Apfel-Skyr-Schnitten','sn fr','süß','veggie','international',35,4,'haferfl 40,apfel 0.5,skyr 60,eier 1,zimt 0.5,backp 2,honig 8',[
'Backofen auf 180 °C Umluft vorheizen, Auflaufform mit Backpapier auslegen.',
'{apfel} grob reiben.',
'In einer großen Schüssel {eier}, {skyr} und {honig} verrühren. {haferfl}, {zimt}, {backp} und Apfel unterrühren.',
'In die Form streichen und 25 Min. backen, bis ein Holzspieß sauber herauskommt. Auskühlen lassen und in Stücke schneiden.']],
['r101','Topfen-Gurken-Dip mit Karottensticks','sn','salzig','veggie','österreichisch',10,3,'topfen 150,joghurt 50,gurke 0.25,karotten 120,knobl 0.5,petersilie 2,salz 0.4,pfeffer 0.2',[
'{gurke} grob reiben und ausdrücken.',
'Mit {topfen}, {joghurt}, {knobl} (gepresst), {petersilie}, {salz} und {pfeffer} verrühren und in Boxen füllen.',
'{karotten} schälen und in Sticks schneiden, extra einpacken.']],
['r102','Schinken mit Paprika-Sticks und Frischkäse-Dip','sn','salzig','fleisch','international',5,3,'schinken 80,frischk 30,paprika 0.5,pfeffer 0.2',[
'{paprika} in Sticks schneiden.',
'{frischk} mit {pfeffer} glatt rühren und in kleine Extra-Boxen füllen.',
'{schinken} locker gefaltet mit den Paprika-Sticks in die Boxen legen. In der Arbeit Schinken und Paprika in den Dip tunken.']],
['r103','Bulgursalat mit Feta, Tomaten und Gurke','sn mi','salzig','veggie','mediterran',20,4,'bulgur 40,tomaten 100,gurke 0.25,feta 60,oel 6,zitrone 10,petersilie 3,salz 0.4',[
'{bulgur} mit {salz} und pro Portion 80 ml kochendem Wasser übergießen, zudecken und 15 Min. quellen lassen.',
'{tomaten} und {gurke} in kleine Würfel schneiden.',
'Bulgur auflockern, Gemüse, {oel}, {zitrone} und {petersilie} untermischen. {feta} drüberbröseln. Kalt essen.']]
];
for(const a of R2)BASE.push({id:a[0],n:a[1],s:a[2].split(' '),t:a[3],p:a[4],k:a[5],z:a[6],h:a[7],i:a[8].split(',').map(x=>{const q=x.split(' ');return[q[0],+q[1]]}),st:a[9]})}

/* Shakes: alle ohne Whey, Eiweiß aus Skyr, Topfen und Milch */
Object.assign(SHK,{
schoko:[['milch',400],['skyr',250],['haferfl',80],['banane',1],['kakao',10]],
mango:[['milch',350],['skyr',300],['haferfl',80],['mango',150],['chia',10]],
apfel:[['milch',400],['topfen',250],['haferfl',80],['apfel',1],['zimt',2],['honig',10]]});
const SHKN={beeren:'Beeren',banane:'Banane',schoko:'Schoko-Banane',mango:'Mango',apfel:'Apfel-Zimt',mix:'jeden Tag eine andere Sorte'};
{const k=['beeren','banane','schoko','mango','apfel'],m={};for(const s of k)for(const[id,q]of SHK[s])m[id]=(m[id]||0)+q/k.length;SHK.mix=Object.entries(m)}
