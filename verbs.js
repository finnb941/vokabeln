// Verben: Deutsch | Präsens-Stamm du/er (leer = regelmäßig) | Präteritum er | Partizip | h/s (haben/sein)
//         | Englisch | past | past participle (leer = regelmäßig) | Spanisch | Hinweis
// "/" trennt trennbare Vorsilben (auf/stehen). "+" am Anfang = kommt meist erst später dran.
const VERBS_RAW = `
sein||war|gewesen|s|be|||ser|wer oder wie man ist: Name, Herkunft, Beruf, Eigenschaft, Uhrzeit
sein||war|gewesen|s|be|||estar|Ort und Zustand: wo man ist, wie es einem geht
haben||hatte|gehabt|h|have|had|had|tener|besitzen, auch: tener ... años, tener hambre
gehen||ging|gegangen|s|go|went|gone|ir|ir a + Ort: voy a la escuela
machen||machte|gemacht|h|do|did|done|hacer|
tun||tat|getan|h|do|did|done|hacer|
sprechen|sprich|sprach|gesprochen|h|speak|spoke|spoken|hablar|
reden||redete|geredet|h|talk|||hablar|
essen|iss|aß|gegessen|h|eat|ate|eaten|comer|
trinken||trank|getrunken|h|drink|drank|drunk|beber|
wohnen||wohnte|gewohnt|h|live|||vivir|
leben||lebte|gelebt|h|live|||vivir|
können||konnte|gekonnt|h|can|could|been able to|poder|
wollen||wollte|gewollt|h|want|||querer|querer + Infinitiv: quiero comer
müssen||musste|gemusst|h|have to|had to|had to|tener que|tener que + Infinitiv: tengo que estudiar
sollen||sollte|gesollt|h|should|should||deber|deber + Infinitiv
dürfen||durfte|gedurft|h|be allowed to|||poder|
mögen||mochte|gemocht|h|like|||gustar|me gusta + Einzahl, me gustan + Mehrzahl
wissen||wusste|gewusst|h|know|knew|known|saber|etwas wissen oder können
kennen||kannte|gekannt|h|know|knew|known|conocer|Personen und Orte kennen
kennenlernen=kennen/lernen||lernte|kennengelernt|h|meet|met|met|conocer|
kommen||kam|gekommen|s|come|came|come|venir|
an/kommen||kam|angekommen|s|arrive|||llegar|
nehmen|nimm|nahm|genommen|h|take|took|taken|tomar; coger|
geben|gib|gab|gegeben|h|give|gave|given|dar|
bekommen||bekam|bekommen|h|get|got|got|recibir|
auf/räumen||räumte|aufgeräumt|h|tidy up|||ordenar|
sagen||sagte|gesagt|h|say|said|said|decir|
sehen|sieh|sah|gesehen|h|see|saw|seen|ver|
schauen; an/sehen||schaute|geschaut|h|look|||mirar|
hören||hörte|gehört|h|hear|heard|heard|escuchar; oír|escuchar = zuhören, oír = hören
lesen|lies|las|gelesen|h|read|read|read|leer|
schreiben||schrieb|geschrieben|h|write|wrote|written|escribir|
lernen||lernte|gelernt|h|learn|||aprender; estudiar|estudiar = für die Schule lernen
studieren||studierte|studiert|h|study|||estudiar|
arbeiten||arbeitete|gearbeitet|h|work|||trabajar|
spielen||spielte|gespielt|h|play|||jugar|jugar al fútbol; bei Instrumenten: tocar
spielen (Instrument)||spielte|gespielt|h|play|||tocar|tocar la guitarra
kaufen||kaufte|gekauft|h|buy|bought|bought|comprar|
verkaufen||verkaufte|verkauft|h|sell|sold|sold|vender|
bezahlen||bezahlte|bezahlt|h|pay|paid|paid|pagar|
kosten||kostete|gekostet|h|cost|cost|cost|costar|
fragen||fragte|gefragt|h|ask|||preguntar|
antworten||antwortete|geantwortet|h|answer|||contestar; responder|
bitten||bat|gebeten|h|ask for|||pedir|auch: im Restaurant bestellen
bestellen||bestellte|bestellt|h|order|||pedir|
helfen|hilf|half|geholfen|h|help|||ayudar|
suchen||suchte|gesucht|h|look for|||buscar|
finden||fand|gefunden|h|find|found|found|encontrar|
brauchen||brauchte|gebraucht|h|need|||necesitar|
benutzen||benutzte|benutzt|h|use|||usar; utilizar|
glauben||glaubte|geglaubt|h|believe|||creer|
denken||dachte|gedacht|h|think|thought|thought|pensar|
verstehen||verstand|verstanden|h|understand|understood|understood|entender; comprender|
erklären||erklärte|erklärt|h|explain|||explicar|
erzählen||erzählte|erzählt|h|tell|told|told|contar|
zählen||zählte|gezählt|h|count|||contar|
wiederholen||wiederholte|wiederholt|h|repeat|||repetir|
öffnen||öffnete|geöffnet|h|open|||abrir|
schließen||schloss|geschlossen|h|close|||cerrar|
beginnen; an/fangen||begann|begonnen|h|begin; start|began|begun|empezar|
beenden||beendete|beendet|h|finish|||terminar|
schlafen|schläf|schlief|geschlafen|h|sleep|slept|slept|dormir|
auf/stehen||stand|aufgestanden|s|get up|got up|got up|levantarse|
auf/wachen||wachte|aufgewacht|s|wake up|woke up|woken up|despertarse|
heißen||hieß|geheißen|h|be called|||llamarse|me llamo = ich heiße
an/rufen||rief|angerufen|h|call|||llamar|
fahren|fähr|fuhr|gefahren|s|go; drive|went|gone|ir; conducir|ir en coche, conducir = selbst Auto fahren
reisen||reiste|gereist|s|travel|travelled|travelled|viajar|
laufen; rennen|läuf|lief|gelaufen|s|run|ran|run|correr|
zu Fuß gehen=gehen||ging|gegangen|s|walk|||caminar; andar|
spazieren gehen=spazieren/gehen||ging|spazieren gegangen|s|go for a walk|went for a walk|gone for a walk|pasear|
schwimmen||schwamm|geschwommen|s|swim|swam|swum|nadar|
fliegen||flog|geflogen|s|fly|flew|flown|volar|
tanzen||tanzte|getanzt|h|dance|||bailar|
singen||sang|gesungen|h|sing|sang|sung|cantar|
kochen||kochte|gekocht|h|cook|||cocinar|
frühstücken||frühstückte|gefrühstückt|h|have breakfast|had breakfast|had breakfast|desayunar|
zu Abend essen=essen|iss|aß|gegessen|h|have dinner|had dinner|had dinner|cenar|
putzen||putzte|geputzt|h|clean|||limpiar|
waschen|wäsch|wusch|gewaschen|h|wash|||lavar|
sich duschen||duschte|geduscht|h|have a shower|had a shower|had a shower|ducharse|
sich an/ziehen||zog|angezogen|h|get dressed|got dressed|got dressed|vestirse|
ins Bett gehen=gehen||ging|gegangen|s|go to bed|went to bed|gone to bed|acostarse|
sich fühlen||fühlte|gefühlt|h|feel|felt|felt|sentirse|
sich hin/setzen||setzte|hingesetzt|h|sit down|sat down|sat down|sentarse|
bleiben||blieb|geblieben|s|stay|||quedarse|
lieben||liebte|geliebt|h|love|||querer; amar|
hassen||hasste|gehasst|h|hate|||odiar|
warten||wartete|gewartet|h|wait|||esperar|
hoffen||hoffte|gehofft|h|hope|||esperar|
gewinnen||gewann|gewonnen|h|win|won|won|ganar|
verlieren||verlor|verloren|h|lose|lost|lost|perder|
vergessen|vergiss|vergaß|vergessen|h|forget|forgot|forgotten|olvidar|
sich erinnern||erinnerte|erinnert|h|remember|||recordar|
bringen||brachte|gebracht|h|bring|brought|brought|traer|traer = herbringen, llevar = hinbringen
tragen|träg|trug|getragen|h|wear; carry|wore|worn|llevar|
legen; stellen||legte|gelegt|h|put|put|put|poner|
hinaus/gehen||ging|hinausgegangen|s|go out|went out|gone out|salir|
aus/gehen||ging|ausgegangen|s|go out|went out|gone out|salir|
ein/treten|tritt|trat|eingetreten|s|enter|||entrar|
hinauf/gehen||ging|hinaufgegangen|s|go up|went up|gone up|subir|
hinunter/gehen||ging|hinuntergegangen|s|go down|went down|gone down|bajar|
zurück/kommen||kam|zurückgekommen|s|come back|came back|come back|volver|
besuchen||besuchte|besucht|h|visit|||visitar|
treffen|triff|traf|getroffen|h|meet|met|met|quedar con|quedar con = sich mit jemandem treffen
ein/laden|läd|lud|eingeladen|h|invite|||invitar|
feiern||feierte|gefeiert|h|celebrate|||celebrar|
schenken||schenkte|geschenkt|h|give (a present)|gave|given|regalar|
schicken||schickte|geschickt|h|send|sent|sent|enviar; mandar|
zeigen||zeigte|gezeigt|h|show|showed|shown|mostrar; enseñar|
unterrichten||unterrichtete|unterrichtet|h|teach|taught|taught|enseñar|
zeichnen||zeichnete|gezeichnet|h|draw|drew|drawn|dibujar|
malen||malte|gemalt|h|paint|||pintar|
ändern||änderte|geändert|h|change|||cambiar|
aus/wählen||wählte|ausgewählt|h|choose|chose|chosen|elegir; escoger|
versuchen; probieren||versuchte|versucht|h|try|||intentar; probar|
aus/ruhen||ruhte|ausgeruht|h|rest|||descansar|
lachen||lachte|gelacht|h|laugh|||reír|
weinen||weinte|geweint|h|cry|||llorar|
sterben|stirb|starb|gestorben|s|die|||morir|
geboren werden=werden||wurde|geboren|s|be born|||nacer|
+werden|wird|wurde|geworden|s|become|became|become|hacerse|
+passieren||passierte|passiert|s|happen|||pasar|nur in der er/sie/es-Form: ¿Qué pasa?
verbringen||verbrachte|verbracht|h|spend|spent|spent|pasar|Zeit verbringen
aus/geben|gib|gab|ausgegeben|h|spend|spent|spent|gastar|Geld ausgeben
bauen||baute|gebaut|h|build|built|built|construir|
schneiden||schnitt|geschnitten|h|cut|cut|cut|cortar|
zerbrechen; kaputt/machen|zerbrich|zerbrach|zerbrochen|h|break|broke|broken|romper|
fallen|fäll|fiel|gefallen|s|fall|fell|fallen|caer|
+folgen||folgte|gefolgt|s|follow|||seguir|
+entscheiden||entschied|entschieden|h|decide|||decidir|
+sich beschweren||beschwerte|beschwert|h|complain|||quejarse|
+erreichen||erreichte|erreicht|h|achieve|||conseguir|
+verbessern||verbesserte|verbessert|h|improve|||mejorar|
+schützen||schützte|geschützt|h|protect|||proteger|
+vermeiden||vermied|vermieden|h|avoid|||evitar|
`;

// Spanische Besonderheiten.
// s = Stammwechsel im Präsens, g = Stammwechsel bei Gerundio und 3. Person Indefinido,
// yo = unregelmäßige ich-Form, pres = ganzes Präsens, i = Indefinido-Stamm (unregelmäßig), indef = ganzes Indefinido
const ES_IRR = {
  ser: { pres: "soy eres es somos sois son", indef: "fui fuiste fue fuimos fuisteis fueron", imp: "era eras era éramos erais eran" },
  estar: { pres: "estoy estás está estamos estáis están", i: "estuv" },
  tener: { s: "e>ie", yo: "tengo", i: "tuv" },
  ir: { pres: "voy vas va vamos vais van", indef: "fui fuiste fue fuimos fuisteis fueron", imp: "iba ibas iba íbamos ibais iban", ger: "yendo" },
  hacer: { yo: "hago", indef: "hice hiciste hizo hicimos hicisteis hicieron", part: "hecho" },
  poder: { s: "o>ue", i: "pud", ger: "pudiendo" },
  querer: { s: "e>ie", i: "quis" },
  saber: { yo: "sé", i: "sup" },
  conocer: { yo: "conozco" },
  nacer: { yo: "nazco" },
  conducir: { yo: "conduzco", indef: "conduje condujiste condujo condujimos condujisteis condujeron" },
  venir: { s: "e>ie", yo: "vengo", i: "vin", ger: "viniendo" },
  coger: { yo: "cojo" },
  proteger: { yo: "protejo" },
  dar: { pres: "doy das da damos dais dan", indef: "di diste dio dimos disteis dieron" },
  decir: { s: "e>i", yo: "digo", indef: "dije dijiste dijo dijimos dijisteis dijeron", part: "dicho", ger: "diciendo" },
  ver: { pres: "veo ves ve vemos veis ven", indef: "vi viste vio vimos visteis vieron", imp: "veía veías veía veíamos veíais veían", part: "visto" },
  oír: { pres: "oigo oyes oye oímos oís oyen", indef: "oí oíste oyó oímos oísteis oyeron", part: "oído", ger: "oyendo" },
  leer: { indef: "leí leíste leyó leímos leísteis leyeron", part: "leído", ger: "leyendo" },
  creer: { indef: "creí creíste creyó creímos creísteis creyeron", part: "creído", ger: "creyendo" },
  caer: { yo: "caigo", indef: "caí caíste cayó caímos caísteis cayeron", part: "caído", ger: "cayendo" },
  traer: { yo: "traigo", indef: "traje trajiste trajo trajimos trajisteis trajeron", part: "traído", ger: "trayendo" },
  reír: { pres: "río ríes ríe reímos reís ríen", indef: "reí reíste rio reímos reísteis rieron", imp: "reía reías reía reíamos reíais reían", part: "reído", ger: "riendo" },
  construir: { pres: "construyo construyes construye construimos construís construyen", indef: "construí construiste construyó construimos construisteis construyeron", ger: "construyendo" },
  escribir: { part: "escrito" },
  abrir: { part: "abierto" },
  romper: { part: "roto" },
  jugar: { s: "u>ue" },
  costar: { s: "o>ue" },
  pedir: { s: "e>i", g: "e>i" },
  repetir: { s: "e>i", g: "e>i" },
  vestirse: { s: "e>i", g: "e>i" },
  elegir: { s: "e>i", g: "e>i", yo: "elijo" },
  seguir: { s: "e>i", g: "e>i", yo: "sigo" },
  conseguir: { s: "e>i", g: "e>i", yo: "consigo" },
  sentirse: { s: "e>ie", g: "e>i" },
  encontrar: { s: "o>ue" },
  andar: { i: "anduv" },
  pensar: { s: "e>ie" },
  entender: { s: "e>ie" },
  contar: { s: "o>ue" },
  cerrar: { s: "e>ie" },
  empezar: { s: "e>ie" },
  dormir: { s: "o>ue", g: "o>u" },
  morir: { s: "o>ue", g: "o>u", part: "muerto" },
  despertarse: { s: "e>ie" },
  volar: { s: "o>ue" },
  acostarse: { s: "o>ue" },
  sentarse: { s: "e>ie" },
  perder: { s: "e>ie" },
  recordar: { s: "o>ue" },
  poner: { yo: "pongo", i: "pus", part: "puesto" },
  salir: { yo: "salgo" },
  volver: { s: "o>ue", part: "vuelto" },
  mostrar: { s: "o>ue" },
  probar: { s: "o>ue" },
  enviar: { pres: "envío envías envía enviamos enviáis envían" },
};

// Deutsche Verben mit ganz eigenem Präsens
const DE_PRES = {
  sein: "bin bist ist sind seid sind",
  haben: "habe hast hat haben habt haben",
  werden: "werde wirst wird werden werdet werden",
  wissen: "weiß weißt weiß wissen wisst wissen",
  können: "kann kannst kann können könnt können",
  müssen: "muss musst muss müssen müsst müssen",
  wollen: "will willst will wollen wollt wollen",
  sollen: "soll sollst soll sollen sollt sollen",
  dürfen: "darf darfst darf dürfen dürft dürfen",
  mögen: "mag magst mag mögen mögt mögen",
  tun: "tue tust tut tun tut tun",
  nehmen: "nehme nimmst nimmt nehmen nehmt nehmen",
  treten: "trete trittst tritt treten tretet treten",
  laden: "lade lädst lädt laden ladet laden",
};
