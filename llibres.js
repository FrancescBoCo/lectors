/*
  Base de dades de llibres de lectors.einesobertes.cat
  ----------------------------------------------------
  Per afegir un llibre, copia un bloc { ... } i omple'n els camps.
  - mecr: "A1" | "A2" | "B1" | "B2" | "C1" | "C2"  (nivell lector estimat)
  - etapes: qualsevol combinació de "Primària", "ESO", "Batxillerat"
  - generes: etiquetes lliures (es fan servir per filtrar)
  - lletra: tipus de lletra (Lletra lligada, Lletra de pal, Lletra d'impremta)
  - tipus: tipus de llibre (Conte il·lustrat, Llibre il·lustrat, Novel·la, Recull de contes, Poesia, Llibre de coneixements, Còmic, Novel·la gràfica, Col·lecció de llibres)
  - serie: (opcional) col·lecció de llibres amb els mateixos personatges que viuen històries diferents
  - edicio: (opcional) edició recomanada, per a obres escrites en català, llibres sense text o llibres sense edició catalana
  - valors: valors i temes que treballa el llibre (també filtrables)
  - portada: (opcional) ruta d'una imatge pròpia; si no n'hi ha, es prova portades/<id>.jpg i després portadaURL
  - portadaURL: (opcional) adreça d'una imatge de portada a internet (ara, de la base de dades de llibreries CEGAL)
  - ordreLectura: posició dins del seu nivell (de més fàcil a més difícil)
  - recull: (opcional) itinerari de lectura al qual pertany
  - original: títol i llengua originals (només obres que no s'han escrit en català; es poden deixar en blanc les dades que no es coneguin)
  - traduccio: edició catalana verificada al catàleg de llibreries (CEGAL / Todos Tus Libros): títol, editorial, any, traductor i llengua de la qual es tradueix; null si no se n'ha trobat cap
  - notaTraduccio: (opcional) observacions sobre la traducció
  - pj: (opcional) comentari verificat de l'autor del recull, amb la font
*/
window.RECULLS = {
  "lectors": {
    nom: "Selecció Lectors (primària)",
    autor: "lectors.einesobertes.cat",
    any: 2026,
    url: "",
    descripcio: "Selecció pròpia de lectures per a 3r–6è de primària, amb autors catalans i clàssics traduïts."
  },
  "pages-jorda": {
    nom: "De Robinson Crusoe a Peter Pan",
    autor: "Vicenç Pagès Jordà",
    any: 2006,
    url: "https://www.vicencpagesjorda.net/cat/llibres/robinson.html",
    descripcio: "Cànon personal de 28 clàssics juvenils, amb una guia de lectura per a cada obra (Proa, 2006)."
  }
};

window.LLIBRES = [
{
  id: "llibre-jungla", lletra: ["Lletra d'impremta"], tipus: ["Recull de contes"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788417/978841742098.gif", valors: ["Pertinença", "Identitat", "Respecte per la natura", "Lleialtat"], titol: "El llibre de la jungla", autor: "Rudyard Kipling", any: 1895,
  original: {"titol": "The Jungle Book", "llengua": "anglès"},
  traduccio: {"titol": "Llibre de la jungla", "editorial": "labutxaca", "any": 2019, "traductor": "Marià Manent", "des": "anglès"},
  ordreLectura: 1, mecr: "A2", etapes: ["Primària", "ESO"], curs: "5è de primària – 1r d'ESO",
  generes: ["Natura i animals", "Contes"], recull: "pages-jorda",
  alumne: "En Mowgli és un nen criat per llops. La pantera Bagheera i l'ós Baloo li ensenyen les lleis de la jungla, però el tigre Shere Khan el vol caçar. Són relats curts, plens d'animals que parlen, i es poden llegir d'un en un. Si només coneixes la pel·lícula, et sorprendrà: el llibre és més salvatge i més seriós.",
  mestre: "Recull de relats que permet lectures fragmentades i per capítols, ideal per començar l'itinerari. Els temes són la pertinença a un grup, la llei i la identitat (Mowgli no és ni home ni llop). Convé contrastar-lo amb la versió de Disney i comentar el context colonial de Kipling. Les cançons i els noms propis poden necessitar una lectura en veu alta."
},
{
  id: "trencanous", lletra: ["Lletra d'impremta"], tipus: ["Novel·la"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788418/978841818473.gif", valors: ["Imaginació", "Valentia", "Bondat"], titol: "Trencanous i el rei dels ratolins", autor: "E. T. A. Hoffmann", any: 1816,
  original: {"titol": "Nussknacker und Mausekönig", "llengua": "alemany"},
  traduccio: {"titol": "El trencanous i el rei dels ratolins", "editorial": "Maeva", "any": 2021, "traductor": "Marta Armengol Royo", "des": "anglès"}, notaTraduccio: "És una traducció indirecta. Hi ha una traducció de l'alemany original a Hogar del Libro (1986), ara descatalogada.",
  ordreLectura: 2, mecr: "A2", etapes: ["Primària", "ESO"], curs: "5è de primària – 1r d'ESO",
  generes: ["Fantasia"], recull: "pages-jorda",
  alumne: "La nit de Nadal, la Marie rep un trencanous de fusta amb cara de soldat. A mitjanit, les joguines cobren vida i s'enfronten a un exèrcit de ratolins dirigit per un rei de set caps. Un conte estrany i màgic on mai no saps del tot si allò passa de debò o és un somni.",
  mestre: "Relat breu que inspira el ballet de Txaikovski. Funciona bé per treballar el fantàstic com a dubte entre realitat i somni, i per parlar de la mirada dels adults sobre la imaginació infantil. Té un conte intercalat (la princesa Pirlipat) que pot desorientar: val la pena fer-ne un esquema. Bona porta per comparar text, ballet i adaptacions."
},
{
  id: "jardi-secret", lletra: ["Lletra d'impremta"], tipus: ["Novel·la"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788417/978841799841.gif", valors: ["Amistat", "Cura", "Respecte per la natura", "Superació"], titol: "El jardí secret", autor: "Frances Hodgson Burnett", any: 1909,
  original: {"titol": "The Secret Garden", "llengua": "anglès"},
  traduccio: {"titol": "El jardí secret", "editorial": "Viena", "any": 2020, "traductor": "Maria Rossich", "des": "anglès"},
  ordreLectura: 3, mecr: "A2", etapes: ["Primària", "ESO"], curs: "6è de primària – 2n d'ESO",
  generes: ["Novel·la de formació", "Natura i animals"], recull: "pages-jorda",
  alumne: "La Mary és una nena antipàtica i consentida que arriba a una casa enorme i trista d'Anglaterra. A les nits sent plors pels passadissos, i en un racó del parc hi ha un jardí tancat amb clau des de fa deu anys. Què passaria si trobessis la clau?",
  mestre: "Novel·la de transformació personal: la cura d'un jardí paral·lela a la cura de les persones. Permet parlar de solitud, dol, salut i relació amb la natura. El parlar de Yorkshire d'alguns personatges pot ser difícil en traducció; convé avisar-ho. Bona per enllaçar amb un projecte d'hort escolar o d'escriptura sobre llocs secrets."
},
{
  id: "crida-natura", lletra: ["Lletra d'impremta"], tipus: ["Novel·la"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788412/978841213895.gif", valors: ["Supervivència", "Llibertat", "Lleialtat"], titol: "La crida del bosc", autor: "Jack London", any: 1903,
  original: {"titol": "The Call of the Wild", "llengua": "anglès"},
  traduccio: {"titol": "La crida del bosc", "editorial": "L'Altra Editorial", "any": 2020, "traductor": "Ferran Ràfols Gesa", "des": "anglès"}, notaTraduccio: "El títol que fa servir Pagès Jordà, «La crida de la natura salvatge», correspon a una edició més antiga (Barcanova).",
  ordreLectura: 4, mecr: "B1", etapes: ["ESO"], curs: "1r – 2n d'ESO",
  generes: ["Natura i animals", "Aventures"], recull: "pages-jorda",
  alumne: "En Buck és un gos gran i tranquil que viu bé a Califòrnia fins que el roben i el venen per tirar trineus al Canadà, en plena febre de l'or. Allà el fred, la gana i els altres gossos són implacables. Tot ho veus amb els ulls d'en Buck. Llegeix-lo i ja no miraràs igual els gossos.",
  mestre: "Novel·la curta i intensa narrada des del punt de vista d'un animal. Planteja la llei del més fort, la violència i el pes de l'instint enfront de la civilització. Algunes escenes són dures. Permet treballar el narrador i el punt de vista, i el context històric de la febre de l'or del Klondike."
},
{
  id: "tom-sawyer", serie: "Continua a Les aventures d'en Huckleberry Finn", lletra: ["Lletra d'impremta"], tipus: ["Novel·la", "Col·lecció de llibres"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788448/978844893043.gif", valors: ["Amistat", "Llibertat", "Justícia", "Enginy"], titol: "Les aventures de Tom Sawyer", autor: "Mark Twain", any: 1876,
  original: {"titol": "The Adventures of Tom Sawyer", "llengua": "anglès"},
  traduccio: {"titol": "Les aventures de Tom Sawyer", "editorial": "Barcanova", "any": 2012, "traductor": "M. Mercè Estévez", "des": "anglès"}, notaTraduccio: "Algunes edicions escolars (Bridge, Castellnou) són adaptacions traduïdes del castellà.",
  ordreLectura: 5, mecr: "B1", etapes: ["ESO"], curs: "1r – 2n d'ESO",
  generes: ["Aventures", "Novel·la de formació", "Humor"], recull: "pages-jorda",
  alumne: "En Tom és capaç de convèncer els amics que pintar una tanca és un privilegi i fins i tot que li paguin per fer-ho. Fa campana, s'enamora, es fa passar per pirata i, una nit al cementiri, veu una cosa que no hauria d'haver vist. Divertit i amb moments de por de debò.",
  mestre: "Novel·la d'infància amb molt d'humor i ironia sobre el món adult. Mostra el sud dels Estats Units abans de la guerra civil, amb racisme i violència que cal contextualitzar. Pagès Jordà la relaciona amb l'estructura d'històries juvenils actuals, cosa que dona joc per comparar amb lectures que l'alumnat ja coneix.",
  pj: { text: "L'esmenta entre els clàssics l'estructura narrativa dels quals retroba a Harry Potter.", font: "Entrevista a Catalonia Today (2006)", url: "https://www.vicencpagesjorda.net/eng/English-interview_VPJ.pdf" }
},
{
  id: "anna-teules-verdes", serie: "Primer llibre de la sèrie d'Anne Shirley", lletra: ["Lletra d'impremta"], tipus: ["Novel·la", "Col·lecció de llibres"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788447/978844794644.gif", valors: ["Imaginació", "Amistat", "Família", "Pertinença"], titol: "Anna de Teules Verdes", autor: "Lucy Maud Montgomery", any: 1908,
  original: {"titol": "Anne of Green Gables", "llengua": "anglès"},
  traduccio: {"titol": "Anna de Teules Verdes", "editorial": "Edicions Baula", "any": 2021, "traductor": "Mariona Arabia", "des": "anglès"}, notaTraduccio: "També hi ha la traducció d'Eva Comas-Arnal, «Anne de les Teules Verdes» (Viena, 2024).",
  ordreLectura: 6, mecr: "B1", etapes: ["ESO"], curs: "1r – 2n d'ESO",
  generes: ["Novel·la de formació"], recull: "pages-jorda",
  alumne: "Uns germans grans volen adoptar un noi perquè els ajudi a la granja. Per error els arriba l'Anna: pèl-roja, xerraire, amb una imaginació desbordada i un talent especial per ficar-se en embolics. Ningú no la volia, i potser és just la persona que aquella casa necessitava.",
  mestre: "Novel·la de formació amb una protagonista femenina inoblidable. Permet parlar d'adopció, d'amistat, d'escola i de la imaginació com a manera d'afrontar les dificultats. El ritme és episòdic, cosa que facilita la lectura per capítols. Bona per treballar la caracterització a través del diàleg."
},
{
  id: "filla-capita", lletra: ["Lletra d'impremta"], tipus: ["Novel·la"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788412/978841286350.gif", valors: ["Honor", "Lleialtat", "Amor", "Misericòrdia"], titol: "La filla del capità", autor: "Aleksandr Puixkin", any: 1836,
  original: {"titol": "Капитанская дочка (Kapitànskaia dotxka)", "llengua": "rus"},
  traduccio: {"titol": "La filla del capità", "editorial": "Cal Carré", "any": 2024, "traductor": "Arnau Barios", "des": "rus"},
  ordreLectura: 7, mecr: "B1", etapes: ["ESO"], curs: "2n – 3r d'ESO",
  generes: ["Històrica", "Aventures"], recull: "pages-jorda",
  alumne: "En Piotr, un jove noble rus, és enviat a una fortalesa perduda a l'estepa. Allà s'enamora de la filla del capità just quan esclata una revolta de camperols i cosacs. Haurà de triar entre la paraula donada, l'amor i la seva vida. Curta, àgil i plena de girs.",
  mestre: "Novel·la històrica breu sobre la revolta de Pugatxov (segle XVIII). Treballa l'honor, la lleialtat i la misericòrdia, i mostra un antagonista ambigu. Cal un mínim de context històric de Rússia. És una bona introducció a la literatura russa i a la novel·la històrica abans de títols més llargs."
},
{
  id: "porta-oberta", lletra: ["Lletra d'impremta"], tipus: ["Novel·la"], valors: ["Compassió", "Família", "Valentia"], titol: "La porta oberta", autor: "Margaret Oliphant", any: 1882,
  original: {"titol": "The Open Door", "llengua": "anglès"},
  traduccio: {"titol": "La porta oberta", "editorial": "Laertes", "any": 1983, "traductor": "", "des": "anglès"}, notaTraduccio: "El catàleg no indica el traductor.",
  ordreLectura: 8, mecr: "B1", etapes: ["ESO"], curs: "2n – 3r d'ESO",
  generes: ["Terror", "Fantàstic"], recull: "pages-jorda",
  alumne: "Una família es trasllada a una finca d'Escòcia. Al costat de la casa hi ha unes ruïnes on només queda dempeus una porta. Cada nit, des d'allà, se sent una veu que plora i demana que la deixin entrar. El fill gran s'emmalalteix de por i el pare decideix anar a veure què hi ha.",
  mestre: "Relat de fantasmes victorià, breu i molt ben construït, amb un narrador adult que dubta entre la raó i l'inexplicable. Permet treballar el gènere fantàstic, la creació d'atmosfera i el final obert. Ideal per a una lectura en una o dues sessions i per comparar amb el terror contemporani."
},
{
  id: "maquina-temps", lletra: ["Lletra d'impremta"], tipus: ["Novel·la"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788415/978841595450.gif", valors: ["Desigualtat", "Progrés i tecnologia", "Curiositat"], titol: "La màquina del temps", autor: "H. G. Wells", any: 1895,
  original: {"titol": "The Time Machine", "llengua": "anglès"},
  traduccio: {"titol": "La màquina del temps", "editorial": "Educaula", "any": 2018, "traductor": "Ernest Folch", "des": "anglès"}, notaTraduccio: "L'edició de Sembra Llibres consta com a traduïda del castellà.",
  ordreLectura: 9, mecr: "B1", etapes: ["ESO"], curs: "2n – 3r d'ESO",
  generes: ["Ciència-ficció"], recull: "pages-jorda",
  alumne: "Un científic construeix una màquina per viatjar en el temps i se'n va a l'any 802.701. Hi troba uns éssers delicats que viuen en un jardí aparentment perfecte. Però de nit, sota terra, s'hi mou una altra cosa. És el llibre que va inventar els viatges en el temps tal com els coneixem.",
  mestre: "Novel·la curta fundacional de la ciència-ficció. Darrere l'aventura hi ha una crítica a la divisió de classes i una reflexió sobre l'evolució. Té passatges especulatius que poden alentir la lectura. Permet debatre sobre futur, tecnologia i desigualtat, i comparar amb distopies actuals."
},
{
  id: "taras-bulba", lletra: ["Lletra d'impremta"], tipus: ["Novel·la"], valors: ["Lleialtat", "Família", "Violència i guerra", "Amor"], titol: "Taràs Bulba", autor: "Nikolai V. Gògol", any: 1835,
  original: {"titol": "Тарас Бульба (Taras Bulba)", "llengua": "rus"},
  traduccio: null, notaTraduccio: "No he trobat cap edició catalana al catàleg de llibreries. Cal comprovar-ho a biblioteques.",
  ordreLectura: 10, mecr: "B2", etapes: ["ESO"], curs: "3r – 4t d'ESO",
  generes: ["Històrica", "Aventures"], recull: "pages-jorda",
  alumne: "En Taràs Bulba és un vell cosac ferotge. Quan els seus dos fills tornen dels estudis, se'ls emporta a la guerra a l'estepa. Un d'ells serà un heroi, i l'altre farà una cosa que el pare no podrà perdonar. Una història èpica de batalles, cavalls i decisions terribles.",
  mestre: "Novel·la èpica sobre els cosacs de Zaporòjia. Hi ha molta violència i una visió dels enemics plena de prejudicis que cal llegir críticament. Planteja el conflicte entre pare i fills, i entre lleialtat al grup i amor. Pot connectar amb el context actual d'Ucraïna treballant mite i història."
},
{
  id: "mines-salomo", lletra: ["Lletra d'impremta"], tipus: ["Novel·la"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788474/978847410152.gif", valors: ["Amistat", "Valentia", "Ambició", "Colonialisme"], titol: "Les mines del rei Salomó", autor: "Henry R. Haggard", any: 1885,
  original: {"titol": "King Solomon's Mines", "llengua": "anglès"},
  traduccio: {"titol": "Les mines del rei Salomó", "editorial": "La Magrana", "any": 2000, "traductor": "", "des": "anglès"}, notaTraduccio: "El catàleg no indica el traductor. Hi ha també una edició de Barcanova (1991).",
  ordreLectura: 11, mecr: "B2", etapes: ["ESO"], curs: "3r – 4t d'ESO",
  generes: ["Aventures"], recull: "pages-jorda",
  alumne: "Un caçador, un aristòcrata i un oficial de marina travessen deserts i muntanyes de l'Àfrica a la recerca d'un home desaparegut i d'unes mines de diamants llegendàries. Hi ha un mapa antic, un rei cruel, una bruixa i una cova d'on potser no sortiran. L'avi de totes les pel·lícules d'exploradors.",
  mestre: "Model de la novel·la d'aventures exòtica que inspirarà Indiana Jones. Cal llegir-la amb mirada crítica: reflecteix la visió colonial britànica de l'Àfrica. És una bona ocasió per treballar estereotips i punt de vista. El narrador en primera persona, amb humor sec, en facilita la lectura."
},
{
  id: "gos-baskerville", serie: "Novel·la de la sèrie de Sherlock Holmes", lletra: ["Lletra d'impremta"], tipus: ["Novel·la", "Col·lecció de llibres"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788417/978841742333.gif", valors: ["Raó i lògica", "Justícia", "Amistat"], titol: "El gos dels Baskerville", autor: "Arthur Conan Doyle", any: 1902,
  original: {"titol": "The Hound of the Baskervilles", "llengua": "anglès"},
  traduccio: {"titol": "El gos dels Baskerville", "editorial": "labutxaca", "any": 2020, "traductor": "Joan Mateu Besançon", "des": "anglès"}, notaTraduccio: "Les edicions de Viena i Castellnou consten com a traduïdes del castellà.",
  ordreLectura: 12, mecr: "B2", etapes: ["ESO"], curs: "3r – 4t d'ESO",
  generes: ["Detectivesca", "Terror"], recull: "pages-jorda",
  alumne: "Una llegenda diu que un gos gegant i infernal persegueix la família Baskerville. Quan el darrer senyor de la casa apareix mort amb una expressió d'horror, Sherlock Holmes i el doctor Watson viatgen a uns aiguamolls boirosos d'Anglaterra. Ciència o maledicció? Tu també pots intentar resoldre-ho.",
  mestre: "La novel·la més coneguda de Sherlock Holmes combina enigma detectivesc i atmosfera gòtica. Ideal per treballar la deducció, les pistes i les falses pistes, i el narrador testimoni (Watson). Es presta a activitats de lectura amb hipòtesis per capítols."
},
{
  id: "herencia-desert", lletra: ["Lletra d'impremta"], tipus: ["Novel·la"], valors: ["Superació", "Pertinença", "Respecte per la natura", "Justícia"], titol: "L'herència del desert", autor: "Zane Grey", any: 1910,
  original: {"titol": "The Heritage of the Desert", "llengua": "anglès"},
  traduccio: null, notaTraduccio: "No he trobat cap edició catalana al catàleg de llibreries. Cal comprovar-ho a biblioteques.",
  ordreLectura: 13, mecr: "B2", etapes: ["ESO"], curs: "3r – 4t d'ESO",
  generes: ["Western", "Aventures"], recull: "pages-jorda",
  alumne: "En John Hare, malalt i perdut al desert d'Arizona, és salvat per una família de mormons. Mentre recupera les forces aprèn a muntar, a sobreviure i a estimar aquella terra dura, on els lladres de cavalls i els rivals no perdonen. Un western de debò, amb paisatges que es veuen.",
  mestre: "Western clàssic, gènere poc present a les lectures escolars. Destaca la descripció del paisatge i el viatge de formació del protagonista. Cal contextualitzar la presència dels mormons i dels navajos. Permet treballar la construcció del mite de la frontera i comparar-lo amb el cinema."
},
{
  id: "illa-tresor", lletra: ["Lletra d'impremta"], tipus: ["Novel·la"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788477/978847727685.gif", valors: ["Valentia", "Ambició", "Lleialtat", "Créixer"], titol: "L'illa del tresor", autor: "Robert Louis Stevenson", any: 1883,
  original: {"titol": "Treasure Island", "llengua": "anglès"},
  traduccio: {"titol": "L'illa del tresor", "editorial": "Quaderns Crema", "any": 2024, "traductor": "Joan Sellent", "des": "anglès"},
  ordreLectura: 14, mecr: "B2", etapes: ["ESO"], curs: "2n – 4t d'ESO",
  generes: ["Aventures"], recull: "pages-jorda",
  alumne: "En Jim treballa a la posada dels seus pares quan hi arriba un vell pirata amb una cicatriu i un cofre. Poc després en Jim té a les mans el mapa d'un tresor. S'embarcarà en una goleta on el cuiner, en John Silver, és el personatge més simpàtic i més perillós que trobaràs mai.",
  mestre: "El model de la novel·la de pirates. Narrada per un adolescent, permet treballar el pas a l'edat adulta i l'ambigüitat moral (Long John Silver). El vocabulari nàutic pot ser una dificultat: convé un petit glossari o un esquema del vaixell. Excel·lent per treballar l'estructura de l'aventura."
},
{
  id: "presoner-zenda", lletra: ["Lletra d'impremta"], tipus: ["Novel·la"], valors: ["Deure", "Honor", "Identitat", "Amor"], titol: "El presoner de Zenda", autor: "Anthony Hope", any: 1894,
  original: {"titol": "The Prisoner of Zenda", "llengua": "anglès"},
  traduccio: {"titol": "El presoner de Zenda", "editorial": "Barcanova", "any": 1992, "traductor": "", "des": "anglès"}, notaTraduccio: "Edició descatalogada; el catàleg no indica el traductor.",
  ordreLectura: 15, mecr: "B2", etapes: ["ESO"], curs: "3r – 4t d'ESO",
  generes: ["Aventures", "Sentimental"], recull: "pages-jorda",
  alumne: "En Rudolf, un anglès ociós, viatja a un petit regne d'Europa central i descobreix que és idèntic al rei. Quan el rei és segrestat el dia abans de la coronació, en Rudolf haurà de fer-se passar per ell. Duels d'espasa, un castell amb fossat, un vilà encantador i un amor impossible.",
  mestre: "Novel·la d'aventures romàntica que va crear un subgènere (els regnes imaginaris). Planteja el tema del doble, la identitat i el deure enfront del desig. Lectura àgil. Pagès Jordà la vincula a l'estructura de sagues juvenils actuals.",
  pj: { text: "L'inclou entre els clàssics que relaciona amb l'estructura narrativa de Harry Potter.", font: "Entrevista a Catalonia Today (2006)", url: "https://www.vicencpagesjorda.net/eng/English-interview_VPJ.pdf" }
},
{
  id: "peter-pan", lletra: ["Lletra d'impremta"], tipus: ["Novel·la"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788423/978842332398.gif", valors: ["Créixer", "Imaginació", "Família", "Amistat"], titol: "Peter Pan", autor: "J. M. Barrie", any: 1911,
  original: {"titol": "Peter and Wendy", "llengua": "anglès"},
  traduccio: {"titol": "Peter Pan i Wendy", "editorial": "Destino", "any": 2002, "traductor": "", "des": "anglès"}, notaTraduccio: "Edició descatalogada; el catàleg no indica el traductor.",
  ordreLectura: 16, mecr: "B2", etapes: ["ESO"], curs: "3r – 4t d'ESO",
  generes: ["Fantasia"], recull: "pages-jorda",
  alumne: "Una nit, en Peter Pan entra per la finestra dels germans Darling i se'ls emporta volant al País de Mai Més, on hi ha sirenes, indis, fades i el capità Garfi. Creus que coneixes la història? El llibre és molt més estrany, divertit i trist que qualsevol pel·lícula.",
  mestre: "Sembla un llibre infantil però té capes per a lectors grans: la por de créixer, la mort, la maternitat i un narrador ple d'ironia. Per això encaixa millor a l'ESO que a primària. Permet comparar text i adaptacions i debatre què vol dir créixer.",
  pj: { text: "Creu que anticipa la postmodernitat perquè construeix un mite amb altres mites literaris (pirates, fades, sirenes) i el considera el cant del cigne de la literatura infantil.", font: "Entrevista a Catalonia Today (2006)", url: "https://www.vicencpagesjorda.net/eng/English-interview_VPJ.pdf" }
},
{
  id: "volta-mon", lletra: ["Lletra d'impremta"], tipus: ["Novel·la"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788482/978848264446.gif", valors: ["Perseverança", "Lleialtat", "Diversitat cultural"], titol: "La volta al món en vuitanta dies", autor: "Jules Verne", any: 1872,
  original: {"titol": "Le Tour du monde en quatre-vingts jours", "llengua": "francès"},
  traduccio: {"titol": "La volta al món en vuitanta dies", "editorial": "La Magrana", "any": 2003, "traductor": "Jesús Moncada", "des": "francès"},
  ordreLectura: 17, mecr: "C1", etapes: ["ESO", "Batxillerat"], curs: "3r d'ESO – 1r de batxillerat",
  generes: ["Aventures"], recull: "pages-jorda",
  alumne: "En Phileas Fogg, un anglès rígid i puntualíssim, aposta tota la seva fortuna que pot donar la volta al món en vuitanta dies. Surt aquella mateixa nit amb el seu criat, en Passepartout. Trens, vaixells, un elefant i un detectiu que el persegueix convençut que és un lladre. Arribarà a temps?",
  mestre: "Novel·la d'aventures contra rellotge que permet treballar geografia, mitjans de transport del segle XIX i el gir final del canvi de data. Mostra la mirada europea sobre altres cultures, que cal comentar. Pagès Jordà destaca com el protagonista encarna l'Anglaterra victoriana.",
  pj: { text: "Situa la determinació, els mitjans i la confiança de Phileas Fogg en el context de l'Anglaterra victoriana, cosa que explica que Verne el faci londinenc.", font: "El perquè d'aquest llibre", url: "https://www.vicencpagesjorda.net/cat/llibres/robinson-perque.html" }
},
{
  id: "rei-artus", lletra: ["Lletra d'impremta"], tipus: ["Novel·la"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788475/978847584578.gif", valors: ["Honor", "Justícia", "Lleialtat", "Valentia"], titol: "El llibre del rei Artús", autor: "Howard Pyle", any: 1903,
  original: {"titol": "The Story of King Arthur and His Knights", "llengua": "anglès"},
  traduccio: {"titol": "El llibre del rei Artús", "editorial": "Laertes", "any": 2006, "traductor": "Josep-Miquel Molina", "des": "anglès"},
  ordreLectura: 18, mecr: "C1", etapes: ["ESO", "Batxillerat"], curs: "4t d'ESO – 1r de batxillerat",
  generes: ["Llegenda", "Fantasia"], recull: "pages-jorda",
  alumne: "Una espasa clavada en una pedra que només el futur rei pot treure. El mag Merlí, la Dama del Llac, cavallers que lluiten per honor i per amor. Aquí hi ha l'origen de moltes de les històries de fantasia que t'agraden, explicat com una gran llegenda.",
  mestre: "Adaptació de les llegendes artúriques amb un estil volgudament arcaic, que és la principal dificultat. Permet treballar la matèria de Bretanya, els valors cavallerescos i la influència en la fantasia moderna. Convé llegir-lo per episodis i fer servir mapes de personatges."
},
{
  id: "viatge-centre-terra", lletra: ["Lletra d'impremta"], tipus: ["Novel·la"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788424/978842464421.gif", valors: ["Curiositat", "Perseverança", "Coneixement"], titol: "Viatge al centre de la terra", autor: "Jules Verne", any: 1864,
  original: {"titol": "Voyage au centre de la Terre", "llengua": "francès"},
  traduccio: {"titol": "Viatge al centre de la terra", "editorial": "La Galera", "any": 2012, "traductor": "Jordi Vidal", "des": "francès"}, notaTraduccio: "Les edicions més recents de La Galera, Bromera i Animallibres consten com a traduïdes del castellà.",
  ordreLectura: 19, mecr: "C1", etapes: ["ESO", "Batxillerat"], curs: "3r d'ESO – 1r de batxillerat",
  generes: ["Ciència-ficció", "Aventures"], recull: "pages-jorda",
  alumne: "Un professor excèntric troba un missatge xifrat en un llibre antic: algú diu que ha arribat al centre de la Terra baixant per un volcà d'Islàndia. Amb el seu nebot i un guia silenciós, decideix seguir-li els passos. Sota terra els esperen mars, tempestes i criatures que s'havien d'haver extingit.",
  mestre: "Aventura científica amb molta informació de geologia i paleontologia del segle XIX, que pot fer-se feixuga però dona joc interdisciplinari (Biologia i Geologia). Permet contrastar la ciència de l'època amb la d'avui. El narrador, el nebot poruc, aporta humor."
},
{
  id: "jane-eyre", lletra: ["Lletra d'impremta"], tipus: ["Novel·la"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788475/978847588920.gif", valors: ["Dignitat", "Llibertat", "Amor", "Igualtat de gènere"], titol: "Jane Eyre", autor: "Charlotte Brontë", any: 1846,
  original: {"titol": "Jane Eyre", "llengua": "anglès"},
  traduccio: {"titol": "Jane Eyre", "editorial": "Proa", "any": 2022, "traductor": "M. Dolors Ventós", "des": "anglès"},
  ordreLectura: 20, mecr: "C1", etapes: ["ESO", "Batxillerat"], curs: "4t d'ESO – batxillerat",
  generes: ["Novel·la de formació", "Sentimental"], recull: "pages-jorda",
  alumne: "La Jane és òrfena, pobra i diu el que pensa en un món on les noies han de callar. Després d'una infància dura, entra d'institutriu a una casa misteriosa on de nit se senten rialles estranyes. Allà coneix el senyor Rochester. Una història d'amor, de secrets i de dignitat.",
  mestre: "Novel·la de formació narrada en primera persona per una protagonista que reivindica la seva independència. Barreja realisme i elements gòtics. És llarga i té passatges reflexius. Permet treballar la condició de la dona al segle XIX, la classe social i, en batxillerat, lectures crítiques com la de Jean Rhys."
},
{
  id: "insignia-roja", lletra: ["Lletra d'impremta"], tipus: ["Novel·la"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9791387/979138775739.gif", valors: ["Valentia", "Por", "Violència i guerra", "Créixer"], titol: "La insígnia roja del coratge", autor: "Stephen Crane", any: 1895,
  original: {"titol": "The Red Badge of Courage", "llengua": "anglès"},
  traduccio: {"titol": "La insígnia roja del coratge", "editorial": "Edicions de 1984", "any": 2005, "traductor": "Maria Iniesta", "des": "anglès"},
  ordreLectura: 21, mecr: "C1", etapes: ["ESO", "Batxillerat"], curs: "4t d'ESO – batxillerat",
  generes: ["Bèl·lica"], recull: "pages-jorda",
  alumne: "En Henry s'allista a l'exèrcit somiant en la glòria. Però quan comença la primera batalla de veritat, la por el domina i fuig. A partir d'aquí, tot el llibre és dins el seu cap: la vergonya, les excuses, el desig de tornar a ser valent. Saps què faries tu?",
  mestre: "Novel·la breu sobre la Guerra Civil nord-americana centrada en la psicologia del soldat, no en l'heroisme. L'estil impressionista i el monòleg interior en són la dificultat i l'interès. Bona per treballar el punt de vista, el tòpic del coratge i la literatura antibel·licista."
},
{
  id: "huckleberry-finn", serie: "Continuació de Les aventures de Tom Sawyer", lletra: ["Lletra d'impremta"], tipus: ["Novel·la", "Col·lecció de llibres"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788410/978841048856.gif", valors: ["Llibertat", "Amistat", "Justícia", "Racisme"], titol: "Les aventures d'en Huckleberry Finn", autor: "Mark Twain", any: 1882,
  original: {"titol": "Adventures of Huckleberry Finn", "llengua": "anglès"},
  traduccio: {"titol": "Les aventures d'en Huckleberry Finn", "editorial": "Proa", "any": 2025, "traductor": "Xavier Pàmies", "des": "anglès"},
  ordreLectura: 22, mecr: "C1", etapes: ["ESO", "Batxillerat"], curs: "4t d'ESO – batxillerat",
  generes: ["Aventures", "Novel·la de formació"], recull: "pages-jorda",
  alumne: "En Huck s'escapa del seu pare violent i baixa pel riu Mississipí en un rai amb en Jim, un home esclavitzat que també fuig. Pel camí es troben estafadors, famílies enfrontades i perills de tota mena. I en Huck s'haurà de preguntar si fa bé ajudant el seu amic, encara que la llei digui que no.",
  mestre: "Continuació de Tom Sawyer però molt més ambiciosa: crítica a l'esclavitud i al racisme des de la veu d'un noi sense educació. La parla col·loquial i el llenguatge racista de l'època exigeixen preparació i diàleg a l'aula. Excel·lent per treballar el conflicte entre consciència moral i norma social."
},
{
  id: "dracula", lletra: ["Lletra d'impremta"], tipus: ["Novel·la"], valors: ["Valentia", "Coneixement", "Amistat", "El mal"], titol: "Dràcula", autor: "Bram Stoker", any: 1897,
  original: {"titol": "Dracula", "llengua": "anglès"},
  traduccio: null, notaTraduccio: "No he trobat cap edició catalana al catàleg de llibreries. Cal comprovar-ho a biblioteques.",
  ordreLectura: 23, mecr: "C1", etapes: ["ESO", "Batxillerat"], curs: "4t d'ESO – batxillerat",
  generes: ["Terror"], recull: "pages-jorda",
  alumne: "En Jonathan Harker viatja a Transsilvània per vendre una casa a Londres a un comte molt amable... que no menja, no surt de dia i no es reflecteix als miralls. La història s'explica a trossos, amb diaris, cartes i telegrames. Tu ets qui ha d'anar encaixant les peces. Llegeix-lo de nit, si t'atreveixes.",
  mestre: "Novel·la epistolar que fixa el mite del vampir. L'estructura en documents és la clau i la dificultat: cal fer un mapa de narradors i dates. Permet parlar de por a l'estranger, sexualitat reprimida i ciència enfront de superstició a l'època victoriana."
},
{
  id: "abadia-northanger", lletra: ["Lletra d'impremta"], tipus: ["Novel·la"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788418/978841890889.gif", valors: ["Amistat", "Sentit crític", "Amor"], titol: "L'abadia de Northanger", autor: "Jane Austen", any: 1818,
  original: {"titol": "Northanger Abbey", "llengua": "anglès"},
  traduccio: {"titol": "L'abadia de Northanger", "editorial": "Viena", "any": 2023, "traductor": "Jordi Arbonès", "des": "anglès"},
  ordreLectura: 24, mecr: "C2", etapes: ["Batxillerat"], curs: "Batxillerat",
  generes: ["Sentimental", "Humor"], recull: "pages-jorda",
  alumne: "La Catherine ha llegit tantes novel·les de terror que quan la conviden a una abadia antiga ja s'imagina passadissos secrets i crims amagats. La realitat és més prosaica, però no menys complicada: falses amistats, pretendents pesats i un noi que la fa riure. Una comèdia molt fina sobre llegir massa.",
  mestre: "Paròdia de la novel·la gòtica i comèdia de costums. La ironia del narrador és la principal dificultat i el gran interès. Permet treballar la metaliteratura (una lectora que confon ficció i realitat) i les relacions socials. Pagès Jordà hi veu conductes adolescents que encara reconeixem a les comèdies romàntiques.",
  pj: { text: "Admira la compassió i la capacitat d'anàlisi d'Austen i hi reconeix comportaments adolescents que encara es veuen a les comèdies sentimentals.", font: "Entrevista a Catalonia Today (2006)", url: "https://www.vicencpagesjorda.net/eng/English-interview_VPJ.pdf" }
},
{
  id: "tres-mosqueters", lletra: ["Lletra d'impremta"], tipus: ["Novel·la"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788475/978847588968.gif", valors: ["Amistat", "Lleialtat", "Honor", "Valentia"], titol: "Els tres mosqueters", autor: "Alexandre Dumas", any: 1844,
  original: {"titol": "Les Trois Mousquetaires", "llengua": "francès"},
  traduccio: {"titol": "Els tres mosqueters", "editorial": "Proa", "any": 2022, "traductor": "Anna Casassas", "des": "francès"},
  ordreLectura: 25, mecr: "C2", etapes: ["ESO", "Batxillerat"], curs: "4t d'ESO – batxillerat",
  generes: ["Aventures", "Històrica"], recull: "pages-jorda",
  alumne: "En D'Artagnan arriba a París amb un cavall ridícul i moltes ganes de ser mosqueter. El primer dia ja ha desafiat a duel tres mosqueters: Athos, Porthos i Aramis. Acabaran sent inseparables contra el cardenal Richelieu i la misteriosa Milady. Llarg, sí, però no s'atura mai.",
  mestre: "Gran novel·la de fulletó: capítols amb ganxo, personatges inoblidables i un rerefons històric (França de Lluís XIII) que convé situar. L'extensió és el principal obstacle; pot treballar-se en edició íntegra per a lectors forts. Temes: amistat, honor, lleialtat i la figura de la dona fatal.",
  pj: { text: "Diu que llegir-la als setze anys és una experiència que val la pena viure, i ho relaciona amb la intensitat amb què es llegeix de jove.", font: "Entrevista a Catalonia Today (2006)", url: "https://www.vicencpagesjorda.net/eng/English-interview_VPJ.pdf" }
},
{
  id: "primer-amor", lletra: ["Lletra d'impremta"], tipus: ["Novel·la"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788417/978841721473.gif", valors: ["Amor", "Créixer", "Família"], titol: "El primer amor", autor: "Ivan Turgenev", any: 1860,
  original: {"titol": "Первая любовь (Pérvaia lubov)", "llengua": "rus"},
  traduccio: {"titol": "El primer amor", "editorial": "Angle Editorial", "any": 2019, "traductor": "Miquel Cabal Guarro", "des": "rus"}, notaTraduccio: "També hi ha la traducció de Jaume Creus, «Primer amor» (Viena, 2025).",
  ordreLectura: 26, mecr: "C2", etapes: ["Batxillerat"], curs: "Batxillerat",
  generes: ["Sentimental", "Novel·la de formació"], recull: "pages-jorda",
  alumne: "En Vladímir té setze anys i passa l'estiu a la casa de camp de la família. Al costat s'hi instal·la la Zinaida, una noia més gran, enginyosa i cruel, envoltada d'admiradors. Ell s'enamora com mai. El que descobrirà sobre ella, i sobre el seu propi pare, el canviarà per sempre.",
  mestre: "Novel·la curta d'una gran subtilesa psicològica, narrada per un adult que recorda la seva adolescència. La dificultat no és la llargada sinó la ironia, el que no es diu i la distància entre narrador i personatge. Molt adequada per treballar memòria, desig i desencís en batxillerat."
},
{
  id: "robinson-crusoe", lletra: ["Lletra d'impremta"], tipus: ["Novel·la"], valors: ["Supervivència", "Perseverança", "Solitud", "Colonialisme"], titol: "Robinson Crusoe", autor: "Daniel Defoe", any: 1719,
  original: {"titol": "Robinson Crusoe", "llengua": "anglès"},
  traduccio: null, notaTraduccio: "No he trobat cap edició catalana al catàleg de llibreries. Cal comprovar-ho a biblioteques.",
  ordreLectura: 27, mecr: "C2", etapes: ["Batxillerat"], curs: "Batxillerat",
  generes: ["Aventures"], recull: "pages-jorda",
  alumne: "Un naufragi deixa en Robinson tot sol en una illa deserta. Haurà de construir-se una casa, caçar, cultivar, fer-se roba i no tornar boig. Durant anys no veurà ningú, fins que un dia troba una petjada humana a la sorra. Com sobreviuries tu?",
  mestre: "Una de les primeres novel·les modernes. El text íntegre és llarg, detallista i amb reflexions religioses i econòmiques que el fan exigent: per això Pagès Jordà el situa al final de l'itinerari. Permet debatre sobre colonialisme (la relació amb Divendres), individualisme i treball.",
  pj: { text: "La considera una de les primeres novel·les modernes i la situa a l'inici del període que abasta el seu cànon.", font: "Entrevista a Catalonia Today (2006)", url: "https://www.vicencpagesjorda.net/eng/English-interview_VPJ.pdf" }
},
{
  id: "moby-dick", lletra: ["Lletra d'impremta"], tipus: ["Novel·la"], valors: ["Obsessió", "El mal", "Respecte per la natura", "Coneixement"], titol: "Moby Dick", autor: "Herman Melville", any: 1851,
  original: {"titol": "Moby-Dick; or, The Whale", "llengua": "anglès"},
  traduccio: null, notaTraduccio: "No he trobat cap edició catalana al catàleg de llibreries. Cal comprovar-ho a biblioteques.",
  ordreLectura: 28, mecr: "C2", etapes: ["Batxillerat"], curs: "Batxillerat",
  generes: ["Aventures"], recull: "pages-jorda",
  alumne: "«Digueu-me Ismael.» Un mariner s'embarca en un balener i descobreix que el capità Ahab només té un objectiu: matar la balena blanca que li va arrencar la cama. La persecució pels oceans es converteix en una obsessió que arrossega tothom. Un dels grans reptes de la literatura. T'hi atreveixes?",
  mestre: "El llibre més exigent del recull: alterna narració, capítols enciclopèdics sobre balenes, escenes teatrals i reflexió filosòfica. Pot treballar-se en lectura guiada o per fragments seleccionats. Temes: obsessió, el mal, la natura i el límit del coneixement. Ideal per a lectors avançats de batxillerat."
},
/* ---------- Primària (3r–6è): selecció de lectors.einesobertes.cat ---------- */
{
  id: "pippi", serie: "Primer dels llibres de la Pippi", lletra: ["Lletra d'impremta"], tipus: ["Llibre il·lustrat", "Col·lecció de llibres"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788417/978841774214.gif", valors: ["Llibertat", "Imaginació", "Amistat", "Valentia"], titol: "Pippi Calcesllargues", autor: "Astrid Lindgren", any: 1945,
  original: {"titol": "Pippi Långstrump", "llengua": "suec"},
  traduccio: {"titol": "Pippi Calcesllargues", "editorial": "Kókinos", "any": 2020, "traductor": "Antoni García Llorca", "des": "suec"},
  ordreLectura: 1, mecr: "A1", etapes: ["Primària"], curs: "3r – 4t de primària",
  generes: ["Humor", "Aventures"], recull: "lectors",
  alumne: "La Pippi té nou anys, és la nena més forta del món i viu sola en una casa amb un cavall i un mico. No va a l'escola, no fa cas de les normes i sempre té una idea boja. Els seus veïns, en Tommy i l'Annika, no s'avorriran mai més.",
  mestre: "Capítols curts i autònoms, ideals per a lectura en veu alta o per a primers lectors autònoms. La Pippi qüestiona amb humor l'autoritat adulta i les convencions, cosa que dona peu a debatre normes, llibertat i responsabilitat. Bona per treballar la caracterització d'un personatge excèntric."
},
{
  id: "petit-nicolau", serie: "Primer d'una sèrie de reculls d'en Nicolau", lletra: ["Lletra d'impremta"], tipus: ["Llibre il·lustrat", "Recull de contes", "Col·lecció de llibres"], valors: ["Amistat", "Família", "Imaginació"], titol: "El petit Nicolau", autor: "René Goscinny i Jean-Jacques Sempé", any: 1959,
  original: {"titol": "Le Petit Nicolas", "llengua": "francès"},
  traduccio: null, notaTraduccio: "No he trobat cap edició catalana al catàleg de llibreries. Cal comprovar-ho a biblioteques.",
  ordreLectura: 2, mecr: "A1", etapes: ["Primària"], curs: "3r – 4t de primària",
  generes: ["Humor", "Contes"], recull: "lectors",
  alumne: "En Nicolau explica la seva vida a l'escola i a casa amb els seus amics: l'Alceu, que sempre menja; l'Eudes, que és molt fort; l'Agnan, el preferit de la mestra... Cada història és un embolic més gran que l'anterior. I els dibuixos de Sempé fan encara més riure.",
  mestre: "Relats breus narrats per un nen amb una veu ingènua que deixa veure més del que diu: un bon exemple d'ironia accessible. Les il·lustracions donen suport a la comprensió. Permet treballar la narració en primera persona, l'humor i l'escriptura de relats propis sobre la vida a l'escola."
},
{
  id: "manolito", serie: "Primer d'una sèrie de llibres d'en Manolito", lletra: ["Lletra d'impremta"], tipus: ["Llibre il·lustrat", "Col·lecció de llibres"], valors: ["Família", "Amistat", "Pertinença"], titol: "Manolito Gafotas", autor: "Elvira Lindo", any: 1994,
  original: {"titol": "Manolito Gafotas", "llengua": "castellà"},
  traduccio: null, notaTraduccio: "No he trobat cap traducció catalana al catàleg de llibreries; l'obra és en castellà.",
  ordreLectura: 3, mecr: "A1", etapes: ["Primària"], curs: "3r – 4t de primària",
  generes: ["Humor"], recull: "lectors",
  alumne: "En Manolito viu a Carabanchel, a Madrid, porta ulleres, té un germà petit que ell anomena «l'Imbècil» i un avi que és el seu millor amic. Ell mateix t'explica les seves aventures de barri, amb una manera de parlar que et farà riure a cada pàgina.",
  mestre: "Novel·la humorística amb una veu narrativa molt marcada i propera a l'oral. Mostra una família de barri treballadora amb tendresa. Permet treballar el registre col·loquial, l'humor i la caracterització. La traducció catalana manté el to; convé comentar les referències locals."
},
{
  id: "rondalles-mallorquines", lletra: ["Lletra d'impremta"], tipus: ["Còmic"], valors: ["Enginy", "Justícia", "Bondat"], titol: "Rondalles mallorquines", autor: "Antoni M. Alcover", any: 1896,
  ordreLectura: 4, mecr: "A1", etapes: ["Primària"], curs: "3r – 5è de primària",
  generes: ["Contes", "Fantasia"], recull: "lectors",
  alumne: "Gegants, princeses, dimonis, pastors espavilats i animals que parlen. Són contes que la gent de Mallorca s'explicava al voltant del foc fa molts anys, i encara funcionen: n'hi ha de por, de riure i de màgia. Pots llegir-ne un cada dia.",
  mestre: "Recull de la tradició oral catalana; convé triar una edició adaptada per a infants, perquè l'original té molts dialectalismes. Ideal per a lectura en veu alta, per treballar l'estructura del conte popular (fórmules, repeticions, proves) i per connectar amb la cultura pròpia i la variació dialectal."
},
{
  id: "massagran", serie: "Llibres d'en Massagran", lletra: ["Lletra d'impremta"], tipus: ["Llibre il·lustrat", "Col·lecció de llibres"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788411/978841158044.gif", valors: ["Valentia", "Enginy", "Amistat"], titol: "Les aventures d'en Massagran", autor: "Josep M. Folch i Torres", any: 1910,
  ordreLectura: 5, mecr: "A2", etapes: ["Primària"], curs: "3r – 5è de primària",
  generes: ["Aventures", "Humor"], recull: "lectors",
  alumne: "En Massagran és un noi de Barcelona que, sense voler-ho, acaba enmig de l'oceà i després en una illa plena de perills. Amb molta sort i una mica d'enginy, se'n surt de tot i fins i tot es converteix en rei! Un clàssic d'aventures catalanes que també existeix en còmic.",
  mestre: "Clàssic de la literatura infantil catalana, reivindicat també per l'adaptació en còmic de Josep Maria Madorell. Narració àgil i humorística. Cal llegir-lo amb mirada crítica: la representació d'altres pobles reflecteix els prejudicis de l'època. Bon punt de partida per comparar novel·la i còmic."
},
{
  id: "pinotxo", lletra: ["Lletra d'impremta"], tipus: ["Llibre il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788484/978848464927.gif", valors: ["Créixer", "Família", "Bondat"], titol: "Les aventures del Pinotxo", autor: "Carlo Collodi", any: 1883,
  original: {"titol": "Le avventure di Pinocchio", "llengua": "italià"},
  traduccio: {"titol": "Les aventures del Pinotxo", "editorial": "Kalandraka", "any": 2015, "traductor": "Carlos Mayor", "des": "italià"},
  ordreLectura: 6, mecr: "A2", etapes: ["Primària"], curs: "3r – 5è de primària",
  generes: ["Fantasia", "Aventures"], recull: "lectors",
  alumne: "En Geppetto talla un titella de fusta i, abans d'acabar-lo, el titella ja parla, riu i s'escapa. En Pinotxo es fica en tots els embolics possibles: lladres, una balena gegant i un país on els nens es tornen ases. I quan diu mentides, ja saps què li passa al nas.",
  mestre: "L'original és més fosc i més ric que les adaptacions animades. Estructura episòdica, fàcil de llegir per capítols. Permet treballar les conseqüències de les decisions, la mentida i el pas a la maduresa sense moralitzar. Bona per comparar el text amb les versions cinematogràfiques."
},
{
  id: "charlie", serie: "Té continuació", lletra: ["Lletra d'impremta"], tipus: ["Llibre il·lustrat", "Col·lecció de llibres"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788410/978841048977.gif", valors: ["Bondat", "Família", "Ambició"], titol: "Charlie i la fàbrica de xocolata", autor: "Roald Dahl", any: 1964,
  original: {"titol": "Charlie and the Chocolate Factory", "llengua": "anglès"},
  traduccio: {"titol": "Charlie i la fàbrica de xocolata", "editorial": "Alfaguara", "any": 2025, "traductor": "Núria Roig", "des": "anglès"},
  ordreLectura: 7, mecr: "A2", etapes: ["Primària"], curs: "4t – 5è de primària",
  generes: ["Fantasia", "Humor"], recull: "lectors",
  alumne: "En Willy Wonka amaga cinc bitllets daurats dins les seves xocolatines. Qui en trobi un podrà visitar la fàbrica més misteriosa del món. En Charlie és molt pobre i només menja una xocolatina l'any... Dins la fàbrica hi ha rius de xocolata, ascensors de vidre i nens molt mal educats.",
  mestre: "Humor exagerat i estructura clara (cada nen rep el seu càstig), molt adequada per a lectors que guanyen autonomia. Dona joc per parlar de consumisme, televisió, educació i humilitat. Els poemes dels Oompa-Loompa permeten treballar la rima i la sàtira."
},
{
  id: "gran-gegant-bonas", lletra: ["Lletra d'impremta"], tipus: ["Llibre il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788419/978841950794.gif", valors: ["Amistat", "Valentia", "Imaginació"], titol: "El Gran Amic Gegant", autor: "Roald Dahl", any: 1982,
  original: {"titol": "The BFG", "llengua": "anglès"},
  traduccio: {"titol": "El Gran Amic Gegant", "editorial": "Alfaguara", "any": 2023, "traductor": "Carles Urritz, Carme Geronés i Joan Mateu Besançon", "des": "anglès"},
  ordreLectura: 8, mecr: "A2", etapes: ["Primària"], curs: "4t – 5è de primària",
  generes: ["Fantasia", "Humor"], recull: "lectors",
  alumne: "Una nit, la Sofia veu per la finestra de l'orfenat un gegant que bufa somnis dins les cases. El gegant se l'emporta al País dels Gegants, on viuen altres gegants que mengen persones. Per sort, el seu és bo, encara que parla d'una manera molt estranya.",
  mestre: "La llengua inventada del gegant és el gran repte i el gran joc: convé treballar-la a partir de la traducció catalana, que hi recrea jocs de paraules. Permet parlar d'amistat, de diferència i de valentia. Bona per a activitats de creació lèxica."
},
{
  id: "bruixes", lletra: ["Lletra d'impremta"], tipus: ["Llibre il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788410/978841019074.gif", valors: ["Valentia", "Família", "Enginy"], titol: "Les bruixes", autor: "Roald Dahl", any: 1983,
  original: {"titol": "The Witches", "llengua": "anglès"},
  traduccio: {"titol": "Les bruixes", "editorial": "Alfaguara", "any": 2025, "traductor": "Manuel Florensa", "des": "anglès"},
  ordreLectura: 9, mecr: "A2", etapes: ["Primària"], curs: "4t – 6è de primària",
  generes: ["Fantasia", "Humor", "Terror"], recull: "lectors",
  alumne: "Les bruixes de debò no porten barret punxegut: semblen senyores normals, però odien els nens i volen fer-los desaparèixer tots. Un noi i la seva àvia descobreixen un congrés secret de bruixes en un hotel. I allà passa una cosa terrible. Divertit i una mica esgarrifós.",
  mestre: "Combina humor negre i una mica de por, ideal per enganxar lectors reticents. La relació entre el nen i l'àvia és el centre emocional. El final sorprèn i convida a debatre. Permet treballar la descripció i el narrador en primera persona."
},
{
  id: "matilda", lletra: ["Lletra d'impremta"], tipus: ["Llibre il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788410/978841048974.gif", valors: ["Coneixement", "Justícia", "Valentia", "Sentit crític"], titol: "Matilda", autor: "Roald Dahl", any: 1988,
  original: {"titol": "Matilda", "llengua": "anglès"},
  traduccio: {"titol": "Matilda", "editorial": "Alfaguara", "any": 2025, "traductor": "Ramon Barnils", "des": "anglès"},
  ordreLectura: 10, mecr: "A2", etapes: ["Primària"], curs: "4t – 6è de primària",
  generes: ["Humor", "Fantasia"], recull: "lectors",
  alumne: "La Matilda té cinc anys i ja ha llegit tots els llibres de la biblioteca. Els seus pares, en canvi, només miren la televisió i no li fan cas. A l'escola hi ha una directora terrible, la senyora Trunchbull. Però la Matilda té un poder que ningú no s'espera.",
  mestre: "Un elogi de la lectura i de la intel·ligència davant d'adults injustos. Molt adequat per parlar d'hàbit lector i d'autoritat. Les escenes exagerades demanen distingir humor i realitat. Permet fer itineraris a partir dels llibres que llegeix la Matilda."
},
{
  id: "emili-detectius", serie: "Té continuació: Emili i els tres bessons", lletra: ["Lletra d'impremta"], tipus: ["Llibre il·lustrat", "Col·lecció de llibres"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788496/978849672681.gif", valors: ["Amistat", "Justícia", "Enginy"], titol: "Emili i els detectius", autor: "Erich Kästner", any: 1929,
  original: {"titol": "Emil und die Detektive", "llengua": "alemany"},
  traduccio: {"titol": "Emili i els detectius", "editorial": "Animallibres", "any": 2010, "traductor": "Ramon Monton", "des": "alemany"},
  ordreLectura: 11, mecr: "A2", etapes: ["Primària"], curs: "4t – 6è de primària",
  generes: ["Detectivesca", "Aventures"], recull: "lectors",
  alumne: "L'Emili viatja sol en tren a Berlín amb uns diners per a la seva àvia. S'adorm i, quan es desperta, els diners han desaparegut, igual que el senyor del barret. A la gran ciutat no coneix ningú, però una colla de nens l'ajudarà a perseguir el lladre.",
  mestre: "Novel·la detectivesca protagonitzada per infants que s'organitzen sense adults. Ritme àgil i ambient urbà dels anys vint. Permet treballar cooperació, honestedat i la confiança dels adults en els infants. Bona introducció al gènere policíac."
},
{
  id: "heidi", lletra: ["Lletra d'impremta"], tipus: ["Novel·la"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788419/978841919059.gif", valors: ["Família", "Respecte per la natura", "Bondat", "Amistat"], titol: "Heidi", autor: "Johanna Spyri", any: 1880,
  original: {"titol": "Heidis Lehr- und Wanderjahre", "llengua": "alemany"},
  traduccio: {"titol": "Heidi", "editorial": "Adapta", "any": 2025, "traductor": "", "des": "castellà"}, notaTraduccio: "Només he trobat una adaptació traduïda del castellà, no una traducció de l'original alemany.",
  ordreLectura: 12, mecr: "A2", etapes: ["Primària"], curs: "4t – 6è de primària",
  generes: ["Novel·la de formació", "Natura i animals"], recull: "lectors",
  alumne: "La Heidi és òrfena i va a viure amb el seu avi a una cabana dels Alps suïssos. Allà corre per les muntanyes amb el pastor Pere i les cabres. Però un dia se l'emporten a una ciutat gran, on coneix la Clara, una nena que no pot caminar.",
  mestre: "Contrast entre camp i ciutat, natura i convencions socials. Protagonista generosa que transforma els que l'envolten. Algunes descripcions i passatges religiosos poden alentir la lectura en edició íntegra; hi ha bones adaptacions. Permet treballar l'enyorança, l'amistat i la diversitat funcional."
},
{
  id: "rovello", lletra: ["Lletra d'impremta"], tipus: ["Novel·la"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788424/978842467651.gif", valors: ["Lleialtat", "Llibertat", "Supervivència"], titol: "Rovelló", autor: "Josep Vallverdú", any: 1969,
  ordreLectura: 13, mecr: "A2", etapes: ["Primària"], curs: "4t – 6è de primària",
  generes: ["Natura i animals", "Aventures"], recull: "lectors",
  alumne: "En Rovelló és un gos que viu feliç en una masia amb el seu amo, en Quim. Un dia es perd i ha d'aprendre a sobreviure sol, entre pobles, boscos i persones de tota mena. Sempre amb una idea al cap: tornar a casa.",
  mestre: "Clàssic de la literatura infantil catalana, ambientat a la Catalunya rural. Narrat des de la perspectiva de l'animal, permet treballar el punt de vista, l'empatia i el món rural de la postguerra. Bona per relacionar amb altres relats de gossos, com La crida del bosc."
},
{
  id: "zoo-pitus", lletra: ["Lletra d'impremta"], tipus: ["Novel·la"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788424/978842467572.gif", valors: ["Amistat", "Cura", "Enginy", "Compassió"], titol: "El zoo d'en Pitus", autor: "Sebastià Sorribas", any: 1966,
  ordreLectura: 14, mecr: "A2", etapes: ["Primària"], curs: "4t – 6è de primària",
  generes: ["Aventures", "Humor"], recull: "lectors",
  alumne: "En Pitus està malalt i necessita anar a operar-se a Suècia. Els seus amics del barri volen ajudar-lo i tenen una idea genial: muntar un zoo amb tots els animals que puguin trobar i cobrar l'entrada. Gats, gallines, un ruc... i molts problemes.",
  mestre: "Un dels llibres més llegits de la literatura infantil catalana. Exemple clar de cooperació entre infants per un objectiu comú. Permet treballar la solidaritat, l'organització en grup i la Barcelona dels anys seixanta. Pot inspirar projectes de servei comunitari a l'aula."
},
{
  id: "petit-princep", lletra: ["Lletra d'impremta"], tipus: ["Llibre il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788416/978841631011.gif", valors: ["Amistat", "Cura", "Sentit crític"], titol: "El Petit Príncep", autor: "Antoine de Saint-Exupéry", any: 1943,
  original: {"titol": "Le Petit Prince", "llengua": "francès"},
  traduccio: {"titol": "El Petit Príncep", "editorial": "Salamandra", "any": 2015, "traductor": "Anna Casassas i Enric Casassas", "des": "francès"},
  ordreLectura: 15, mecr: "B1", etapes: ["Primària", "ESO"], curs: "5è de primària – 2n d'ESO",
  generes: ["Fantasia"], recull: "lectors",
  alumne: "Un aviador s'estavella al desert del Sàhara i hi troba un nen ros que li demana que li dibuixi un xai. És el Petit Príncep, que ve d'un planeta minúscul on ha deixat una rosa. Els dos es fan amics i el príncep li explica el seu viatge per altres planetes.",
  mestre: "Text breu però amb molts nivells de lectura: la crítica al món adult, l'amistat i la pèrdua. A primària funciona com a faula; a l'ESO es poden aprofundir els símbols. Convé llegir-lo en veu alta i parar-se en les frases clau per debatre."
},
{
  id: "narnia", serie: "Les cròniques de Nàrnia: primer llibre publicat de 7", lletra: ["Lletra d'impremta"], tipus: ["Novel·la", "Col·lecció de llibres"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788491/978849137052.gif", valors: ["Valentia", "Lleialtat", "Família"], titol: "El lleó, la bruixa i l'armari", autor: "C. S. Lewis", any: 1950,
  original: {"titol": "The Lion, the Witch and the Wardrobe", "llengua": "anglès"},
  traduccio: {"titol": "El lleó, la bruixa i l'armari", "editorial": "Estrella Polar", "any": 2016, "traductor": "Jordi Arbonès", "des": "anglès"},
  ordreLectura: 16, mecr: "B1", etapes: ["Primària"], curs: "5è – 6è de primària",
  generes: ["Fantasia", "Aventures"], recull: "lectors",
  alumne: "Quatre germans es refugien de la guerra en una casa de camp. La petita, la Lucy, s'amaga dins un armari i surt en un bosc nevat: és Nàrnia, un país on sempre és hivern i mai Nadal per culpa de la Bruixa Blanca. Però el lleó Aslan ha tornat.",
  mestre: "Porta d'entrada a la fantasia èpica amb una estructura clara de bé i mal. Permet parlar de traïció, perdó i valentia, i de la relació entre germans. Convé saber que té una lectura al·legòrica cristiana, que es pot comentar o no segons el grup."
},
{
  id: "germans-cor-lleo", lletra: ["Lletra d'impremta"], tipus: ["Novel·la"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788417/978841774261.gif", valors: ["Valentia", "Família", "Por"], titol: "Els germans Cor de Lleó", autor: "Astrid Lindgren", any: 1973,
  original: {"titol": "Bröderna Lejonhjärta", "llengua": "suec"},
  traduccio: {"titol": "Els germans Cor de Lleó", "editorial": "Kókinos", "any": 2021, "traductor": "Joles Sennell", "des": "suec"},
  ordreLectura: 17, mecr: "B1", etapes: ["Primària"], curs: "5è – 6è de primària",
  generes: ["Fantasia", "Aventures"], recull: "lectors",
  alumne: "En Jonatan és valent i fort; el seu germà petit, en Karl, està malalt i té por de tot. Junts arriben a Nangijala, una terra de contes i de cavallers. Però allà un tirà i el seu drac terrorífic tenen sotmesa la vall. En Karl haurà de descobrir que ell també pot ser valent.",
  mestre: "Novel·la que tracta la mort i la por amb una delicadesa excepcional; convé llegir-la sabent-ho i acompanyar el grup. Permet parlar de valentia, de vincle entre germans i de resistència davant l'opressió. Narrador infantil proper i emotiu."
},
{
  id: "momo", lletra: ["Lletra d'impremta"], tipus: ["Novel·la"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788490/978849026090.gif", valors: ["Amistat", "Sentit crític", "Imaginació"], titol: "Momo", autor: "Michael Ende", any: 1973,
  original: {"titol": "Momo", "llengua": "alemany"},
  traduccio: {"titol": "Momo", "editorial": "Bromera", "any": 2013, "traductor": "Josep Franco i Pilar Estelrich", "des": "alemany"},
  ordreLectura: 18, mecr: "B1", etapes: ["Primària", "ESO"], curs: "6è de primària – 2n d'ESO",
  generes: ["Fantasia"], recull: "lectors",
  alumne: "La Momo viu sola a les ruïnes d'un amfiteatre i té un do especial: sap escoltar com ningú. Però a la ciutat arriben uns homes grisos que convencen tothom d'estalviar temps. La gent cada cop té menys temps i està més trista. La Momo és l'única que s'hi pot enfrontar.",
  mestre: "Faula sobre el temps, la pressa i el consumisme, molt vigent avui. Permet debatre sobre l'ús del temps lliure i les pantalles. Ritme més pausat que altres lectures d'aquesta edat; convé acompanyar-lo amb preguntes per capítols."
},
{
  id: "harry-potter-1", serie: "Harry Potter: primer de 7 llibres", lletra: ["Lletra d'impremta"], tipus: ["Novel·la", "Col·lecció de llibres"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788417/978841742073.gif", valors: ["Amistat", "Valentia", "Pertinença"], titol: "Harry Potter i la pedra filosofal", autor: "J. K. Rowling", any: 1997,
  original: {"titol": "Harry Potter and the Philosopher's Stone", "llengua": "anglès"},
  traduccio: {"titol": "Harry Potter i la pedra filosofal", "editorial": "labutxaca", "any": 2019, "traductor": "Laura Escorihuela", "des": "anglès"},
  ordreLectura: 19, mecr: "B1", etapes: ["Primària", "ESO"], curs: "5è de primària – 1r d'ESO",
  generes: ["Fantasia", "Aventures"], recull: "lectors",
  alumne: "En Harry viu amb uns tiets que el tracten fatal, sota l'escala. El dia que fa onze anys descobreix que és bruixot i que l'esperen a l'Escola Hogwarts de Màgia i Bruixeria. Allà farà amics, aprendrà encanteris i descobrirà qui va matar els seus pares.",
  mestre: "Molt útil per consolidar l'hàbit lector: trama enganxadora i un univers que convida a continuar la saga. Té una estructura de clàssic juvenil (orfe, escola, prova) que es pot connectar amb títols del recull de Pagès Jordà com Tom Sawyer o Peter Pan."
},
{
  id: "wonder", lletra: ["Lletra d'impremta"], tipus: ["Novel·la"], valors: ["Amistat", "Identitat", "Compassió", "Dignitat"], titol: "Wonder", autor: "R. J. Palacio", any: 2012,
  original: {"titol": "Wonder", "llengua": "anglès"},
  traduccio: null, notaTraduccio: "No he trobat cap edició catalana al catàleg de llibreries. Cal comprovar-ho a biblioteques.",
  ordreLectura: 20, mecr: "B1", etapes: ["Primària", "ESO"], curs: "5è de primària – 1r d'ESO",
  generes: ["Novel·la de formació"], recull: "lectors",
  alumne: "L'August té deu anys i una cara diferent per una malaltia de naixement. Fins ara ha estudiat a casa, però aquest any començarà a anar a l'escola. Saps com és quan tothom et mira? La història l'expliquen ell i també els que l'envolten.",
  mestre: "Novel·la coral amb canvis de narrador, que permet treballar el punt de vista i l'empatia. Tema central: acceptació de la diferència i assetjament escolar. Molt adequada per a tutoria i per a 6è com a pont cap a l'ESO."
},
{
  id: "historia-interminable", lletra: ["Lletra d'impremta"], tipus: ["Novel·la"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788416/978841666138.gif", valors: ["Imaginació", "Identitat", "Valentia"], titol: "La història interminable", autor: "Michael Ende", any: 1979,
  original: {"titol": "Die unendliche Geschichte", "llengua": "alemany"},
  traduccio: {"titol": "La història interminable", "editorial": "Grup Promotor", "any": 2016, "traductor": "Francesca Martínez", "des": "alemany"}, notaTraduccio: "La mateixa traductora en va fer la versió d'Alfaguara (1989), directament de l'alemany.",
  ordreLectura: 21, mecr: "B1", etapes: ["Primària", "ESO"], curs: "6è de primària – 2n d'ESO",
  generes: ["Fantasia"], recull: "lectors",
  alumne: "En Bastian roba un llibre d'una llibreria i s'amaga a llegir-lo a les golfes de l'escola. El llibre parla de Fantàsia, un món que està desapareixent. A mesura que llegeix, en Bastian s'adona que la història també parla d'ell. Un llibre sobre el poder de llegir.",
  mestre: "Novel·la metaliterària: el lector entra dins del llibre. L'edició original alterna dues tintes per distingir els dos mons; convé fer-la servir si és possible. És llarga, sobretot la segona part, i pot llegir-se en dos temps. Ideal per parlar de lectura, imaginació i identitat."
},

{
  id: "serafina-aniversari", serie: "Llibres de la Serafina", tipus: ["Llibre il·lustrat", "Col·lecció de llibres"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788412/978841227045.gif", valors: ["Amistat", "Pertinença"], titol: "Serafina. L'aniversari", autor: "Albertine", any: 2021,
  original: {"llengua": "francès"},
  traduccio: {"titol": "Serafina. L'aniversari", "editorial": "Libros del Zorro Rojo", "any": 2021},
  notaTraduccio: "Llibre sense text.",
  ordreLectura: 0, mecr: "A1", etapes: ["Primària"], curs: "1r – 2n de primària",
  generes: ["Vida quotidiana", "Sense paraules"],
  alumne: "Avui la Serafina fa anys! Els amics omplen la casa i cal preparar-ho tot: jocs, pastís, decoració i regals. Segueix la festa del matí al vespre i busca els mil detalls dels dibuixos.",
  mestre: "Llibre d'imatges sense text, de gran format, per observar i explicar en veu alta. Serveix per ordenar els moments d'un dia, ampliar el vocabulari de la festa i inventar què diu cada personatge."
},
{
  id: "borda-george", tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788412/978841220568.gif", valors: ["Identitat", "Enginy"], titol: "Borda, George!", autor: "Jules Feiffer", any: 1999,
  original: {"titol": "Bark, George", "llengua": "anglès"},
  traduccio: {"titol": "Borda, George!", "editorial": "entreDos", "any": 2021, "traductor": "Carlos Mayor"},
  ordreLectura: 0, mecr: "A1", etapes: ["Primària"], curs: "1r – 2n de primària",
  generes: ["Humor", "Natura i animals"],
  alumne: "La mare d'en George li demana que bordi, però ell miola, gruny i fa sorolls ben estranys. I això que és un gos! Què li deu passar?",
  mestre: "Text repetitiu amb un final sorprenent, ideal per llegir en veu alta i fer que el grup faci les veus. Permet treballar els sons dels animals i l'anticipació."
},
{
  id: "il-piccolo-indiano", tipus: ["Llibre il·lustrat"], valors: ["Imaginació", "Curiositat"], titol: "Il piccolo indiano", autor: "Mercè Galí", any: 2021,
  original: {},
  edicio: {"titol": "Il piccolo indiano", "editorial": "Kite Edizioni", "any": 2021, "detalls": "Llibre sense text"},
  ordreLectura: 0, mecr: "A1", etapes: ["Primària"], curs: "1r – 2n de primària",
  generes: ["Sense paraules"],
  alumne: "Un nen, uns quants pals i una pedra. Què en pot sortir? En aquest llibre no hi ha cap paraula, així que la història l'has d'explicar tu.",
  mestre: "Àlbum sense paraules sobre la imaginació. Com que no té text, funciona en qualsevol llengua. Convé comentar la imatge estereotipada dels pobles indígenes que pot suggerir el títol."
},
{
  id: "coses-que-semblen-coses", tipus: ["Llibre il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788491/978849101640.gif", valors: ["Imaginació", "Curiositat"], titol: "Coses que semblen coses", autor: "Mar Benegas i Alberto Albarrán", any: 2021,
  original: {"llengua": "castellà"},
  traduccio: {"titol": "Coses que semblen coses", "editorial": "Combel", "any": 2021, "traductor": "Aurora Ballester Gassó"},
  ordreLectura: 0, mecr: "A1", etapes: ["Primària"], curs: "1r – 2n de primària",
  generes: ["Llibre joc"],
  alumne: "És un sol o és un gelat? En aquest llibre res no és el que sembla. Mira la forma, digues què creus que és i gira la pàgina per comprovar-ho.",
  mestre: "Joc d'endevinalles visuals que estimula les hipòtesis i el llenguatge oral. Es pot continuar a classe creant formes ambigües amb paper retallat."
},
{
  id: "casa", tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788410/978841001658.gif", valors: ["Respecte per la natura", "Pertinença"], titol: "A casa!", autor: "Estrella Ortiz i Verónica Fabregat", any: 2026,
  original: {"llengua": "castellà"},
  traduccio: {"titol": "A casa!", "editorial": "A buen paso", "any": 2026, "traductor": "Dani Espresate"},
  ordreLectura: 0, mecr: "A1", etapes: ["Primària"], curs: "1r – 2n de primària",
  generes: ["Poesia", "Natura i animals"],
  alumne: "L'aranya té una casa de tela i l'abella, de cera. I l'esquirol? I tu? Un recorregut per les cases de molts animals que també és un poema.",
  mestre: "Text rimat i breu sobre la necessitat de tenir una llar. Relaciona animals, materials i hàbitats, i convida a escriure versos amb la mateixa estructura."
},
{
  id: "amb-mans-pasta", lletra: ["Lletra d'impremta"], tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9791399/979139920535.gif", valors: ["Imaginació", "Curiositat"], titol: "Amb les mans a la pasta", autor: "Shinsuke Yoshitake", any: 2026,
  original: {"llengua": "japonès"},
  traduccio: {"titol": "Amb les mans a la pasta", "editorial": "Libros del Zorro Rojo", "any": 2026},
  ordreLectura: 0, mecr: "A1", etapes: ["Primària"], curs: "1r – 2n de primària",
  generes: ["Humor", "Llibre joc"],
  alumne: "Un nen té un tros de massa i moltes ganes de jugar. L'estira, la pessiga, la fa seure en una cadira i fins i tot hi balla. Què més s'hi pot fer?",
  mestre: "Situació mínima que explora un sol material fins a l'absurd. Combina molt bé amb un taller de pasta o fang i amb el vocabulari d'accions manuals."
},
{
  id: "ascensor", tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9791399/979139918949.gif", valors: ["Convivència", "Amistat"], titol: "L'ascensor", autor: "Maya Jönsson", any: 2026,
  original: {},
  traduccio: {"titol": "L'ascensor", "editorial": "Flama", "any": 2026},
  ordreLectura: 0, mecr: "A1", etapes: ["Primària"], curs: "1r – 2n de primària",
  generes: ["Humor", "Natura i animals"],
  alumne: "Per pujar a dalt de l'arbre, el més ràpid és l'ascensor. Però ja hi ha un ant amb corbata, un os amb un suc i molts altres animals. I si algú esternuda?",
  mestre: "Humor visual i acumulació de personatges. Permet treballar els nombres, l'espai i les normes de convivència en un lloc petit."
},
{
  id: "os-polar-neu", tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788412/978841285477.gif", valors: ["Curiositat", "Llibertat"], titol: "Un os polar a la neu", autor: "Mac Barnett i Shawn Harris", any: 2020,
  original: {"titol": "A Polar Bear in the Snow", "llengua": "anglès"},
  traduccio: {"titol": "Un os polar a la neu", "editorial": "Corimbo", "any": 2025},
  ordreLectura: 0, mecr: "A1", etapes: ["Primària"], curs: "1r – 2n de primària",
  generes: ["Natura i animals"],
  alumne: "Un os blanc es desperta enmig de la neu blanca i es posa a caminar. No té gana ni busca refugi. Doncs, on va?",
  mestre: "Text de preguntes i respostes que fa avançar la lectura per hipòtesis. Les il·lustracions de paper retallat conviden a experimentar amb el blanc sobre blanc."
},
{
  id: "mi-leon", tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788417/978841774212.gif", valors: ["Amistat", "Compassió"], titol: "Mi león", autor: "Mandana Sadat", any: 2021,
  original: {"titol": "Mon lion", "llengua": "francès"},
  edicio: {"titol": "Mi león", "editorial": "Kókinos", "any": 2021, "detalls": "Llibre sense text"},
  ordreLectura: 0, mecr: "A1", etapes: ["Primària"], curs: "1r – 2n de primària",
  generes: ["Sense paraules", "Natura i animals"],
  alumne: "Un lleó vol cruspir-se un nen, però el nen es posa a plorar i tot canvia. Una amistat inesperada que s'explica només amb dibuixos.",
  mestre: "Relat sense paraules amb un gir emocional molt clar. Demaneu als alumnes que hi posin veu o que n'escriguin el text pàgina a pàgina."
},
{
  id: "festa-dels-animals", lletra: ["Lletra d'impremta"], tipus: ["Llibre il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788410/978841038704.gif", valors: ["Curiositat", "Respecte a la diferència"], titol: "La festa dels animals", autor: "Marcos Farina", any: 2025,
  original: {"llengua": "anglès"},
  traduccio: {"titol": "La festa dels animals", "editorial": "Kalandraka", "any": 2025, "traductor": "Maria Lucchetti"},
  ordreLectura: 0, mecr: "A1", etapes: ["Primària"], curs: "1r – 2n de primària",
  generes: ["Natura i animals", "Llibre joc"],
  alumne: "Ràpids i lents, adormits i desperts, ordenats i esbojarrats. En aquesta festa hi ha animals de tota mena. A quin t'assembles?",
  mestre: "Llibre de cartró per treballar els contraris i els adjectius. També serveix per dir que en un mateix grup hi caben maneres de ser molt diferents."
},
{
  id: "juguem-neu", serie: "Els set amics", tipus: ["Conte il·lustrat", "Col·lecció de llibres"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788418/978841897261.gif", valors: ["Amistat", "Cura"], titol: "Juguem a la neu", autor: "Verónica Fabregat", any: 2024,
  original: {},
  edicio: {"titol": "Juguem a la neu", "editorial": "Akiara Books", "any": 2024, "detalls": "Llibre sense text"},
  ordreLectura: 0, mecr: "A1", etapes: ["Primària"], curs: "1r – 2n de primària",
  generes: ["Sense paraules", "Vida quotidiana"],
  alumne: "Set amics s'abriguen, agafen els trineus i surten a la neu. Fan ninots, rodolen i fins i tot es perden. Segueix-los amb els ulls, perquè no hi ha text.",
  mestre: "Llibre sense paraules amb set personatges que cal seguir alhora. Demana memòria visual i permet construir set relats diferents de la mateixa sortida."
},
{
  id: "som-hi-kika", tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788412/978841275369.gif", valors: ["Imaginació", "Amistat"], titol: "Som-hi, Kika!", autor: "Marie Mirgaine", any: 2024,
  original: {"titol": "Kiki en promenade", "llengua": "francès"},
  traduccio: {"titol": "Som-hi, Kika!", "editorial": "Ekaré", "any": 2024, "traductor": "Teresa Duran"},
  ordreLectura: 0, mecr: "A1", etapes: ["Primària"], curs: "1r – 2n de primària",
  generes: ["Humor", "Natura i animals"],
  alumne: "En Julià passeja la Kika, la seva gossa, i no s'adona que una àguila se l'emporta. Ara passeja una àguila! I després un tigre, un pop...",
  mestre: "El lector veu el que el personatge ignora. La repetició i les onomatopeies faciliten la lectura compartida i la participació dels primers lectors."
},
{
  id: "bon-amic", tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788418/978841828866.gif", valors: ["Amistat", "Imaginació"], titol: "Un bon amic", autor: "Anna Font", any: 2023,
  original: {},
  traduccio: {"titol": "Un bon amic", "editorial": "Bindi Books", "any": 2023},
  ordreLectura: 0, mecr: "A1", etapes: ["Primària"], curs: "1r – 2n de primària",
  generes: ["Llibre joc", "Vida quotidiana"],
  alumne: "Quan t'avorreixes, el millor és fer un bon amic. Encara que sigui inventat! El llibre porta peces de colors perquè creïs qui vulguis.",
  mestre: "Combina conte i material manipulable. Va bé per a un racó de joc i per parlar dels amics imaginaris i de l'avorriment com a origen d'idees."
},
{
  id: "bestiola-llibre", tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788419/978841982904.gif", valors: ["Cura", "Imaginació"], titol: "La bestiola del llibre", autor: "Marjolaine Leray", any: 2023,
  original: {"llengua": "francès"},
  traduccio: {"titol": "La bestiola del llibre", "editorial": "Tramuntana", "any": 2023, "traductor": "Andrea Puig Cardell"},
  ordreLectura: 0, mecr: "A1", etapes: ["Primària"], curs: "1r – 2n de primària",
  generes: ["Llibre joc", "Humor"],
  alumne: "Dins d'aquest llibre hi viu una bestiola que s'avorreix. Bufa, sacseja, gira'l i explica-li una història. Però renta't les mans abans d'entrar!",
  mestre: "Llibre interactiu que converteix el lector en personatge. Practica la comprensió d'instruccions breus i els verbs d'acció."
},
{
  id: "lloc-perfecte", lletra: ["Lletra d'impremta"], tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788412/978841278210.gif", valors: ["Respecte per la natura", "Pertinença"], titol: "Un lloc perfecte", autor: "Lucy Cousins", any: 2022,
  original: {"titol": "A Good Place", "llengua": "anglès"},
  traduccio: {"titol": "Un lloc perfecte", "editorial": "Libros del Zorro Rojo", "any": 2024, "traductor": "Andrea Bescós"},
  ordreLectura: 0, mecr: "A1", etapes: ["Primària"], curs: "1r – 2n de primària",
  generes: ["Natura i animals"],
  alumne: "Una abella, una libèl·lula, una marieta i un escarabat busquen casa. Troben brossa, verins i molts perills. On hi haurà un lloc bo per a tots quatre?",
  mestre: "Història clara sobre la degradació dels hàbitats i les necessitats de cada insecte. Es pot enllaçar amb un hort escolar o un hotel d'insectes."
},
{
  id: "elefanta", tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788484/978848470668.gif", valors: ["Convivència", "Imaginació"], titol: "L'elefanta", autor: "Kang Jeong-yeon i Lilia", any: 2024,
  original: {},
  traduccio: {"titol": "L'elefanta", "editorial": "Corimbo", "any": 2024},
  ordreLectura: 0, mecr: "A1", etapes: ["Primària"], curs: "1r – 2n de primària",
  generes: ["Humor", "Natura i animals"],
  alumne: "L'elefanta fa la migdiada i té una trompa llarguíssima. Els animals hi juguen sense saber què és. Fins que l'elefanta fa... atxim!",
  mestre: "Malentès visual que divertirà els més petits: el lector endevina abans que els personatges. Ideal per treballar punts de vista i parts del cos."
},
{
  id: "manteta", lletra: ["Lletra de pal"], tipus: ["Conte il·lustrat", "Col·lecció de llibres"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788426/978842614748.gif", valors: ["Amistat", "Imaginació"], titol: "Manteta", autor: "Ben Clanton", any: 2022,
  original: {"titol": "Blankie", "llengua": "anglès"},
  traduccio: {"titol": "Manteta", "editorial": "Joventut", "any": 2022, "traductor": "Amanda Berrocal Bradbury"},
  serie: "Llibres d'en Narval i la Medusa", ordreLectura: 0, mecr: "A1", etapes: ["Primària"], curs: "1r – 2n de primària",
  generes: ["Humor"],
  alumne: "Què es pot fer amb una manteta? Una capa, un amagatall, una disfressa... En Narval i la Medusa tenen moltes idees.",
  mestre: "Llibre de cartró amb rimes i situacions quotidianes. Es pot representar a classe amb una manta real i demanar nous usos."
},
{
  id: "toc-toc", tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788417/978841716565.gif", valors: ["Curiositat", "Convivència"], titol: "Toc-toc!", autor: "Kaori Takahashi", any: 2022,
  original: {"titol": "Knock! Knock!", "llengua": "anglès"},
  traduccio: {"titol": "Toc-toc!", "editorial": "MTM", "any": 2022, "traductor": "Alicia Izquierdo García"},
  ordreLectura: 0, mecr: "A1", etapes: ["Primària"], curs: "1r – 2n de primària",
  generes: ["Vida quotidiana", "Llibre joc"],
  alumne: "Una nena torna a casa i no troba el seu os. Truca porta per porta a tot l'edifici, i darrere de cada una hi ha una sorpresa.",
  mestre: "Estructura repetitiva que fa preveure què vindrà després. Permet parlar dels veïns i dibuixar un edifici col·lectiu amb una porta per alumne."
},
{
  id: "soc-anec", tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788418/978841868727.gif", valors: ["Identitat", "Alegria"], titol: "Soc un ànec", autor: "Fran Pintadera i Mercè Galí", any: 2022,
  original: {"llengua": "castellà"},
  traduccio: {"titol": "Soc un ànec", "editorial": "Triqueta Verde", "any": 2022, "traductor": "Josep María Teixell"},
  ordreLectura: 0, mecr: "A1", etapes: ["Primària"], curs: "1r – 2n de primària",
  generes: ["Humor", "Natura i animals"],
  alumne: "Els ànecs neden, volen i passegen. Ho fan perfecte? No. Però s'ho passen d'allò més bé sent ànecs.",
  mestre: "Humor suau sobre acceptar-se tal com un és. Per la brevetat del text, és bo per a primeres lectures en veu alta."
},
{
  id: "no-no-no", tipus: ["Conte il·lustrat", "Col·lecció de llibres"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788418/978841869608.gif", valors: ["Emocions", "Llibertat"], titol: "No, no i no", autor: "Suzanne Lang i Max Lang", any: 2022,
  original: {"titol": "Grumpy Monkey Says No!", "llengua": "anglès"},
  traduccio: {"titol": "No, no i no", "editorial": "Símbol", "any": 2022},
  serie: "Llibres d'en Jim, el ximpanzé malhumorat", ordreLectura: 0, mecr: "A1", etapes: ["Primària"], curs: "1r – 2n de primària",
  generes: ["Humor"],
  alumne: "En Jim, un ximpanzé malhumorat, avui diu que no a tot: a passejar, a jugar i fins i tot a un plàtan! Però sempre és bo dir que no?",
  mestre: "Llibre de cartró sobre la fase del «no». Dona peu a parlar del mal humor i de quan és adequat acceptar o rebutjar una proposta."
},
{
  id: "litus-bon-dia", lletra: ["Lletra d'impremta"], tipus: ["Conte il·lustrat", "Col·lecció de llibres"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788418/978841830460.gif", valors: ["Família", "Enginy"], titol: "En Litus. Bon dia!", autor: "Rotraut Susanne Berner", any: 2022,
  original: {"llengua": "alemany"},
  traduccio: {"titol": "En Litus. Bon dia!", "editorial": "Flamboyant", "any": 2022, "traductor": "Anna Soler Horta"},
  serie: "Llibres d'en Litus", ordreLectura: 0, mecr: "A1", etapes: ["Primària"], curs: "1r – 2n de primària",
  generes: ["Vida quotidiana"],
  alumne: "Cada matí la mare ha de buscar en Litus, que s'amaga per no llevar-se. L'os, el gos i el pingüí saben on és, però no ho volen dir.",
  mestre: "Escena domèstica amb joc d'amagar. El text senzill i la rutina coneguda ajuden els primers lectors a anticipar."
},
{
  id: "temps", tipus: ["Llibre de coneixements", "Llibre il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788418/978841876212.gif", valors: ["Curiositat", "Respecte per la natura"], titol: "El temps", autor: "Naturagency", any: 2022,
  original: {"llengua": "francès"},
  traduccio: {"titol": "El temps", "editorial": "Andana", "any": 2022, "traductor": "Llúcia Casanova Carbonell"},
  ordreLectura: 0, mecr: "A1", etapes: ["Primària"], curs: "1r – 2n de primària",
  generes: ["Coneixements", "Natura i animals"],
  alumne: "Sol, pluja, neu i núvols de moltes formes. Mira les fotografies i aprèn el nom de cada fenomen del temps.",
  mestre: "Llibre de fotografies en cartró per ampliar vocabulari meteorològic. Es pot fer servir al costat del calendari del temps de l'aula."
},
{
  id: "platja", lletra: ["Lletra d'impremta"], tipus: ["Llibre il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788418/978841883044.gif", valors: ["Curiositat", "Família"], titol: "La platja", autor: "Ximo Abadia", any: 2022,
  original: {},
  traduccio: {"titol": "La platja", "editorial": "Zahorí de Ideas", "any": 2022},
  ordreLectura: 0, mecr: "A1", etapes: ["Primària"], curs: "1r – 2n de primària",
  generes: ["Vida quotidiana"],
  alumne: "Enterrar l'avi a la sorra, fer castells, saltar a l'aigua o buscar tresors. A la platja hi ha feina per a tot el dia!",
  mestre: "Diccionari visual per a primeres lectures. Es presta a fer llistes, comparar experiències d'estiu i escriure frases amb «puc...»."
},
{
  id: "os-gran-os-petit", tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788410/978841040712.gif", valors: ["Família", "Respecte a la diferència"], titol: "L'os gran i l'os petit", autor: "Marine Schneider", any: 2025,
  original: {},
  traduccio: {"titol": "L'os gran i l'os petit", "editorial": "MTM", "any": 2025, "traductor": "Alicia Izquierdo García"},
  ordreLectura: 0, mecr: "A1", etapes: ["Primària"], curs: "1r – 2n de primària",
  generes: ["Vida quotidiana", "Natura i animals"],
  alumne: "L'os gran i l'os petit tenen botes, plat i llit. Tot és igual, només canvia la mida... O potser no?",
  mestre: "Llibre de cartró sobre comparacions i proporcions. L'última diferència convida a mirar bé la imatge."
},
{
  id: "frances-fa-ganyotes", tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788418/978841890091.gif", valors: ["Família", "Enginy"], titol: "La Frances fa ganyotes", autor: "William Cole i Tomi Ungerer", any: 1963,
  original: {"titol": "Frances Face-Maker", "llengua": "anglès"},
  traduccio: {"titol": "La Frances fa ganyotes", "editorial": "entreDos", "any": 2025, "traductor": "Marc Donat"},
  ordreLectura: 0, mecr: "A1", etapes: ["Primària"], curs: "1r – 2n de primària",
  generes: ["Humor", "Vida quotidiana"],
  alumne: "La Frances no vol anar a dormir i troba mil coses per fer. Però el seu pare té un pla ple de ganyotes. Prova de fer-les tu també!",
  mestre: "Clàssic interactiu que convida a imitar expressions. Es pot fer servir per reconèixer emocions a la cara i per tancar el dia."
},
{
  id: "dalt-tot", tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788410/978841038731.gif", valors: ["Família", "Emocions"], titol: "A dalt de tot!", autor: "Émile Jadoul", any: 2026,
  original: {"llengua": "francès"},
  traduccio: {"titol": "A dalt de tot!", "editorial": "Kalandraka", "any": 2026, "traductor": "Andrea Puig Cardell"},
  ordreLectura: 0, mecr: "A1", etapes: ["Primària"], curs: "1r – 2n de primària",
  generes: ["Vida quotidiana", "Natura i animals"],
  alumne: "Tap, tap, tap! El conill puja a dalt de tot. Després, el cocodril i l'elefant. On deu anar tothom a l'hora de dormir?",
  mestre: "Conte rítmic amb onomatopeies i estructura acumulativa. Molt adequat per dramatitzar i per reconèixer sons i mides."
},
{
  id: "anem-platja", serie: "Els set amics", tipus: ["Conte il·lustrat", "Col·lecció de llibres"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9791388/979138822301.gif", valors: ["Amistat", "Cura"], titol: "Anem a la platja", autor: "Verónica Fabregat", any: 2026,
  original: {},
  edicio: {"titol": "Anem a la platja", "editorial": "Akiara Books", "any": 2026, "detalls": "Llibre sense text"},
  ordreLectura: 0, mecr: "A1", etapes: ["Primària"], curs: "1r – 2n de primària",
  generes: ["Sense paraules", "Vida quotidiana"],
  alumne: "Set amics van a la platja amb bicicleta. Pel camí hi ha un pinar, aiguamolls i sorra. Compta'ls bé: segur que hi són tots?",
  mestre: "Sense paraules i amb moltes accions simultànies. La colla que cal comptar a cada pàgina dona un motiu per tornar enrere i observar."
},
{
  id: "hora-conte", lletra: ["Lletra d'impremta"], tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788426/978842614892.gif", valors: ["Amistat", "Convivència"], titol: "L'hora del conte", autor: "Susanne Strasser", any: 2024,
  original: {"llengua": "alemany"},
  traduccio: {"titol": "L'hora del conte", "editorial": "Joventut", "any": 2024, "traductor": "Clara Jubete"},
  ordreLectura: 0, mecr: "A1", etapes: ["Primària"], curs: "1r – 2n de primària",
  generes: ["Humor", "Vida quotidiana"],
  alumne: "És l'hora del conte i tothom vol escoltar. Però el peix vol seure al mig, el gat demana un coixí i la cigonya encara no ha arribat. Començaran algun dia?",
  mestre: "Conte de cartró acumulatiu i molt teatral. Reflecteix el que passa abans de llegir en grup i ajuda a parlar de com ens preparem per escoltar."
},
{
  id: "coses-que-si-coses", tipus: ["Llibre de coneixements", "Llibre il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788419/978841989326.gif", valors: ["Curiositat", "Raó i lògica"], titol: "Coses que sí, coses que no", autor: "Bernadette Gervais", any: 2024,
  original: {"llengua": "francès"},
  traduccio: {"titol": "Coses que sí, coses que no", "editorial": "Petaletras", "any": 2024},
  ordreLectura: 0, mecr: "A1", etapes: ["Primària"], curs: "1r – 2n de primària",
  generes: ["Llibre joc", "Coneixements"],
  alumne: "Què tenen en comú una crispeta i una granota? Aquest llibre ajunta coses que punxen, que sonen o que tenen forats. Troba-hi la relació!",
  mestre: "Inventari visual que ensenya a classificar segons criteris sorprenents. Ideal per fer noves agrupacions amb objectes de l'aula."
},
{
  id: "cinc-ratolins", lletra: ["Lletra d'impremta"], tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788418/978841855893.gif", valors: ["Valentia", "Amistat"], titol: "Cinc ratolins", autor: "Maria Girón", any: 2024,
  original: {},
  traduccio: {"titol": "Cinc ratolins", "editorial": "Kalandraka", "any": 2024},
  ordreLectura: 0, mecr: "A1", etapes: ["Primària"], curs: "1r – 2n de primària",
  generes: ["Contes", "Natura i animals"],
  alumne: "Cinc ratolins busquen alguna cosa per berenar. L'un darrere l'altre es queden pel camí, fins que només continua en Feliu. Què li passarà?",
  mestre: "Recupera el ritme i les estructures de la tradició oral: compte enrere, repetició i triomf del petit. Molt bo per explicar sense llibre."
},
{
  id: "espereu-me", lletra: ["Lletra de pal"], tipus: ["Conte il·lustrat", "Col·lecció de llibres"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788412/978841278212.gif", valors: ["Amistat", "Convivència"], titol: "Espereu-me!", autor: "Dorothée de Monfreid", any: 2024,
  original: {"llengua": "francès"},
  traduccio: {"titol": "Espereu-me!", "editorial": "Libros del Zorro Rojo", "any": 2024, "traductor": "Raquel Solà"},
  serie: "Els Gossets", ordreLectura: 0, mecr: "A1", etapes: ["Primària"], curs: "1r – 2n de primària",
  generes: ["Humor", "Natura i animals"],
  alumne: "La colla de gossets se'n va de vacances a la platja. Motxilles, sorra, banyadors... I l'Omar, com sempre, arriba tard. Espereu-me!",
  mestre: "Llibre curt de cartró amb una colla de personatges ben diferenciats. Va bé per treballar noms propis i la idea d'esperar els altres."
},
{
  id: "festa-aniversari", lletra: ["Lletra de pal"], tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788426/978842614878.gif", valors: ["Alegria", "Amistat"], titol: "La festa d'aniversari", autor: "Eva Montanari", any: 2024,
  original: {"llengua": "italià"},
  traduccio: {"titol": "La festa d'aniversari", "editorial": "Joventut", "any": 2024, "traductor": "Teresa Farran i Vert"},
  ordreLectura: 0, mecr: "A1", etapes: ["Primària"], curs: "1r – 2n de primària",
  generes: ["Vida quotidiana", "Natura i animals"],
  alumne: "El Petit Cocodril fa anys. Quins sorolls fa una festa? Globus, espelmes, regals... Llegeix-los tots en veu alta!",
  mestre: "Ple d'onomatopeies i escrit en majúscules, cosa que facilita la primera lectura autònoma. Es pot fer una festa sonora repartint els sons."
},
{
  id: "auxili-foc", tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788426/978842614820.gif", valors: ["Cura", "Enginy"], titol: "Auxili! Foc!", autor: "Michaël Escoffier i Matthieu Maudet", any: 2023,
  original: {"llengua": "francès"},
  traduccio: {"titol": "Auxili! Foc!", "editorial": "Joventut", "any": 2023, "traductor": "Teresa Farran i Vert"},
  ordreLectura: 0, mecr: "A1", etapes: ["Primària"], curs: "1r – 2n de primària",
  generes: ["Humor", "Aventures"],
  alumne: "Ni-no, ni-no! La casa del gos crema i els bombers hi van corrents. I encara hi ha un altre avís! Però el final no te l'esperes.",
  mestre: "Llibre de cartró amb ritme ràpid i sorpresa final. Bo per repetir en grup i treballar els sons i els oficis."
},
{
  id: "xxxt-onomatopeies-cada-dia", lletra: ["Lletra de pal"], tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788418/978841882151.gif", valors: ["Curiositat", "Imaginació"], titol: "Xxxt! Les onomatopeies de cada dia", autor: "Fred Paronuzzi i Mariana Ruiz Johnson", any: 2023,
  original: {},
  traduccio: {"titol": "Xxxt! Les onomatopeies de cada dia", "editorial": "Takatuka", "any": 2023, "traductor": "Txell Freixinet"},
  ordreLectura: 0, mecr: "A1", etapes: ["Primària"], curs: "1r – 2n de primària",
  generes: ["Llibre joc", "Vida quotidiana"],
  alumne: "Quants sorolls sents en un dia? A casa, pel carrer, a l'escola... Acompanya el protagonista i digues-los tots en veu alta.",
  mestre: "Quasi sense paraules, està construït amb onomatopeies. Serveix per fer un mapa sonor de l'escola i jugar amb la correspondència entre so i lletra."
},
{
  id: "mare-pingui-es-millor", lletra: ["Lletra d'impremta"], tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788419/978841925364.gif", valors: ["Família", "Valentia"], titol: "La Mare Pingüí és la millor", autor: "Chris Haughton", any: 2022,
  original: {"titol": "Well Done, Mummy Penguin", "llengua": "anglès"},
  traduccio: {"titol": "La Mare Pingüí és la millor", "editorial": "NubeOcho", "any": 2023},
  ordreLectura: 0, mecr: "A1", etapes: ["Primària"], curs: "1r – 2n de primària",
  generes: ["Natura i animals"],
  alumne: "La Mare Pingüí surt a buscar el sopar. Ha de nedar, escalar i passar de puntetes al costat de les foques. La Petita Pingüí mira i espera.",
  mestre: "La tensió està molt ben dosificada per a primers lectors. Permet parlar de l'espera, de la confiança i de la vida dels pingüins."
},
{
  id: "dia-pluja-flors", tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788418/978841855865.gif", valors: ["Respecte per la natura", "Amistat"], titol: "Un dia de pluja i flors", autor: "Carme Solé Vendrell", any: 2023,
  original: {},
  traduccio: {"titol": "Un dia de pluja i flors", "editorial": "Kalandraka", "any": 2023},
  ordreLectura: 0, mecr: "A1", etapes: ["Primària"], curs: "1r – 2n de primària",
  generes: ["Natura i animals", "Vida quotidiana"],
  alumne: "Un nen, un paraigua obert i un ram de flors. Plou, i alguna cosa bonica està a punt de passar.",
  mestre: "Obra històrica de la il·lustració catalana, amb un text mínim i poètic sobre la cooperació i el respecte. Va bé per llegir sobretot les imatges."
},
{
  id: "cesc-alabert", serie: "Cesc i Alabert", tipus: ["Conte il·lustrat", "Col·lecció de llibres"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788466/978846615391.gif", valors: ["Amistat", "Compassió"], titol: "Cesc i Alabert", autor: "Chris Naylor-Ballesteros", any: 2022,
  original: {"titol": "Frank and Bert", "llengua": "anglès"},
  traduccio: {"titol": "Cesc i Alabert", "editorial": "Cruïlla", "any": 2023, "traductor": "Maria Bertran Beascoa"},
  ordreLectura: 0, mecr: "A1", etapes: ["Primària"], curs: "1r – 2n de primària",
  generes: ["Humor", "Natura i animals"],
  alumne: "En Cesc i l'Alabert juguen a fet i amagar. En Cesc guanya sempre, perquè l'Alabert no en sap gaire. I si avui el deixés guanyar?",
  mestre: "Planteja què val més, guanyar o cuidar l'amic. Molt útil abans d'una sessió de jocs per parlar de competir bé."
},
{
  id: "tranquil-com-camil", tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788484/978848470657.gif", valors: ["Amistat", "Cura"], titol: "Tranquil com en Camil", autor: "Natacha Andriamirado i Delphine Renon", any: 2023,
  original: {"llengua": "francès"},
  traduccio: {"titol": "Tranquil com en Camil", "editorial": "Corimbo", "any": 2023},
  ordreLectura: 0, mecr: "A1", etapes: ["Primària"], curs: "1r – 2n de primària",
  generes: ["Natura i animals", "Llibre joc"],
  alumne: "En Camil és un cocodril molt tranquil. Té tants amics a l'esquena que no gosa moure's. Compta'ls: n'hi ha fins a vint-i-cinc!",
  mestre: "Llibre per llegir i jugar: comptar, buscar i memoritzar. També permet parlar de qui es preocupa molt per no espantar els altres."
},
{
  id: "atacama-on-van-viscatxes", lletra: ["Lletra d'impremta"], tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788417/978841755589.gif", valors: ["Convivència", "Curiositat"], titol: "Atacama. On van les viscatxes?", autor: "Pato Mena", any: 2023,
  original: {"llengua": "castellà"},
  traduccio: {"titol": "Atacama. On van les viscatxes?", "editorial": "A buen paso", "any": 2023, "traductor": "Clara Jubete"},
  ordreLectura: 0, mecr: "A1", etapes: ["Primària"], curs: "1r – 2n de primària",
  generes: ["Humor", "Natura i animals"],
  alumne: "A les viscatxes els agrada prendre el sol al desert d'Atacama. Però quan una avisa, totes han de córrer! Aprens els seus senyals?",
  mestre: "Dona a conèixer un animal i un paisatge poc habituals. El joc de senyals es pot traslladar al pati com a codi secret de grup."
},
{
  id: "poble", lletra: ["Lletra d'impremta"], tipus: ["Llibre il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788419/978841988944.gif", valors: ["Família", "Respecte per la natura"], titol: "El poble", autor: "Ximo Abadia", any: 2024,
  original: {},
  traduccio: {"titol": "El poble", "editorial": "Zahorí de Ideas", "any": 2024},
  ordreLectura: 0, mecr: "A1", etapes: ["Primària"], curs: "1r – 2n de primària",
  generes: ["Vida quotidiana", "Natura i animals"],
  alumne: "Al poble dels avis tot canvia segons l'època de l'any. A l'estiu et banyes al riu i a la tardor busques bolets. I a l'hivern?",
  mestre: "Primeres lectures al voltant de les estacions i la vida rural. Bon recurs per comparar poble i ciutat."
},
{
  id: "bim-bam-bum", lletra: ["Lletra d'impremta"], tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788410/978841038702.gif", valors: ["Amistat", "Alegria"], titol: "Bim Bam Bum", autor: "Maria Girón", any: 2024,
  original: {},
  traduccio: {"titol": "Bim Bam Bum", "editorial": "Kalandraka", "any": 2024},
  ordreLectura: 0, mecr: "A1", etapes: ["Primària"], curs: "1r – 2n de primària",
  generes: ["Humor", "Llibre joc"],
  alumne: "Bim, bam, bum! Una colla d'amics, uns quants números i molts sorolls. Aquesta aventura s'ha de llegir en veu alta.",
  mestre: "Joc amb sons i nombres que celebra el moviment i la llibertat de la infància. Premi Compostela d'àlbum il·lustrat."
},
{
  id: "desperta-t-natura", tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788412/978841273004.gif", valors: ["Respecte per la natura", "Alegria"], titol: "Desperta't, Natura", autor: "Karen Jameson i Marc Boutavant", any: 2024,
  original: {"llengua": "anglès"},
  traduccio: {"titol": "Desperta't, Natura", "editorial": "Coco Books", "any": 2024, "traductor": "Alícia Rodríguez"},
  ordreLectura: 0, mecr: "A1", etapes: ["Primària"], curs: "1r – 2n de primària",
  generes: ["Natura i animals", "Poesia"],
  alumne: "Arriba la primavera i els animals es desperten. Dona el bon dia a l'os, als esquirols i als conills mentre surten de casa.",
  mestre: "Text amb cadència poètica sobre el canvi d'estació. Ajuda a anomenar hàbitats i cries, i fa parella amb les lectures de la tardor i l'hivern."
},
{
  id: "nomes-per-dia", lletra: ["Lletra d'impremta"], tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788412/978841257052.gif", valors: ["Identitat", "Imaginació"], titol: "Només per un dia", autor: "Laura Leuck i Marc Boutavant", any: 2023,
  original: {"llengua": "anglès"},
  traduccio: {"titol": "Només per un dia", "editorial": "Libros del Zorro Rojo", "any": 2023},
  ordreLectura: 0, mecr: "A1", etapes: ["Primària"], curs: "1r – 2n de primària",
  generes: ["Poesia", "Natura i animals"],
  alumne: "Si només per un dia poguessis ser un altre, quin animal triaries? Un borinot? Una balena? Un ximpanzé?",
  mestre: "Text rimat amb estructura repetida, fàcil d'imitar per escrit. Combina el joc de disfressar-se amb un missatge d'autoestima."
},
{
  id: "si-nono", tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788412/978841268352.gif", valors: ["Imaginació", "Enginy"], titol: "I si en Nono…", autor: "Inbar Heller Algazi", any: 2024,
  original: {"llengua": "francès"},
  traduccio: {"titol": "I si en Nono…", "editorial": "Litera Libros", "any": 2024, "traductor": "Bel Olid"},
  ordreLectura: 0, mecr: "A1", etapes: ["Primària"], curs: "1r – 2n de primària",
  generes: ["Humor", "Llibre joc"],
  alumne: "En Nono té un problema: se li ha enganxat el dit al plec del llibre! I si s'hi queda per sempre? Pobre Nono!",
  mestre: "Situació mínima que pren el llibre com a objecte i escenari. Bona per encadenar hipòtesis amb l'estructura «i si...»."
},
{
  id: "nirave-mar", tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788418/978841821907.gif", valors: ["Imaginació", "Llibertat"], titol: "Nirave y el mar", autor: "Matt Myers", any: 2019,
  original: {"titol": "Hum and Swish", "llengua": "anglès"},
  traduccio: null,
  edicio: {"titol": "Nirave y el mar", "editorial": "Dr Buk", "any": 2021, "detalls": "En castellà. Traducció de Pilar Ramirez Tello"},
  ordreLectura: 0.2, mecr: "A1", etapes: ["Primària"], curs: "1r – 3r de primària",
  generes: ["Vida quotidiana"],
  alumne: "La Nirave construeix alguna cosa a la vora del mar. La gent li pregunta què fa, però ella encara no ho sap i no té cap pressa. Fins que arriba algú que l'entén.",
  mestre: "Àlbum tranquil sobre crear sense un objectiu decidit d'entrada. Serveix per parlar de com ens afecten les preguntes dels altres i es pot allargar amb una sessió de joc lliure amb materials naturals."
},
{
  id: "lo-alto", tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9786075/978607557151.gif", valors: ["Respecte per la natura", "Convivència"], titol: "En lo alto", autor: "Émilie Vast", any: 2020,
  original: {"llengua": "francès"},
  traduccio: null,
  edicio: {"titol": "En lo alto", "editorial": "Océano", "any": 2020, "detalls": "En castellà"},
  ordreLectura: 0.2, mecr: "A1", etapes: ["Primària"], curs: "1r – 3r de primària",
  generes: ["Natura i animals", "Humor"],
  alumne: "A la selva, un ocelot cau damunt d'un coatí. Però ell tampoc no volia caure! Tots dos s'enfilen arbre amunt per descobrir qui ha començat tanta patacada.",
  mestre: "Conte acumulatiu amb una estructura de causa i efecte molt clara. Els animals estan ordenats per les capes de la selva amazònica, cosa que permet enllaçar lectura i coneixement del medi."
},
{
  id: "ocultos-bosque", tipus: ["Llibre il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788413/978841343054.gif", valors: ["Curiositat", "Respecte per la natura"], titol: "Ocultos en el bosque", autor: "Mitsumasa Anno", any: 1977,
  original: {"titol": "Mori no ehon", "llengua": "japonès"},
  edicio: {"titol": "Ocultos en el bosque", "editorial": "Kalandraka", "any": 2020, "detalls": "Llibre sense text"},
  ordreLectura: 0.2, mecr: "A1", etapes: ["Primària"], curs: "1r – 3r de primària",
  generes: ["Sense paraules", "Natura i animals"],
  alumne: "En aquest bosc hi ha més de cent animals amagats entre les fulles i els troncs. No hi ha text: només cal mirar a poc a poc. Quants en trobes?",
  mestre: "Clàssic japonès sense paraules que educa la mirada. Va bé per treballar vocabulari d'animals, per fer torns de paraula i per incloure alumnes que encara no llegeixen o que acaben d'arribar."
},
{
  id: "potser", lletra: ["Lletra d'impremta"], tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788418/978841813377.gif", valors: ["Sentit crític", "Valentia"], titol: "Potser", autor: "Chris Haughton", any: 2021,
  original: {"titol": "Maybe...", "llengua": "anglès"},
  traduccio: {"titol": "Potser", "editorial": "NubeOcho", "any": 2021},
  ordreLectura: 0.2, mecr: "A1", etapes: ["Primària"], curs: "1r – 3r de primària",
  generes: ["Humor", "Natura i animals"],
  alumne: "Uns micos es moren de ganes de menjar mangos, però a sota de l'arbre hi ronden tigres. I si hi van només una mica? Potser no passa res... Potser.",
  mestre: "La tensió surt del contrast entre el que diuen els micos i el que mostra la imatge. Bona base per parlar de la temptació, del risc i de com ens enganyem a nosaltres mateixos."
},
{
  id: "mots-pintats", lletra: ["Lletra d'impremta"], tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788412/978841227042.gif", valors: ["Imaginació", "Coneixement"], titol: "Mots pintats", autor: "Emmanuel Lecaye i Marc Majewski", any: 2021,
  original: {"llengua": "francès"},
  traduccio: {"titol": "Mots pintats", "editorial": "Libros del Zorro Rojo", "any": 2021, "traductor": "Lucía Franco de Paz"},
  ordreLectura: 0.2, mecr: "A1", etapes: ["Primària"], curs: "1r – 3r de primària",
  generes: ["Vida quotidiana", "Natura i animals"],
  alumne: "Un os juga amb blocs de colors. Construir, esperar, trobar, descansar... Cada paraula es converteix en un dibuix. Què deu voler fer amb tantes peces?",
  mestre: "Introdueix el pas de la imatge concreta a la representació de conceptes. Es presta a triar verbs quotidians i pintar-los amb formes i colors."
},
{
  id: "tom-momo", tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788416/978841642785.gif", valors: ["Amistat", "Curiositat"], titol: "En Tom i la Momo", autor: "Akiko Miyakoshi", any: 2025,
  original: {"llengua": "japonès"},
  traduccio: {"titol": "En Tom i la Momo", "editorial": "Pastel de Luna", "any": 2025, "traductor": "Albert Nolla"},
  ordreLectura: 0.2, mecr: "A1", etapes: ["Primària"], curs: "1r – 3r de primària",
  generes: ["Vida quotidiana"],
  alumne: "En Tom i la Momo acaben d'arribar al mateix barri, però encara no es coneixen. Passegen tan a prop l'un de l'altre que es podrien trobar en qualsevol moment. Quan passarà?",
  mestre: "El lector sap més que els personatges, i això crea una espera agradable. Útil per acollir alumnes nous i per comparar què veu cada protagonista."
},
{
  id: "balla", lletra: ["Lletra de pal"], tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788410/978841001662.gif", valors: ["Respecte per la natura", "Convivència"], titol: "Balla", autor: "Pato Mena", any: 2026,
  original: {"llengua": "castellà"},
  traduccio: {"titol": "Balla", "editorial": "A buen paso", "any": 2026, "traductor": "Iolanda Marrasé"},
  ordreLectura: 0.2, mecr: "A1", etapes: ["Primària"], curs: "1r – 3r de primària",
  generes: ["Natura i animals"],
  alumne: "Diem que la Terra és nostra, però fa molt poc que hi som. Aquest llibre et convida a mirar el planeta com un gran ball en què només som uns convidats.",
  mestre: "Àlbum que qüestiona la mirada humana sobre el planeta. Dona peu a parlar del temps geològic i de la responsabilitat ambiental sense to alarmista."
},
{
  id: "casa-sense-ningu-dins", tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9791399/979139907196.gif", valors: ["Curiositat", "Imaginació"], titol: "La casa sense ningú a dins", autor: "Jon Klassen", any: 2026,
  original: {"llengua": "anglès"},
  traduccio: {"titol": "La casa sense ningú a dins", "editorial": "Corimbo", "any": 2026},
  ordreLectura: 0.2, mecr: "A1", etapes: ["Primària"], curs: "1r – 3r de primària",
  generes: ["Humor", "Fantàstic"],
  alumne: "Aquesta casa és buida. O potser no del tot? Passa per les portes i les finestres, observa la taula, el llit i les botes, i compte amb qui t'hi pots trobar.",
  mestre: "Llibre objecte amb forma de casa i pàgines encunyades. La gràcia és en el que el text calla, i per això és bo per treballar inferències."
},
{
  id: "festa-grill", lletra: ["Lletra d'impremta"], tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9791399/979139903683.gif", valors: ["Amistat", "Convivència"], titol: "La festa d'en Grill", autor: "Rodrigo Mattioli i Joan Negrescolor", any: 2025,
  original: {"llengua": "castellà"},
  traduccio: {"titol": "La festa d'en Grill", "editorial": "Ekaré", "any": 2025, "traductor": "Teresa Duran"},
  ordreLectura: 0.2, mecr: "A1", etapes: ["Primària"], curs: "1r – 3r de primària",
  generes: ["Humor", "Natura i animals"],
  alumne: "És l'aniversari d'en Grill i vol convidar tots els amics. Però n'hi ha de molt grossos, i casa seva és molt petita. Hi cabran?",
  mestre: "Un conflicte senzill sobre l'espai i les mides, amb el contrast entre un amfitrió diminut i uns convidats enormes. Apropiat per comparar, classificar i preparar una festa a classe."
},
{
  id: "jan-rex", tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788412/978841297007.gif", valors: ["Identitat", "Família"], titol: "Jan Rex", autor: "Joaquín Camp", any: 2025,
  original: {},
  traduccio: {"titol": "Jan Rex", "editorial": "Libros del Zorro Rojo", "any": 2025, "traductor": "Helena Castells"},
  ordreLectura: 0.2, mecr: "A1", etapes: ["Primària"], curs: "1r – 3r de primària",
  generes: ["Humor", "Vida quotidiana"],
  alumne: "A la família d'en Jan Rex tothom es dedica a fer por. A ell, en canvi, li agrada l'espectacle. Com ho explicarà als pares?",
  mestre: "Aborda amb humor les expectatives familiars i el dret a ser diferent. Bon punt de partida per parlar de què agrada fer a cadascú."
},
{
  id: "quan-vaig-perdre-cap", lletra: ["Lletra d'impremta"], tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788418/978841882165.gif", valors: ["Imaginació", "Identitat"], titol: "Quan vaig perdre el cap", autor: "Matilde Tacchini i Mercè Galí", any: 2023,
  original: {"llengua": "italià"},
  traduccio: {"titol": "Quan vaig perdre el cap", "editorial": "Takatuka", "any": 2023, "traductor": "Gustau Raluy"},
  ordreLectura: 0.2, mecr: "A1", etapes: ["Primària"], curs: "1r – 3r de primària",
  generes: ["Fantàstic", "Humor"],
  alumne: "Hi ha un nen tan distret que ha perdut el cap de debò. Mentre el cap viatja pel món, el cos ha de fer els deures. Es tornaran a trobar?",
  mestre: "Pren al peu de la lletra l'expressió «tenir el cap als núvols». Permet treballar frases fetes i parlar amb afecte de la distracció."
},
{
  id: "historia-fantastica", tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788418/978841855887.gif", valors: ["Enginy", "Imaginació"], titol: "Una història fantàstica", autor: "Bruno Heitz", any: 2024,
  original: {"llengua": "francès"},
  traduccio: {"titol": "Una història fantàstica", "editorial": "Kalandraka", "any": 2024, "traductor": "Helena García"},
  ordreLectura: 0.2, mecr: "A1", etapes: ["Primària"], curs: "1r – 3r de primària",
  generes: ["Humor", "Fantàstic"],
  alumne: "Una vaca travessa la carretera just quan una camioneta es queda sense frens. Després del xoc, el conductor en fa un vehicle mig vaca, mig camioneta. I funciona!",
  mestre: "Relat absurd que resol un desastre amb inventiva. Es pot llegir fent parades per anticipar solucions i continuar-lo amb la invenció d'altres híbrids."
},
{
  id: "tarda-gripau", lletra: ["Lletra de pal"], tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788418/978841855889.gif", valors: ["Enginy", "Sentit crític"], titol: "Tarda de gripau", autor: "Maite Mutuberria", any: 2024,
  original: {},
  traduccio: {"titol": "Tarda de gripau", "editorial": "Kalandraka", "any": 2024, "traductor": "Tina Vallès"},
  ordreLectura: 0.2, mecr: "A1", etapes: ["Primària"], curs: "1r – 3r de primària",
  generes: ["Humor", "Natura i animals"],
  alumne: "Quin avorriment, pensa el gripau. Un mosquit el vol distreure, i després arriben el caragol, la formiga, l'aranya... Quina visita més apetitosa!",
  mestre: "Conte acumulatiu amb una manera de parlar peculiar per a cada bestiola, molt agraït en veu alta. El final fa rellegir les intencions del protagonista."
},
{
  id: "nena-amb-llapis", tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788412/978841280443.gif", valors: ["Imaginació", "Llibertat"], titol: "Una nena amb un llapis", autor: "Federico Levín i Nicolás Lassalle", any: 2024,
  original: {},
  traduccio: {"titol": "Una nena amb un llapis", "editorial": "Limonero", "any": 2024},
  ordreLectura: 0.2, mecr: "A1", etapes: ["Primària"], curs: "1r – 3r de primària",
  generes: ["Fantàstic"],
  alumne: "Una nena només té un llapis. Sembla poca cosa, però amb un llapis es pot dibuixar gairebé tot el que s'imagina.",
  mestre: "Text breu i poètic sobre el poder de crear. Porta de manera natural a una activitat de dibuix i relat amb un únic llapis."
},
{
  id: "dia-campo-luna", tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9786075/978607557137.gif", valors: ["Curiositat", "Amistat"], titol: "Día de campo en la Luna", autor: "John Hare", any: 2019,
  original: {"titol": "Field Trip to the Moon", "llengua": "anglès"},
  edicio: {"titol": "Día de campo en la Luna", "editorial": "Océano", "any": 2020, "detalls": "Llibre sense text"},
  ordreLectura: 0.2, mecr: "A1", etapes: ["Primària"], curs: "1r – 3r de primària",
  generes: ["Sense paraules", "Ciència-ficció"],
  alumne: "Una classe va d'excursió a la Lluna. Una criatura s'hi queda adormida dibuixant i la nau marxa sense ella! Però a la Lluna no està sola.",
  mestre: "Àlbum sense paraules amb una trama completa, útil per treballar la seqüència narrativa i l'expressió dels sentiments a través del color."
},
{
  id: "blanc", tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788426/978842614764.gif", valors: ["Imaginació", "Emocions"], titol: "Blanc", autor: "Marta Ardite i Mariona Cabassa", any: 2022,
  original: {},
  traduccio: {"titol": "Blanc", "editorial": "Joventut", "any": 2022},
  ordreLectura: 0.2, mecr: "A1", etapes: ["Primària"], curs: "1r – 3r de primària",
  generes: ["Poesia"],
  alumne: "Com és el color blanc si no el pots veure? Potser és suau, o fa olor de passeig al vespre. Descobreix els colors amb tots els sentits.",
  mestre: "Text poètic que descriu amb el tacte, l'olfacte i l'oïda. Molt útil per introduir la sinestèsia i escriure un poema sobre un altre color."
},
{
  id: "tres-pedres", tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788412/978841289614.gif", valors: ["Amistat", "Pertinença"], titol: "Les tres pedres", autor: "Olivier Tallec", any: 2025,
  original: {"llengua": "francès"},
  traduccio: {"titol": "Les tres pedres", "editorial": "BiraBiro", "any": 2025},
  ordreLectura: 0.2, mecr: "A1", etapes: ["Primària"], curs: "1r – 3r de primària",
  generes: ["Humor", "Natura i animals"],
  alumne: "Tres pedres viuen felices a dalt d'una muntanya fins que un llamp les fa rodolar avall. Ara els toca trobar un altre lloc on viure bé.",
  mestre: "Faula sobre els canvis i l'adaptació, amb protagonistes ben poc habituals. Bona per parlar de mudances i de què fa que un lloc sigui casa."
},
{
  id: "hotel-escarabat", tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788410/978841032310.gif", valors: ["Convivència", "Sentit crític"], titol: "Hotel Escarabat", autor: "Manu Montoya", any: 2025,
  original: {"llengua": "castellà"},
  traduccio: {"titol": "Hotel Escarabat", "editorial": "Blackie Books", "any": 2025, "traductor": "Tina Vallès"},
  ordreLectura: 0.2, mecr: "A1", etapes: ["Primària"], curs: "1r – 3r de primària",
  generes: ["Humor"],
  alumne: "A l'Hotel Escarabat hi pot entrar tothom, però hi ha tantes normes que no es pot descansar. Els hostes n'estan tips. I si les canvien entre tots?",
  mestre: "Planteja per a què serveixen les normes i com es poden revisar. Ideal per elaborar o renovar els acords de l'aula."
},
{
  id: "estol-nuvols", lletra: ["Lletra d'impremta"], tipus: ["Poesia", "Llibre il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788418/978841897265.gif", valors: ["Respecte per la natura", "Imaginació"], titol: "Estol de núvols", autor: "Irma Borges i Mo Gutiérrez Serna", any: 2025,
  original: {},
  traduccio: {"titol": "Estol de núvols", "editorial": "Akiara Books", "any": 2025, "traductor": "Dani Espresate"},
  ordreLectura: 0.2, mecr: "A1", etapes: ["Primària"], curs: "1r – 3r de primària",
  generes: ["Poesia", "Natura i animals"],
  alumne: "De què són fets els núvols? N'hi ha de pluja, però també de fulles, d'ocells i de peixos. Un recull de poemes per mirar el cel amb calma.",
  mestre: "Poemes breus per mirar i nomenar la natura. Funciona bé llegint-ne un cada dia i sortint al pati a buscar altres «núvols»."
},
{
  id: "nen-amb-flors-cap", lletra: ["Lletra d'impremta"], tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788410/978841040611.gif", valors: ["Amistat", "Cura"], titol: "El nen amb flors al cap", autor: "Jarvis", any: 2022,
  original: {"titol": "The Boy with Flowers in His Hair", "llengua": "anglès"},
  traduccio: {"titol": "El nen amb flors al cap", "editorial": "NubeOcho", "any": 2025},
  ordreLectura: 0.2, mecr: "A1", etapes: ["Primària"], curs: "1r – 3r de primària",
  generes: ["Vida quotidiana", "Fantàstic"],
  alumne: "En David té flors al cap i tothom se l'estima. Un dia comencen a caure i només li queden branques que punxen. El seu millor amic té una idea.",
  mestre: "Metàfora delicada de qui passa un mal moment. Obre converses sobre malaltia, tristesa i maneres d'acompanyar sense haver de donar-hi una única lectura."
},
{
  id: "no-es-pantera", lletra: ["Lletra d'impremta"], tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788412/978841289506.gif", valors: ["Imaginació", "Perseverança"], titol: "No és una pantera", autor: "Cristina Pieropan", any: 2025,
  original: {},
  traduccio: {"titol": "No és una pantera", "editorial": "Ekaré", "any": 2025, "traductor": "Oblit Baseiria"},
  ordreLectura: 0.2, mecr: "A1", etapes: ["Primària"], curs: "1r – 3r de primària",
  generes: ["Natura i animals", "Humor"],
  alumne: "El lloro és extraordinari, però no és una pantera. El gat és negre i suau, però tampoc no ho és. Aquesta nena sap molt bé què vol!",
  mestre: "Text construït amb comparacions i arguments. Permet treballar l'estructura «és..., però no...» i parlar de desitjos i d'animals que no poden ser mascotes."
},
{
  id: "jardi-senyor-ruraru", tipus: ["Conte il·lustrat", "Col·lecció de llibres"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788473/978847329440.gif", valors: ["Convivència", "Amistat"], titol: "El jardí del senyor Ruraru", autor: "Hiroshi Itô", any: 1990,
  original: {"titol": "Rurarusan no niwa", "llengua": "japonès"},
  traduccio: {"titol": "El jardí del senyor Ruraru", "editorial": "Club Editor", "any": 2024, "traductor": "Verònica Calafell"},
  serie: "Llibres del senyor Ruraru", ordreLectura: 0.2, mecr: "A1", etapes: ["Primària"], curs: "1r – 3r de primària",
  generes: ["Humor"],
  alumne: "El senyor Ruraru cuida el seu jardí i no deixa que ningú el trepitgi. Fins que un dia hi troba una cosa que ho pot canviar tot.",
  mestre: "Humor tendre sobre les manies i la dificultat de compartir. El canvi del personatge s'entén sense necessitat de moralitzar."
},
{
  id: "any-molt-enfeinat", lletra: ["Lletra d'impremta"], tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788410/978841038707.gif", valors: ["Respecte per la natura", "Amistat"], titol: "Un any molt enfeinat", autor: "Leo Lionni", any: 1992,
  original: {"titol": "A Busy Year", "llengua": "anglès"},
  traduccio: {"titol": "Un any molt enfeinat", "editorial": "Kalandraka", "any": 2025, "traductor": "Maria Lucchetti"},
  ordreLectura: 0.2, mecr: "A1", etapes: ["Primària"], curs: "1r – 3r de primària",
  generes: ["Natura i animals"],
  alumne: "En Jan i la Jana són dos ratolins que visiten un arbre cada mes de l'any. Fulles, neu, fruits... Cada vegada el troben diferent.",
  mestre: "Faula ordenada pel calendari, útil per treballar els mesos, les estacions i el cicle de l'arbre. Es pot acompanyar de l'observació d'un arbre proper."
},
{
  id: "nit-lloro", tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788410/978841015836.gif", valors: ["Amistat", "Cura"], titol: "La nit del lloro", autor: "Bruno Zocca", any: 2026,
  original: {},
  traduccio: {"titol": "La nit del lloro", "editorial": "Liana", "any": 2026, "traductor": "Berta Carreras Moliné"},
  ordreLectura: 0.2, mecr: "A1", etapes: ["Primària"], curs: "1r – 3r de primària",
  generes: ["Vida quotidiana", "Natura i animals"],
  alumne: "Una nena no pot dormir, i això que ha fet tot el que toca abans d'anar al llit. Surt a fora i troba un os amb el mateix problema. I si li llegeix un conte?",
  mestre: "Relat sobre els rituals de la nit i el valor de llegir a algú altre. Es pot aprofitar per ordenar seqüències i iniciar parelles lectores."
},
{
  id: "viatge-per-costa-amb", serie: "Llibres del Ratolí", tipus: ["Conte il·lustrat", "Col·lecció de llibres"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788447/978844795387.gif", valors: ["Curiositat", "Respecte per la natura"], titol: "Viatge per la costa amb el Ratolí", autor: "William Snow i Alice Melvin", any: 2025,
  original: {"llengua": "anglès"},
  traduccio: {"titol": "Viatge per la costa amb el Ratolí", "editorial": "Baula", "any": 2025, "traductor": "Maria Luna Cuberta"},
  ordreLectura: 0.2, mecr: "A1", etapes: ["Primària"], curs: "1r – 3r de primària",
  generes: ["Natura i animals", "Vida quotidiana"],
  alumne: "El Ratolí se'n va de vacances a la costa. Farà castells de sorra, veurà ocells i peixos i buscarà tresors a les basses. L'acompanyes?",
  mestre: "Combina una història amable amb informació sobre els ecosistemes costaners. Les pàgines finals permeten passar de la ficció al text informatiu."
},
{
  id: "flop-llac", tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788410/978841038740.gif", valors: ["Valentia", "Superació"], titol: "En Flop i el llac", autor: "Marianne Dubuc", any: 2026,
  original: {"llengua": "francès"},
  traduccio: {"titol": "En Flop i el llac", "editorial": "Kalandraka", "any": 2026, "traductor": "Andrea Puig Cardell"},
  ordreLectura: 0.2, mecr: "A1", etapes: ["Primària"], curs: "1r – 3r de primària",
  generes: ["Aventures", "Natura i animals"],
  alumne: "En Flop no es fica mai al llac, perquè està segur que al fons hi ha secrets terribles. Un dia hi cau sense voler i comença una gran aventura.",
  mestre: "Tracta la por amb un punt d'aventura i sense ridiculitzar-la. Té força pàgines, de manera que és un bon pas cap a lectures més llargues."
},
{
  id: "croco", tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9791399/979139918470.gif", valors: ["Perseverança", "Enginy"], titol: "Croco", autor: "Azul López", any: 2026,
  original: {"llengua": "castellà"},
  traduccio: {"titol": "Croco", "editorial": "Tiliabooks", "any": 2026, "traductor": "Francesc Agustí Bickart"},
  ordreLectura: 0.2, mecr: "A1", etapes: ["Primària"], curs: "1r – 3r de primària",
  generes: ["Natura i animals"],
  alumne: "En Croco ha caigut en un forat enmig de la selva. Els amics el volen ajudar i ell ho prova de moltes maneres. Com se'n sortirà?",
  mestre: "Text mínim i il·lustració envolupant. Permet parlar de l'ajuda, de la frustració i de trobar el propi camí."
},
{
  id: "adeu-petito", tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788412/978841257567.gif", valors: ["Família", "Cura"], titol: "Adeu, petitó!", autor: "Janet i Allan Ahlberg", any: 1989,
  original: {"titol": "Bye Bye Baby", "llengua": "anglès"},
  traduccio: {"titol": "Adeu, petitó!", "editorial": "Babulinka Llibres", "any": 2024},
  ordreLectura: 0.2, mecr: "A1", etapes: ["Primària"], curs: "1r – 3r de primària",
  generes: ["Vida quotidiana", "Humor"],
  alumne: "Un nadó viu tot sol i s'ho fa tot ell. Un dia decideix sortir a buscar una mare. Pel camí trobarà uns quants companys de viatge.",
  mestre: "Conte de recerca amb estructura clàssica. Una història amable sobre la necessitat de ser cuidat i les famílies que es formen pel camí."
},
{
  id: "anegueta-lletja", tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788412/978841285470.gif", valors: ["Família", "Respecte a la diferència"], titol: "L'anegueta lletja", autor: "Imapla", any: 2024,
  original: {},
  traduccio: {"titol": "L'anegueta lletja", "editorial": "Corimbo", "any": 2024},
  ordreLectura: 0.2, mecr: "A1", etapes: ["Primària"], curs: "1r – 3r de primària",
  generes: ["Contes", "Natura i animals"],
  alumne: "Una ànega ha post cinc ous. Què en sortirà? Un conte antic explicat de nou amb formes senzilles i colors.",
  mestre: "Uneix dos clàssics: L'aneguet lleig, d'Andersen, i El petit Blau i el petit Groc, de Lionni. Interessant per comparar versions i parlar de reescriptures."
},
{
  id: "peix-es-peix", tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788418/978841855890.gif", valors: ["Identitat", "Amistat"], titol: "Un peix és un peix", autor: "Leo Lionni", any: 1970,
  original: {"titol": "Fish Is Fish", "llengua": "anglès"},
  traduccio: {"titol": "Un peix és un peix", "editorial": "Kalandraka", "any": 2024, "traductor": "Maria Lucchetti"},
  ordreLectura: 0.2, mecr: "A1", etapes: ["Primària"], curs: "1r – 3r de primària",
  generes: ["Natura i animals"],
  alumne: "Un peix i un capgròs són amics inseparables. Un dia el capgròs es torna granota i se'n va a veure món. Quan torna, el peix també en vol veure!",
  mestre: "Faula sobre la identitat i sobre com imaginem allò que no hem vist. És clau observar com el peix dibuixa mentalment el que li expliquen."
},
{
  id: "casa-gran-casa-petita", tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788447/978844794933.gif", valors: ["Amistat", "Solitud"], titol: "La casa gran i la casa petita", autor: "Yoshi Ueno i Emiko Fujishima", any: 2023,
  original: {"llengua": "japonès"},
  traduccio: {"titol": "La casa gran i la casa petita", "editorial": "Baula", "any": 2023, "traductor": "Òscar Vendrell Corrons"},
  ordreLectura: 0.2, mecr: "A1", etapes: ["Primària"], curs: "1r – 3r de primària",
  generes: ["Natura i animals"],
  alumne: "Un os gros viu sol en una casa gran. A prop, una ratolina petita viu sola en una casa petita. Tots dos voldrien un amic, però no s'han vist mai.",
  mestre: "Dues vides paral·leles que el lector veu alhora. Útil per parlar de la solitud i per observar com canvien els personatges quan surten de la rutina."
},
{
  id: "papallona", lletra: ["Lletra d'impremta"], tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788412/978841259290.gif", valors: ["Identitat", "Família"], titol: "Papallona", autor: "Marc Majewski", any: 2022,
  original: {"titol": "Butterfly Child", "llengua": "anglès"},
  traduccio: {"titol": "Papallona", "editorial": "Ekaré", "any": 2023, "traductor": "Matías Adam Barrios"},
  ordreLectura: 0.2, mecr: "A1", etapes: ["Primària"], curs: "1r – 3r de primària",
  generes: ["Vida quotidiana"],
  alumne: "Una criatura es fa unes ales de papallona i se sent feliç. Uns altres nens les hi trenquen. Per sort, el pare l'ajuda a tornar a començar.",
  mestre: "Text breu sobre l'expressió personal, la burla i el suport familiar. Convé donar temps al grup per parlar de què senten els qui miren."
},
{
  id: "constructor-murs", lletra: ["Lletra d'impremta"], tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788417/978841755587.gif", valors: ["Convivència", "Respecte per la natura"], titol: "El constructor de murs", autor: "Arianna Squilloni i Decur", any: 2023,
  original: {},
  traduccio: {"titol": "El constructor de murs", "editorial": "A buen paso", "any": 2023},
  ordreLectura: 0.2, mecr: "A1", etapes: ["Primària"], curs: "1r – 3r de primària",
  generes: ["Fantàstic", "Natura i animals"],
  alumne: "El constructor de murs ha trobat el lloc perfecte. Però també hi viuen un gos, un gat i un ocell, i ell no ho vol compartir. Què farà?",
  mestre: "Faula sobre la propietat, les fronteres i la por de l'altre. Fa pensar en quins murs aixequem i què deixen fora."
},
{
  id: "plic-ploc-cor-pluja", lletra: ["Lletra de pal"], tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788417/978841755591.gif", valors: ["Imaginació", "Respecte per la natura"], titol: "Plic ploc. El cor de la pluja", autor: "María José Ferrada i Marco Paschetta", any: 2023,
  original: {"llengua": "castellà"},
  traduccio: {"titol": "Plic ploc. El cor de la pluja", "editorial": "A buen paso", "any": 2023, "traductor": "Clara Jubete"},
  ordreLectura: 0.2, mecr: "A1", etapes: ["Primària"], curs: "1r – 3r de primària",
  generes: ["Poesia", "Natura i animals"],
  alumne: "Abans de caure, una gota de pluja somia. Després comença el seu viatge. Vols anar amb ella?",
  mestre: "Text poètic sobre el recorregut de l'aigua. Permet comparar la mirada poètica i l'explicació científica d'un mateix fenomen."
},
{
  id: "llapis", tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788412/978841263530.gif", valors: ["Respecte per la natura", "Imaginació"], titol: "El llapis", autor: "Hyeeun Kim", any: 2023,
  original: {"llengua": "coreà"},
  traduccio: {"titol": "El llapis", "editorial": "Libros del Zorro Rojo", "any": 2023},
  ordreLectura: 0.2, mecr: "A1", etapes: ["Primària"], curs: "1r – 3r de primària",
  generes: ["Natura i animals", "Fantàstic"],
  alumne: "Algú fa punta a un llapis i els encenalls es converteixen en arbres. Neix un bosc ple d'animals. Però els llapis també es fan amb fusta...",
  mestre: "Àlbum visual que relaciona creació i consum de recursos. Demana llegir les imatges amb atenció i obre un debat ambiental senzill i potent."
},
{
  id: "fem-veure-que", lletra: ["Lletra d'impremta"], tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788412/978841257051.gif", valors: ["Imaginació", "Amistat"], titol: "Fem veure que…", autor: "André Marois i Gérard DuBois", any: 2023,
  original: {"llengua": "francès"},
  traduccio: {"titol": "Fem veure que…", "editorial": "Libros del Zorro Rojo", "any": 2023},
  ordreLectura: 0.2, mecr: "A1", etapes: ["Primària"], curs: "1r – 3r de primària",
  generes: ["Aventures", "Fantàstic"],
  alumne: "Dos amics juguen a la granja. L'arbre és un castell i de cop surten monstres, gegants i extraterrestres. Fins on els portarà el joc?",
  mestre: "Contraposa el que es veu i el que imaginen els protagonistes. Ideal per treballar el condicional del joc simbòlic: «jo seria...», «faríem veure...»."
},
{
  id: "camungles", tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788498/978849871705.gif", valors: ["Valentia", "Enginy"], titol: "Camungles", autor: "Margarita del Mazo i Charlotte Pardi", any: 2023,
  original: {"llengua": "castellà"},
  traduccio: {"titol": "Camungles", "editorial": "OQO", "any": 2023, "traductor": "Ariadna Martin"},
  ordreLectura: 0.2, mecr: "A1", etapes: ["Primària"], curs: "1r – 3r de primària",
  generes: ["Humor", "Fantasia"],
  alumne: "En Camungles entra de nit per menjar-se la Blanca. Però ella no s'espanta gens i li diu que s'equivoca de nom. Quin embolic per a un monstre!",
  mestre: "Diàleg enginyós en què la paraula venç la força. Fa molt bon paper com a lectura a dues veus."
},
{
  id: "petita-familia", tipus: ["Recull de contes"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788418/978841855863.gif", valors: ["Família", "Imaginació"], titol: "La petita família", autor: "Sesyle Joslin i John Alcorn", any: 1964,
  original: {"llengua": "anglès"},
  traduccio: {"titol": "La petita família", "editorial": "Kalandraka", "any": 2023, "traductor": "Teresa Duran"},
  ordreLectura: 0.2, mecr: "A1", etapes: ["Primària"], curs: "1r – 3r de primària",
  generes: ["Humor", "Contes"],
  alumne: "Quatre històries curtes i absurdes d'una família ben especial. Les frases es van repetint i cada vegada són més llargues!",
  mestre: "L'estructura acumulativa i el vocabulari quotidià ajuden a llegir sense por. Inclou un glossari bilingüe i unes il·lustracions pop de gran interès."
},
{
  id: "anec-qui-no-li", tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788419/978841913523.gif", valors: ["Amistat", "Respecte a la diferència"], titol: "L'ànec a qui no li agradava l'aigua", autor: "Steve Small", any: 2021,
  original: {"titol": "The Duck Who Didn't Like Water", "llengua": "anglès"},
  traduccio: {"titol": "L'ànec a qui no li agradava l'aigua", "editorial": "Pijama Books", "any": 2023, "traductor": "Mau Conill"},
  ordreLectura: 0.2, mecr: "A1", etapes: ["Primària"], curs: "1r – 3r de primària",
  generes: ["Humor", "Natura i animals"],
  alumne: "A l'Ànec no li agrada gens l'aigua. A la Granota, moltíssim. Poden ser amics si són tan diferents?",
  mestre: "Història serena sobre l'amistat entre caràcters oposats. Permet parlar de què estem disposats a fer per un amic i de què no cal canviar."
},
{
  id: "gracies", lletra: ["Lletra de pal"], tipus: ["Llibre il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788412/978841281185.gif", valors: ["Alegria", "Curiositat"], titol: "Gràcies", autor: "Icinori", any: 2024,
  original: {"titol": "Merci", "llengua": "francès"},
  traduccio: {"titol": "Gràcies", "editorial": "Ekaré", "any": 2024, "traductor": "Mercedes Palomar"},
  ordreLectura: 0.2, mecr: "A1", etapes: ["Primària"], curs: "1r – 3r de primària",
  generes: ["Vida quotidiana", "Llibre joc"],
  alumne: "Gràcies, pedra. Gràcies, llapis. Gràcies, núvol. Què passaria si donessis les gràcies a tot el que trobes en un dia?",
  mestre: "Imaginari visual que és també una lliçó d'atenció. Es pot començar o acabar el dia afegint-hi un «gràcies» de cada alumne."
},
{
  id: "nit-jardi", lletra: ["Lletra d'impremta"], tipus: ["Llibre de coneixements", "Llibre il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788412/978841257053.gif", valors: ["Curiositat", "Respecte per la natura"], titol: "Una nit al jardí", autor: "Anne Crausaz", any: 2023,
  original: {"llengua": "francès"},
  traduccio: {"titol": "Una nit al jardí", "editorial": "Libros del Zorro Rojo", "any": 2023, "traductor": "Francesc Massana"},
  ordreLectura: 0.2, mecr: "A1", etapes: ["Primària"], curs: "1r – 3r de primària",
  generes: ["Natura i animals", "Coneixements"],
  alumne: "Quan tothom dorm, al jardí passen moltes coses. Agafa una llanterna i mira en silenci: qui surt de nit?",
  mestre: "Àlbum documental molt visual sobre la fauna nocturna. Convida a l'observació directa i a fer un quadern de camp."
},
{
  id: "barret-magic", lletra: ["Lletra d'impremta"], tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788410/978841009029.gif", valors: ["Cura", "Bondat"], titol: "El barret màgic", autor: "Mireille Messier i Charlotte Parent", any: 2024,
  original: {"llengua": "francès"},
  traduccio: {"titol": "El barret màgic", "editorial": "Flamboyant", "any": 2024, "traductor": "Marta Breu"},
  ordreLectura: 0.2, mecr: "A1", etapes: ["Primària"], curs: "1r – 3r de primària",
  generes: ["Fantasia", "Natura i animals"],
  alumne: "La Isaura i l'Arlo tenen un eriçó malalt i busquen l'ajuda dels gnoms. Els deixen la llet que els queda, però qui hi ve és algú altre.",
  mestre: "Conte de fades actual sobre la cura i la generositat. A les il·lustracions hi ha gnoms amagats, i això recompensa la relectura."
},
{
  id: "reguera-formigues-que-carreguen", tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788418/978841869055.gif", valors: ["Curiositat", "Enginy"], titol: "Una reguera de formigues que carreguen 1000 vegades el seu pes", autor: "Loïc Urbaniak i Baptiste Filippi", any: 2024,
  original: {"llengua": "francès"},
  traduccio: {"titol": "Una reguera de formigues que carreguen 1000 vegades el seu pes", "editorial": "Barrett", "any": 2024, "traductor": "Carlos Mayor"},
  ordreLectura: 0.2, mecr: "A1", etapes: ["Primària"], curs: "1r – 3r de primària",
  generes: ["Humor", "Natura i animals"],
  alumne: "Les formigues són petites, però tenen una força increïble. Què deuen portar en aquesta filera tan llarga?",
  mestre: "Humor i hipèrbole a partir d'un animal fascinant. Convida a contrastar què és exageració i què és dada real."
},
{
  id: "vint-preguntes", lletra: ["Lletra d'impremta"], tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788412/978841263539.gif", valors: ["Curiositat", "Imaginació"], titol: "Vint preguntes", autor: "Mac Barnett i Christian Robinson", any: 2023,
  original: {"titol": "Twenty Questions", "llengua": "anglès"},
  traduccio: {"titol": "Vint preguntes", "editorial": "Libros del Zorro Rojo", "any": 2024, "traductor": "Estrella B. del Castillo"},
  ordreLectura: 0.2, mecr: "A1", etapes: ["Primària"], curs: "1r – 3r de primària",
  generes: ["Llibre joc", "Humor"],
  alumne: "Vint preguntes. Algunes et faran riure i d'altres et faran pensar. N'hi ha que tenen moltes respostes, i totes són teves.",
  mestre: "No té cap història tancada: cada doble pàgina és una provocació per conversar. Perfecte per a un ritual de «la pregunta del dia»."
},
{
  id: "cami-dels-estels", lletra: ["Lletra d'impremta"], tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788426/978842614906.gif", valors: ["Imaginació", "Por"], titol: "El camí dels estels", autor: "Landis Blair", any: 2023,
  original: {"titol": "The Night Tent", "llengua": "anglès"},
  traduccio: {"titol": "El camí dels estels", "editorial": "Joventut", "any": 2024, "traductor": "Raquel Solà"},
  ordreLectura: 0.2, mecr: "A1", etapes: ["Primària"], curs: "1r – 3r de primària",
  generes: ["Fantasia"],
  alumne: "L'Arnau no pot dormir. Aixeca els llençols i hi descobreix un cel ple d'estrelles. Aleshores decideix seguir el camí que marquen.",
  mestre: "Viatge nocturn amb ecos d'Allà on viuen els monstres, de Sendak. Es poden comparar tots dos llibres i la manera de transformar la por."
},
{
  id: "conillet-lluna", tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788412/978841286313.gif", valors: ["Amistat", "Cura"], titol: "Conillet de lluna", autor: "Choi Young Ah", any: 2024,
  original: {"llengua": "coreà"},
  traduccio: {"titol": "Conillet de lluna", "editorial": "Libros del Zorro Rojo", "any": 2024},
  ordreLectura: 0.2, mecr: "A1", etapes: ["Primària"], curs: "1r – 3r de primària",
  generes: ["Fantasia", "Natura i animals"],
  alumne: "El conillet i la lluna són amics i es parlen mirant-se. Un dia a la lluna se li trenca un tros. Com l'hi podrà tornar un animal tan petit?",
  mestre: "Faula tendra sobre reparar i tenir cura. Es pot fer servir per parlar de reptes que semblen massa grans i de les fases de la lluna."
},
{
  id: "gotetes", tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788416/978841642743.gif", valors: ["Identitat", "Convivència"], titol: "Gotetes", autor: "Shinsuke Yoshitake", any: 2021,
  original: {"llengua": "japonès"},
  traduccio: {"titol": "Gotetes", "editorial": "Pastel de Luna", "any": 2021, "traductor": "Mònica Sonalo"},
  ordreLectura: 0.2, mecr: "A1", etapes: ["Primària"], curs: "1r – 3r de primària",
  generes: ["Humor", "Vida quotidiana"],
  alumne: "Cada cop que en Taro fa pipí se li escapen unes gotetes, i és una molèstia. Surt al carrer a buscar algú que tingui el mateix problema. Què descobrirà?",
  mestre: "Humor honest sobre les petites vergonyes que gairebé ningú no explica. Útil per treballar l'empatia: tothom té alguna incomoditat que no es veu."
},
{
  id: "cerca-albert", tipus: ["Conte il·lustrat", "Col·lecció de llibres"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788412/978841218292.gif", valors: ["Convivència", "Solitud"], titol: "La cerca de l'Albert", autor: "Isabelle Arsenault", any: 2019,
  original: {"titol": "Albert's Quiet Quest", "llengua": "anglès"},
  traduccio: {"titol": "La cerca de l'Albert", "editorial": "La Casita Roja", "any": 2021, "traductor": "Màxim Aguilera"},
  serie: "Històries de Mile End", ordreLectura: 0.2, mecr: "A1", etapes: ["Primària"], curs: "1r – 3r de primària",
  generes: ["Vida quotidiana", "Humor"],
  alumne: "L'Albert només vol llegir en silenci al carreró. Però els amics hi porten plantes, jocs i música. Quant trigarà a perdre la paciència?",
  mestre: "El color i el soroll creixen a mesura que s'omple el carreró. Serveix per parlar del dret a estar sol i de com demanar-ho sense ferir."
},
{
  id: "sol", serie: "Llibres del nen i l'avi de Sam Usher", tipus: ["Conte il·lustrat", "Col·lecció de llibres"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788417/978841737646.gif", valors: ["Família", "Imaginació"], titol: "Sol", autor: "Sam Usher", any: 2017,
  original: {"titol": "Sun", "llengua": "anglès"},
  traduccio: {"titol": "Sol", "editorial": "Plataforma", "any": 2019, "traductor": "Emma de Porrata"},
  ordreLectura: 0.2, mecr: "A1", etapes: ["Primària"], curs: "1r – 3r de primària",
  generes: ["Aventures", "Fantasia"],
  alumne: "Fa el dia més calorós de l'any. Un nen i el seu avi agafen la motxilla i busquen un bon lloc per fer un pícnic. Trobaran molt més que ombra.",
  mestre: "Comença en la vida quotidiana i entra a poc a poc en l'aventura. Permet comentar la relació entre avi i net i el moment exacte en què canvia la realitat."
},
{
  id: "jugar-fuera", tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788417/978841788683.gif", valors: ["Respecte per la natura", "Curiositat"], titol: "¡A jugar fuera!", autor: "Laurent Moreau", any: 2021,
  original: {"llengua": "francès"},
  traduccio: null,
  edicio: {"titol": "¡A jugar fuera!", "editorial": "Plataforma", "any": 2021, "detalls": "En castellà"},
  ordreLectura: 0.2, mecr: "A1", etapes: ["Primària"], curs: "1r – 3r de primària",
  generes: ["Natura i animals", "Coneixements"],
  alumne: "Dos germans avorrits surten a jugar i acaben travessant paisatges d'arreu del món. S'hi amaguen més de dues-centes cinquanta espècies d'animals.",
  mestre: "Uneix aventura i documentació. Les pàgines finals expliquen l'origen de cada espècie i si està en perill, un bon punt de partida per a una recerca."
},
{
  id: "lleo-felic", serie: "Llibres del lleó feliç", tipus: ["Conte il·lustrat", "Col·lecció de llibres"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9791399/979139909233.gif", valors: ["Por", "Amistat"], titol: "El lleó feliç", autor: "Louise Fatio i Roger Duvoisin", any: 1954,
  original: {"titol": "The Happy Lion", "llengua": "anglès"},
  traduccio: {"titol": "El lleó feliç", "editorial": "Lata de Sal", "any": 2026},
  ordreLectura: 0.2, mecr: "A1", etapes: ["Primària"], curs: "1r – 3r de primària",
  generes: ["Natura i animals", "Humor"],
  alumne: "Al zoo, tothom saluda amablement el lleó feliç. Un dia troba la porta oberta i surt a tornar la visita. Per què tothom fuig corrent?",
  mestre: "Clàssic que mostra com el context canvia la manera de mirar algú. Permet treballar la ironia i els prejudicis amb un vocabulari accessible."
},
{
  id: "final-felic", tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9791399/979139907194.gif", valors: ["Sentit crític", "Imaginació"], titol: "Final feliç!", autor: "Christian Voltz", any: 2026,
  original: {"llengua": "francès"},
  traduccio: {"titol": "Final feliç!", "editorial": "Corimbo", "any": 2026},
  ordreLectura: 0.2, mecr: "A1", etapes: ["Primària"], curs: "1r – 3r de primària",
  generes: ["Humor", "Llibre joc"],
  alumne: "Un homenet rondinaire controla des del peu de pàgina que el conte compleixi totes les normes. Però les històries no sempre obeeixen!",
  mestre: "Joc metaliterari sobre què s'espera d'un llibre infantil. Perfecte per parlar de narradors, de finals i de qui decideix com ha de ser una història."
},
{
  id: "si-truques-amb-platan", tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9791387/979138784781.gif", valors: ["Amistat", "Imaginació"], titol: "Si truques amb un plàtan-telèfon", autor: "Gideon Sterer i Emily Hughes", any: 2026,
  original: {"titol": "If You Call on a Banana Phone", "llengua": "anglès"},
  traduccio: {"titol": "Si truques amb un plàtan-telèfon", "editorial": "Animallibres", "any": 2026, "traductor": "Bel Olid"},
  ordreLectura: 0.2, mecr: "A1", etapes: ["Primària"], curs: "1r – 3r de primària",
  generes: ["Humor", "Fantasia"],
  alumne: "Si agafes un plàtan i fas veure que és un telèfon, qui et respondrà? Potser algú que viu lluny i també té ganes de parlar.",
  mestre: "Conversa imaginària que celebra el joc simbòlic. Es pot continuar escrivint i representant trucades entre companys amb objectes quotidians."
},
{
  id: "amiga-gallina", lletra: ["Lletra d'impremta"], tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788410/978841001637.gif", valors: ["Amistat", "Valentia"], titol: "Amiga gallina", autor: "Juan Arjona i París", any: 2025,
  original: {"llengua": "castellà"},
  traduccio: {"titol": "Amiga gallina", "editorial": "A buen paso", "any": 2025, "traductor": "Joana Morales Sabalete"},
  ordreLectura: 0.2, mecr: "A1", etapes: ["Primària"], curs: "1r – 3r de primària",
  generes: ["Aventures", "Humor"],
  alumne: "Un gos, un porc i una gallina no han sortit mai del corral. Dos es moren de ganes d'explorar, i la tercera no ho veu gens clar.",
  mestre: "Viatge en grup amb tres maneres diferents d'afrontar el desconegut. Permet parlar de la por sense etiquetar qui en té."
},
{
  id: "per-molts-anys", tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9791387/979138768620.gif", valors: ["Emocions", "Cura"], titol: "Per molts anys", autor: "Heena Baek", any: 2025,
  original: {"llengua": "coreà"},
  traduccio: {"titol": "Per molts anys", "editorial": "Kókinos", "any": 2025, "traductor": "Marga G. Borràs"},
  ordreLectura: 0.2, mecr: "A1", etapes: ["Primària"], curs: "1r – 3r de primària",
  generes: ["Fantàstic", "Vida quotidiana"],
  alumne: "La Zebra no té ganes de celebrar l'aniversari. La tieta li envia un armari màgic que cada dia li regala un vestit nou, i amb cada vestit passa alguna cosa.",
  mestre: "Tracta amb delicadesa la tristesa i el camí per retrobar les ganes. Les escenes fotografiades conviden a parlar de tècniques d'il·lustració."
},
{
  id: "millor-millor-amic", tipus: ["Conte il·lustrat", "Col·lecció de llibres"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788412/978841275026.gif", valors: ["Amistat", "Sentit crític"], titol: "Un millor millor amic", autor: "Olivier Tallec", any: 2024,
  original: {"llengua": "francès"},
  traduccio: {"titol": "Un millor millor amic", "editorial": "BiraBiro", "any": 2024},
  serie: "Llibres de l'esquirol d'Olivier Tallec", ordreLectura: 0.2, mecr: "A1", etapes: ["Primària"], curs: "1r – 3r de primària",
  generes: ["Humor"],
  alumne: "Un esquirol ha trobat un millor amic. O això creu! Però després en coneix un altre. Se'n pot tenir més d'un?",
  mestre: "Humor irònic sobre la necessitat de classificar els afectes. Els alumnes poden discutir què fa que un amic sigui un bon amic."
},
{
  id: "llibre-que-pot-llegir", tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788419/978841991333.gif", valors: ["Curiositat", "Raó i lògica"], titol: "El llibre que pot llegir la ment", autor: "Marianna Coppo", any: 2024,
  original: {"llengua": "anglès"},
  traduccio: {"titol": "El llibre que pot llegir la ment", "editorial": "Andana", "any": 2024, "traductor": "David Guinart Palomares"},
  ordreLectura: 0.2, mecr: "A1", etapes: ["Primària"], curs: "1r – 3r de primària",
  generes: ["Llibre joc", "Humor"],
  alumne: "La senyora Conill farà un truc: endevinarà què penses. Tria un personatge del públic, no ho diguis a ningú i segueix les instruccions.",
  mestre: "Joc de màgia que es basa en la lògica. Després de gaudir-lo, el grup pot investigar com funciona i explicar-ho per escrit."
},
{
  id: "gelats-lluna", tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788417/978841774277.gif", valors: ["Enginy", "Convivència"], titol: "Gelats de lluna", autor: "Heena Baek", any: 2022,
  original: {"llengua": "coreà"},
  traduccio: {"titol": "Gelats de lluna", "editorial": "Kókinos", "any": 2022, "traductor": "Anna Duesa Esmandia"},
  ordreLectura: 0.2, mecr: "A1", etapes: ["Primària"], curs: "1r – 3r de primària",
  generes: ["Fantàstic"],
  alumne: "Fa tanta calor que la lluna es fon. Una veïna recull les gotes i en fa gelats per a tothom. Però ara la lluna on és?",
  mestre: "Relat imaginatiu amb rerefons sobre el consum d'energia i la vida en comunitat. Les maquetes il·luminades mereixen una lectura atenta."
},
{
  id: "mimosa-sam-festi-jardi", tipus: ["Còmic", "Col·lecció de llibres"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788418/978841828828.gif", valors: ["Amistat", "Cura"], titol: "Mimosa i Sam. Un festí al jardí", autor: "Cathon", any: 2022,
  original: {"llengua": "francès"},
  traduccio: {"titol": "Mimosa i Sam. Un festí al jardí", "editorial": "Bindi Books", "any": 2022},
  serie: "Mimosa i Sam", ordreLectura: 0.2, mecr: "A1", etapes: ["Primària"], curs: "1r – 3r de primària",
  generes: ["Natura i animals", "Humor"],
  alumne: "La Mimosa i en Sam viuen al jardí i ajuden els animalons que hi tenen problemes. En aquesta aventura hi ha menjar i un misteri per resoldre.",
  mestre: "Còmic amb text breu i vinyetes grans, adequat per aprendre a llegir l'ordre de les seqüències. Bona porta d'entrada al gènere."
},
{
  id: "mica-mes", tipus: ["Conte il·lustrat", "Col·lecció de llibres"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788416/978841649083.gif", valors: ["Respecte per la natura", "Sentit crític"], titol: "Una mica més", autor: "Olivier Tallec", any: 2021,
  original: {"titol": "Un peu beaucoup", "llengua": "francès"},
  traduccio: {"titol": "Una mica més", "editorial": "BiraBiro", "any": 2021},
  serie: "Llibres de l'esquirol d'Olivier Tallec", ordreLectura: 0.2, mecr: "A1", etapes: ["Primària"], curs: "1r – 3r de primària",
  generes: ["Humor", "Natura i animals"],
  alumne: "L'esquirol cuida molt el seu arbre. Només n'agafa una pinya. I una altra. I potser una fulla... Quan és una mica i quan és massa?",
  mestre: "Sàtira molt clara sobre l'abús dels recursos. El contrast entre el que diu i el que fa el protagonista és ideal per treballar la ironia."
},
{
  id: "coses-chester", tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788412/978841246714.gif", valors: ["Amistat", "Respecte a la diferència"], titol: "Les coses d'en Chester", autor: "Kevin Henkes", any: 1988,
  original: {"titol": "Chester's Way", "llengua": "anglès"},
  traduccio: {"titol": "Les coses d'en Chester", "editorial": "Salòria", "any": 2022, "traductor": "Marc Donat Balcells"},
  ordreLectura: 0.2, mecr: "A1", etapes: ["Primària"], curs: "1r – 3r de primària",
  generes: ["Humor", "Vida quotidiana"],
  alumne: "En Chester i en Wilson ho fan tot igual i sempre de la mateixa manera. Fins que arriba al barri la Lilly, que té idees pròpies!",
  mestre: "Mostra amb gràcia com s'obre una amistat tancada. Útil quan arriba algú nou al grup o hi ha colles molt fixes."
},
{
  id: "dos-robots", lletra: ["Lletra de pal"], tipus: ["Còmic", "Col·lecció de llibres"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788411/978841158199.gif", valors: ["Amistat", "Curiositat"], titol: "Dos robots", autor: "Jaume Copons i Liliana Fortuny", any: 2025,
  edicio: {"titol": "Dos robots", "editorial": "Combel", "any": 2025},
  serie: "Rob i Ot", ordreLectura: 0.2, mecr: "A1", etapes: ["Primària"], curs: "1r – 3r de primària",
  generes: ["Humor", "Ciència-ficció"],
  alumne: "En Rob i l'Ot són dos robots petits que no saben res de res. L'Uma i la Buba els acolliran a casa i els ensenyaran com funciona tot.",
  mestre: "Primer còmic amb text breu. La ignorància dels robots permet explicar coses quotidianes com si fos la primera vegada."
},
{
  id: "berta-jo", lletra: ["Lletra d'impremta"], tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788411/978841158183.gif", valors: ["Créixer", "Por"], titol: "La Berta i jo", autor: "Beatrice Alemagna", any: 2025,
  original: {"llengua": "anglès"},
  traduccio: {"titol": "La Berta i jo", "editorial": "Combel", "any": 2025, "traductor": "Bel Olid"},
  ordreLectura: 0.2, mecr: "A1", etapes: ["Primària"], curs: "1r – 3r de primària",
  generes: ["Vida quotidiana", "Fantàstic"],
  alumne: "Una nena cau i es pela el genoll. Li surt una crosta, i ella li posa nom: Berta. Primer li fa nosa, però després... s'hi acostuma!",
  mestre: "Fa d'una ferida petita una història sobre el pas del temps. Permet parlar de com es curen les coses, les del cos i les altres."
},
{
  id: "llargaruda-menut", tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788410/978841038737.gif", valors: ["Respecte a la diferència", "Amistat"], titol: "La Llargaruda i el Menut", autor: "Barbara Brenner i Tomi Ungerer", any: 1966,
  original: {"titol": "Mr. Tall and Mr. Small", "llengua": "anglès"},
  traduccio: {"titol": "La Llargaruda i el Menut", "editorial": "Kalandraka", "any": 2026, "traductor": "Maria Lucchetti"},
  ordreLectura: 0.2, mecr: "A1", etapes: ["Primària"], curs: "1r – 3r de primària",
  generes: ["Natura i animals", "Humor"],
  alumne: "La Llargaruda és una girafa enorme i en Menut és un ratolí. Discuteixen qui té més avantatges. Però quan hi ha un incendi, caldrà ajudar-se.",
  mestre: "Debat enginyós amb arguments a favor de cada mida. Es pot convertir fàcilment en una activitat oral de discussió per parelles."
},
{
  id: "llop-nomes-vol-cantar", tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788418/978841868795.gif", valors: ["Convivència", "Identitat"], titol: "Llop només vol cantar", autor: "Pilar Serrano i Eugenia Ábalos", any: 2024,
  original: {"llengua": "castellà"},
  traduccio: {"titol": "Llop només vol cantar", "editorial": "Triqueta Verde", "any": 2024, "traductor": "Marina Huguet"},
  ordreLectura: 0.2, mecr: "A1", etapes: ["Primària"], curs: "1r – 3r de primària",
  generes: ["Humor", "Natura i animals"],
  alumne: "En Llop no vol fer por a ningú: ell només vol cantar! El problema és que els veïns no ho troben tan divertit.",
  mestre: "Tracta el soroll, el respecte i les aficions de cadascú. Permet dramatitzar una reunió de veïns per buscar-hi solucions."
},
{
  id: "soc-gos", tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788419/978841947523.gif", valors: ["Família", "Cura"], titol: "Soc un gos", autor: "Heena Baek", any: 2024,
  original: {"llengua": "coreà"},
  traduccio: {"titol": "Soc un gos", "editorial": "Kókinos", "any": 2024, "traductor": "Anna Duesa Esmandia"},
  ordreLectura: 0.2, mecr: "A1", etapes: ["Primària"], curs: "1r – 3r de primària",
  generes: ["Natura i animals", "Vida quotidiana"],
  alumne: "Soc un gos i visc amb una família humana. A les nits udolem tots alhora. Vols saber com és el meu dia, vist des d'aquí baix?",
  mestre: "Narrat des del punt de vista del gos, amb figures modelades i fotografiades. Molt útil per practicar el canvi de narrador."
},
{
  id: "clara", lletra: ["Lletra d'impremta"], tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788426/978842614888.gif", valors: ["Valentia", "Curiositat"], titol: "Clara", autor: "Marianna Coppo", any: 2024,
  original: {"llengua": "italià"},
  traduccio: {"titol": "Clara", "editorial": "Joventut", "any": 2024, "traductor": "Mireia Alegre Clanxet"},
  ordreLectura: 0.2, mecr: "A1", etapes: ["Primària"], curs: "1r – 3r de primària",
  generes: ["Fantàstic"],
  alumne: "La Clara és una bombeta i viu en un armari fosc. Un dia la posen en un fanal portàtil i surt a veure món. Què hi descobrirà?",
  mestre: "Protagonista poc habitual per a una història de creixement. Va bé per parlar de la foscor i de com la imaginació la pot omplir."
},
{
  id: "tres-cabretes-trol", tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788418/978841876238.gif", valors: ["Enginy", "Ambició"], titol: "Les tres cabretes i el trol", autor: "Mac Barnett i Jon Klassen", any: 2022,
  original: {"titol": "The Three Billy Goats Gruff", "llengua": "anglès"},
  traduccio: {"titol": "Les tres cabretes i el trol", "editorial": "Andana", "any": 2022, "traductor": "Antonio Diaz"}, notaTraduccio: "Edició en valencià.",
  ordreLectura: 0.2, mecr: "A1", etapes: ["Primària"], curs: "1r – 3r de primària",
  generes: ["Contes", "Humor"],
  alumne: "Sota el pont viu un trol afamat. Passa una cabreta, i després una de més grossa, i després... Potser el trol hauria hagut de conformar-se!",
  mestre: "Versió del conte tradicional noruec amb rimes i molt d'humor. Es pot comparar amb altres versions i llegir a diverses veus. L'edició és en valencià."
},
{
  id: "tigre", tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788418/978841890043.gif", valors: ["Amistat", "Llibertat"], titol: "Tigre", autor: "Jan Jutte", any: 2023,
  original: {"titol": "Tijger", "llengua": "neerlandès"},
  traduccio: {"titol": "Tigre", "editorial": "entreDos", "any": 2023, "traductor": "Maria Rosich"},
  ordreLectura: 0.2, mecr: "A1", etapes: ["Primària"], curs: "1r – 3r de primària",
  generes: ["Natura i animals"],
  alumne: "La Josefina troba un tigre al bosc i se l'emporta a casa. Són molt feliços, però a poc a poc el tigre perd les ratlles. Què li passa?",
  mestre: "Història commovedora sobre estimar algú sense posseir-lo. Permet parlar de l'enyorança i del que és bo per a l'altre."
},
{
  id: "piratas-jardin", tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788412/978841234005.gif", valors: ["Imaginació", "Curiositat"], titol: "Piratas en el jardín", autor: "Atak", any: 2023,
  original: {"llengua": "alemany"},
  traduccio: null,
  edicio: {"titol": "Piratas en el jardín", "editorial": "Libros del Zorro Rojo", "any": 2023, "detalls": "En castellà"},
  ordreLectura: 0.2, mecr: "A1", etapes: ["Primària"], curs: "1r – 3r de primària",
  generes: ["Aventures", "Llibre joc"],
  alumne: "Al jardí hi ha pirates! Cada pàgina té una sola paraula i un dibuix ple de detalls. La història completa l'has de descobrir tu.",
  mestre: "Amb una paraula per pàgina, tot el pes és a la imatge. Va bé per construir relats orals i ampliar vocabulari en castellà."
},
{
  id: "berbena-colibri", lletra: ["Lletra d'impremta"], tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788418/978841897234.gif", valors: ["Amistat", "Respecte a la diferència"], titol: "Berbena i Colibrí", autor: "Fran Pintadera i Ana Sender", any: 2023,
  original: {"llengua": "castellà"},
  traduccio: {"titol": "Berbena i Colibrí", "editorial": "Akiara Books", "any": 2023, "traductor": "Elena Martín Valls"},
  ordreLectura: 0.2, mecr: "A1", etapes: ["Primària"], curs: "1r – 3r de primària",
  generes: ["Natura i animals", "Poesia"],
  alumne: "La Berbena és una planta i no es mou mai. El Colibrí no para quiet. Cada dia parlen una estona i s'expliquen com veuen el món.",
  mestre: "Diàleg entre el moviment i la calma, amb un to filosòfic accessible. Convida a preguntar-se què ens perdem quan anem de pressa."
},
{
  id: "per-molts-anys-granero", tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788412/978841258059.gif", valors: ["Amistat", "Enginy"], titol: "Per molts anys!", autor: "Nono Granero", any: 2023,
  original: {"llengua": "castellà"},
  traduccio: {"titol": "Per molts anys!", "editorial": "A Fin de Cuentos", "any": 2023, "traductor": "Daniel Cortés Coronas"},
  ordreLectura: 0.2, mecr: "A1", etapes: ["Primària"], curs: "1r – 3r de primària",
  generes: ["Humor"],
  alumne: "Quatre amics fan anys el mateix dia i cadascú espera el seu regal. Però ningú no n'ha preparat cap! Es pot fer festa igualment?",
  mestre: "Conte sobre rebre i donar. Fa evident com de fàcil és pensar només en un mateix i com es pot arreglar plegats."
},
{
  id: "george-martha", serie: "En George i la Martha", tipus: ["Recull de contes", "Col·lecció de llibres"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788412/978841258292.gif", valors: ["Amistat", "Bondat"], titol: "En George i la Martha", autor: "James Marshall", any: 1972,
  original: {"titol": "George and Martha", "llengua": "anglès"},
  traduccio: {"titol": "En George i la Martha", "editorial": "Salòria", "any": 2024, "traductor": "Marc Donat Balcells"},
  ordreLectura: 0.2, mecr: "A1", etapes: ["Primària"], curs: "1r – 3r de primària",
  generes: ["Humor", "Natura i animals"],
  alumne: "En George i la Martha són dos hipopòtams i són grans amics. En cinc històries molt curtes veuràs que dir la veritat a un amic no sempre és fàcil.",
  mestre: "Històries mínimes amb un humor molt precís. Excel·lents per a primers lectors i per parlar de sinceritat i intimitat entre amics."
},
{
  id: "vols-nova-caseta-demana", tipus: ["Llibre il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788418/978841890076.gif", valors: ["Enginy", "Respecte a la diferència"], titol: "Vols una nova caseta? Demana-la a la Henrietta!", autor: "George Mendoza i Doris Susan Smith", any: 1981,
  original: {"titol": "Need a House? Call Ms. Mouse!", "llengua": "anglès"},
  traduccio: {"titol": "Vols una nova caseta? Demana-la a la Henrietta!", "editorial": "entreDos", "any": 2024, "traductor": "Marc Donat"},
  ordreLectura: 0.2, mecr: "A1", etapes: ["Primària"], curs: "1r – 3r de primària",
  generes: ["Natura i animals"],
  alumne: "La Henrietta és una rateta arquitecta. Els animals li demanen casa i ella les fa totes diferents: en un arbre, sota l'aigua...",
  mestre: "Ideal per treballar hàbitats, plànols i necessitats de cada client. Es pot acabar dissenyant una casa per a un altre animal."
},
{
  id: "meravellos-barret-maria", tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788412/978841285471.gif", valors: ["Imaginació", "Desigualtat"], titol: "El meravellós barret de la Maria", autor: "Satoshi Kitamura", any: 2009,
  original: {"titol": "Millie's Marvellous Hat", "llengua": "anglès"},
  traduccio: {"titol": "El meravellós barret de la Maria", "editorial": "Corimbo", "any": 2024},
  ordreLectura: 0.2, mecr: "A1", etapes: ["Primària"], curs: "1r – 3r de primària",
  generes: ["Fantasia", "Vida quotidiana"],
  alumne: "La Maria vol un barret però no té diners. El botiguer li dona una capsa buida: a dins hi ha el barret que ella s'imagini. De plomes? De pastissos?",
  mestre: "Celebra la imaginació com a riquesa de tothom. Porta directament a dibuixar i descriure el barret de cada alumne."
},
{
  id: "otto-punxa", lletra: ["Lletra d'impremta"], tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788410/978841001621.gif", valors: ["Cura", "Perseverança"], titol: "Otto i Punxa", autor: "Uxue Juárez i Neus Caamaño", any: 2024,
  original: {"llengua": "castellà"},
  traduccio: {"titol": "Otto i Punxa", "editorial": "A buen paso", "any": 2024, "traductor": "Joana Morales"},
  ordreLectura: 0.2, mecr: "A1", etapes: ["Primària"], curs: "1r – 3r de primària",
  generes: ["Vida quotidiana", "Natura i animals"],
  alumne: "A l'escola cadascú té un cactus. El de l'Arlet ha florit, però el de l'Otto no. Què més pot fer perquè en Punxa sigui feliç?",
  mestre: "Tracta la paciència i l'afecte per un ésser viu. Fàcil d'enllaçar amb la cura d'una planta a l'aula i el seu diari d'observació."
},
{
  id: "regal-hivern", tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788412/978841291473.gif", valors: ["Família", "Alegria"], titol: "Un regal d'hivern", autor: "Concha Pasamar", any: 2024,
  original: {"llengua": "castellà"},
  traduccio: {"titol": "Un regal d'hivern", "editorial": "Bookolia", "any": 2024, "traductor": "Xavier Farré"},
  ordreLectura: 0.2, mecr: "A1", etapes: ["Primària"], curs: "1r – 3r de primària",
  generes: ["Vida quotidiana", "Natura i animals"],
  alumne: "Avui farà fred, i un nen espera que nevi. Se'n va al llit amb aquesta esperança. I demà?",
  mestre: "Àlbum breu i sensorial sobre l'espera i la primera neu. Es pot llegir a l'hivern i escriure-hi textos amb els cinc sentits."
},
{
  id: "volta-mon-paper", tipus: ["Llibre de coneixements", "Llibre il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788418/978841828492.gif", valors: ["Coneixement", "Curiositat"], titol: "La volta al món en paper", autor: "Martina Manyà", any: 2023,
  original: {"llengua": "portuguès"},
  traduccio: {"titol": "La volta al món en paper", "editorial": "Bookolia", "any": 2023, "traductor": "Pere Comellas Casanova"},
  ordreLectura: 0.4, mecr: "A1", etapes: ["Primària"], curs: "2n – 4t de primària",
  generes: ["Coneixements", "Històrica"],
  alumne: "D'on ve el paper? Primer cal un núvol, després la pluja i un arbre. Viatja d'Egipte al Japó i a Europa per descobrir-ne la història.",
  mestre: "Text informatiu amb fil narratiu que uneix ciència i història. Acompanya bé un taller de reciclatge o de fabricació de paper."
},
{
  id: "conill-sato", tipus: ["Recull de contes"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788416/978841642760.gif", valors: ["Imaginació", "Respecte per la natura"], titol: "El conill Sato", autor: "Yuki Ainoya", any: 2023,
  original: {"llengua": "japonès"},
  traduccio: {"titol": "El conill Sato", "editorial": "Pastel de Luna", "any": 2023, "traductor": "Natalia Asano"},
  ordreLectura: 0.4, mecr: "A1", etapes: ["Primària"], curs: "2n – 4t de primària",
  generes: ["Fantasia", "Contes"],
  alumne: "Un dia, en Haneru Sato es va convertir en conill. Des d'aleshores pot obrir finestres dins dels bassals i entrar dins d'una nou. Set històries molt estranyes i boniques.",
  mestre: "Set relats curts i poètics que es poden llegir per separat. Funcionen bé per parlar del fantàstic en les coses petites i escriure una metamorfosi pròpia."
},
{
  id: "tami-maquinista", tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788412/978841208084.gif", valors: ["Superació", "Curiositat"], titol: "Tami, el maquinista", autor: "Núria Parera i Dani Torrent", any: 2021,
  original: {},
  traduccio: {"titol": "Tami, el maquinista", "editorial": "Babulinka Llibres", "any": 2021},
  ordreLectura: 0.4, mecr: "A1", etapes: ["Primària"], curs: "2n – 4t de primària",
  generes: ["Aventures"],
  alumne: "En Tami és el millor maquinista de tren, sempre seguint les vies. Un dia el tren descarrila i ell descobreix que hi ha altres maneres d'avançar.",
  mestre: "Relat sobre què fem quan els plans es trenquen. Es pot parlar de l'error com a oportunitat i de què vol dir sortir del camí conegut."
},
{
  id: "gent-meva-escala", tipus: ["Poesia", "Llibre il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788418/978841855811.gif", valors: ["Convivència", "Imaginació"], titol: "La gent de la meva escala", autor: "Roser Ros i Maria Girón", any: 2021,
  edicio: {"titol": "La gent de la meva escala", "editorial": "Kalandraka", "any": 2021},
  ordreLectura: 0.4, mecr: "A1", etapes: ["Primària"], curs: "2n – 4t de primària",
  generes: ["Poesia"],
  alumne: "Qui viu en aquesta escala? Puja del carrer fins al terrat i truca a cada porta: a cada replà hi trobaràs un veí curiós i un poema.",
  mestre: "Poemari que segueix l'arquitectura d'un edifici. Bona base per a un projecte sobre els veïns, amb un poema per porta fet pels alumnes."
},
{
  id: "dia-amb-mus", tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788418/978841818723.gif", valors: ["Solitud", "Convivència"], titol: "Un dia amb en Mus", autor: "Claire Lebourg", any: 2020,
  original: {"llengua": "francès"},
  traduccio: {"titol": "Un dia amb en Mus", "editorial": "Blackie Books", "any": 2020, "traductor": "Yannick Garcia"},
  ordreLectura: 0.4, mecr: "A1", etapes: ["Primària"], curs: "2n – 4t de primària",
  generes: ["Vida quotidiana", "Natura i animals"],
  alumne: "En Mus viu tranquil davant del mar i recull els tresors que porten les onades. Un matí, a la platja hi apareix algú que no esperava.",
  mestre: "Primera novel·la molt il·lustrada, amb capítols curts i ritme pausat. Planteja amb subtilesa la solitud volguda, l'hospitalitat i els límits."
},
{
  id: "passatgers", tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788416/978841642795.gif", valors: ["Respecte per la natura", "Coneixement"], titol: "Els passatgers", autor: "Yoko Mori", any: 2026,
  original: {},
  traduccio: {"titol": "Els passatgers", "editorial": "Pastel de Luna", "any": 2026, "traductor": "Albert Nolla"},
  ordreLectura: 0.4, mecr: "A1", etapes: ["Primària"], curs: "2n – 4t de primària",
  generes: ["Natura i animals", "Fantàstic"],
  alumne: "Un nen recorre els vagons d'un tren ple de passatgers estranys: un dodo, un os polar, un grup de coloms... Cap a on van tots?",
  mestre: "El tren és una metàfora de l'extinció d'espècies. Convé llegir-lo en grup i investigar després la història real d'algun dels passatgers."
},
{
  id: "cap-cabanya-cap-arbre", tipus: ["Còmic", "Col·lecció de llibres"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788419/978841960535.gif", valors: ["Amistat", "Imaginació"], titol: "En cap de Cabanya i en cap d'Arbre", autor: "Scott Campbell", any: 2025,
  original: {"titol": "Cabin Head and Tree Head", "llengua": "anglès"},
  traduccio: {"titol": "En cap de Cabanya i en cap d'Arbre", "editorial": "Andana", "any": 2025, "traductor": "Yannick Garcia Porres"},
  serie: "En cap de Cabanya i en cap d'Arbre", ordreLectura: 0.4, mecr: "A1", etapes: ["Primària"], curs: "2n – 4t de primària",
  generes: ["Humor"],
  alumne: "Un duu una cabana al cap i l'altre, un arbre. En cap de Cabanya i en cap d'Arbre són amics i converteixen qualsevol cosa petita en un joc.",
  mestre: "Còmic d'episodis curts per a primers lectors autònoms. Diàlegs clars i un humor que neix de les diferències entre tots dos amics."
},
{
  id: "ou-closca", tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788409/978840992492.gif", valors: ["Imaginació", "Cura"], titol: "Un ou a la closca", autor: "Henrique Coser Moreira i Joana Barata", any: 2026,
  original: {"llengua": "portuguès"},
  traduccio: {"titol": "Un ou a la closca", "editorial": "La Topera", "any": 2026, "traductor": "Tina Vallès"},
  ordreLectura: 0.4, mecr: "A1", etapes: ["Primària"], curs: "2n – 4t de primària",
  generes: ["Humor", "Fantàstic"],
  alumne: "En Quico corre per casa, cau i li surt un ou a la closca. Un ou de què? De gall, d'estruç, de tortuga? Caldrà cuidar-lo fins que s'obri.",
  mestre: "Juga amb el doble sentit d'un nyanyo i amb l'espera. Va bé per formular hipòtesis i treballar expressions figurades."
},
{
  id: "consultori-senyora-ainou", lletra: ["Lletra d'impremta"], tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9791387/979138761409.gif", valors: ["Imaginació", "Bondat"], titol: "El consultori de la senyora Ainou", autor: "Meritxell Martí i Rocio Bonilla", any: 2025,
  edicio: {"titol": "El consultori de la senyora Ainou", "editorial": "Flamboyant", "any": 2025},
  ordreLectura: 0.4, mecr: "A1", etapes: ["Primària"], curs: "2n – 4t de primària",
  generes: ["Humor", "Contes"],
  alumne: "La gent escriu a la senyora Ainou per demanar-li consell. Com es comença un conte? Què es pot fer quan tens fred? Ella té resposta per a tot.",
  mestre: "Bon model per treballar la carta i la resposta. Els alumnes poden obrir un consultori de classe i contestar per torns."
},
{
  id: "dona-multiplicada-o-dividida", lletra: ["Lletra d'impremta"], tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9791399/979139903685.gif", valors: ["Igualtat de gènere", "Cura"], titol: "La dona multiplicada (o dividida)", autor: "Elena Losada i Amanda Mijangos", any: 2025,
  original: {"llengua": "castellà"},
  traduccio: {"titol": "La dona multiplicada (o dividida)", "editorial": "Ekaré", "any": 2025, "traductor": "Teresa Duran"},
  ordreLectura: 0.4, mecr: "A1", etapes: ["Primària"], curs: "2n – 4t de primària",
  generes: ["Fantàstic"],
  alumne: "Una dona treballa tant que voldria ser moltes. Un dia, del mirall en surt una altra d'idèntica, i després una altra... però cada cop són més petites.",
  mestre: "Paràbola sobre el repartiment de les tasques i el cansament de qui cuida. Bona per revisar qui fa què a casa i a l'escola."
},
{
  id: "petit-lleo", tipus: ["Llibre il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788410/978841038710.gif", valors: ["Llibertat", "Família"], titol: "El petit lleó", autor: "Jacques Prévert i Ylla", any: 1947,
  original: {"titol": "Le Petit Lion", "llengua": "francès"},
  traduccio: {"titol": "El petit lleó", "editorial": "Kalandraka", "any": 2025, "traductor": "Teresa Duran"},
  ordreLectura: 0.4, mecr: "A1", etapes: ["Primària"], curs: "2n – 4t de primària",
  generes: ["Natura i animals"],
  alumne: "Un cadell de lleó viu al circ i somia la selva que li explica la mare. Un dia aconsegueix escapar-se. És el món com se l'imaginava?",
  mestre: "Text literari que acompanya fotografies en blanc i negre. Interessant per parlar de la captivitat i d'un altre temps de la fotografia d'animals."
},
{
  id: "pataslargas-misterio-profundidades", serie: "Pataslargas", tipus: ["Còmic", "Col·lecció de llibres"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788419/978841973744.gif", valors: ["Curiositat", "Valentia"], titol: "Pataslargas y el misterio de las profundidades", autor: "Matthias Picard", any: 2025,
  original: {"llengua": "francès"},
  traduccio: null,
  edicio: {"titol": "Pataslargas y el misterio de las profundidades", "editorial": "Fulgencio Pimentel", "any": 2025, "detalls": "En castellà. Traducció de Joana Carro Pérez"},
  ordreLectura: 0.4, mecr: "A1", etapes: ["Primària"], curs: "2n – 4t de primària",
  generes: ["Aventures", "Sense paraules"],
  alumne: "Posa't les ulleres 3D i baixa amb en Pataslargas al centre d'una illa misteriosa. Avencs, cristalls i ratpenats t'esperen a cada pàgina.",
  mestre: "Còmic en relleu que es llegeix sobretot amb la vista. Va bé per descriure espais i per a lectors que se senten lluny del text."
},
{
  id: "finestres", lletra: ["Lletra d'impremta"], tipus: ["Poesia", "Llibre il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788410/978841001611.gif", valors: ["Imaginació", "Curiositat"], titol: "Finestres", autor: "Dani Espresate i Marta Comín", any: 2024,
  original: {},
  traduccio: {"titol": "Finestres", "editorial": "A buen paso", "any": 2024},
  ordreLectura: 0.4, mecr: "A1", etapes: ["Primària"], curs: "2n – 4t de primària",
  generes: ["Poesia"],
  alumne: "Des d'una finestra es pot veure tot un món. En aquests poemes en trobaràs de moltes menes: de casa, del cotxe o del tren.",
  mestre: "Poemari que combina haikus, diàlegs i un cal·ligrama. Ideal per comparar formes i escriure un poema des d'una finestra de l'escola."
},
{
  id: "aprenent-bruixot", tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788412/978841260346.gif", valors: ["Deure", "Ambició"], titol: "L'aprenent de bruixot", autor: "Barbara Hazen i Tomi Ungerer", any: 1969,
  original: {"titol": "The Sorcerer's Apprentice", "llengua": "anglès"},
  traduccio: {"titol": "L'aprenent de bruixot", "editorial": "El Dimoni Pelut", "any": 2024, "traductor": "Arnau Ferre Samon i Laura Obradors Noguera"},
  ordreLectura: 0.4, mecr: "A1", etapes: ["Primària"], curs: "2n – 4t de primària",
  generes: ["Fantasia", "Contes"],
  alumne: "En Humboldt és aprenent de bruixot i està tip de carregar aigua. Quan el mestre se'n va, prova un encanteri. Començar-lo és fàcil, però com s'atura?",
  mestre: "Versió il·lustrada d'una història que també va explicar Goethe. Es pot relacionar amb la música de Dukas i amb la responsabilitat de fer servir allò que no controlem."
},
{
  id: "tribu-kai-dansa-comptaambi", tipus: ["Novel·la", "Col·lecció de llibres"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788419/978841940198.gif", valors: ["Família", "Valentia"], titol: "La tribu de la Kai. La dansa del comptaambi", autor: "Raquel Díaz Reguera i Lucía Serrano", any: 2024,
  original: {"llengua": "castellà"},
  traduccio: {"titol": "La tribu de la Kai. La dansa del comptaambi", "editorial": "Flamboyant", "any": 2024, "traductor": "Maria Callís"},
  serie: "La tribu de la Kai", ordreLectura: 0.4, mecr: "A1", etapes: ["Primària"], curs: "2n – 4t de primària",
  generes: ["Històrica", "Aventures"],
  alumne: "La Lia és una nena de la prehistòria que se separa de la seva tribu durant una pluja d'estrelles. Amb qui es trobarà pel camí?",
  mestre: "Novel·la de capítols curts i il·lustració a cada pàgina, amb una protagonista que narra. Pot introduir el tema de la prehistòria tot separant realitat i ficció."
},
{
  id: "os-pia-picnic-altres", tipus: ["Recull de contes", "Col·lecció de llibres"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788410/978841002509.gif", valors: ["Amistat", "Convivència"], titol: "Os i Pia. El pícnic i altres contes", autor: "Jarvis", any: 2023,
  original: {"titol": "Bear and Bird: The Picnic and Other Stories", "llengua": "anglès"},
  traduccio: {"titol": "Os i Pia. El pícnic i altres contes", "editorial": "Blackie Books", "any": 2024, "traductor": "Yannick Garcia"},
  serie: "Os i Pia", ordreLectura: 0.4, mecr: "A1", etapes: ["Primària"], curs: "2n – 4t de primària",
  generes: ["Humor", "Natura i animals"],
  alumne: "L'Os i la Pia són molt amics, però no sempre s'entenen. Aniran de pícnic, pintaran i trobaran una manta suavíssima. Quatre històries per llegir tu sol.",
  mestre: "Quatre relats independents de lectura fàcil. Cada conflicte neix d'un malentès, i això facilita parlar de com ens expliquem les coses."
},
{
  id: "claude-morino-malediccio", tipus: ["Còmic", "Col·lecció de llibres"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788417/978841757583.gif", valors: ["Amistat", "Convivència"], titol: "Claude i Morino. La maledicció", autor: "Adrien Albert", any: 2020,
  original: {"llengua": "francès"},
  traduccio: {"titol": "Claude i Morino. La maledicció", "editorial": "Astiberri", "any": 2020, "traductor": "Adriana Plujà Banal"},
  serie: "Claude i Morino", ordreLectura: 0.4, mecr: "A1", etapes: ["Primària"], curs: "2n – 4t de primària",
  generes: ["Humor", "Fantàstic"],
  alumne: "En Morino desperta sense voler un petit esquelet verd que dormia sota la seva rulot. Es diu Claude, té molta curiositat i no el deixa mai sol.",
  mestre: "Història en capítols curts amb un humor desvergonyit. Molt útil per fer el pas de l'àlbum a lectures una mica més llargues."
},
{
  id: "nina-milo-dia-pesca", lletra: ["Lletra d'impremta"], tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788426/978842614786.gif", valors: ["Amistat", "Enginy"], titol: "Nina i Milo. Un dia de pesca", autor: "Marianne Dubuc", any: 2022,
  original: {"llengua": "francès"},
  traduccio: {"titol": "Nina i Milo. Un dia de pesca", "editorial": "Joventut", "any": 2022, "traductor": "Raquel Solà i Garcia"},
  ordreLectura: 0.4, mecr: "A1", etapes: ["Primària"], curs: "2n – 4t de primària",
  generes: ["Llibre joc", "Aventures"],
  alumne: "La Nina i en Milo surten a pescar i, de cop, en Milo surt volant! Què ha passat? Ara ets tu qui decideix per on continua la història.",
  mestre: "Llibre de tria amb diversos recorreguts. Permet comparar camins i construir a classe un relat amb bifurcacions."
},
{
  id: "petit-robot-fusta-princesa", tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788418/978841862143.gif", valors: ["Família", "Valentia"], titol: "El petit robot de fusta i la princesa tronc", autor: "Tom Gauld", any: 2021,
  original: {"titol": "The Little Wooden Robot and the Log Princess", "llengua": "anglès"},
  traduccio: {"titol": "El petit robot de fusta i la princesa tronc", "editorial": "Salamandra Graphic", "any": 2022},
  ordreLectura: 0.4, mecr: "A1", etapes: ["Primària"], curs: "2n – 4t de primària",
  generes: ["Contes", "Fantasia"],
  alumne: "El rei i la reina tenen un robot de fusta i una princesa que, quan dorm, es converteix en tronc. Un dia el tronc desapareix i el robot surt a buscar-lo.",
  mestre: "Conte de fades modern amb estructura clàssica i germans que s'ajuden. Les aventures només insinuades són una invitació perfecta a escriure."
},
{
  id: "som-animals-humans", lletra: ["Lletra d'impremta"], tipus: ["Llibre de coneixements", "Llibre il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788412/978841241666.gif", valors: ["Identitat", "Coneixement"], titol: "Som animals humans", autor: "Rosie Haine", any: 2022,
  original: {"titol": "We Are Human Animals", "llengua": "anglès"},
  traduccio: {"titol": "Som animals humans", "editorial": "Ekaré", "any": 2022, "traductor": "Marta Gil Santacana"},
  ordreLectura: 0.4, mecr: "A1", etapes: ["Primària"], curs: "2n – 4t de primària",
  generes: ["Coneixements", "Històrica"],
  alumne: "Fa milers d'anys els humans caçaven, dibuixaven, reien i miraven el cel. En què ens assemblem encara a aquelles persones?",
  mestre: "Acosta la prehistòria a través del que tenim en comú. Serveix per obrir un projecte i situar l'ésser humà com un animal més."
},
{
  id: "ardillas-no-comen-rosquillas", serie: "Norma y Panchi", tipus: ["Còmic", "Col·lecció de llibres"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788467/978846795196.gif", valors: ["Amistat", "Enginy"], titol: "Las ardillas (no) comen rosquillas", autor: "Mika Song", any: 2020,
  original: {"titol": "Donut Feed the Squirrels", "llengua": "anglès"},
  traduccio: null,
  edicio: {"titol": "Las ardillas (no) comen rosquillas", "editorial": "Norma", "any": 2022, "detalls": "En castellà"},
  ordreLectura: 0.4, mecr: "A1", etapes: ["Primària"], curs: "2n – 4t de primària",
  generes: ["Humor", "Natura i animals"],
  alumne: "La Norma i la Panchi són esquirols i es moren per les rosquilles. Com que el venedor no els en vol donar, preparen un pla molt arriscat.",
  mestre: "Còmic de ritme ràpid i trama de robatori en clau còmica. Es pot treballar la planificació d'una acció i la relació causa-efecte."
},
{
  id: "os-murmuri-vent", tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788426/978842614760.gif", valors: ["Valentia", "Identitat"], titol: "L'Os i el murmuri del vent", autor: "Marianne Dubuc", any: 2022,
  original: {"titol": "L'Ours et le murmure du vent", "llengua": "francès"},
  traduccio: {"titol": "L'Os i el murmuri del vent", "editorial": "Joventut", "any": 2022, "traductor": "Pau Joan Hernández"},
  ordreLectura: 0.4, mecr: "A1", etapes: ["Primària"], curs: "2n – 4t de primària",
  generes: ["Natura i animals"],
  alumne: "L'Os té una casa bonica i bons amics. Però el vent li diu que és hora de marxar. Deixa-ho tot i camina sense saber on arribarà.",
  mestre: "Àlbum llarg i contemplatiu sobre el canvi. Va molt bé per parlar de comiats, de decisions i del que ens emportem quan comencem de nou."
},
{
  id: "desventures-porc-magistral-biblioteca", lletra: ["Lletra d'impremta"], tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788418/978841882194.gif", valors: ["Deure", "Enginy"], titol: "Desventures d'un porc magistral a la Biblioteca Nacional", autor: "Marta Azcona i Anna Font", any: 2024,
  original: {"llengua": "castellà"},
  traduccio: {"titol": "Desventures d'un porc magistral a la Biblioteca Nacional", "editorial": "Takatuka", "any": 2024, "traductor": "Roser Rimbau"},
  ordreLectura: 0.4, mecr: "A1", etapes: ["Primària"], curs: "2n – 4t de primària",
  generes: ["Humor"],
  alumne: "La bibliotecària té migranya i deixa els llibres a càrrec d'un porc. Aleshores hi entra una colla d'animals i ho embruten tot. Com ho arreglarà?",
  mestre: "Embolic en cadena amb llenguatge viu i vocabulari ric. Bon llibre per obrir la conversa sobre com cuidem la biblioteca."
},
{
  id: "jan-gran", tipus: ["Novel·la", "Col·lecció de llibres"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788410/978841032315.gif", valors: ["Enginy", "Raó i lògica"], titol: "Jan el Gran", autor: "Marjorie Weinman Sharmat i Marc Simont", any: 1972,
  original: {"titol": "Nate the Great", "llengua": "anglès"},
  traduccio: {"titol": "Jan el Gran", "editorial": "Blackie Books", "any": 2025, "traductor": "Yannick Garcia"},
  serie: "Jan el Gran", ordreLectura: 0.4, mecr: "A1", etapes: ["Primària"], curs: "2n – 4t de primària",
  generes: ["Detectivesca", "Humor"],
  alumne: "En Jan el Gran és detectiu, treballa sol i adora les creps. Una amiga ha perdut un dibuix, i ell seguirà totes les pistes fins a trobar-lo.",
  mestre: "Frases curtes i un misteri proporcionat: molt recomanable per a les primeres novel·les. Es poden anotar pistes i formular hipòtesis abans del final."
},
{
  id: "sobrenom", tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788410/978841020826.gif", valors: ["Pertinença", "Identitat"], titol: "El sobrenom", autor: "Gilles Baum i Mercè Galí", any: 2025,
  original: {"llengua": "francès"},
  traduccio: {"titol": "El sobrenom", "editorial": "Jaguar", "any": 2025},
  ordreLectura: 0.4, mecr: "A1", etapes: ["Primària"], curs: "2n – 4t de primària",
  generes: ["Vida quotidiana", "Humor"],
  alumne: "A la colla d'en Blai tothom té un sobrenom, menys ell. Està disposat a fer el que calgui per guanyar-se'n un de ben bo.",
  mestre: "Tracta la necessitat de ser acceptat pel grup. Dona peu a distingir entre els sobrenoms que agraden i els que fan mal."
},
{
  id: "senyor-perez", tipus: ["Llibre de coneixements", "Llibre il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788419/978841947596.gif", valors: ["Curiositat", "Imaginació"], titol: "El senyor Pérez", autor: "Andrea Antinori", any: 2025,
  original: {"llengua": "italià"},
  traduccio: {"titol": "El senyor Pérez", "editorial": "Kókinos", "any": 2025, "traductor": "Marga G. Borràs"},
  ordreLectura: 0.4, mecr: "A1", etapes: ["Primària"], curs: "2n – 4t de primària",
  generes: ["Humor", "Coneixements"],
  alumne: "Qui és en realitat el senyor que s'emporta les dents? Aquest llibre investiga on viu, com treballa i què en fa, de tantes dents.",
  mestre: "Fals documental que imita el to d'un informe. Permet comparar text informatiu i ficció i escriure l'estudi d'un altre personatge imaginari."
},
{
  id: "on-es-nuc", tipus: ["Còmic"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788418/978841890093.gif", valors: ["Compassió", "Família"], titol: "On és el Nuc?", autor: "Émilie Boré i Vincent Di Silvestro", any: 2025,
  original: {"llengua": "francès"},
  traduccio: {"titol": "On és el Nuc?", "editorial": "entreDos", "any": 2025, "traductor": "Maria Lucchetti"},
  ordreLectura: 0.4, mecr: "A1", etapes: ["Primària"], curs: "2n – 4t de primària",
  generes: ["Vida quotidiana"],
  alumne: "En Nuc, el gat, ja no hi és. Els pares s'inventen excuses, cada vegada més estranyes. Però potser el nen entén més coses del que es pensen.",
  mestre: "Àlbum en format de còmic sobre la mort d'una mascota. Útil per parlar del dol i de com expliquem les coses difícils. Convé llegir-lo abans de compartir-lo."
},
{
  id: "sa-altesa-llim-princesa", lletra: ["Lletra d'impremta"], tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788410/978841001629.gif", valors: ["Família", "Por"], titol: "Sa Altesa Llim, Princesa de Fang", autor: "Beatrice Alemagna", any: 2025,
  original: {},
  traduccio: {"titol": "Sa Altesa Llim, Princesa de Fang", "editorial": "A buen paso", "any": 2025, "traductor": "Maria Luna Cuberta"},
  ordreLectura: 0.4, mecr: "A1", etapes: ["Primària"], curs: "2n – 4t de primària",
  generes: ["Fantasia"],
  alumne: "La Yuki està furiosa perquè el seu germà no li fa cas. Llança les claus de casa per una claveguera i acaba en un món de fang i de llim.",
  mestre: "Viatge simbòlic a la ràbia i la gelosia entre germans. Admet diverses lectures i és bo per parlar de què fem quan ens sentim invisibles."
},
{
  id: "tot-esperant-barbars", tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9791387/979138784783.gif", valors: ["Por", "Sentit crític"], titol: "Tot esperant els bàrbars", autor: "Olivier Tallec", any: 2026,
  original: {"llengua": "francès"},
  traduccio: {"titol": "Tot esperant els bàrbars", "editorial": "Animallibres", "any": 2026, "traductor": "Teresa Duran Armengol"},
  ordreLectura: 0.4, mecr: "A1", etapes: ["Primària"], curs: "2n – 4t de primària",
  generes: ["Humor"],
  alumne: "Tothom diu que venen els Bàrbars. Ningú no sap quan ni per on, però la ciutat ja es prepara. I si no arriben mai?",
  mestre: "Sàtira sobre els rumors i la por de l'altre, amb un títol que fa pensar en el poema de Kavafis. Adequada per parlar de notícies falses."
},
{
  id: "zoo-literari", tipus: ["Poesia", "Llibre il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9791399/979139914102.gif", valors: ["Imaginació", "Coneixement"], titol: "Zoo literari", autor: "Ramon Besora i Anna Font", any: 2026,
  edicio: {"titol": "Zoo literari", "editorial": "Salòria", "any": 2026},
  ordreLectura: 0.4, mecr: "A1", etapes: ["Primària"], curs: "2n – 4t de primària",
  generes: ["Poesia", "Natura i animals"],
  alumne: "Onze animals i onze poemes amb truc: mira amb quina lletra comença cada vers. Quina paraula hi trobes?",
  mestre: "Joc poètic que segueix la idea de l'acròstic. Permet passar de seguida a l'escriptura amb el nom d'un altre animal."
},
{
  id: "es-molt-facil-viatjar", tipus: ["Llibre il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9791399/979139907195.gif", valors: ["Respecte a la diferència", "Família"], titol: "És molt fàcil viatjar amb un os", autor: "Gusti", any: 2026,
  original: {},
  traduccio: {"titol": "És molt fàcil viatjar amb un os", "editorial": "Corimbo", "any": 2026},
  ordreLectura: 0.4, mecr: "A1", etapes: ["Primària"], curs: "2n – 4t de primària",
  generes: ["Humor", "Vida quotidiana"],
  alumne: "Viatjar amb un os és molt fàcil... si tens paciència, sentit de l'humor i temps. Cada parada és una petita aventura!",
  mestre: "Parla de viatjar amb una persona amb síndrome de Down des de l'afecte i la broma. Bon recurs per tractar la diversitat sense llàstima."
},
{
  id: "vacances-zefir", tipus: ["Conte il·lustrat", "Col·lecció de llibres"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9791387/979138774872.gif", valors: ["Amistat", "Valentia"], titol: "Les vacances de Zèfir", autor: "Jean de Brunhoff", any: 1936,
  original: {"titol": "Les Vacances de Zéphir", "llengua": "francès"},
  traduccio: {"titol": "Les vacances de Zèfir", "editorial": "Blackie Books", "any": 2026, "traductor": "Isabel Obiols"},
  serie: "Babar", ordreLectura: 0.4, mecr: "A1", etapes: ["Primària"], curs: "2n – 4t de primària",
  generes: ["Aventures", "Natura i animals"],
  alumne: "Les classes s'han acabat i en Zèfir torna a la ciutat dels micos amb la família. Però aquest estiu no serà gens tranquil.",
  mestre: "Clàssic dels anys trenta, interessant per la composició de les pàgines. Es pot llegir també amb mirada crítica, com un llibre del seu temps."
},
{
  id: "dipeldocus-altres-dinosaures-desconeguts", tipus: ["Llibre de coneixements", "Llibre il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788484/978848470670.gif", valors: ["Imaginació", "Curiositat"], titol: "Dipeldocus i altres dinosaures desconeguts", autor: "Lise Benincà i Clémence Lallemand", any: 2024,
  original: {"llengua": "francès"},
  traduccio: {"titol": "Dipeldocus i altres dinosaures desconeguts", "editorial": "Corimbo", "any": 2024},
  ordreLectura: 0.4, mecr: "A1", etapes: ["Primària"], curs: "2n – 4t de primària",
  generes: ["Humor", "Coneixements"],
  alumne: "La paleontòloga Marcel·la Muns ha trobat ossos de dinosaures que ningú no coneix. N'hi ha de ben ridículs, i tots tenen la seva fitxa.",
  mestre: "Paròdia del llibre documental. Un bon model per inventar noms compostos, escriure fitxes i discutir com sabem si una dada és certa."
},
{
  id: "monti-leo", tipus: ["Còmic"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788418/978841828884.gif", valors: ["Amistat", "Convivència"], titol: "Monti i Leo", autor: "Sylvie Kantorovitz", any: 2024,
  original: {"llengua": "anglès"},
  traduccio: {"titol": "Monti i Leo", "editorial": "Bindi Books", "any": 2024},
  ordreLectura: 0.4, mecr: "A1", etapes: ["Primària"], curs: "2n – 4t de primària",
  generes: ["Humor", "Natura i animals"],
  alumne: "A Vilabutxaca cada dia és igual, i a en Monti ja li va bé. Fins que arriba en Leo, un foraster que ho fa tot d'una altra manera.",
  mestre: "Còmic per a primers lectors sobre l'acollida. Ajuda a parlar de la desconfiança cap als nouvinguts i de com canvia una rutina."
},
{
  id: "malababa-baies-blaves", tipus: ["Còmic"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788413/978841371468.gif", valors: ["Cura", "Amistat"], titol: "Malababa i les baies blaves", autor: "Clara Soriano", any: 2024,
  original: {},
  traduccio: {"titol": "Malababa i les baies blaves", "editorial": "Bang", "any": 2024},
  ordreLectura: 0.4, mecr: "A1", etapes: ["Primària"], curs: "2n – 4t de primària",
  generes: ["Fantasia", "Humor"],
  alumne: "La Malababa és una bruixa mandrosa. Al jardí li ha sortit un arbust de baies blaves i, com que no el poda, els veïns se'n mengen. Quin desastre!",
  mestre: "Còmic amb un conflicte clar i un antídot per trobar. Permet treballar les conseqüències de no actuar i la reparació dels errors."
},
{
  id: "festassa-per-tigre", tipus: ["Conte il·lustrat", "Col·lecció de llibres"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788418/978841855892.gif", valors: ["Amistat", "Alegria"], titol: "Una festassa per al tigre", autor: "Janosch", any: 2024,
  original: {"llengua": "alemany"},
  traduccio: {"titol": "Una festassa per al tigre", "editorial": "Kalandraka", "any": 2024, "traductor": "Anna Soler Horta"},
  serie: "El petit Tigre i el petit Os", ordreLectura: 0.4, mecr: "A1", etapes: ["Primària"], curs: "2n – 4t de primària",
  generes: ["Humor", "Natura i animals"],
  alumne: "El petit Tigre vol celebrar l'aniversari per tot el alt. S'han d'escriure invitacions, fer el menjar i triar la música. Quanta feina!",
  mestre: "Combina història i guia pràctica per organitzar una festa. Aprofitable per escriure invitacions, llistes i receptes amb un objectiu real."
},
{
  id: "bill-lladre", tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788412/978841257561.gif", valors: ["Bondat", "Família"], titol: "Bill el lladre", autor: "Allan Ahlberg i Janet Ahlberg", any: 1977,
  original: {"titol": "Burglar Bill", "llengua": "anglès"},
  traduccio: {"titol": "Bill el lladre", "editorial": "Babulinka Llibres", "any": 2023},
  ordreLectura: 0.4, mecr: "A1", etapes: ["Primària"], curs: "2n – 4t de primària",
  generes: ["Humor"],
  alumne: "En Bill roba tot el que li fa gràcia. Una nit s'emporta una capsa amb forats i a dins hi troba... un nadó! I ara què?",
  mestre: "Clàssic britànic amb frases repetides i un canvi de vida divertit. Es presta a parlar de la propietat i de les segones oportunitats."
},
{
  id: "veig-veig-que-veus", lletra: ["Lletra d'impremta"], tipus: ["Llibre de coneixements", "Llibre il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788412/978841257056.gif", valors: ["Curiositat", "Respecte per la natura"], titol: "Veig veig, què veus?", autor: "Raphaël Martin i Claire Schvartz", any: 2023,
  original: {"llengua": "francès"},
  traduccio: {"titol": "Veig veig, què veus?", "editorial": "Libros del Zorro Rojo", "any": 2023, "traductor": "Raquel Solà"},
  ordreLectura: 0.4, mecr: "A1", etapes: ["Primària"], curs: "2n – 4t de primària",
  generes: ["Coneixements", "Natura i animals"],
  alumne: "Això és una piruleta enmig del prat? Una planxa de surf a la platja? Mira bé, perquè la natura enganya. Endevina què és!",
  mestre: "Documental en forma d'endevinalla sobre bosc, platja i muntanya. Ideal abans d'una sortida, per aprendre a observar i identificar."
},
{
  id: "guineu-conill", tipus: ["Còmic", "Col·lecció de llibres"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788467/978846795988.gif", valors: ["Amistat", "Superació"], titol: "La guineu i el conill", autor: "Beth Ferry i Gergely Dudás", any: 2020,
  original: {"titol": "Fox & Rabbit", "llengua": "anglès"},
  traduccio: {"titol": "La guineu i el conill", "editorial": "Norma", "any": 2023},
  serie: "La guineu i el conill", ordreLectura: 0.4, mecr: "A1", etapes: ["Primària"], curs: "2n – 4t de primària",
  generes: ["Humor", "Natura i animals"],
  alumne: "La guineu s'anima amb tot i el conill es preocupa per tot. Junts proven coses noves, i sempre acaben rient.",
  mestre: "Còmic d'històries breus amb dos caràcters complementaris. Bon suport per parlar de com un amic ens ajuda a atrevir-nos."
},
{
  id: "bardissa-secreta-conte-mar", lletra: ["Lletra d'impremta"], tipus: ["Conte il·lustrat", "Col·lecció de llibres"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788418/978841873365.gif", valors: ["Amistat", "Valentia"], titol: "La Bardissa Secreta. Conte de mar", autor: "Jill Barklem", any: 1990,
  original: {"titol": "Sea Story", "llengua": "anglès"},
  traduccio: {"titol": "La Bardissa Secreta. Conte de mar", "editorial": "Blackie Books", "any": 2023, "traductor": "Marina Espasa"},
  serie: "La Bardissa Secreta", ordreLectura: 0.4, mecr: "A1", etapes: ["Primària"], curs: "2n – 4t de primària",
  generes: ["Aventures", "Natura i animals"],
  alumne: "Als ratolins de la Bardissa Secreta se'ls ha acabat la sal. Caldrà navegar riu avall fins al mar per anar-ne a buscar.",
  mestre: "Aventura amable en un univers minuciós. El detall de les il·lustracions convida a descriure espais, estris i costums."
},
{
  id: "yaci", tipus: ["Còmic"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788412/978841251118.gif", valors: ["Diversitat cultural", "Respecte per la natura"], titol: "Yaci", autor: "Mariana Ruiz Johnson", any: 2023,
  original: {"llengua": "castellà"},
  traduccio: null,
  edicio: {"titol": "Yaci", "editorial": "Sigilo", "any": 2023, "detalls": "En castellà"},
  ordreLectura: 0.4, mecr: "A1", etapes: ["Primària"], curs: "2n – 4t de primària",
  generes: ["Natura i animals", "Llegenda"],
  alumne: "La Yaci és filla de la Lluna. Baixa a la selva per descobrir d'on surt una música misteriosa i balla amb micos, formigues i jaguars.",
  mestre: "Relat amb regust de mite sud-americà. Permet parlar de les cultures de la selva i de la música com a llenguatge compartit."
},
{
  id: "nen-canibal", lletra: ["Lletra d'impremta"], tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788418/978841882159.gif", valors: ["Família", "Sentit crític"], titol: "Nen caníbal", autor: "Fran Pintadera i Raúl Nieto Guridi", any: 2023,
  original: {"llengua": "castellà"},
  traduccio: {"titol": "Nen caníbal", "editorial": "Takatuka", "any": 2023, "traductor": "Pere Comellas"},
  ordreLectura: 0.4, mecr: "A1", etapes: ["Primària"], curs: "2n – 4t de primària",
  generes: ["Humor"],
  alumne: "El nen caníbal i la seva tribu sempre tenen gana. Ni el venedor, ni el gos, ni ningú no està segur. I la mare?",
  mestre: "Humor negre amb exageració evident. Convé situar-lo com a joc literari i comentar el tòpic del «salvatge» que parodia."
},
{
  id: "histories-bon-pas", lletra: ["Lletra d'impremta"], tipus: ["Recull de contes"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788417/978841755593.gif", valors: ["Imaginació", "Coneixement"], titol: "Històries a bon pas", autor: "Mar Benegas i Simone Rea", any: 2023,
  original: {"llengua": "castellà"},
  traduccio: {"titol": "Històries a bon pas", "editorial": "A buen paso", "any": 2023, "traductor": "Joana Morales Sabalete"},
  ordreLectura: 0.4, mecr: "A1", etapes: ["Primària"], curs: "2n – 4t de primària",
  generes: ["Contes", "Natura i animals"],
  alumne: "En Bruno és una cigonya que sap trobar les paraules justes. Cada animal del bosc té una història, i ell l'explica.",
  mestre: "Relats enllaçats per un narrador que passeja i escolta. Bon exemple per parlar de l'ofici d'explicar contes."
},
{
  id: "llibre-blau", lletra: ["Lletra d'impremta"], tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788412/978841257058.gif", valors: ["Família", "Imaginació"], titol: "El llibre blau", autor: "Germano Zullo i Albertine", any: 2023,
  original: {"llengua": "francès"},
  traduccio: {"titol": "El llibre blau", "editorial": "Libros del Zorro Rojo", "any": 2023, "traductor": "Pau Hernández"},
  ordreLectura: 0.4, mecr: "A1", etapes: ["Primària"], curs: "2n – 4t de primària",
  generes: ["Fantasia", "Vida quotidiana"],
  alumne: "Abans de dormir, la Serafina i el pare obren el llibre blau. No és un llibre qualsevol: hi entren tots dos i viuen l'aventura.",
  mestre: "La lectura compartida es converteix en viatge. Permet parlar dels rituals de casa i de com el lector també construeix la història."
},
{
  id: "detectiu-paris", lletra: ["Lletra d'impremta"], tipus: ["Llibre il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788419/978841988939.gif", valors: ["Enginy", "Curiositat"], titol: "Detectiu a París", autor: "Soledad Romero Mariño i Iratxe López de Munáin", any: 2024,
  original: {},
  traduccio: {"titol": "Detectiu a París", "editorial": "Zahorí de Ideas", "any": 2024},
  ordreLectura: 0.4, mecr: "A1", etapes: ["Primària"], curs: "2n – 4t de primària",
  generes: ["Detectivesca", "Llibre joc"],
  alumne: "Algú ha deixat un rastre pels carrers de París. Busca les pistes als cafès, als museus i als mercats i dibuixa el recorregut.",
  mestre: "Llibre joc d'observació i memòria visual. Permet situar llocs en un plànol i redactar un informe de detectiu."
},
{
  id: "calavera", lletra: ["Lletra d'impremta"], tipus: ["Llibre il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788410/978841002587.gif", valors: ["Valentia", "Amistat"], titol: "La calavera", autor: "Jon Klassen", any: 2023,
  original: {"titol": "The Skull", "llengua": "anglès"},
  traduccio: {"titol": "La calavera", "editorial": "Blackie Books", "any": 2024, "traductor": "Elena Martí"},
  ordreLectura: 0.4, mecr: "A1", etapes: ["Primària"], curs: "2n – 4t de primària",
  generes: ["Contes", "Fantàstic"],
  alumne: "L'Otilla fuig pel bosc i arriba a una casa on viu una calavera que parla. És molt amable, però cada nit la persegueix alguna cosa.",
  mestre: "Reescriptura d'un conte del Tirol amb misteri i humor sec. L'autor explica com l'ha canviat, i això permet comparar versions i memòria."
},
{
  id: "amos-boris", tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788410/978841002589.gif", valors: ["Amistat", "Lleialtat"], titol: "Amos i Boris", autor: "William Steig", any: 1971,
  original: {"titol": "Amos & Boris", "llengua": "anglès"},
  traduccio: {"titol": "Amos i Boris", "editorial": "Blackie Books", "any": 2024, "traductor": "Yannick Garcia"},
  ordreLectura: 0.4, mecr: "A1", etapes: ["Primària"], curs: "2n – 4t de primària",
  generes: ["Natura i animals", "Aventures"],
  alumne: "L'Amos, un ratolí, naufraga i el salva en Boris, una balena. Es fan amics de debò. Podrà tornar-li mai el favor algú tan petit?",
  mestre: "Clàssic amb un llenguatge ric i un final emotiu. Recorda la faula del lleó i el ratolí, i es poden comparar."
},
{
  id: "ramonet", tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788466/978846615018.gif", valors: ["Família", "Sentit crític"], titol: "El Ramonet", autor: "Michaël Escoffier i Matthieu Maudet", any: 2021,
  original: {"llengua": "francès"},
  traduccio: {"titol": "El Ramonet", "editorial": "Cruïlla", "any": 2021, "traductor": "Núria Font i Ferré"},
  ordreLectura: 0.4, mecr: "A1", etapes: ["Primària"], curs: "2n – 4t de primària",
  generes: ["Humor", "Natura i animals"],
  alumne: "En Ramonet és un poni i vol una mascota: una nena! Els pares no ho veuen clar, perquè diuen que els humans ho embruten tot.",
  mestre: "El canvi de papers fa evident com tractem els animals. Bon punt de partida per a un text argumentatiu a favor o en contra."
},
{
  id: "metode-xof", serie: "Llibres de la família Mack", lletra: ["Lletra d'impremta"], tipus: ["Novel·la", "Col·lecció de llibres"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788418/978841818773.gif", valors: ["Justícia", "Família"], titol: "El Mètode Xof", autor: "Roddy Doyle i Brian Ajhar", any: 2000,
  original: {"titol": "The Giggler Treatment", "llengua": "anglès"},
  traduccio: {"titol": "El Mètode Xof", "editorial": "Blackie Books", "any": 2021, "traductor": "Armand Caraben"},
  ordreLectura: 0.2, mecr: "A2", etapes: ["Primària"], curs: "3r – 5è de primària",
  generes: ["Humor"],
  alumne: "Els Mofetes són petits i vigilen els adults que tracten malament els nens. El seu càstig fa molt mala olor! Però què passa si s'equivoquen de persona?",
  mestre: "Novel·la que juga amb digressions, capítols absurds i un narrador bromista. Molt bona per enganxar lectors reticents i parlar de què és just."
},
{
  id: "googol", tipus: ["Llibre il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788417/978841759996.gif", valors: ["Identitat", "Llibertat"], titol: "Googol", autor: "Josep Lluís Badal i Zuzanna Celej", any: 2021,
  edicio: {"titol": "Googol", "editorial": "Animallibres", "any": 2021},
  ordreLectura: 0.2, mecr: "A2", etapes: ["Primària"], curs: "3r – 5è de primària",
  generes: ["Fantasia"],
  alumne: "En Googol no s'assembla als pares ni a cap dels seus tretze germans. Cansat de preguntes, se'n va a buscar qui és per territoris ben estranys.",
  mestre: "Viatge iniciàtic amb un llenguatge ric i inventiu. Demana lectura acompanyada i és excel·lent per parlar de la identitat i jugar amb paraules inventades."
},
{
  id: "can-desastre", lletra: ["Lletra d'impremta"], tipus: ["Còmic"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788410/978841002505.gif", valors: ["Convivència", "Amistat"], titol: "Can desastre", autor: "Roberta Vázquez", any: 2024,
  original: {"llengua": "castellà"},
  traduccio: {"titol": "Can desastre", "editorial": "Blackie Books", "any": 2024, "traductor": "Helena Lamuela"},
  ordreLectura: 0.2, mecr: "A2", etapes: ["Primària"], curs: "3r – 5è de primària",
  generes: ["Humor", "Vida quotidiana"],
  alumne: "Can Desastre és un edifici amb els veïns més estrafolaris que et puguis imaginar. A cada pis hi passa un embolic diferent.",
  mestre: "A mig camí entre el còmic i la lectura il·lustrada. L'humor absurd i els episodis curts el fan atractiu per a lectors poc habituals."
},
{
  id: "germans-corb", tipus: ["Novel·la"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788418/978841828890.gif", valors: ["Família", "Identitat"], titol: "Els germans Corb", autor: "Oriol Canosa i Cristina Bueno", any: 2024,
  edicio: {"titol": "Els germans Corb", "editorial": "Bindi Books", "any": 2024},
  ordreLectura: 0.2, mecr: "A2", etapes: ["Primària"], curs: "3r – 5è de primària",
  generes: ["Fantasia", "Natura i animals"],
  alumne: "En Hugin i la Mugin són dos polls de corb. Al peu de l'arbre senten plorar una criatura rosada. Deu ser un germà que ha caigut del niu!",
  mestre: "Novel·la breu, Premi Llibreter, sobre la família que ens fem. Els noms dels germans remeten als corbs d'Odin, una bona excusa per parlar de mitologia nòrdica."
},
{
  id: "sunnanang-eterna-primavera", tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9791387/979138768635.gif", valors: ["Llibertat", "Família"], titol: "Sunnanang de l'eterna primavera", autor: "Astrid Lindgren i Lupe Estévez", any: 1959,
  original: {"titol": "Sunnanäng", "llengua": "suec"},
  traduccio: {"titol": "Sunnanang de l'eterna primavera", "editorial": "Kókinos", "any": 2026, "traductor": "Marga G. Borràs"},
  ordreLectura: 0.2, mecr: "A2", etapes: ["Primària"], curs: "3r – 5è de primària",
  generes: ["Contes", "Fantàstic"],
  alumne: "L'Anna i en Mattias són orfes i passen gana i fred. Un dia segueixen un ocell vermell fins a una porta. A l'altra banda sempre és primavera.",
  mestre: "Conte bell i trist sobre la pobresa infantil. El final és obert i pot commoure, per això val la pena llegir-lo acompanyats i donar temps a la conversa."
},
{
  id: "per-que-serveix", tipus: ["Llibre de coneixements", "Llibre il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788419/978841968422.gif", valors: ["Sentit crític", "Curiositat"], titol: "Per a què serveix?", autor: "José Maria Vieira Mendes i Madalena Matoso", any: 2020,
  original: {"titol": "Para que serve?", "llengua": "portuguès"},
  traduccio: {"titol": "Per a què serveix?", "editorial": "A Fin de Cuentos", "any": 2024, "traductor": "Daniel Cortés Coronas"},
  ordreLectura: 0.2, mecr: "A2", etapes: ["Primària"], curs: "3r – 5è de primària",
  generes: ["Coneixements"],
  alumne: "Aquest llibre no respon preguntes: en fa més. Per a què serveix una cadira? I un poema? I tu, serveixes per a res?",
  mestre: "Assaig il·lustrat que qüestiona la idea d'utilitat. Dona molt de joc en sessions de filosofia amb infants."
},
{
  id: "trapelleries-emil", tipus: ["Novel·la", "Col·lecció de llibres"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788419/978841947509.gif", valors: ["Família", "Bondat"], titol: "Les trapelleries de l'Emil", autor: "Astrid Lindgren i Björn Berg", any: 1963,
  original: {"titol": "Emil i Lönneberga", "llengua": "suec"},
  traduccio: {"titol": "Les trapelleries de l'Emil", "editorial": "Kókinos", "any": 2023, "traductor": "Anna Duesa Esmandia"},
  serie: "Les trapelleries de l'Emil", ordreLectura: 0.2, mecr: "A2", etapes: ["Primària"], curs: "3r – 5è de primària",
  generes: ["Humor"],
  alumne: "L'Emil té cinc anys, viu en una granja i sempre acaba castigat. Ell no vol fer cap malesa, però les idees li surten com li surten!",
  mestre: "Clàssic suec de capítols independents, molt bo per llegir en veu alta. Reflecteix la vida rural d'una altra època i un humor sense moralina."
},
{
  id: "lletra-que-tot-ho", tipus: ["Poesia", "Llibre il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788412/978841259583.gif", valors: ["Imaginació", "Coneixement"], titol: "La lletra que tot ho canvia", autor: "Ramon Besora i Albert Asensio", any: 2023,
  edicio: {"titol": "La lletra que tot ho canvia", "editorial": "Salòria", "any": 2023},
  ordreLectura: 0.2, mecr: "A2", etapes: ["Primària"], curs: "3r – 5è de primària",
  generes: ["Poesia"],
  alumne: "Treu una lletra a «tren» i et queda «ren». En aquests poemes, una lletra de més o de menys ho capgira tot.",
  mestre: "Poemes que treballen la consciència ortogràfica jugant. Els alumnes poden buscar altres parelles de paraules i fer-ne un vers."
},
{
  id: "reina-cova", lletra: ["Lletra d'impremta"], tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788419/978841917238.gif", valors: ["Família", "Créixer"], titol: "La reina a la cova", autor: "Júlia Sardà", any: 2021,
  original: {"titol": "The Queen in the Cave", "llengua": "anglès"},
  traduccio: {"titol": "La reina a la cova", "editorial": "Blackie Books", "any": 2023, "traductor": "Tina Vallès"},
  ordreLectura: 0.2, mecr: "A2", etapes: ["Primària"], curs: "3r – 5è de primària",
  generes: ["Fantasia"],
  alumne: "La Franca somia una reina que viu en una cova. Una nit salta la tanca del jardí i se'n va a buscar-la amb les seves germanes.",
  mestre: "Àlbum ric en detalls sobre deixar enrere la infantesa. La distància entre la germana gran i les petites dona molt per comentar."
},
{
  id: "contes-desconcertants", lletra: ["Lletra d'impremta"], tipus: ["Recull de contes"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788491/978849101885.gif", valors: ["Curiositat", "Sentit crític"], titol: "Contes desconcertants", autor: "Oriol Garcia Molsosa i Mercè Galí", any: 2023,
  edicio: {"titol": "Contes desconcertants", "editorial": "Combel", "any": 2023},
  ordreLectura: 0.2, mecr: "A2", etapes: ["Primària"], curs: "3r – 5è de primària",
  generes: ["Coneixements", "Humor"],
  alumne: "Cinc històries reals de la música, amb els seus grans compositors. Però vigila: a cada una hi ha amagada una mentida. La trobaràs?",
  mestre: "Uneix música, història i lectura crítica. Es pot fer servir com a joc de verificació i completar-lo amb audicions."
},
{
  id: "ratolins-desert", tipus: ["Novel·la"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788410/978841002578.gif", valors: ["Supervivència", "Amistat"], titol: "Els ratolins del desert", autor: "Erwin Moser", any: 2024,
  original: {"llengua": "alemany"},
  traduccio: {"titol": "Els ratolins del desert", "editorial": "Blackie Books", "any": 2024, "traductor": "Marina Bornas"},
  ordreLectura: 0.2, mecr: "A2", etapes: ["Primària"], curs: "3r – 5è de primària",
  generes: ["Aventures", "Natura i animals"],
  alumne: "Al poble dels ratolins del desert s'acaba l'aigua. Hauran de travessar la sorra i molts perills per trobar un altre lloc on viure.",
  mestre: "Novel·la d'aventures clàssica amb protagonistes animals. Obre la conversa sobre la sequera i sobre qui ha de deixar casa seva."
},
{
  id: "postits-senyor-nohisoc", tipus: ["Novel·la"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788424/978842467292.gif", valors: ["Amistat", "Curiositat"], titol: "Els pòstits del senyor Nohisóc", autor: "Tina Vallès i Christian Inaraja", any: 2022,
  edicio: {"titol": "Els pòstits del senyor Nohisóc", "editorial": "La Galera", "any": 2022},
  ordreLectura: 0.2, mecr: "A2", etapes: ["Primària"], curs: "3r – 5è de primària",
  generes: ["Vida quotidiana", "Humor"],
  alumne: "La Clàudia té un veí nou i no el veu mai. Només s'hi comunica amb notes enganxades a la porta. Qui deu ser el senyor Nohisóc?",
  mestre: "Novel·la sobre l'amistat entre generacions i el valor d'escriure a mà. Es pot acompanyar d'un intercanvi de notes a l'aula."
},
{
  id: "tiffky-doofky", lletra: ["Lletra d'impremta"], tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788418/978841818767.gif", valors: ["Amor", "Perseverança"], titol: "Tiffky Doofky", autor: "William Steig", any: 1978,
  original: {"titol": "Tiffky Doofky", "llengua": "anglès"},
  traduccio: {"titol": "Tiffky Doofky", "editorial": "Blackie Books", "any": 2021, "traductor": "Yannick Garcia"},
  ordreLectura: 0.2, mecr: "A2", etapes: ["Primària"], curs: "3r – 5è de primària",
  generes: ["Humor", "Sentimental"],
  alumne: "En Tiffky Doofky és escombriaire i una endevina li diu que avui coneixerà el seu amor. El dia passa i no apareix ningú. S'haurà equivocat?",
  mestre: "Àlbum clàssic de llenguatge ric i humor fi. Permet parlar del destí, de l'atzar i de les pistes que l'autor va deixant."
},
{
  id: "bunny-clyde", tipus: ["Novel·la"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9791399/979139907193.gif", valors: ["Amistat", "Bondat"], titol: "Bunny i Clyde", autor: "Megan McDonald", any: 2026,
  original: {"llengua": "anglès"},
  traduccio: {"titol": "Bunny i Clyde", "editorial": "Corimbo", "any": 2026},
  ordreLectura: 0.2, mecr: "A2", etapes: ["Primària"], curs: "3r – 5è de primària",
  generes: ["Humor", "Natura i animals"],
  alumne: "En Bunny i en Clyde estan cansats de portar-se bé i volen ser molt dolents. El problema és que no en saben gens!",
  mestre: "Lectura breu i humorística per guanyar autonomia. Porta a parlar de què vol dir portar-se bé i de la influència dels llibres."
},
{
  id: "diari-gat-assassi", serie: "Llibres d'en Tuffy, el gat assassí", tipus: ["Novel·la", "Col·lecció de llibres"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9791388/979138815454.gif", valors: ["Sentit crític", "Família"], titol: "Diari d'un gat assassí", autor: "Anne Fine", any: 1994,
  original: {"titol": "The Diary of a Killer Cat", "llengua": "anglès"},
  traduccio: {"titol": "Diari d'un gat assassí", "editorial": "Blackie Books", "any": 2026, "traductor": "Isabel Obiols"},
  ordreLectura: 0.2, mecr: "A2", etapes: ["Primària"], curs: "3r – 5è de primària",
  generes: ["Humor", "Natura i animals"],
  alumne: "En Tuffy és un gat i ha portat un ocell mort a casa. Tothom s'esvera, però ell no ho entén. I ara s'ha mort el conill del veí!",
  mestre: "Diari narrat per un protagonista sarcàstic i poc fiable. Molt adequat per treballar el punt de vista i la ironia en textos curts."
},
{
  id: "diari-gurty-vacances-provenca", tipus: ["Novel·la", "Col·lecció de llibres"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9791388/979138842504.gif", valors: ["Amistat", "Alegria"], titol: "El diari de la Gurty. Vacances a la Provença", autor: "Bertrand Santini", any: 2015,
  original: {"titol": "Le Journal de Gurty. Vacances en Provence", "llengua": "francès"},
  traduccio: {"titol": "El diari de la Gurty. Vacances a la Provença", "editorial": "Librooks", "any": 2026, "traductor": "Esther Gómez Cirera"},
  serie: "El diari de la Gurty", ordreLectura: 0.2, mecr: "A2", etapes: ["Primària"], curs: "3r – 5è de primària",
  generes: ["Humor", "Natura i animals"],
  alumne: "La Gurty és una gossa i escriu un diari. Se'n va de vacances a la Provença amb en Gaspard, que és el seu humà. Cada dia hi ha embolic.",
  mestre: "Capítols breus en forma de diari, amb un humor desvergonyit. Invita a escriure el diari de vacances d'un altre animal."
},
{
  id: "misteri-faigs-purpuris", lletra: ["Lletra de pal"], tipus: ["Còmic"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9791399/979139920531.gif", valors: ["Enginy", "Raó i lògica"], titol: "El misteri de Faigs Purpuris", autor: "Jean Leroy i Sylvain Diez", any: 2026,
  original: {"llengua": "francès"},
  traduccio: {"titol": "El misteri de Faigs Purpuris", "editorial": "Libros del Zorro Rojo", "any": 2026},
  ordreLectura: 0.2, mecr: "A2", etapes: ["Primària"], curs: "3r – 5è de primària",
  generes: ["Detectivesca"],
  alumne: "Miss Hunter rep una oferta de feina estranya: li paguen molt, però s'ha de tallar els cabells. Sherlock Holmes hi veu gat amagat.",
  mestre: "Adaptació lleugera d'un cas d'Arthur Conan Doyle. Bona per introduir el personatge i acostar-se després als relats originals."
},
{
  id: "vampir-per-sempre", tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788484/978848470692.gif", valors: ["Amistat", "Solitud"], titol: "Vampir per sempre", autor: "Davide Cali i Sébastien Mourrain", any: 2025,
  original: {"llengua": "francès"},
  traduccio: {"titol": "Vampir per sempre", "editorial": "Corimbo", "any": 2025},
  ordreLectura: 0.2, mecr: "A2", etapes: ["Primària"], curs: "3r – 5è de primària",
  generes: ["Fantàstic", "Humor"],
  alumne: "El senyor Bastús és un vampir i no surt mai de casa. Un dia ha de comprar menjar per al gat i coneix la Claudia, una nena que ho canvia tot.",
  mestre: "Humor negre i tendresa per parlar de solituds i amistats inesperades. Permet revisar els tòpics del vampir clàssic."
},
{
  id: "coreografies-animals", lletra: ["Lletra d'impremta"], tipus: ["Llibre de coneixements", "Llibre il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9791387/979138770952.gif", valors: ["Curiositat", "Enginy"], titol: "Coreografies animals", autor: "Núria Solsona", any: 2025,
  original: {},
  traduccio: {"titol": "Coreografies animals", "editorial": "Zahorí de Ideas", "any": 2025},
  ordreLectura: 0.2, mecr: "A2", etapes: ["Primària"], curs: "3r – 5è de primària",
  generes: ["Coneixements", "Natura i animals"],
  alumne: "Oques, pingüins, sardines i formigues es mouen com si ballessin. Per què ho fan? Descobreix sis coreografies que els ajuden a sobreviure.",
  mestre: "Documental breu sobre el comportament col·lectiu. Es pot provar a la sala de psicomotricitat imitant les formacions."
},
{
  id: "fantasma-que-volia-existir", tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9791399/979139903705.gif", valors: ["Identitat", "Valentia"], titol: "El fantasma que volia existir", autor: "François Blais i Iris Boudreau", any: 2025,
  original: {"llengua": "francès"},
  traduccio: {"titol": "El fantasma que volia existir", "editorial": "Coco Books", "any": 2025},
  ordreLectura: 0.2, mecr: "A2", etapes: ["Primària"], curs: "3r – 5è de primària",
  generes: ["Fantàstic", "Humor"],
  alumne: "Un fantasma s'avorreix de gairebé no existir. Demana a la reina Mònica XVI que el faci existir de veritat, però primer ha de passar tres proves.",
  mestre: "Relat absurd amb estructura de conte clàssic i fons filosòfic. Dona peu a preguntar-se què vol dir existir i què té de bo."
},
{
  id: "charlotte", tipus: ["Novel·la"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788418/978841855885.gif", valors: ["Família", "Justícia"], titol: "Charlotte", autor: "Consuelo Vercher i Clara Encinas", any: 2024,
  original: {},
  traduccio: {"titol": "Charlotte", "editorial": "Kalandraka", "any": 2024, "traductor": "Pau Joan Hernàndez"},
  ordreLectura: 0.2, mecr: "A2", etapes: ["Primària"], curs: "3r – 5è de primària",
  generes: ["Vida quotidiana"],
  alumne: "La Charlotte té gairebé set anys i escriu les seves memòries. Allibera grills, inventa paraules i viu en una casa que sembla un càmping.",
  mestre: "Relat breu sobre una família amb pocs diners i molta cura. La veu de la nena permet parlar de precarietat i dignitat."
},
{
  id: "anec-coix-gallina-cega", tipus: ["Novel·la", "Col·lecció de llibres"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788418/978841882177.gif", valors: ["Amistat", "Superació"], titol: "Ànec coix, gallina cega", autor: "Ulrich Hub i Jörg Mühle", any: 2024,
  original: {"llengua": "alemany"},
  traduccio: {"titol": "Ànec coix, gallina cega", "editorial": "Takatuka", "any": 2024, "traductor": "Anna Soler Horta"},
  serie: "L'ànec coix i la gallina cega", ordreLectura: 0.2, mecr: "A2", etapes: ["Primària"], curs: "3r – 5è de primària",
  generes: ["Humor", "Aventures"],
  alumne: "Un ànec coix i una gallina cega surten a buscar el lloc on es compleixen els desitjos. Ella vol córrer món. Ell preferiria no moure's del pati.",
  mestre: "Novel·la curta de diàlegs brillants, fàcil de dramatitzar. Planteja la dependència mútua, la por i les mentides que diem per ajudar."
},
{
  id: "mirall", tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788418/978841870263.gif", valors: ["Curiositat", "Imaginació"], titol: "Mirall", autor: "Javier Peña", any: 2023,
  original: {"llengua": "castellà"},
  traduccio: {"titol": "Mirall", "editorial": "Thule", "any": 2023, "traductor": "Laura Vaqué Sugrañes"},
  ordreLectura: 0.2, mecr: "A2", etapes: ["Primària"], curs: "3r – 5è de primària",
  generes: ["Ciència-ficció", "Llibre joc"],
  alumne: "En aquest planeta hi ha un món a dalt i un altre a baix. Quan arribes al final, gira el llibre i torna a llegir: tot vol dir una altra cosa!",
  mestre: "Àlbum de lectura doble que obliga a reinterpretar les imatges. Útil per parlar de punt de vista i experimentar amb formats."
},
{
  id: "club-dels-amics", tipus: ["Còmic", "Col·lecció de llibres"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788467/978846794626.gif", valors: ["Amistat", "Convivència"], titol: "El club dels amics", autor: "Sophie Guerrive", any: 2021,
  original: {"llengua": "francès"},
  traduccio: {"titol": "El club dels amics", "editorial": "Norma", "any": 2021},
  serie: "El club dels amics", ordreLectura: 0.2, mecr: "A2", etapes: ["Primària"], curs: "3r – 5è de primària",
  generes: ["Natura i animals", "Humor"],
  alumne: "La serp Crocus deixa el pantà i surt a veure món. Troba l'os Tulipa i l'ocell Violeta, i entre tots funden un club.",
  mestre: "Còmic de to filosòfic i text accessible. Permet parlar de fer-se gran i de quines normes ha de tenir un grup d'amics."
},
{
  id: "pensa", tipus: ["Llibre de coneixements", "Llibre il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788416/978841642752.gif", valors: ["Sentit crític", "Curiositat"], titol: "Pensa", autor: "Shinsuke Yoshitake", any: 2022,
  original: {"llengua": "japonès"},
  traduccio: {"titol": "Pensa", "editorial": "Pastel de Luna", "any": 2022, "traductor": "Marta Martí Mateu"},
  ordreLectura: 0.2, mecr: "A2", etapes: ["Primària"], curs: "3r – 5è de primària",
  generes: ["Humor", "Coneixements"],
  alumne: "Què és un amic? Què vol dir perdonar? I ser jo? Cada pregunta en porta una altra, i sovint les respostes fan riure.",
  mestre: "Filosofia en forma d'escenes breus. Es pot llegir una pregunta per sessió i afegir-hi les definicions del grup."
},
{
  id: "brou-llumins", tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788412/978841245240.gif", valors: ["Amistat", "Cura"], titol: "El brou de llumins", autor: "Patrice Michaud i Guillaume Perreault", any: 2022,
  original: {"llengua": "francès"},
  traduccio: {"titol": "El brou de llumins", "editorial": "BiraBiro", "any": 2022},
  ordreLectura: 0.2, mecr: "A2", etapes: ["Primària"], curs: "3r – 5è de primària",
  generes: ["Fantasia", "Humor"],
  alumne: "En Lolo ha de salvar el món. Pel camí troba un drac que ja no pot treure foc i vol ajudar-lo a recuperar-lo. Quina recepta li deu anar bé?",
  mestre: "Aventura amb humor i il·lustració plena de detalls. Serveix per parlar de l'ajuda i per escriure receptes impossibles."
},
{
  id: "olga-estranya-criatura-sense", tipus: ["Novel·la", "Col·lecció de llibres"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788418/978841873312.gif", valors: ["Curiositat", "Amistat"], titol: "L'Olga i l'estranya criatura sense nom", autor: "Elise Gravel", any: 2017,
  original: {"titol": "Olga and the Smelly Thing from Nowhere", "llengua": "anglès"},
  traduccio: {"titol": "L'Olga i l'estranya criatura sense nom", "editorial": "Blackie Books", "any": 2021, "traductor": "Isabel Obiols"},
  serie: "L'Olga", ordreLectura: 0.2, mecr: "A2", etapes: ["Primària"], curs: "3r – 5è de primària",
  generes: ["Humor", "Natura i animals"],
  alumne: "L'Olga vol ser zoòloga i les persones no li agraden gaire. Un dia troba una criatura que no surt a cap llibre. L'haurà d'investigar!",
  mestre: "Mig novel·la, mig còmic, segueix el mètode científic pas a pas. Bona per fer fitxes d'observació i animar lectors indecisos."
},
{
  id: "robot-dreams", tipus: ["Còmic"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788467/978846795132.gif", valors: ["Amistat", "Compassió"], titol: "Robot Dreams", autor: "Sara Varon", any: 2007,
  original: {"llengua": "anglès", "titol": "Robot Dreams"},
  edicio: {"titol": "Robot Dreams", "editorial": "Norma", "any": 2022, "detalls": "Pràcticament sense text"},
  ordreLectura: 0.2, mecr: "A2", etapes: ["Primària"], curs: "3r – 5è de primària",
  generes: ["Sense paraules", "Ciència-ficció"],
  alumne: "En Gos es construeix un amic robot. Van a la platja i el robot es rovella a la sorra. Podran tornar a estar junts?",
  mestre: "Còmic gairebé sense text sobre la pèrdua i el pas del temps. Permet escriure els diàlegs i comparar-lo amb la pel·lícula de Pablo Berger."
},
{
  id: "ultima-gossa-estellar", tipus: ["Còmic"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788484/978848470682.gif", valors: ["Solitud", "Amistat"], titol: "L'última gossa estel·lar", autor: "E. K. Mosley", any: 2025,
  original: {"llengua": "anglès"},
  traduccio: {"titol": "L'última gossa estel·lar", "editorial": "Corimbo", "any": 2025},
  ordreLectura: 0.2, mecr: "A2", etapes: ["Primària"], curs: "3r – 5è de primària",
  generes: ["Ciència-ficció", "Natura i animals"],
  alumne: "La gossa estel·lar és l'última de la seva espècie. Cau del cel a la Terra i busca algú com ella. Una papallona, un corb i un tigre l'ajudaran.",
  mestre: "Relat poètic sobre la pertinença i la recerca d'iguals. Bona base per parlar de què ens uneix a algú diferent de nosaltres."
},
{
  id: "senor-elefante-senora-gacela", tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788467/978846796912.gif", valors: ["Sentit crític", "Curiositat"], titol: "El señor Elefante y la señora Gacela sueñan con la gran ciudad", autor: "Martin Baltscheit i Max Fiedler", any: 2024,
  original: {"llengua": "alemany"},
  traduccio: null,
  edicio: {"titol": "El señor Elefante y la señora Gacela sueñan con la gran ciudad", "editorial": "Norma", "any": 2024, "detalls": "En castellà"},
  ordreLectura: 0.2, mecr: "A2", etapes: ["Primària"], curs: "3r – 5è de primària",
  generes: ["Humor", "Natura i animals"],
  alumne: "Una gasela i un elefant estan cansats dels turistes. Però un escarabat pla que es diu Siri els parla de la ciutat, i ara volen veure-la!",
  mestre: "Sàtira del turisme i de la tecnologia que gira el safari del revés. Permet escriure una guia de viatge des dels ulls d'un animal."
},
{
  id: "quan-cabells-papa-se", lletra: ["Lletra d'impremta"], tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788418/978841882196.gif", valors: ["Llibertat", "Imaginació"], titol: "Quan els cabells del papa se'n van anar de vacances", autor: "Jörg Mühle", any: 2025,
  original: {"llengua": "alemany"},
  traduccio: {"titol": "Quan els cabells del papa se'n van anar de vacances", "editorial": "Takatuka", "any": 2025, "traductor": "Anna Soler Horta"},
  ordreLectura: 0.2, mecr: "A2", etapes: ["Primària"], curs: "3r – 5è de primària",
  generes: ["Humor", "Fantàstic"],
  alumne: "Un matí, els cabells del pare s'escapen per la finestra i se'n van de vacances. Ell els persegueix arreu, i després comença a rebre postals.",
  mestre: "Humor absurd amb un ritme molt ben portat. Dona lloc a escriure postals des del punt de vista d'un objecte fugitiu."
},
{
  id: "nens-bullerbyn", tipus: ["Novel·la", "Col·lecció de llibres"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9791387/979138768633.gif", valors: ["Amistat", "Convivència"], titol: "Els nens de Bullerbyn", autor: "Astrid Lindgren i Ingrid Vang Nyman", any: 1947,
  original: {"titol": "Alla vi barn i Bullerbyn", "llengua": "suec"},
  traduccio: {"titol": "Els nens de Bullerbyn", "editorial": "Kókinos", "any": 2026, "traductor": "Marga G. Borràs"},
  serie: "Els nens de Bullerbyn", ordreLectura: 0.2, mecr: "A2", etapes: ["Primària"], curs: "3r – 5è de primària",
  generes: ["Vida quotidiana", "Humor"],
  alumne: "A Bullerbyn només hi ha tres granges i sis nens. Dormen al paller, patinen al gel i sempre troben alguna cosa per fer.",
  mestre: "Clàssic d'episodis independents, agradable per a la lectura diària en veu alta. Permet comparar la infància rural sueca d'abans amb la d'ara."
},
{
  id: "milagrosa-mudanza-mansion-mina", tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9791387/979138764133.gif", valors: ["Enginy", "Convivència"], titol: "La milagrosa mudanza de la mansión Mina de los Miller", autor: "Dave Eggers i Júlia Sardà", any: 2026,
  original: {"llengua": "anglès"},
  traduccio: null,
  edicio: {"titol": "La milagrosa mudanza de la mansión Mina de los Miller", "editorial": "Impedimenta", "any": 2026, "detalls": "En castellà. Traducció de Isabel Márquez Méndez"},
  ordreLectura: 0.2, mecr: "A2", etapes: ["Primària"], curs: "3r – 5è de primària",
  generes: ["Humor", "Històrica"],
  alumne: "Un gos fa un forat i troba plata. Però per poder excavar, cal moure una mansió sencera d'un lloc a un altre. Amb els porcs i tot!",
  mestre: "Relat humorístic basat en un fet real. Permet investigar com es pot traslladar un edifici i distingir història i exageració."
},
{
  id: "prohibit-tirar-se-bomba", lletra: ["Lletra d'impremta"], tipus: ["Novel·la", "Col·lecció de llibres"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9791387/979138771831.gif", valors: ["Amistat", "Pertinença"], titol: "Prohibit tirar-se de bomba", autor: "Ulrich Hub i Jörg Mühle", any: 2026,
  original: {"llengua": "alemany"},
  traduccio: {"titol": "Prohibit tirar-se de bomba", "editorial": "Takatuka", "any": 2026, "traductor": "Anna Soler Horta"},
  serie: "L'ànec coix i la gallina cega", ordreLectura: 0.2, mecr: "A2", etapes: ["Primària"], curs: "3r – 5è de primària",
  generes: ["Humor"],
  alumne: "L'ànec coix i la gallina cega acaben en una piscina on les gallines no poden entrar. L'ànec, per agradar als altres, fa veure que no la coneix.",
  mestre: "Sobre la pressió del grup i la vergonya de tenir un amic diferent. Breu, amb molts diàlegs i apte per a teatre llegit."
},
{
  id: "allucinant-galactic-piratic-viatge", tipus: ["Novel·la"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788413/978841389841.gif", valors: ["Imaginació", "Família"], titol: "L'al·lucinant, galàctic i piràtic viatge del pare", autor: "Neil Gaiman", any: 2013,
  original: {"titol": "Fortunately, the Milk", "llengua": "anglès"},
  traduccio: {"titol": "L'al·lucinant, galàctic i piràtic viatge del pare", "editorial": "Estrella Polar", "any": 2024, "traductor": "Aïda García Pons"},
  ordreLectura: 0.2, mecr: "A2", etapes: ["Primària"], curs: "3r – 5è de primària",
  generes: ["Humor", "Ciència-ficció"],
  alumne: "El pare surt a comprar llet i triga molt a tornar. Diu que l'han segrestat uns extraterrestres i que ha viatjat en el temps. Te'l creus?",
  mestre: "Narració esbojarrada que juga amb les paradoxes temporals. Ideal per parlar de narradors poc fiables i exagerar excuses per escrit."
},
{
  id: "regals-avi", tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788447/978844795121.gif", valors: ["Família", "Amor"], titol: "Els regals de l'avi", autor: "Ricardo Alcántara", any: 2024,
  original: {},
  traduccio: {"titol": "Els regals de l'avi", "editorial": "Baula", "any": 2024},
  ordreLectura: 0.2, mecr: "A2", etapes: ["Primària"], curs: "3r – 5è de primària",
  generes: ["Vida quotidiana"],
  alumne: "L'avi va fer molts regals que no es poden embolicar: una estona, una conversa, un passeig. Són els que duren més.",
  mestre: "Relat tendre sobre el record i la relació amb els avis. Es pot acompanyar d'un recull de moments compartits en família."
},
{
  id: "passio-formula-1", tipus: ["Llibre de coneixements", "Llibre il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788419/978841909535.gif", valors: ["Progrés i tecnologia", "Curiositat"], titol: "Passió Fórmula 1", autor: "Luigi Cassini della Riviera i Neil Stevens", any: 2023,
  original: {},
  traduccio: {"titol": "Passió Fórmula 1", "editorial": "Mosquito Books Barcelona", "any": 2023},
  ordreLectura: 0.2, mecr: "A2", etapes: ["Primària"], curs: "3r – 5è de primària",
  generes: ["Coneixements"],
  alumne: "Pilots, circuits i cotxes que han fet història. Entra als garatges de la Fórmula 1 i descobreix com funciona una cursa.",
  mestre: "Documental temàtic, no cronològic, molt útil per a lectors que busquen dades. Bo per practicar la cerca d'informació amb índex i esquemes."
},
{
  id: "david-colom", lletra: ["Lletra d'impremta"], tipus: ["Novel·la", "Col·lecció de llibres"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788419/978841940130.gif", valors: ["Amistat", "Enginy"], titol: "David Colom", autor: "Swapna Haddow i Sheena Dempsey", any: 2016,
  original: {"titol": "Dave Pigeon", "llengua": "anglès"},
  traduccio: {"titol": "David Colom", "editorial": "Flamboyant", "any": 2023, "traductor": "Anna Llisterri"},
  serie: "David Colom", ordreLectura: 0.2, mecr: "A2", etapes: ["Primària"], curs: "3r – 5è de primària",
  generes: ["Humor", "Natura i animals"],
  alumne: "En David és un colom, i ell mateix escriu aquest llibre. Amb el seu amic Capi vol fer fora un gat molt dolent. I aconseguir galetes!",
  mestre: "Plans absurds, diàlegs constants i molts dibuixos. Molt bona opció per passar a la novel·la amb seguretat."
},
{
  id: "gracies-mare-terra", lletra: ["Lletra d'impremta"], tipus: ["Llibre de coneixements", "Llibre il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788418/978841897222.gif", valors: ["Respecte per la natura", "Diversitat cultural"], titol: "Gràcies, Mare Terra!", autor: "Poble haudenosaunee i Vanina Starkoff", any: 2022,
  original: {"llengua": "anglès"},
  traduccio: {"titol": "Gràcies, Mare Terra!", "editorial": "Akiara Books", "any": 2022},
  ordreLectura: 0.2, mecr: "A2", etapes: ["Primària"], curs: "3r – 5è de primària",
  generes: ["Natura i animals", "Coneixements"],
  alumne: "Gràcies a l'aigua, als peixos, als arbres i als vents. Un poble indígena comença així les trobades importants. Tu què hi afegiries?",
  mestre: "Adaptació de les paraules d'agraïment de la Confederació Haudenosaunee, d'Amèrica del Nord. Apropa a l'aula una altra manera de relacionar-se amb la natura."
},
{
  id: "transports", tipus: ["Llibre de coneixements", "Llibre il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788424/978842467414.gif", valors: ["Progrés i tecnologia", "Enginy"], titol: "Transports", autor: "Matt Ralphs i Rui Ricardo", any: 2023,
  original: {"llengua": "anglès"},
  traduccio: {"titol": "Transports", "editorial": "La Galera", "any": 2023, "traductor": "Scheherezade Surià López"},
  ordreLectura: 0.2, mecr: "A2", etapes: ["Primària"], curs: "3r – 5è de primària",
  generes: ["Coneixements", "Històrica"],
  alumne: "Del carro al coet: cinquanta vehicles que han canviat la manera de moure'ns. Quin t'agradaria conduir?",
  mestre: "Documental amb informació breu i molt visual. Bon recurs per a línies del temps i treballs sobre mobilitat i energia."
},
{
  id: "snoopy-cowabunga", tipus: ["Còmic", "Col·lecció de llibres"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788412/978841252665.gif", valors: ["Amistat", "Imaginació"], titol: "Snoopy: Cowabunga!", autor: "Charles M. Schulz", any: 2022,
  original: {"llengua": "anglès"},
  traduccio: {"titol": "Snoopy: Cowabunga!", "editorial": "Salòria", "any": 2022, "traductor": "Yannick Garcia Porres"},
  serie: "Snoopy", ordreLectura: 0.2, mecr: "A2", etapes: ["Primària"], curs: "3r – 5è de primària",
  generes: ["Humor"],
  alumne: "L'Snoopy dorm sobre la caseta, fa esport a la seva manera i se'n va d'excursió amb en Woodstock. En Charlie Brown fa el que pot.",
  mestre: "Tires còmiques curtes, perfectes per treballar el gag i l'el·lipsi en quatre vinyetes. Es poden llegir en qualsevol ordre."
},
{
  id: "calle-oca", lletra: ["Lletra d'impremta"], tipus: ["Llibre de coneixements", "Llibre il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788412/978841289502.gif", valors: ["Curiositat", "Coneixement"], titol: "Calle de la Oca", autor: "Ana Garralón i María Pascual de la Torre", any: 2024,
  original: {"llengua": "castellà"},
  traduccio: null,
  edicio: {"titol": "Calle de la Oca", "editorial": "Ekaré", "any": 2024, "detalls": "En castellà"},
  ordreLectura: 0.2, mecr: "A2", etapes: ["Primària"], curs: "3r – 5è de primària",
  generes: ["Coneixements", "Vida quotidiana"],
  alumne: "L'Oliver fa cada dia el mateix camí per anar a l'escola. Aquesta setmana l'acompanyen una biòloga, un historiador, una fotògrafa... i tot sembla nou.",
  mestre: "Mostra com cada disciplina mira la realitat d'una manera. Excel·lent per sortir a explorar el carrer de l'escola."
},
{
  id: "oscar-jo", tipus: ["Novel·la"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9791387/979138792272.gif", valors: ["Família", "Bondat"], titol: "L'Òscar i jo", autor: "Maria Parr i Zuzanna Celej", any: 2026,
  original: {"titol": "Oskar og eg", "llengua": "noruec"},
  traduccio: {"titol": "L'Òscar i jo", "editorial": "Nórdica Libros", "any": 2026, "traductor": "Meritxell Salvany Balada"},
  ordreLectura: 0.2, mecr: "A2", etapes: ["Primària"], curs: "3r – 5è de primària",
  generes: ["Vida quotidiana", "Humor"],
  alumne: "L'Ida té vuit anys i un germà petit, l'Òscar, que ho vol arreglar tot amb cola. Durant un any hi haurà rialles, baralles i alguna mentida.",
  mestre: "Episodis quotidians narrats amb gran sensibilitat. Bons per llegir en veu alta i parlar de germans, errors i disculpes."
},
{
  id: "buscant-ahmed", lletra: ["Lletra de pal"], tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788412/978841289501.gif", valors: ["Desigualtat", "Família"], titol: "Buscant l'Ahmed", autor: "Jesús Ballaz", any: 2024,
  original: {"llengua": "castellà"},
  traduccio: {"titol": "Buscant l'Ahmed", "editorial": "Ekaré", "any": 2024, "traductor": "Matías Adam Barrios"},
  ordreLectura: 0.2, mecr: "A2", etapes: ["Primària"], curs: "3r – 5è de primària",
  generes: ["Vida quotidiana"],
  alumne: "En Saïd arriba a Barcelona amagat en un camió i busca el seu germà. No coneix ningú. Un mural pintat a la paret li recorda casa seva.",
  mestre: "Acosta la realitat dels infants que migren sols. Llegiu-lo amb cura si al grup hi ha experiències semblants i contrasteu-lo amb informació actual."
},
{
  id: "meravelles", tipus: ["Còmic"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788413/978841371502.gif", valors: ["Respecte per la natura", "Llibertat"], titol: "Les meravelles", autor: "Marta Cunill", any: 2024,
  original: {},
  traduccio: {"titol": "Les meravelles", "editorial": "Bang", "any": 2024},
  ordreLectura: 0.6, mecr: "A2", etapes: ["Primària"], curs: "4t – 6è de primària",
  generes: ["Fantasia", "Natura i animals"],
  alumne: "Els qui manen han arrasat les plantes en nom del creixement. Però al bosc hi ha éssers màgics que encara saben fer néixer la vida.",
  mestre: "Còmic de tema ecològic amb elements fantàstics. Permet debatre què entenem per progrés i qui en paga les conseqüències."
},
{
  id: "varamillas", tipus: ["Còmic"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788467/978846794150.gif", valors: ["Família", "Valentia"], titol: "Las Varamillas", autor: "Camille Jourdy", any: 2019,
  original: {"titol": "Les Vermeilles", "llengua": "francès"},
  traduccio: null,
  edicio: {"titol": "Las Varamillas", "editorial": "Norma", "any": 2020, "detalls": "En castellà"},
  ordreLectura: 0.6, mecr: "A2", etapes: ["Primària"], curs: "4t – 6è de primària",
  generes: ["Fantasia", "Aventures"],
  alumne: "La Jo està farta de les germanastres i s'escapa durant un pícnic. Segueix unes criatures petites cap a un món on un emperador gat ho té tot sota control.",
  mestre: "Novel·la gràfica en aquarel·la sobre les famílies que es refan. El viatge fantàstic permet parlar d'enuig i de com trobar un lloc propi."
},
{
  id: "horror-rebelion-huerta", tipus: ["Recull de contes"], valors: ["Sentit crític", "Compassió"], titol: "Horror. Rebelión en la huerta", autor: "Madlena Szeliga i Emilia Dziubak", any: 2018,
  original: {"titol": "Horror", "llengua": "polonès"},
  traduccio: null,
  edicio: {"titol": "Horror. Rebelión en la huerta", "editorial": "Maeva", "any": 2021, "detalls": "En castellà. Traducció de Karolina Jaszecka"},
  ordreLectura: 0.6, mecr: "A2", etapes: ["Primària"], curs: "4t – 6è de primària",
  generes: ["Humor", "Terror"],
  alumne: "Que et pelin, et tallin i et bullin: quina por! Les verdures expliquen què els passa a la cuina, i no és gens agradable.",
  mestre: "Relats que parodien el gènere de terror canviant el punt de vista. Molt bons per treballar la personificació i el to."
},
{
  id: "capitana-rosalie", tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788417/978841759999.gif", valors: ["Violència i guerra", "Valentia"], titol: "Capitana Rosalie", autor: "Timothée de Fombelle i Isabelle Arsenault", any: 2021,
  original: {"titol": "Capitaine Rosalie", "llengua": "francès"},
  traduccio: {"titol": "Capitana Rosalie", "editorial": "Animallibres", "any": 2021, "traductor": "Marc Donat Balcells"},
  ordreLectura: 0.6, mecr: "A2", etapes: ["Primària"], curs: "4t – 6è de primària",
  generes: ["Bèl·lica", "Històrica"],
  alumne: "Hivern de 1917. La Rosalie té cinc anys i una missió secreta que no pot explicar a ningú. El pare és al front, i la mare li llegeix les seves cartes.",
  mestre: "Relat breu i molt intens sobre la guerra i el poder d'aprendre a llegir. Cal preveure temps per parlar del final."
},
{
  id: "baika-fi-mon", tipus: ["Còmic"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788426/978842614684.gif", valors: ["Supervivència", "Amistat"], titol: "Baika a la fi del món", autor: "Marcin Podolec", any: 2020,
  original: {"llengua": "polonès"},
  traduccio: {"titol": "Baika a la fi del món", "editorial": "Joventut", "any": 2020, "traductor": "Anna Gibert Montalà"},
  ordreLectura: 0.6, mecr: "A2", etapes: ["Primària"], curs: "4t – 6è de primària",
  generes: ["Ciència-ficció", "Aventures"],
  alumne: "Després d'una gran explosió, la Victòria busca els pares per ciutats en ruïnes. L'acompanya la Baika, i una llum al cel els marca el camí.",
  mestre: "Còmic postapocalíptic amb tocs d'humor i esperança. Permet parlar de la resiliència i de com es construeix un món imaginari."
},
{
  id: "arbre-creix-no-li", tipus: ["Poesia", "Llibre il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788494/978849479899.gif", valors: ["Imaginació", "Coneixement"], titol: "Un arbre creix i no li preguntem per què", autor: "Eugénio Roda i Cecília Afonso Esteves", any: 2020,
  original: {"llengua": "portuguès"},
  traduccio: {"titol": "Un arbre creix i no li preguntem per què", "editorial": "Yekibud", "any": 2020, "traductor": "Laura Borràs Dalmau"},
  ordreLectura: 0.6, mecr: "A2", etapes: ["Primària"], curs: "4t – 6è de primària",
  generes: ["Poesia"],
  alumne: "De la A a la Z, cada lletra porta una paraula i cada paraula, un petit poema. Què vol dir per a tu «sorpresa»?",
  mestre: "Abecedari poètic que allunya les paraules del diccionari. Bon model perquè cada alumne escrigui la seva pròpia definició."
},
{
  id: "evie-animals", serie: "Llibres de l'Evie", tipus: ["Novel·la", "Col·lecció de llibres"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788418/978841813469.gif", valors: ["Respecte per la natura", "Valentia"], titol: "L'Evie i els animals", autor: "Matt Haig", any: 2019,
  original: {"titol": "Evie and the Animals", "llengua": "anglès"},
  traduccio: {"titol": "L'Evie i els animals", "editorial": "Estrella Polar", "any": 2021, "traductor": "Núria Artigas Bellsolell"},
  ordreLectura: 0.6, mecr: "A2", etapes: ["Primària"], curs: "4t – 6è de primària",
  generes: ["Fantasia", "Natura i animals"],
  alumne: "L'Evie sent el que pensen els animals. A casa li diuen que ho amagui, perquè és perillós. Però els animals comencen a desaparèixer.",
  mestre: "Novel·la de ritme àgil sobre el talent propi i el respecte als animals. Pot obrir un debat sobre zoos i animals en captivitat."
},
{
  id: "lloc-magic", tipus: ["Novel·la"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788417/978841759966.gif", valors: ["Llibertat", "Valentia"], titol: "El lloc màgic", autor: "Chris Wormell", any: 2019,
  original: {"titol": "The Magic Place", "llengua": "anglès"},
  traduccio: {"titol": "El lloc màgic", "editorial": "Animallibres", "any": 2020, "traductor": "Yannick Garcia"},
  ordreLectura: 0.6, mecr: "A2", etapes: ["Primària"], curs: "4t – 6è de primària",
  generes: ["Aventures", "Fantasia"],
  alumne: "La Clementina viu tancada al soterrani dels oncles Randina i somia un lloc màgic lluny de la ciutat. Amb el gat Gilbert prepararà la fugida.",
  mestre: "Aventura d'aire dickensià amb dolents molt marcats i moltes il·lustracions. Funciona bé llegida en veu alta per capítols."
},
{
  id: "poble-mes-enlla-boira", tipus: ["Novel·la"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9791388/979138815462.gif", valors: ["Créixer", "Amistat"], titol: "El poble més enllà de la boira", autor: "Sachiko Kashiwaba i Miho Satake", any: 2026,
  original: {"llengua": "japonès"},
  traduccio: {"titol": "El poble més enllà de la boira", "editorial": "Blackie Books", "any": 2026, "traductor": "Marina Bornas"},
  ordreLectura: 0.6, mecr: "A2", etapes: ["Primària"], curs: "4t – 6è de primària",
  generes: ["Fantasia"],
  alumne: "La Rina passa l'estiu en un poble que no surt als mapes. Ha de treballar en una botiga diferent cada dia i conèixer uns veïns ben poc corrents.",
  mestre: "Clàssic japonès de 1975, relacionat amb l'origen d'El viatge de Chihiro. Es poden comparar els dos relats i parlar d'autonomia i esforç."
},
{
  id: "b-c-sra-smith", tipus: ["Novel·la", "Col·lecció de llibres"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9791399/979139921392.gif", valors: ["Amistat", "Valentia"], titol: "A, B, C i la Sra. Smith a l'illa dels vikings", autor: "Núria Parera", any: 2026,
  original: {},
  traduccio: {"titol": "A, B, C i la Sra. Smith a l'illa dels vikings", "editorial": "Babulinka Llibres", "any": 2026},
  serie: "A, B, C i la Sra. Smith", ordreLectura: 0.6, mecr: "A2", etapes: ["Primària"], curs: "4t – 6è de primària",
  generes: ["Aventures", "Humor"],
  alumne: "La Sra. Smith vol trobar la seva germana. Amb els seus amics travessa el mar del Nord fins a una illa, i pel camí hi haurà tempestes i rescats.",
  mestre: "Segona aventura d'aquests personatges. Es pot seguir el viatge en un mapa i investigar l'illa d'Unst i el passat viking."
},
{
  id: "gegant-ferro", tipus: ["Novel·la"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788410/978841032386.gif", valors: ["Amistat", "Violència i guerra"], titol: "El gegant de ferro", autor: "Ted Hughes i Chris Mould", any: 1968,
  original: {"titol": "The Iron Man", "llengua": "anglès"},
  traduccio: {"titol": "El gegant de ferro", "editorial": "Blackie Books", "any": 2025, "traductor": "Marina Espasa"},
  ordreLectura: 0.6, mecr: "A2", etapes: ["Primària"], curs: "4t – 6è de primària",
  generes: ["Ciència-ficció", "Fantàstic"],
  alumne: "Un gegant de ferro cau per un penya-segat i es torna a muntar peça a peça. El poble en té por, però en Hogarth hi veu una altra cosa.",
  mestre: "Clàssic de llenguatge poètic, amb repeticions que lluu llegit en veu alta. Planteja la por, la força i la pau, i es pot comparar amb la pel·lícula."
},
{
  id: "cobweb", tipus: ["Novel·la"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788410/978841086006.gif", valors: ["Lleialtat", "Violència i guerra"], titol: "Cobweb", autor: "Michael Morpurgo i Michael Foreman", any: 2024,
  original: {"titol": "Cobweb", "llengua": "anglès"},
  traduccio: {"titol": "Cobweb", "editorial": "Bambú", "any": 2025, "traductor": "Aurora Ballester Gassó"},
  ordreLectura: 0.6, mecr: "A2", etapes: ["Primària"], curs: "4t – 6è de primària",
  generes: ["Històrica", "Natura i animals"],
  alumne: "La Cobweb és una gossa separada de la nena que estima. Aprèn a guiar ramats fins a Londres, mentre a Europa s'acaba la guerra contra Napoleó.",
  mestre: "Novel·la històrica narrada des dels ulls d'un animal. Ajuda a situar el 1815 i les conseqüències de la guerra en la gent corrent."
},
{
  id: "pirata", tipus: ["Conte il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788484/978848470694.gif", valors: ["Compassió", "Llibertat"], titol: "El pirata", autor: "Masakatsu Shimoda", any: 2025,
  original: {"llengua": "japonès"},
  traduccio: {"titol": "El pirata", "editorial": "Corimbo", "any": 2025},
  ordreLectura: 0.6, mecr: "A2", etapes: ["Primària"], curs: "4t – 6è de primària",
  generes: ["Fantàstic"],
  alumne: "Llancen un pirata mort al fons del mar. Els animals marins li prenen les joies, la roba i altres coses. I ell, a poc a poc, es va tornant algú diferent.",
  mestre: "Àlbum colpidor sobre la mort i el despreniment. Per la cruesa d'algunes imatges, convé que el docent el llegeixi abans."
},
{
  id: "ram-males-herbes", lletra: ["Lletra d'impremta"], tipus: ["Llibre de coneixements", "Llibre il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788410/978841001613.gif", valors: ["Respecte per la natura", "Curiositat"], titol: "Un ram de males herbes", autor: "Àlex Nogués i María Pascual de la Torre", any: 2024,
  original: {},
  traduccio: {"titol": "Un ram de males herbes", "editorial": "A buen paso", "any": 2024},
  ordreLectura: 0.6, mecr: "A2", etapes: ["Primària"], curs: "4t – 6è de primària",
  generes: ["Coneixements", "Natura i animals"],
  alumne: "Surt a passejar amb l'autor i recull plantes que ningú no planta. Cada una té una història, un ús i algun secret per explicar.",
  mestre: "Divulgació botànica amb veu literària. Excel·lent abans de fer un herbari o d'estudiar les plantes dels voltants de l'escola."
},
{
  id: "leyenda-sally-jones", serie: "Llibres de Sally Jones", tipus: ["Novel·la gràfica", "Col·lecció de llibres"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788416/978841688480.gif", valors: ["Lleialtat", "Llibertat"], titol: "La leyenda de Sally Jones", autor: "Jakob Wegelius", any: 2008,
  original: {"titol": "Legenden om Sally Jones", "llengua": "suec"},
  traduccio: null,
  edicio: {"titol": "La leyenda de Sally Jones", "editorial": "Sushi Books", "any": 2024, "detalls": "En castellà. Traducció de Laura Betzabé Osorio Olave"},
  ordreLectura: 0.6, mecr: "A2", etapes: ["Primària"], curs: "4t – 6è de primària",
  generes: ["Aventures"],
  alumne: "La Sally Jones és una goril·la que roben de la selva quan és petita. Travessarà oceans, coneixerà traïdors i també un amic de debò.",
  mestre: "Biografia fictícia amb una gran força visual. Parla d'explotació, colonialisme i lleialtat, i es pot seguir en un mapa."
},
{
  id: "lightfall-ultima-flama", tipus: ["Còmic"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9791387/979138787809.gif", valors: ["Amistat", "Por"], titol: "Lightfall. L'última flama", autor: "Tim Probert", any: 2020,
  original: {"titol": "Lightfall. The Girl & the Galdurian", "llengua": "anglès"},
  traduccio: {"titol": "Lightfall. L'última flama", "editorial": "entreDos", "any": 2026, "traductor": "Yannick Garcia"},
ordreLectura: 0.6, mecr: "A2", etapes: ["Primària"], curs: "4t – 6è de primària",
  generes: ["Fantasia", "Aventures"],
  alumne: "La Bea viu amb el seu avi adoptiu, un porc bruixot. En Cad diu que és un galdurià, l'últim del seu poble. Junts hauran de salvar la llum del món.",
  mestre: "Còmic èpic amb una protagonista que conviu amb l'ansietat. Atractiu per a lectors de fantasia i bo per parlar de la por."
},
{
  id: "mira", tipus: ["Novel·la"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788418/978841859223.gif", valors: ["Identitat", "Superació"], titol: "Mira", autor: "Tina Vallès i Mercè Galí", any: 2021,
  edicio: {"titol": "Mira", "editorial": "Animallibres", "any": 2021},
  ordreLectura: 0.6, mecr: "A2", etapes: ["Primària"], curs: "4t – 6è de primària",
  generes: ["Vida quotidiana"],
  alumne: "La Mira és curiosa i molt tímida. A casa l'han apuntat a ballar perquè perdi la vergonya, i ella ho troba una mala passada.",
  mestre: "Novel·la sobre la timidesa sense tractar-la com un defecte. Útil per parlar del que els adults decideixen per nosaltres."
},
{
  id: "cames", tipus: ["Llibre il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788418/978841870235.gif", valors: ["Amor", "Enginy"], titol: "Cames", autor: "Nono Granero", any: 2022,
  original: {"llengua": "castellà"},
  traduccio: {"titol": "Cames", "editorial": "Thule", "any": 2022, "traductor": "Laura Vaqué Sugrañes"},
  ordreLectura: 0.6, mecr: "A2", etapes: ["Primària"], curs: "4t – 6è de primària",
  generes: ["Humor", "Sentimental"],
  alumne: "S'ha enamorat d'algú molt més alt. Què pot fer per estar a la seva alçada? Potser un invent. Però servirà d'alguna cosa?",
  mestre: "Relat irònic sobre el que fem per agradar. Permet parlar de l'autoestima i del doble sentit de l'expressió «estar a l'alçada»."
},
{
  id: "pirates-tota-veritat", tipus: ["Llibre de coneixements", "Llibre il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788418/978841882190.gif", valors: ["Sentit crític", "Curiositat"], titol: "Pirates. Tota la veritat", autor: "Ekaterina Stepanenko i Polya Plavinskaya", any: 2025,
  original: {"llengua": "rus"},
  traduccio: {"titol": "Pirates. Tota la veritat", "editorial": "Takatuka", "any": 2025, "traductor": "Laia Perales"},
  ordreLectura: 0.6, mecr: "A2", etapes: ["Primària"], curs: "4t – 6è de primària",
  generes: ["Coneixements", "Històrica"],
  alumne: "Pota de pal, rom i cofres d'or: eren així els pirates? Aquest llibre separa el que és cert del que s'ha inventat.",
  mestre: "Llibre documental que contrasta mites i fonts. Es pot llegir al costat de L'illa del tresor per veure d'on surten els tòpics."
},
{
  id: "manual-versos-dispersos-amb", lletra: ["Lletra d'impremta"], tipus: ["Poesia", "Llibre il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788418/978841855896.gif", valors: ["Imaginació", "Enginy"], titol: "Manual de versos dispersos (amb un polissó)", autor: "Raimon Portell i Gerard Sancho", any: 2024,
  edicio: {"titol": "Manual de versos dispersos (amb un polissó)", "editorial": "Kalandraka", "any": 2024},
  ordreLectura: 0.6, mecr: "A2", etapes: ["Primària"], curs: "4t – 6è de primària",
  generes: ["Poesia", "Llibre joc"],
  alumne: "En aquest llibre de poemes s'hi ha colat un polissó que contesta, interromp i juga amb les paraules. Descobreix-ne totes les trampes.",
  mestre: "Premi de Poesia per a Infants Rosa Sensat. Les dues veus permeten llegir-lo en parella i provar recursos poètics molt variats."
},
{
  id: "tornar-comencar", tipus: ["Llibre de coneixements", "Llibre il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788419/978841991312.gif", valors: ["Progrés i tecnologia", "Sentit crític"], titol: "Tornar a començar", autor: "Oliver Jeffers", any: 2023,
  original: {"titol": "Begin Again", "llengua": "anglès"},
  traduccio: {"titol": "Tornar a començar", "editorial": "Andana", "any": 2024, "traductor": "Anna Llisterri"},
  ordreLectura: 0.6, mecr: "A2", etapes: ["Primària"], curs: "4t – 6è de primària",
  generes: ["Coneixements"],
  alumne: "D'on venim i cap a on volem anar? Oliver Jeffers explica la història de la humanitat amb imatges enormes i es pregunta si podríem tornar a començar.",
  mestre: "Assaig visual sobre el futur comú. Adequat per a debats de cicle superior i ESO sobre conflictes, relats compartits i sostenibilitat."
},
{
  id: "yasmina-comedores-patatas", tipus: ["Còmic"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788412/978841238398.gif", valors: ["Enginy", "Sentit crític"], titol: "Yasmina y los comedores de patatas", autor: "Wauter Mannaert", any: 2023,
  original: {"llengua": "neerlandès"},
  traduccio: null,
  edicio: {"titol": "Yasmina y los comedores de patatas", "editorial": "Galimatazo", "any": 2023, "detalls": "En castellà. Traducció de Goedele De Sterck"},
  ordreLectura: 0.6, mecr: "A2", etapes: ["Primària"], curs: "4t – 6è de primària",
  generes: ["Humor", "Ciència-ficció"],
  alumne: "La Yasmina té onze anys i cuina de meravella amb verdures de l'hort. Però l'hort desapareix i tothom s'enganxa a unes patates molt sospitoses.",
  mestre: "Còmic d'intriga sobre alimentació, publicitat i horts urbans. Molt útil en projectes sobre consum responsable."
},
{
  id: "rentadora-que-no-renta", tipus: ["Novel·la"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788410/978841040751.gif", valors: ["Amistat", "Família"], titol: "La rentadora que no renta", autor: "Sara Molina Rogés i Patricia Hu Jiang", any: 2026,
  original: {},
  traduccio: {"titol": "La rentadora que no renta", "editorial": "MTM", "any": 2026},
ordreLectura: 0.6, mecr: "A2", etapes: ["Primària"], curs: "4t – 6è de primària",
  generes: ["Aventures", "Fantasia"],
  alumne: "L'àvia de la Suyin no deixa mai la seva bossa de flors. Què hi amaga? Ella, en Bruno i en Rai ho volen esbrinar, i aniran a parar molt lluny.",
  mestre: "Sèrie d'aventures amb una colla de nou anys. La relació entre àvia i neta aporta una bona conversa sobre l'herència familiar."
},
{
  id: "volatil", lletra: ["Lletra d'impremta"], tipus: ["Poesia", "Llibre il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788418/978841897288.gif", valors: ["Respecte per la natura", "Imaginació"], titol: "Volàtil", autor: "Àlex Nogués i Elena Mompó", any: 2026,
  edicio: {"titol": "Volàtil", "editorial": "Akiara Books", "any": 2026},
  ordreLectura: 0.6, mecr: "A2", etapes: ["Primària"], curs: "4t – 6è de primària",
  generes: ["Poesia", "Natura i animals"],
  alumne: "Poemes que se'n van volant, com les coses que només veus un moment: un ocell, una ombra, una mica de vent.",
  mestre: "Vers lliure al voltant de la natura i del que és efímer. Bo per mostrar que un poema no necessita rima i fer un quadern d'observacions."
},
{
  id: "dir-bosc", tipus: ["Poesia", "Llibre il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788412/978841245708.gif", valors: ["Respecte per la natura", "Imaginació"], titol: "Dir un bosc", autor: "Mar Benegas i Laura Borràs", any: 2024,
  original: {"llengua": "castellà"},
  traduccio: {"titol": "Dir un bosc", "editorial": "Yekibud", "any": 2024, "traductor": "Mónica Caldeiro"},
  ordreLectura: 0.6, mecr: "A2", etapes: ["Primària"], curs: "4t – 6è de primària",
  generes: ["Poesia", "Natura i animals"],
  alumne: "Aquest bosc està fet de paraules. Entra-hi, escolta els arbres, segueix les arrels i queda't una estona a l'ombra dels versos.",
  mestre: "Poemari en tres parts que combina fotografia i dibuix. Agraeix una lectura lenta, si pot ser a l'aire lliure."
},
{
  id: "superdetectiu-blomkvist", tipus: ["Novel·la", "Col·lecció de llibres"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788419/978841947559.gif", valors: ["Enginy", "Amistat"], titol: "El superdetectiu Blomkvist", autor: "Astrid Lindgren i Mercè Galí", any: 1946,
  original: {"titol": "Mästerdetektiven Blomkvist", "llengua": "suec"},
  traduccio: {"titol": "El superdetectiu Blomkvist", "editorial": "Kókinos", "any": 2024, "traductor": "Anna Duesa Esmandia"},
  serie: "El superdetectiu Blomkvist", ordreLectura: 0.6, mecr: "A2", etapes: ["Primària"], curs: "4t – 6è de primària",
  generes: ["Detectivesca", "Aventures"],
  alumne: "En Kalle Blomkvist vol ser detectiu, però al seu poble no passa mai res. Fins que arriba l'oncle Einar, que es comporta de manera molt sospitosa.",
  mestre: "Misteri clàssic amb una colla d'amics i un estiu per endavant. Permet fer un expedient del cas amb pistes i sospitosos."
},
{
  id: "idees-son-criatures-estranyes", tipus: ["Poesia", "Llibre il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788418/978841870257.gif", valors: ["Imaginació", "Curiositat"], titol: "Les idees són criatures estranyes", autor: "Isabelle Simler", any: 2023,
  original: {"llengua": "francès"},
  traduccio: {"titol": "Les idees són criatures estranyes", "editorial": "Thule", "any": 2023, "traductor": "Laura Vaqué Sugrañes"},
  ordreLectura: 0.6, mecr: "A2", etapes: ["Primària"], curs: "4t – 6è de primària",
  generes: ["Poesia", "Natura i animals"],
  alumne: "On viuen les idees? De vegades s'amaguen, de vegades t'ataquen i de vegades se t'escapen. Aquí les veuràs com si fossin animals.",
  mestre: "Metàfora sostinguda entre pensament i natura. Molt bona abans d'escriure, per parlar de com neix una idea."
},
{
  id: "cartes-amor-0-10", tipus: ["Còmic"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788419/978841917288.gif", valors: ["Amistat", "Família"], titol: "Cartes d'amor de 0 a 10", autor: "Susie Morgenstern i Thomas Baas", any: 2023,
  original: {"titol": "Lettres d'amour de 0 à 10", "llengua": "francès"},
  traduccio: {"titol": "Cartes d'amor de 0 a 10", "editorial": "Blackie Books", "any": 2023, "traductor": "Marina Espasa"},
  ordreLectura: 0.6, mecr: "A2", etapes: ["Primària"], curs: "4t – 6è de primària",
  generes: ["Novel·la de formació"],
  alumne: "L'Ernest viu amb l'àvia i cada dia és igual que l'anterior. Fins que a la classe arriba la Victoire, que té tretze germans i no calla mai.",
  mestre: "Versió en còmic d'una novel·la molt llegida a França. Parla del dol i dels secrets familiars amb un humor que alleugereix."
},
{
  id: "willoughby", serie: "Els Willoughby", tipus: ["Novel·la", "Col·lecció de llibres"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788412/978841264460.gif", valors: ["Família", "Sentit crític"], titol: "Els Willoughby", autor: "Lois Lowry", any: 2008,
  original: {"titol": "The Willoughbys", "llengua": "anglès"},
  traduccio: {"titol": "Els Willoughby", "editorial": "Salòria", "any": 2023, "traductor": "Marc Donat"},
  ordreLectura: 0.6, mecr: "A2", etapes: ["Primària"], curs: "4t – 6è de primària",
  generes: ["Humor"],
  alumne: "Els germans Willoughby voldrien ser orfes, com els dels llibres antics. I els pares també tenen un pla per desfer-se d'ells!",
  mestre: "Paròdia de les novel·les clàssiques d'orfes, amb humor negre i un glossari esbojarrat. Ideal per comparar-la amb Heidi o Anna de les teules verdes."
},
{
  id: "memet", tipus: ["Còmic"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788412/978841249087.gif", valors: ["Amistat", "Créixer"], titol: "Memet", autor: "Isabella Cieli i Noémie Marsily", any: 2022,
  original: {"llengua": "francès"},
  traduccio: {"titol": "Memet", "editorial": "A Fin de Cuentos", "any": 2022, "traductor": "Daniel Cortés Coronas"},
  ordreLectura: 0.6, mecr: "A2", etapes: ["Primària"], curs: "4t – 6è de primària",
  generes: ["Vida quotidiana"],
  alumne: "Dues germanes passen uns dies en un càmping. La Lucy ho filma tot i coneix en Roman, que hi viu tot l'any.",
  mestre: "Còmic de poques paraules que deixa molt per interpretar. Permet parlar de les diferències socials i d'amistats d'estiu."
},
{
  id: "pequeno-vampir-peli-terror", tipus: ["Còmic", "Col·lecció de llibres"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788417/978841761799.gif", valors: ["Amistat", "Por"], titol: "El pequeño Vampir. La peli de terror", autor: "Joann Sfar", any: 2022,
  original: {"llengua": "francès"},
  traduccio: null,
  edicio: {"titol": "El pequeño Vampir. La peli de terror", "editorial": "Fulgencio Pimentel", "any": 2022, "detalls": "En castellà. Traducció de César Sánchez Rodríguez i Rubén Lardín Carballo"},
  serie: "El petit vampir", ordreLectura: 0.6, mecr: "A2", etapes: ["Primària"], curs: "4t – 6è de primària",
  generes: ["Fantàstic", "Terror"],
  alumne: "En Miguel i el petit vampir veuen una pel·lícula de por que no els toca. Aquella nit, els monstres surten del somni.",
  mestre: "Còmic amb humor macabre sobre la por i el que mirem abans d'hora. Convé valorar la maduresa del grup, per les imatges i les referències."
},
{
  id: "venjanca-oinc", lletra: ["Lletra d'impremta"], tipus: ["Novel·la"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788418/978841882155.gif", valors: ["Compassió", "Sentit crític"], titol: "La venjança de l'Oinc", autor: "Tosca Menten i Elly Hees", any: 2023,
  original: {"llengua": "neerlandès"},
  traduccio: {"titol": "La venjança de l'Oinc", "editorial": "Takatuka", "any": 2023, "traductor": "Gustau Raluy"},
  ordreLectura: 0.6, mecr: "A2", etapes: ["Primària"], curs: "4t – 6è de primària",
  generes: ["Humor"],
  alumne: "En porquet Oinc no vol saber res de les salsitxes, i amb raó! Un avi reapareix just quan hi ha un gran campionat. Què en deu voler?",
  mestre: "Humor gamberro que porta a parlar d'on surt el que mengem. Hi ha una pel·lícula d'animació per comparar."
},
{
  id: "ursula", tipus: ["Novel·la"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788419/978841965914.gif", valors: ["Família", "Respecte per la natura"], titol: "Úrsula", autor: "Germán Machado i Carolina T. Godina", any: 2023,
  original: {"llengua": "castellà"},
  traduccio: {"titol": "Úrsula", "editorial": "Animallibres", "any": 2023, "traductor": "Cristina Vallés López"},
  ordreLectura: 0.6, mecr: "A2", etapes: ["Primària"], curs: "4t – 6è de primària",
  generes: ["Natura i animals", "Vida quotidiana"],
  alumne: "La Lara passa l'estiu amb els avis en un poble del Pirineu. A casa hi ha problemes, i a la muntanya hi ha una ossa.",
  mestre: "Relaciona la crisi d'una família amb la recuperació de l'os bru. Permet investigar un conflicte ambiental real i proper."
},
{
  id: "alexander-von-humboldt-explorador", lletra: ["Lletra d'impremta"], tipus: ["Llibre de coneixements", "Llibre il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788419/978841988935.gif", valors: ["Curiositat", "Respecte per la natura"], titol: "Alexander von Humboldt. Explorador de l'inabastable", autor: "Rocío Martínez", any: 2024,
  original: {},
  traduccio: {"titol": "Alexander von Humboldt. Explorador de l'inabastable", "editorial": "Zahorí de Ideas", "any": 2024},
  ordreLectura: 0.6, mecr: "A2", etapes: ["Primària"], curs: "4t – 6è de primària",
  generes: ["Coneixements", "Aventures"],
  alumne: "Alexander von Humboldt volia entendre tota la natura. Va pujar volcans, va dibuixar mapes i va recollir milers de plantes.",
  mestre: "Biografia amb grans mapes en aquarel·la. Relaciona ciència i geografia, i mostra la natura com un sistema connectat."
},
{
  id: "tobi-lolness-millimetre-mig", tipus: ["Novel·la"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788419/978841965968.gif", valors: ["Valentia", "Respecte per la natura"], titol: "Tobi Lolness. Un mil·límetre i mig d'heroisme", autor: "Timothée de Fombelle i François Place", any: 2006,
  original: {"titol": "Tobie Lolness", "llengua": "francès"},
  traduccio: {"titol": "Tobi Lolness. Un mil·límetre i mig d'heroisme", "editorial": "Animallibres", "any": 2024},
ordreLectura: 0.5, mecr: "B1", etapes: ["Primària", "ESO"], curs: "5è de primària – 1r d'ESO",
  generes: ["Aventures", "Fantasia"],
  alumne: "En Tobi no arriba als dos mil·límetres i viu en un gran roure. El seu pare guarda un secret, i ara tot el poble el persegueix.",
  mestre: "Aventura amb rerefons ecològic i polític: exili, poder i explotació. L'alternança de temps demana un lector amb una mica d'experiència."
},
{
  id: "llop", tipus: ["Novel·la"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788412/978841280625.gif", valors: ["Violència i guerra", "Pertinença"], titol: "El llop", autor: "Saša Stanišić i Regina Kehn", any: 2023,
  original: {"titol": "Wolf", "llengua": "alemany"},
  traduccio: {"titol": "El llop", "editorial": "L'Altra", "any": 2024, "traductor": "Cristina Sala Pujol"},
  ordreLectura: 0.5, mecr: "B1", etapes: ["Primària", "ESO"], curs: "5è de primària – 1r d'ESO",
  generes: ["Novel·la de formació"],
  alumne: "Un noi va a un campament del bosc que no li ve de gust. Comparteix cabana amb en Jörg, i els altres se'n riuen. Callar és com participar-hi?",
  mestre: "Tracta l'assetjament des de la mirada de qui ho veu i no sap què fer. Humor i incomoditat a parts iguals, molt bo per a tutoria."
},
{
  id: "tortuga-paradis", tipus: ["Novel·la"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788412/978841274450.gif", valors: ["Família", "Desigualtat"], titol: "La Tortuga al paradís", autor: "Jennifer L. Holm", any: 2010,
  original: {"titol": "Turtle in Paradise", "llengua": "anglès"},
  traduccio: {"titol": "La Tortuga al paradís", "editorial": "Salòria", "any": 2023, "traductor": "Marc Donat Balcells"},
  ordreLectura: 0.5, mecr: "B1", etapes: ["Primària", "ESO"], curs: "5è de primària – 1r d'ESO",
  generes: ["Històrica", "Aventures"],
  alumne: "És l'any 1935 i la Tortuga té onze anys. La seva mare l'envia a viure amb uns parents a Key West, on la gent va descalça i potser hi ha un tresor.",
  mestre: "Retrat de la Gran Depressió amb humor i una protagonista desconfiada. Bon complement per treballar el context històric dels anys trenta."
},
{
  id: "nou", tipus: ["Novel·la"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788418/978841859229.gif", valors: ["Respecte a la diferència", "Amistat"], titol: "El nou", autor: "David Almond i Marta Altés", any: 2020,
  original: {"titol": "Brand New Boy", "llengua": "anglès"},
  traduccio: {"titol": "El nou", "editorial": "Animallibres", "any": 2021, "traductor": "Aurora Ballester Gassó"},
  ordreLectura: 0.5, mecr: "B1", etapes: ["Primària", "ESO"], curs: "5è de primària – 1r d'ESO",
  generes: ["Ciència-ficció", "Novel·la de formació"],
  alumne: "En George és nou a l'escola. És molt bo en futbol i en matemàtiques, però fa coses ben estranyes. En Daniel i la Maxie volen saber qui és.",
  mestre: "Novel·la sobre què ens fa humans, amb un misteri que els lectors poden anar resolent. Connecta amb els debats sobre la intel·ligència artificial."
},
{
  id: "gro", tipus: ["Còmic"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788412/978841283348.gif", valors: ["Imaginació", "Valentia"], titol: "Gro", autor: "Adam O.", any: 2024,
  original: {"llengua": "danès"},
  traduccio: {"titol": "Gro", "editorial": "L'Altra", "any": 2024, "traductor": "Maria Rosich"},
  ordreLectura: 0.5, mecr: "B1", etapes: ["Primària", "ESO"], curs: "5è de primària – 1r d'ESO",
  generes: ["Fantasia", "Terror"],
  alumne: "La Gro té tretze anys i una cicatriu misteriosa. De vegades, el que escriu al quadern cobra vida. Quan apareix en Frank, tot es complica.",
  mestre: "Còmic de fantasia fosca sobre el poder d'escriure. Recomanable per al darrer curs de primària i l'inici de l'ESO."
},
{
  id: "illuminacions", tipus: ["Novel·la"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788419/978841920625.gif", valors: ["Família", "Enginy"], titol: "Il·luminacions", autor: "T. Kingfisher", any: 2022,
  original: {"titol": "Illuminations", "llengua": "anglès"},
  traduccio: {"titol": "Il·luminacions", "editorial": "Raig Verd", "any": 2024, "traductor": "Elena Ordeig Vila"},
  ordreLectura: 0.5, mecr: "B1", etapes: ["Primària", "ESO"], curs: "5è de primària – 1r d'ESO",
  generes: ["Fantasia"],
  alumne: "La família de la Rosa pinta dibuixos màgics, però ja no té gaire feina. Ella obre una capsa que no hauria d'haver obert, i ara cal arreglar-ho.",
  mestre: "Fantasia de taller familiar, amb art, humor i un corb parlador. Tracta la responsabilitat i la gelosia entre amigues."
},
{
  id: "vacaciones-saltkrakan", tipus: ["Novel·la"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9791387/979138768604.gif", valors: ["Família", "Amistat"], titol: "Vacaciones en Saltkrakan", autor: "Astrid Lindgren i Maria Girón", any: 1964,
  original: {"titol": "Vi på Saltkråkan", "llengua": "suec"},
  traduccio: null,
  edicio: {"titol": "Vacaciones en Saltkrakan", "editorial": "Kókinos", "any": 2025, "detalls": "En castellà. Traducció de Ulla Ljungström"},
  ordreLectura: 0.5, mecr: "B1", etapes: ["Primària", "ESO"], curs: "5è de primària – 1r d'ESO",
  generes: ["Vida quotidiana", "Aventures"],
  alumne: "Els Melkerson lloguen una casa mig en ruïnes en una illa. Hi passaran un estiu amb amagatalls, una foca i amics que duren per sempre.",
  mestre: "Novel·la llarga i coral, bona per a lectors constants. Barreja humor i melangia, i mostra una vida lligada al mar i a les estacions."
},
{
  id: "quatre-germanes-enid", tipus: ["Novel·la", "Col·lecció de llibres"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788410/978841002525.gif", valors: ["Família", "Superació"], titol: "Quatre germanes. Enid", autor: "Malika Ferdjoukh", any: 2003,
  original: {"titol": "Quatre sœurs. Enid", "llengua": "francès"},
  traduccio: {"titol": "Quatre germanes. Enid", "editorial": "Blackie Books", "any": 2024, "traductor": "Mireia Alegre"},
  serie: "Quatre germanes", ordreLectura: 0.5, mecr: "B1", etapes: ["Primària", "ESO"], curs: "5è de primària – 1r d'ESO",
  generes: ["Novel·la de formació"],
  alumne: "Les cinc germanes Verdelaine han perdut els pares i viuen soles en una casa enorme vora el mar. L'Enid, la petita, hi sent un fantasma.",
  mestre: "Primer volum d'una sèrie coral amb humor i dol. Bon pas cap a novel·les amb molts personatges i trames creuades."
},
{
  id: "erik-vogler-crimenes-rey", tipus: ["Novel·la", "Col·lecció de llibres"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788468/978846831284.gif", valors: ["Raó i lògica", "Por"], titol: "Erik Vogler. Los crímenes del rey blanco", autor: "Beatriz Osés", any: 2014,
  original: {"llengua": "castellà"},
  traduccio: null,
  edicio: {"titol": "Erik Vogler. Los crímenes del rey blanco", "editorial": "Edebé", "any": 2014, "detalls": "En castellà"},
  serie: "Erik Vogler", ordreLectura: 0.5, mecr: "B1", etapes: ["Primària", "ESO"], curs: "5è de primària – 1r d'ESO",
  generes: ["Detectivesca"],
  alumne: "L'Erik ho té tot en ordre i odia les sorpreses. Passa les vacances amb la seva àvia a Alemanya i es veu ficat en una sèrie de crims.",
  mestre: "Novel·la policíaca amb un protagonista maniàtic i molt d'humor. Bona per introduir el gènere negre a final de primària i l'ESO."
},
{
  id: "holly-cel", tipus: ["Novel·la"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788418/978841844914.gif", valors: ["Família", "Amistat"], titol: "La Holly al cel", autor: "Micha Lewinsky i Lawrence Grimm", any: 2024,
  original: {"llengua": "alemany"},
  traduccio: {"titol": "La Holly al cel", "editorial": "Vegueta", "any": 2024, "traductor": "Lola Figols Fornell"},
  ordreLectura: 0.5, mecr: "B1", etapes: ["Primària", "ESO"], curs: "5è de primària – 1r d'ESO",
  generes: ["Fantasia", "Humor"],
  alumne: "La Holly s'ha mort i arriba al cel, però allà també hi ha molta feina. Amb la Frida, vol entrar a l'escola dels àngels per poder tornar a veure els seus.",
  mestre: "Tracta la mort amb humor i imaginació. Cal conèixer el grup abans de proposar-la, sobretot si hi ha dols recents."
},
{
  id: "ano-ellsmere", tipus: ["Novel·la gràfica"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788419/978841980207.gif", valors: ["Amistat", "Desigualtat"], titol: "Un año en Ellsmere", autor: "Faith Erin Hicks", any: 2024,
  original: {"titol": "One Year at Ellsmere", "llengua": "anglès"},
  traduccio: null,
  edicio: {"titol": "Un año en Ellsmere", "editorial": "HarperKids", "any": 2024, "detalls": "En castellà. Traducció de Carmen Cocina"},
  ordreLectura: 0.5, mecr: "B1", etapes: ["Primària", "ESO"], curs: "5è de primària – 1r d'ESO",
  generes: ["Novel·la de formació"],
  alumne: "La Juniper té tretze anys i una beca per a un internat de prestigi. Allà la noia més popular la vol enfonsar. I al bosc, diuen, hi ha una bèstia.",
  mestre: "Novel·la gràfica sobre classe social, assetjament i amistat, amb un toc fantàstic. Bona per a l'inici de l'ESO."
},
{
  id: "anybody", lletra: ["Lletra d'impremta"], tipus: ["Llibre de coneixements", "Llibre il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788418/978841882188.gif", valors: ["Respecte a la diferència", "Identitat"], titol: "Anybody", autor: "Katharina von der Gathen i Anke Kuhl", any: 2024,
  original: {"llengua": "alemany"},
  traduccio: {"titol": "Anybody", "editorial": "Takatuka", "any": 2024, "traductor": "Anna Soler Horta"},
  ordreLectura: 0.5, mecr: "B1", etapes: ["Primària", "ESO"], curs: "5è de primària – 1r d'ESO",
  generes: ["Coneixements", "Humor"],
  alumne: "Suor, pèls, melics, petons... Tot el que sempre has volgut saber del cos, ordenat de la A a la Z i sense vergonyes.",
  mestre: "Abecedari sobre el cos i els canvis de la pubertat, amb humor i respecte. Bon suport per a l'educació sexual. Convé revisar-lo abans."
},
{
  id: "ronia-filla-bandoler", tipus: ["Novel·la"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788417/978841774275.gif", valors: ["Llibertat", "Amistat"], titol: "Ronia, la filla del bandoler", autor: "Astrid Lindgren i Katsuya Kondo", any: 1981,
  original: {"titol": "Ronja rövardotter", "llengua": "suec"},
  traduccio: {"titol": "Ronia, la filla del bandoler", "editorial": "Kókinos", "any": 2022, "traductor": "Anna Duesa Esmandia"},
  ordreLectura: 0.5, mecr: "B1", etapes: ["Primària", "ESO"], curs: "5è de primària – 1r d'ESO",
  generes: ["Aventures", "Fantasia"],
  alumne: "La Ronia neix una nit de tempesta en un castell de bandolers. Quan coneix en Birk, fill de la banda rival, haurà de triar entre el pare i l'amic.",
  mestre: "Gran novel·la sobre créixer i desobeir amb raó. Es pot relacionar amb Romeu i Julieta i amb la vida al bosc."
},
{
  id: "historia-ilustrada-fantasmas", tipus: ["Llibre de coneixements", "Llibre il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788412/978841257065.gif", valors: ["Sentit crític", "Por"], titol: "Historia ilustrada de los fantasmas", autor: "Adam Allsuch Boardman", any: 2023,
  original: {"llengua": "anglès"},
  traduccio: null,
  edicio: {"titol": "Historia ilustrada de los fantasmas", "editorial": "Libros del Zorro Rojo", "any": 2023, "detalls": "En castellà. Traducció de Lucía Barahona"},
  ordreLectura: 0.5, mecr: "B1", etapes: ["Primària", "ESO"], curs: "5è de primària – 1r d'ESO",
  generes: ["Coneixements", "Terror"],
  alumne: "Sorolls, ombres i cases encantades. D'on surten les històries de fantasmes? Aquesta guia dibuixada les classifica i les explica.",
  mestre: "Recorregut cultural pel fenomen paranormal que convida a l'escepticisme. Combina bé amb una unitat sobre el relat de por."
},
{
  id: "somriu", tipus: ["Novel·la gràfica"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788418/978841890034.gif", valors: ["Identitat", "Amistat"], titol: "Somriu", autor: "Raina Telgemeier", any: 2010,
  original: {"titol": "Smile", "llengua": "anglès"},
  traduccio: {"titol": "Somriu", "editorial": "entreDos", "any": 2022, "traductor": "Marc Donat Balcells"},
  ordreLectura: 0.5, mecr: "B1", etapes: ["Primària", "ESO"], curs: "5è de primària – 1r d'ESO",
  generes: ["Novel·la de formació", "Humor"],
  alumne: "La Raina cau i es trenca les dents. Vindran anys d'aparells, un primer amor i unes amigues que potser no ho són tant.",
  mestre: "Autobiografia en còmic sobre l'adolescència i les amistats que fan mal. Acostuma a enganxar qui diu que no li agrada llegir."
},
{
  id: "jefferson-operacio-simone", tipus: ["Novel·la", "Col·lecció de llibres"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788419/978841973513.gif", valors: ["Amistat", "Llibertat"], titol: "Jefferson. Operació Simone", autor: "Jean-Claude Mourlevat", any: 2023,
  original: {"llengua": "francès"},
  traduccio: {"titol": "Jefferson. Operació Simone", "editorial": "Nórdica Libros", "any": 2023, "traductor": "Oriol Vaqué Sánchez"},
  serie: "Jefferson", ordreLectura: 0.5, mecr: "B1", etapes: ["Primària", "ESO"], curs: "5è de primària – 1r d'ESO",
  generes: ["Aventures", "Detectivesca"],
  alumne: "La conilla Simone ha desaparegut i ha deixat una carta estranya. L'eriçó Jefferson i el porc Gilbert se'n van a buscar-la.",
  mestre: "Segona aventura de Jefferson, que es pot llegir sola. Barreja humor i intriga per parlar de la manipulació i les sectes."
},
{
  id: "tres-cops-sort", tipus: ["Novel·la", "Col·lecció de llibres"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788418/978841890840.gif", valors: ["Família", "Enginy"], titol: "Tres cops de sort", autor: "Sheila Turnage", any: 2012,
  original: {"titol": "Three Times Lucky", "llengua": "anglès"},
  traduccio: {"titol": "Tres cops de sort", "editorial": "Viena", "any": 2023, "traductor": "Marc Donat Balcells"},
  serie: "Les investigacions de Mo LoBeau", ordreLectura: 0.5, mecr: "B1", etapes: ["Primària", "ESO"], curs: "5è de primària – 1r d'ESO",
  generes: ["Detectivesca", "Humor"],
  alumne: "La Mo va arribar a Tupelo Landing arrossegada per una riuada quan era un nadó. Ara té onze anys, i al poble hi ha hagut un assassinat.",
  mestre: "Misteri amb una narradora de molta personalitat i un poble ple de secrets. Adequat per a lectors ja experts."
},
{
  id: "julia-tauro", tipus: ["Novel·la"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788483/978848343821.gif", valors: ["Família", "Compassió"], titol: "La Júlia i el tauró", autor: "Kiran Millwood Hargrave i Tom de Freston", any: 2021,
  original: {"titol": "Julia and the Shark", "llengua": "anglès"},
  traduccio: {"titol": "La Júlia i el tauró", "editorial": "Bambú", "any": 2022, "traductor": "Víctor Aldea Lorente"},
  ordreLectura: 0.5, mecr: "B1", etapes: ["Primària", "ESO"], curs: "5è de primària – 1r d'ESO",
  generes: ["Novel·la de formació", "Natura i animals"],
  alumne: "La Júlia viu un estiu en un far del nord. La seva mare busca un tauró que pot viure segles, i la Júlia s'adona que alguna cosa no va bé.",
  mestre: "Tracta la salut mental d'una mare amb honestedat i bellesa. Llegiu-lo abans i prepareu un espai segur per comentar-lo."
},
{
  id: "puppet", tipus: ["Novel·la"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788483/978848343980.gif", valors: ["Solitud", "Créixer"], titol: "Puppet", autor: "David Almond", any: 2024,
  original: {"titol": "Puppet", "llengua": "anglès"},
  traduccio: {"titol": "Puppet", "editorial": "Bambú", "any": 2024, "traductor": "Míriam Cano Manzano"},
  ordreLectura: 0.5, mecr: "B1", etapes: ["Primària", "ESO"], curs: "5è de primària – 1r d'ESO",
  generes: ["Fantàstic"],
  alumne: "En Silvester és vell i ha fet titelles tota la vida. En fa un d'últim, i el titella parla i camina. Junts surten a veure món.",
  mestre: "Reescriptura delicada del mite de Pinotxo, sobre la vellesa, la creació i el comiat. Es poden comparar els dos llibres."
},
{
  id: "memories-bosc-records-frederic", lletra: ["Lletra d'impremta"], tipus: ["Novel·la", "Col·lecció de llibres"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788410/978841009035.gif", valors: ["Amistat", "Compassió"], titol: "Memòries del bosc. Els records del Frederic Talp", autor: "Mickaël Brun-Arnaud i Sanoe", any: 2022,
  original: {"titol": "Mémoires de la forêt. Les souvenirs de Ferdinand Taupe", "llengua": "francès"},
  traduccio: {"titol": "Memòries del bosc. Els records del Frederic Talp", "editorial": "Flamboyant", "any": 2024, "traductor": "Maria Cirera"},
  serie: "Memòries del bosc", ordreLectura: 0.5, mecr: "B1", etapes: ["Primària", "ESO"], curs: "5è de primària – 1r d'ESO",
  generes: ["Aventures", "Natura i animals"],
  alumne: "En Frederic Talp perd els records. Amb una guineu que té una llibreria surt a buscar-los pels llocs que surten en unes fotografies velles.",
  mestre: "Parla de la malaltia de l'oblit amb molta tendresa i un punt d'aventura. Dona peu a recollir records dels avis."
},
{
  id: "sabatilles-ballet", tipus: ["Novel·la"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788410/978841002594.gif", valors: ["Família", "Perseverança"], titol: "Sabatilles de ballet", autor: "Noel Streatfeild", any: 1936,
  original: {"titol": "Ballet Shoes", "llengua": "anglès"},
  traduccio: {"titol": "Sabatilles de ballet", "editorial": "Blackie Books", "any": 2024, "traductor": "Elena Martí"},
  ordreLectura: 0.5, mecr: "B1", etapes: ["Primària", "ESO"], curs: "5è de primària – 1r d'ESO",
  generes: ["Novel·la de formació"],
  alumne: "La Pauline, la Petrova i la Posy són germanes adoptives a Londres. Estudien ball i teatre per ajudar a casa, però cadascuna vol una cosa diferent.",
  mestre: "Clàssic anglès sobre la vocació i l'esforç en temps de pocs diners. La Petrova, que prefereix els motors, obre un bon debat."
},
{
  id: "vivian-maier-clara-obscura", tipus: ["Novel·la gràfica"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788419/978841960521.gif", valors: ["Solitud", "Igualtat de gènere"], titol: "Vivian Maier Clara-obscura", autor: "Marzena Sowa i Émilie Plateau", any: 2024,
  original: {"llengua": "francès"},
  traduccio: {"titol": "Vivian Maier Clara-obscura", "editorial": "Andana Gráfica", "any": 2024, "traductor": "Carlos Mayor"},
  ordreLectura: 0.8, mecr: "B1", etapes: ["Primària", "ESO"], curs: "6è de primària – 2n d'ESO",
  generes: ["Coneixements", "Històrica"],
  alumne: "La Vivian Maier cuidava nens i, quan sortia, feia fotografies. En va fer moltíssimes i no les va ensenyar a ningú. Per què?",
  mestre: "Biografia en còmic sobre una artista descoberta després de morir. Permet parlar de fotografia, reconeixement i drets sobre l'obra."
}
];
