// Wortschatz: Deutsch|Englisch|Spanisch
// "# Thema" beginnt ein Thema, "+" am Zeilenanfang = kommt meist erst später dran.
// Mehrere Übersetzungen mit ";" trennen, die einfachste zuerst. (Klammern) sind nur Hinweise.
const WORDS_RAW = `
# Begrüßung & Alltag
hallo|hello; hi|hola
guten Morgen|good morning|buenos días
guten Tag|good day; hello|buenos días; buenas tardes
guten Abend|good evening|buenas tardes; buenas noches
gute Nacht|good night|buenas noches
tschüss|bye; goodbye|adiós; chao
auf Wiedersehen|goodbye|adiós
bis später|see you later|hasta luego
bis morgen|see you tomorrow|hasta mañana
bis bald|see you soon|hasta pronto
ja|yes|sí
nein|no|no
bitte|please|por favor
danke|thank you; thanks|gracias
vielen Dank|thank you very much|muchas gracias
gern geschehen; bitte schön|you're welcome|de nada
Entschuldigung|sorry; excuse me|perdón; lo siento
es tut mir leid|I'm sorry|lo siento
willkommen|welcome|bienvenido
wie geht's; wie geht es dir|how are you|¿qué tal?; ¿cómo estás?
mir geht es gut|I'm fine|estoy bien
mir geht es schlecht|I'm not well|estoy mal
und dir|and you|¿y tú?
wie heißt du|what's your name|¿cómo te llamas?
ich heiße; mein Name ist|my name is|me llamo
woher kommst du|where are you from|¿de dónde eres?
ich komme aus|I'm from|soy de
wo wohnst du|where do you live|¿dónde vives?
ich wohne in|I live in|vivo en
wie alt bist du|how old are you|¿cuántos años tienes?
ich bin ... Jahre alt|I'm ... years old|tengo ... años
freut mich|nice to meet you|mucho gusto; encantado
wann hast du Geburtstag|when is your birthday|¿cuándo es tu cumpleaños?
ich mag|I like|me gusta (Einzahl); me gustan (Mehrzahl)
ich mag nicht; ich mag kein|I don't like|no me gusta
magst du|do you like|¿te gusta?
ich möchte; ich hätte gern|I would like|quiero; me gustaría
ich habe Hunger|I'm hungry|tengo hambre
ich habe Durst|I'm thirsty|tengo sed
ich habe Angst|I'm afraid|tengo miedo
ich bin müde|I'm tired|estoy cansado; estoy cansada
mir ist kalt|I'm cold|tengo frío
mir ist heiß; mir ist warm|I'm hot|tengo calor
ich verstehe nicht|I don't understand|no entiendo
ich weiß nicht; ich weiß es nicht|I don't know|no sé
was bedeutet das; was heißt das|what does that mean|¿qué significa?
wie sagt man|how do you say|¿cómo se dice?
wie schreibt man das|how do you spell that|¿cómo se escribe?
noch einmal bitte|once again, please|otra vez, por favor
langsamer bitte|slower, please|más despacio, por favor
wie viel kostet das|how much is it|¿cuánto cuesta?
wie spät ist es; wie viel Uhr ist es|what time is it|¿qué hora es?
es ist ein Uhr|it's one o'clock|es la una
es ist zwei Uhr|it's two o'clock|son las dos
was machst du|what are you doing; what do you do|¿qué haces?
was ist das|what is that|¿qué es esto?
wo ist|where is|¿dónde está?
es gibt|there is; there are|hay
gibt es|is there; are there|¿hay?
ich muss; man muss|I have to; you have to|tengo que; hay que
ich brauche Hilfe|I need help|necesito ayuda
mir gefällt; mir gefällt es|I like; I like it|me gusta
mir tut der Kopf weh|my head hurts; I have a headache|me duele la cabeza
viel Glück|good luck|¡mucha suerte!
viel Spaß|have fun|¡que te diviertas!
alles Gute zum Geburtstag|happy birthday|¡feliz cumpleaños!
frohe Weihnachten|merry Christmas|¡feliz Navidad!
guten Appetit|enjoy your meal|¡buen provecho!
kein Problem|no problem|no hay problema
natürlich|of course|claro; por supuesto
vielleicht|maybe; perhaps|quizás
okay; einverstanden|okay; all right|vale; de acuerdo
los geht's|let's go|¡vamos!

# Fragewörter
wer|who|¿quién?
was|what|¿qué?
wo|where|¿dónde?
wohin|where (to)|¿adónde?
woher|where from|¿de dónde?
wann|when|¿cuándo?
warum|why|¿por qué?
wie|how|¿cómo?
wie viel|how much|¿cuánto?
wie viele|how many|¿cuántos?; ¿cuántas?
welcher; welche; welches|which|¿cuál?; ¿qué?
mit wem|who with|¿con quién?

# Pronomen & Artikel
ich|I|yo
du|you|tú
er|he|él
sie (Einzahl)|she|ella
sie (Mehrzahl)|they|ellos; ellas
Sie (höflich)|you|usted; ustedes
es|it|ello (meist weggelassen)
wir|we|nosotros; nosotras
ihr|you (plural)|vosotros; vosotras
mein; meine|my|mi; mis
dein; deine|your|tu; tus
sein; seine (Besitz)|his|su; sus
ihr; ihre (Besitz)|her; their|su; sus
unser; unsere|our|nuestro; nuestra
euer; eure|your|vuestro; vuestra
der (Artikel)|the|el
die (Artikel)|the|la; los; las
das (Artikel)|the|el; la
ein; eine|a; an|un; una
dieser; diese; dieses|this|este; esta
diese (Mehrzahl)|these|estos; estas
+jener; jene; der da|that|ese; esa; aquel
das (da); das hier|that; this|esto; eso
mich|me|me
dich|you|te
mir|me; to me|me
dir|you; to you|te
ihn|him|lo
+ihm|him|le
uns|us|nos
mit mir|with me|conmigo
mit dir|with you|contigo
für mich|for me|para mí
für dich|for you|para ti
alle|all; everybody|todos; todas
alles|everything|todo
jeder; jede; jedes|every; each|cada
jemand|somebody; someone|alguien
niemand|nobody|nadie
etwas|something|algo
nichts|nothing|nada
kein; keine|no; not any|ningún; ninguna; no
andere; anderer; anderes|other|otro; otra
viel|much; a lot of|mucho
viele|many; a lot of|muchos; muchas
wenig|little|poco
wenige|few|pocos; pocas
einige; manche|some|algunos; algunas

# Kleine Wörter
und|and|y
oder|or|o
aber|but|pero
weil|because|porque
denn|because|porque
dass|that|que
wenn; falls|if|si
wenn; als (zeitlich)|when|cuando
also; deshalb|so|por eso; así que
+trotzdem; jedoch|however|sin embargo
nicht|not|no
sehr|very|muy
auch|also; too|también
auch nicht|not either; neither|tampoco
nur|only|solo
mehr|more|más
weniger|less|menos
als (Vergleich)|than|que
so ... wie|as ... as|tan ... como
fast|almost|casi
ungefähr|about|más o menos
zusammen|together|juntos; juntas
allein|alone|solo; sola
gut (Adverb)|well|bien
schlecht (Adverb)|badly|mal
zu viel|too much|demasiado
zu (Übertreibung)|too|demasiado
genug|enough|bastante; suficiente
ziemlich|quite|bastante
zum Beispiel|for example|por ejemplo
in|in|en
an; auf|on; at|en
auf (oben drauf)|on|encima de; en
aus; von|from; of|de
mit|with|con
ohne|without|sin
für|for|para; por
gegen|against|contra
zu; nach (Richtung)|to|a
bis|until|hasta
seit|since; for|desde; desde hace
von ... bis|from ... to|de ... a; desde ... hasta
über (Thema)|about|sobre
über (oben)|over; above|sobre; encima de
unter|under|debajo de
vor (Ort)|in front of|delante de
hinter|behind|detrás de
neben|next to|al lado de
zwischen|between|entre
in der Nähe von; nahe|near|cerca de
weit weg von|far from|lejos de
gegenüber von|opposite|enfrente de
links|on the left; left|a la izquierda
rechts|on the right; right|a la derecha
geradeaus|straight on|todo recto
hier|here|aquí
dort; da|there|allí; ahí
drinnen|inside|dentro
draußen|outside|fuera
oben|up; upstairs|arriba
unten|down; downstairs|abajo

# Zeit
die Zeit|time|el tiempo
die Uhrzeit; die Stunde|hour; time|la hora
die Minute|minute|el minuto
die Sekunde|second|el segundo
der Tag|day|el día
die Woche|week|la semana
das Wochenende|weekend|el fin de semana
der Monat|month|el mes
das Jahr|year|el año
der Morgen; der Vormittag|morning|la mañana
der Mittag|noon; midday|el mediodía
der Nachmittag|afternoon|la tarde
der Abend|evening|la tarde; la noche
die Nacht|night|la noche
heute|today|hoy
morgen|tomorrow|mañana
gestern|yesterday|ayer
übermorgen|the day after tomorrow|pasado mañana
vorgestern|the day before yesterday|anteayer
jetzt|now|ahora
später|later|más tarde; luego
dann; danach|then|luego; después
früh|early|temprano
spät|late|tarde
schon|already|ya
noch|still|todavía
noch nicht|not yet|todavía no
nicht mehr|no longer; not anymore|ya no
bald|soon|pronto
sofort|immediately|ahora mismo
immer|always|siempre
nie; niemals|never|nunca
oft|often|a menudo; muchas veces
manchmal|sometimes|a veces
normalerweise|usually; normally|normalmente
jeden Tag|every day|todos los días
am Morgen; morgens|in the morning|por la mañana
am Nachmittag; nachmittags|in the afternoon|por la tarde
am Abend; abends; nachts|in the evening; at night|por la noche
am Wochenende|at the weekend|el fin de semana
nächste Woche|next week|la próxima semana
letzte Woche|last week|la semana pasada
letztes Jahr|last year|el año pasado
nach (zeitlich)|after|después de
vor (zeitlich)|before; ago|antes de; hace
während|during|durante
zuerst|first|primero
am Ende; schließlich|in the end; finally|al final
eine halbe Stunde|half an hour|media hora
halb (Uhrzeit)|half past|y media
Viertel nach|quarter past|y cuarto
Viertel vor|quarter to|menos cuarto
Montag|Monday|el lunes
Dienstag|Tuesday|el martes
Mittwoch|Wednesday|el miércoles
Donnerstag|Thursday|el jueves
Freitag|Friday|el viernes
Samstag|Saturday|el sábado
Sonntag|Sunday|el domingo
Januar|January|enero
Februar|February|febrero
März|March|marzo
April|April|abril
Mai|May|mayo
Juni|June|junio
Juli|July|julio
August|August|agosto
September|September|septiembre
Oktober|October|octubre
November|November|noviembre
Dezember|December|diciembre
der Frühling|spring|la primavera
der Sommer|summer|el verano
der Herbst|autumn|el otoño
der Winter|winter|el invierno
das Datum|date|la fecha
der Geburtstag|birthday|el cumpleaños
Weihnachten|Christmas|la Navidad
Ostern|Easter|la Semana Santa
die Ferien; der Urlaub|holidays; holiday|las vacaciones
das Mal|time|la vez

# Zahlen
null|zero|cero
eins|one|uno
zwei|two|dos
drei|three|tres
vier|four|cuatro
fünf|five|cinco
sechs|six|seis
sieben|seven|siete
acht|eight|ocho
neun|nine|nueve
zehn|ten|diez
elf|eleven|once
zwölf|twelve|doce
dreizehn|thirteen|trece
vierzehn|fourteen|catorce
fünfzehn|fifteen|quince
sechzehn|sixteen|dieciséis
siebzehn|seventeen|diecisiete
achtzehn|eighteen|dieciocho
neunzehn|nineteen|diecinueve
zwanzig|twenty|veinte
einundzwanzig|twenty-one|veintiuno
zweiundzwanzig|twenty-two|veintidós
dreißig|thirty|treinta
einunddreißig|thirty-one|treinta y uno
vierzig|forty|cuarenta
fünfzig|fifty|cincuenta
sechzig|sixty|sesenta
siebzig|seventy|setenta
achtzig|eighty|ochenta
neunzig|ninety|noventa
hundert|a hundred; one hundred|cien
zweihundert|two hundred|doscientos
fünfhundert|five hundred|quinientos
tausend|a thousand; one thousand|mil
eine Million|a million|un millón
die Zahl; die Nummer|number|el número
erster; erste; erstes|first|primero; primera
zweiter; zweite; zweites|second|segundo; segunda
dritter; dritte; drittes|third|tercero; tercera
letzter; letzte; letztes|last|último; última
die Hälfte|half|la mitad

# Familie & Menschen
die Familie|family|la familia
die Mutter|mother|la madre
der Vater|father|el padre
die Mama|mum|la mamá
der Papa|dad|el papá
die Eltern|parents|los padres
der Bruder|brother|el hermano
die Schwester|sister|la hermana
die Geschwister|brothers and sisters; siblings|los hermanos
der Sohn|son|el hijo
die Tochter|daughter|la hija
die Großmutter; die Oma|grandmother; grandma|la abuela
der Großvater; der Opa|grandfather; grandpa|el abuelo
die Großeltern|grandparents|los abuelos
der Onkel|uncle|el tío
die Tante|aunt|la tía
der Cousin|cousin|el primo
die Cousine|cousin|la prima
der Neffe|nephew|el sobrino
die Nichte|niece|la sobrina
der Enkel|grandson|el nieto
der Ehemann|husband|el marido
die Ehefrau|wife|la mujer
der Freund|friend; boyfriend|el amigo; el novio
die Freundin|friend; girlfriend|la amiga; la novia
der Mann|man|el hombre
die Frau|woman|la mujer
der Junge|boy|el chico
das Mädchen|girl|la chica
das Kind|child|el niño; la niña
das Baby|baby|el bebé
die Leute|people|la gente
die Person|person|la persona
der Herr|Mr; gentleman|el señor
die Frau (Anrede)|Mrs; Ms|la señora
der Name|name|el nombre
der Nachname|surname; last name|el apellido
das Alter|age|la edad
der Nachbar|neighbour|el vecino
das Haustier|pet|la mascota
das Leben|life|la vida
die Liebe|love|el amor
+die Hochzeit|wedding|la boda

# Schule
die Schule|school|la escuela; el colegio
das Gymnasium; die weiterführende Schule|secondary school|el instituto
die Klasse|class|la clase
das Klassenzimmer|classroom|la clase; el aula
der Lehrer|teacher|el profesor
die Lehrerin|teacher|la profesora
der Schüler|student; pupil|el alumno
die Schülerin|student; pupil|la alumna
der Mitschüler|classmate|el compañero
die Mitschülerin|classmate|la compañera
der Unterricht|lessons; class|la clase
die Pause|break|el recreo
der Stundenplan|timetable|el horario
das Fach|subject|la asignatura
die Hausaufgaben; die Hausaufgabe|homework|los deberes
die Prüfung; die Klassenarbeit; der Test|exam; test|el examen
die Note|mark; grade|la nota
die Aufgabe; die Übung|exercise; task|el ejercicio; la tarea
die Frage|question|la pregunta
die Antwort|answer|la respuesta
der Fehler|mistake|el error
das Beispiel|example|el ejemplo
das Wort|word|la palabra
der Satz|sentence|la frase
der Text|text|el texto
die Seite|page|la página
die Vokabeln; der Wortschatz|vocabulary|el vocabulario
die Grammatik|grammar|la gramática
das Buch|book|el libro
das Heft|exercise book|el cuaderno
der Kugelschreiber; der Kuli|pen|el bolígrafo; el boli
der Bleistift|pencil|el lápiz
der Radiergummi|rubber; eraser|la goma
das Lineal|ruler|la regla
die Schere|scissors|las tijeras
das Papier|paper|el papel
das Blatt|sheet; leaf|la hoja
der Rucksack|backpack|la mochila
das Federmäppchen|pencil case|el estuche
die Tafel|board|la pizarra
der Taschenrechner|calculator|la calculadora
das Wörterbuch|dictionary|el diccionario
der Schulhof|schoolyard; playground|el patio
die Sprache|language|el idioma; la lengua
Mathematik; Mathe|maths|las matemáticas
Biologie|biology|la biología
Physik|physics|la física
Chemie|chemistry|la química
Geschichte (Fach)|history|la historia
Erdkunde; Geografie|geography|la geografía
Kunst|art|el arte
Musik|music|la música
Sport (Schulfach)|PE|la educación física
Religion|religion|la religión
Informatik|computer science|la informática
die Universität|university|la universidad
+der Austausch|exchange|el intercambio

# Länder & Sprachen
das Land (Staat)|country|el país
die Welt|world|el mundo
Deutschland|Germany|Alemania
Österreich|Austria|Austria
die Schweiz|Switzerland|Suiza
Spanien|Spain|España
England|England|Inglaterra
Großbritannien|Great Britain|Gran Bretaña
die USA; die Vereinigten Staaten|the USA; the United States|los Estados Unidos
Frankreich|France|Francia
Italien|Italy|Italia
Mexiko|Mexico|México
Argentinien|Argentina|Argentina
Kolumbien|Colombia|Colombia
Peru|Peru|Perú
Europa|Europe|Europa
Südamerika|South America|América del Sur
Lateinamerika|Latin America|Latinoamérica
Deutsch; deutsch|German|el alemán; alemán
die Deutsche|German|la alemana
Englisch; englisch|English|el inglés; inglés
Spanisch; spanisch|Spanish|el español; español
Französisch; französisch|French|el francés; francés
Italienisch; italienisch|Italian|el italiano; italiano
die Hauptstadt|capital|la capital

# Zuhause
das Haus|house|la casa
das Zuhause; zu Hause|home; at home|en casa
nach Hause|home|a casa
die Wohnung|flat; apartment|el piso; el apartamento
das Zimmer; das Schlafzimmer|room; bedroom|la habitación
das Wohnzimmer|living room|el salón
die Küche|kitchen|la cocina
das Badezimmer; das Bad|bathroom|el baño; el cuarto de baño
die Toilette|toilet|el baño; los servicios
das Esszimmer|dining room|el comedor
der Garten|garden|el jardín
der Balkon|balcony|el balcón
die Terrasse|terrace|la terraza
der Flur|hall; corridor|el pasillo
die Treppe|stairs|la escalera
der Stock; die Etage|floor|la planta; el piso
der Aufzug|lift; elevator|el ascensor
die Tür|door|la puerta
das Fenster|window|la ventana
die Wand|wall|la pared
der Boden|floor|el suelo
die Garage|garage|el garaje
der Schlüssel|key|la llave
die Möbel|furniture|los muebles
der Tisch|table|la mesa
der Stuhl|chair|la silla
das Bett|bed|la cama
das Sofa|sofa|el sofá
der Schrank|wardrobe; cupboard|el armario
das Regal|shelf|la estantería
der Schreibtisch|desk|el escritorio
die Lampe|lamp|la lámpara
das Licht|light|la luz
der Spiegel|mirror|el espejo
das Bild|picture|el cuadro; la foto
die Dusche|shower|la ducha
der Kühlschrank|fridge|la nevera; el frigorífico
der Teller|plate|el plato
das Glas|glass|el vaso
die Tasse|cup|la taza
die Flasche|bottle|la botella
das Messer|knife|el cuchillo
die Gabel|fork|el tenedor
der Löffel|spoon|la cuchara
der Müll|rubbish; trash|la basura
die Uhr|clock; watch|el reloj

# Essen & Trinken
das Essen|food; meal|la comida
das Getränk|drink|la bebida
das Frühstück|breakfast|el desayuno
das Mittagessen|lunch|la comida; el almuerzo
das Abendessen|dinner|la cena
das Wasser|water|el agua
der Saft|juice|el zumo
der Orangensaft|orange juice|el zumo de naranja
die Milch|milk|la leche
der Kaffee|coffee|el café
der Tee|tea|el té
der Wein|wine|el vino
das Bier|beer|la cerveza
die Limonade|lemonade|la limonada
das Brot|bread|el pan
das belegte Brot|sandwich|el bocadillo; el sándwich
der Käse|cheese|el queso
der Schinken|ham|el jamón
die Butter|butter|la mantequilla
die Marmelade|jam|la mermelada
das Ei|egg|el huevo
das Fleisch|meat|la carne
das Hähnchen|chicken|el pollo
die Wurst|sausage|la salchicha
der Fisch (Essen)|fish|el pescado
der Reis|rice|el arroz
die Nudeln|pasta|la pasta
die Pizza|pizza|la pizza
die Suppe|soup|la sopa
der Salat|salad|la ensalada
die Pommes|chips; French fries|las patatas fritas
die Kartoffel|potato|la patata
das Obst; die Frucht|fruit|la fruta
das Gemüse|vegetables|la verdura
der Apfel|apple|la manzana
die Birne|pear|la pera
die Banane|banana|el plátano
die Orange|orange|la naranja
die Zitrone|lemon|el limón
die Erdbeere|strawberry|la fresa
die Traube|grape|la uva
die Wassermelone|watermelon|la sandía
die Tomate|tomato|el tomate
die Gurke|cucumber|el pepino
die Karotte; die Möhre|carrot|la zanahoria
die Zwiebel|onion|la cebolla
der Knoblauch|garlic|el ajo
die Bohne|bean|la judía
der Zucker|sugar|el azúcar
das Salz|salt|la sal
der Pfeffer|pepper|la pimienta
das Öl|oil|el aceite
das Eis|ice cream|el helado
der Kuchen|cake|el pastel; la tarta
die Schokolade|chocolate|el chocolate
der Keks|biscuit; cookie|la galleta
die Süßigkeiten|sweets|los dulces; los caramelos
der Nachtisch|dessert|el postre
die Vorspeise|starter|el primer plato
die Speisekarte|menu|la carta; el menú
die Rechnung|bill|la cuenta
der Kellner|waiter|el camarero
die Kellnerin|waitress|la camarera
das Restaurant|restaurant|el restaurante
der Hunger|hunger|el hambre
der Durst|thirst|la sed

# Kleidung & Einkaufen
die Kleidung|clothes|la ropa
das T-Shirt|T-shirt|la camiseta
das Hemd|shirt|la camisa
der Pullover|jumper; sweater|el jersey
die Jacke|jacket|la chaqueta
der Mantel|coat|el abrigo
die Hose|trousers|el pantalón; los pantalones
die Jeans|jeans|los vaqueros
der Rock|skirt|la falda
das Kleid|dress|el vestido
der Schuh|shoe|el zapato
die Turnschuhe|trainers; sneakers|las zapatillas
der Stiefel|boot|la bota
die Socke|sock|el calcetín
die Mütze|cap; hat|la gorra; el gorro
der Hut|hat|el sombrero
die Brille|glasses|las gafas
die Sonnenbrille|sunglasses|las gafas de sol
die Tasche|bag|el bolso; la bolsa
der Schal|scarf|la bufanda
der Handschuh|glove|el guante
die Größe|size|la talla
der Laden; das Geschäft|shop; store|la tienda
der Supermarkt|supermarket|el supermercado
der Markt|market|el mercado
das Einkaufszentrum|shopping centre|el centro comercial
die Bäckerei|bakery|la panadería
der Preis|price|el precio
das Geld|money|el dinero
der Euro|euro|el euro
die Karte (Bank)|card|la tarjeta
der Verkäufer|shop assistant|el vendedor; el dependiente
das Geschenk|present; gift|el regalo

# Stadt & Verkehr
die Stadt|town; city|la ciudad
das Dorf|village|el pueblo
die Straße|street; road|la calle
der Platz|square|la plaza
der Park|park|el parque
das Zentrum|centre|el centro
das Viertel|neighbourhood; quarter|el barrio
das Gebäude|building|el edificio
die Kirche|church|la iglesia
das Museum|museum|el museo
das Kino|cinema|el cine
das Theater|theatre|el teatro
die Bibliothek|library|la biblioteca
das Krankenhaus|hospital|el hospital
die Apotheke|chemist's; pharmacy|la farmacia
die Bank|bank|el banco
die Post|post office|correos
die Polizei|police|la policía
das Hotel|hotel|el hotel
das Schwimmbad|swimming pool|la piscina
das Stadion|stadium|el estadio
der Bahnhof|station; train station|la estación
der Flughafen|airport|el aeropuerto
die Haltestelle|bus stop|la parada
die Brücke|bridge|el puente
die Ampel|traffic light|el semáforo
der Weg|way; path|el camino
der Stadtplan|map|el plano
das Auto|car|el coche
der Bus|bus|el autobús
der Zug|train|el tren
die U-Bahn|underground; subway|el metro
das Flugzeug|plane|el avión
das Fahrrad|bike; bicycle|la bicicleta; la bici
das Motorrad|motorbike|la moto
das Taxi|taxi|el taxi
das Schiff|ship|el barco
zu Fuß|on foot|a pie
die Fahrkarte; das Ticket|ticket|el billete
die Eintrittskarte|ticket|la entrada
die Reise|trip; journey|el viaje
der Koffer|suitcase|la maleta
der Pass|passport|el pasaporte
der Tourist|tourist|el turista
der Ausflug|trip|la excursión

# Natur, Tiere & Wetter
das Wetter|weather|el tiempo
die Sonne|sun|el sol
der Regen|rain|la lluvia
der Schnee|snow|la nieve
der Wind|wind|el viento
die Wolke|cloud|la nube
es regnet|it's raining|llueve
es schneit|it's snowing|nieva
es ist sonnig; die Sonne scheint|it's sunny|hace sol
es ist kalt|it's cold|hace frío
es ist heiß|it's hot|hace calor
es ist windig|it's windy|hace viento
das Wetter ist gut; es ist schönes Wetter|the weather is good|hace buen tiempo
das Wetter ist schlecht; es ist schlechtes Wetter|the weather is bad|hace mal tiempo
wie ist das Wetter|what's the weather like|¿qué tiempo hace?
die Natur|nature|la naturaleza
das Meer|sea|el mar
der Strand|beach|la playa
der Berg|mountain|la montaña
der Fluss|river|el río
der See|lake|el lago
der Wald|forest; wood|el bosque
der Baum|tree|el árbol
die Blume|flower|la flor
die Pflanze|plant|la planta
die Insel|island|la isla
der Himmel|sky|el cielo
der Mond|moon|la luna
der Stern|star|la estrella
die Erde|earth|la tierra
das Land (nicht Stadt)|countryside; country|el campo
das Feuer|fire|el fuego
die Luft|air|el aire
+die Umwelt|environment|el medio ambiente
das Tier|animal|el animal
der Hund|dog|el perro
die Katze|cat|el gato
das Pferd|horse|el caballo
die Kuh|cow|la vaca
das Schwein|pig|el cerdo
das Schaf|sheep|la oveja
das Huhn|hen; chicken|la gallina
der Vogel|bird|el pájaro
der Fisch (Tier)|fish|el pez
die Maus|mouse|el ratón
das Kaninchen|rabbit|el conejo
der Hamster|hamster|el hámster
die Schildkröte|turtle; tortoise|la tortuga
der Löwe|lion|el león
der Elefant|elephant|el elefante
der Affe|monkey|el mono
die Schlange|snake|la serpiente
der Bär|bear|el oso

# Körper & Gesundheit
der Körper|body|el cuerpo
der Kopf|head|la cabeza
das Gesicht|face|la cara
das Haar; die Haare|hair|el pelo
das Auge|eye|el ojo
das Ohr|ear|la oreja; el oído
die Nase|nose|la nariz
der Mund|mouth|la boca
der Zahn|tooth|el diente
der Hals|neck; throat|el cuello; la garganta
der Rücken|back|la espalda
der Bauch|stomach; belly|la barriga; el estómago
der Arm|arm|el brazo
die Hand|hand|la mano
der Finger|finger|el dedo
das Bein|leg|la pierna
das Knie|knee|la rodilla
der Fuß|foot|el pie
das Herz|heart|el corazón
die Gesundheit|health|la salud
der Arzt|doctor|el médico
die Ärztin|doctor|la médica
der Schmerz|pain|el dolor
das Fieber|fever; temperature|la fiebre
die Erkältung|cold|el resfriado
das Medikament|medicine|el medicamento
krank|ill; sick|enfermo; enferma
gesund (Person)|healthy|sano; sana

# Freizeit & Technik
Musik hören|listen to music|escuchar música
Sport machen; Sport treiben|do sport|hacer deporte
Fußball spielen|play football|jugar al fútbol
Hausaufgaben machen|do homework|hacer los deberes
Freunde treffen|meet friends|quedar con amigos
ins Kino gehen|go to the cinema|ir al cine
die Freizeit|free time|el tiempo libre
das Hobby|hobby|la afición; el hobby
der Sport|sport|el deporte
der Fußball|football; soccer|el fútbol
Basketball|basketball|el baloncesto
Tennis|tennis|el tenis
Volleyball|volleyball|el voleibol
das Schwimmen|swimming|la natación
das Reiten|horse riding|la equitación
der Ball|ball|el balón; la pelota
die Mannschaft; das Team|team|el equipo
der Spieler|player|el jugador
das Spiel (Match)|match|el partido
das Spiel|game|el juego
das Videospiel|video game|el videojuego
das Lied|song|la canción
die Gitarre|guitar|la guitarra
das Klavier|piano|el piano
der Tanz|dance|el baile
der Film|film; movie|la película
die Serie|series|la serie
das Konzert|concert|el concierto
die Party; das Fest|party|la fiesta
das Foto|photo|la foto
die Geschichte (Erzählung)|story|la historia; el cuento
die Zeitung|newspaper|el periódico
die Zeitschrift|magazine|la revista
das Handy|mobile phone; cell phone|el móvil
das Telefon|telephone; phone|el teléfono
die Telefonnummer|phone number|el número de teléfono
der Computer|computer|el ordenador
das Internet|internet|internet
die Nachricht|message|el mensaje
der Brief|letter|la carta
die E-Mail|email|el correo electrónico
der Fernseher|television; TV|la televisión; la tele
das Radio|radio|la radio
die Kamera|camera|la cámara
das Spielzeug|toy|el juguete

# Berufe & Arbeit
der Beruf|job; profession|la profesión
die Arbeit|work|el trabajo
das Büro|office|la oficina
die Firma|company|la empresa
der Koch|cook|el cocinero
der Polizist|police officer|el policía
der Feuerwehrmann|firefighter|el bombero
der Ingenieur|engineer|el ingeniero
der Anwalt|lawyer|el abogado
der Mechaniker|mechanic|el mecánico
der Sänger|singer|el cantante
der Schauspieler|actor|el actor
die Schauspielerin|actress|la actriz
der Bauer|farmer|el agricultor
der Krankenpfleger; die Krankenschwester|nurse|el enfermero; la enfermera
der Chef|boss|el jefe

# Farben
die Farbe|colour; color|el color
rot|red|rojo; roja
blau|blue|azul
grün|green|verde
gelb|yellow|amarillo; amarilla
schwarz|black|negro; negra
weiß|white|blanco; blanca
grau|grey; gray|gris
braun|brown|marrón
orange|orange|naranja
rosa|pink|rosa
lila; violett|purple|violeta; morado
hell|light|claro; clara
dunkel|dark|oscuro; oscura

# Eigenschaften
gut|good|bueno; buena
schlecht; böse|bad|malo; mala
groß|big; large|grande
groß (Person)|tall|alto; alta
hoch|high|alto; alta
klein|small; little|pequeño; pequeña
klein (Person)|short|bajo; baja
lang|long|largo; larga
kurz|short|corto; corta
dick|fat|gordo; gorda
schlank; dünn|slim; thin|delgado; delgada
stark|strong|fuerte
schwach|weak|débil
jung|young|joven
alt (Person)|old|viejo; mayor
alt (Sache)|old|viejo; antiguo
neu|new|nuevo; nueva
schön|beautiful; nice|bonito; bonita
hübsch; gut aussehend|pretty; handsome|guapo; guapa
hässlich|ugly|feo; fea
nett; sympathisch|nice; friendly|simpático; simpática
freundlich|friendly; kind|amable
unsympathisch|unfriendly|antipático; antipática
lustig|funny|divertido; divertida; gracioso
langweilig|boring|aburrido; aburrida
interessant|interesting|interesante
intelligent; klug|intelligent; clever|inteligente
dumm|stupid|tonto; tonta
fleißig|hard-working|trabajador; trabajadora
faul|lazy|perezoso; perezosa
schüchtern|shy|tímido; tímida
glücklich; froh|happy|feliz; contento
zufrieden|happy; satisfied|contento; contenta
traurig|sad|triste
wütend; sauer|angry|enfadado; enfadada
müde|tired|cansado; cansada
nervös|nervous|nervioso; nerviosa
ruhig|quiet; calm|tranquilo; tranquila
laut|loud; noisy|ruidoso; ruidosa
einfach; leicht|easy; simple|fácil; sencillo
schwierig; schwer|difficult|difícil
schwer (Gewicht)|heavy|pesado; pesada
wichtig|important|importante
möglich|possible|posible
unmöglich|impossible|imposible
richtig|right; correct|correcto; correcta
falsch|wrong; false|falso; falsa
wahr|true|verdadero; verdad
schnell|fast; quick|rápido; rápida
langsam|slow|lento; lenta
heiß|hot|caliente
warm|warm|caliente
kalt|cold|frío; fría
teuer|expensive|caro; cara
billig; günstig|cheap|barato; barata
frei|free|libre
kostenlos|free|gratis
offen; geöffnet|open|abierto; abierta
geschlossen|closed|cerrado; cerrada
sauber|clean|limpio; limpia
schmutzig|dirty|sucio; sucia
voll|full|lleno; llena
leer|empty|vacío; vacía
lecker|delicious|rico; rica; delicioso
süß|sweet|dulce
salzig|salty|salado; salada
scharf (Essen)|spicy; hot|picante
gesund (Essen)|healthy|sano; sana
kaputt|broken|roto; rota
fertig|ready; finished|listo; lista
reich|rich|rico; rica
arm|poor|pobre
berühmt|famous|famoso; famosa
beliebt|popular|popular
gleich|same|mismo; igual
verschieden; anders|different|diferente
modern|modern|moderno; moderna
nächster; nächste|next|próximo; próxima
Lieblings-|favourite; favorite|favorito; favorita
toll; super; großartig|great|genial; estupendo
blond|blond|rubio; rubia
dunkelhaarig|dark-haired|moreno; morena
sportlich|sporty|deportista
verliebt|in love|enamorado; enamorada
gefährlich|dangerous|peligroso; peligrosa
besser|better|mejor
schlechter|worse|peor
älter|older|mayor
jünger|younger|menor
+überrascht|surprised|sorprendido; sorprendida
+ehrlich|honest|sincero; honesto
+höflich|polite|educado; educada
+stolz|proud|orgulloso; orgullosa
+eifersüchtig|jealous|celoso; celosa

# Weitere Nomen
die Sache; das Ding|thing|la cosa
der Ort|place|el lugar; el sitio
das Problem|problem|el problema
die Idee|idea|la idea
der Grund|reason|la razón
die Hilfe|help|la ayuda
der Anfang|beginning; start|el principio
das Ende|end|el final; el fin
der Teil|part|la parte
die Gruppe|group|el grupo
der Plan|plan|el plan
der Traum|dream|el sueño
das Glück|luck; happiness|la suerte; la felicidad
der Spaß|fun|la diversión
die Angst|fear|el miedo
die Wahrheit|truth|la verdad
+die Meinung|opinion|la opinión
die Information|information|la información
die Regel|rule|la regla
+die Zukunft|future|el futuro
+die Vergangenheit|past|el pasado
+der Krieg|war|la guerra
+der Frieden|peace|la paz
+die Regierung|government|el gobierno
+die Gesellschaft|society|la sociedad
+der Unfall|accident|el accidente
+der Vorteil|advantage|la ventaja
+der Nachteil|disadvantage|la desventaja
+die Entscheidung|decision|la decisión
+die Erfahrung|experience|la experiencia
+die Verschmutzung|pollution|la contaminación
+der Klimawandel|climate change|el cambio climático
`;
