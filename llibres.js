/*
  Base de dades de llibres de lectors.einesobertes.cat
  ----------------------------------------------------
  Per afegir un llibre, copia un bloc { ... } i omple'n els camps.
  - mecr: "A1" | "A2" | "B1" | "B2" | "C1" | "C2"  (nivell lector estimat)
  - etapes: qualsevol combinació de "Primària", "ESO", "Batxillerat"
  - generes: etiquetes lliures (es fan servir per filtrar)
  - lletra: tipus de lletra (Lletra lligada, Lletra de pal, Lletra d'impremta)
  - tipus: tipus de llibre (Conte il·lustrat, Llibre il·lustrat, Novel·la, Recull de contes, Còmic, Novel·la gràfica, Col·lecció de llibres)
  - serie: (opcional) col·lecció de llibres amb els mateixos personatges que viuen històries diferents
  - edicio: (opcional, obres en català) edició recomanada
  - valors: valors i temes que treballa el llibre (també filtrables)
  - portada: (opcional) ruta d'una imatge pròpia; si no n'hi ha, es prova portades/<id>.jpg i després portadaURL
  - portadaURL: (opcional) adreça d'una imatge de portada a internet (ara, de la base de dades de llibreries CEGAL)
  - ordreLectura: posició dins de l'itinerari de lectura (de més fàcil a més difícil)
  - recull: d'on surt la recomanació
  - original: títol i llengua originals (només obres traduïdes)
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
  id: "massagran", lletra: ["Lletra d'impremta"], tipus: ["Llibre il·lustrat"], portadaURL: "https://static.cegal.es/imagenes/marcadas/9788411/978841158044.gif", valors: ["Valentia", "Enginy", "Amistat"], titol: "Les aventures d'en Massagran", autor: "Josep M. Folch i Torres", any: 1910,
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
}

];
