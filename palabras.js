// Palabras de los temas "Tildes" y "Letras difíciles". Un arreglo por nivel:
// 0 = 5.º de primaria, 1 = 6.º de primaria, 2 = 1.º de secundaria, 3 = 2.º de secundaria.

// Tildes: sílabas separadas con "-" y un "*" antes de la sílaba que suena más fuerte.
// En cada nivel, 30 palabras llevan tilde y 10 no. Se evitan las que cambian de significado
// sin tilde (como "papá/papa" o "número/numero"), porque aquí salen sin una frase alrededor.
const TILDES=[
 `*ár-bol *lá-piz ca-*fé ra-*tón ca-*mión ja-*bón a-*vión *fút-bol a-*zú-car *rá-pi-do
  *sá-ba-do li-*món co-ra-*zón can-*ción jar-*dín *tí-o *dí-a ma-*íz *cón-dor ra-*íz
  tam-*bién *fá-cil *dé-bil *plá-ta-no te-*lé-fo-no *cá-ma-ra *pá-ja-ro *lám-pa-ra *á-gui-la *hé-ro-e
  *jo-ven re-*loj pa-*red co-*mi-da ven-*ta-na *lu-nes fe-*liz a-ni-*mal *or-den na-*riz`,
 `ki-*ló-me-tro se-*má-fo-ro *pró-xi-mo *brú-ju-la o-*cé-a-no es-*tó-ma-go mur-*cié-la-go re-*lám-pa-go *án-gel *tú-nel
  *cár-cel di-*fí-cil *ú-til a-*tún *mó-vil *lí-der ba-*úl pa-*ís ca-*í-da o-*í-do
  *bú-ho e-ner-*gí-a a-le-*grí-a po-li-*cí-a pa-na-de-*rí-a des-*pués au-to-*bús in-te-*rés e-du-ca-*ción *jó-ve-nes
  e-*xa-men i-*ma-gen *jue-ves vo-*lu-men re-*su-men ciu-*dad *cri-sis *fue *pie ca-*paz`,
 `a-*ná-li-sis hi-*pó-te-sis e-*xá-me-nes i-*má-ge-nes es-*pí-ri-tu *ré-gi-men at-*mós-fe-ra es-*drú-ju-la *cé-lu-la o-*rí-ge-nes
  te-o-*rí-a ge-o-gra-*fí-a bio-lo-*gí-a e-co-no-*mí-a to-da-*ví-a pa-ra-*í-so e-go-*ís-ta son-re-*ír *cés-ped *fó-sil
  *há-bil *dó-lar ca-*rác-ter *tó-rax *á-re-a *lá-ser re-*vés ja-*más *pá-rra-fo *vál-vu-la
  o-*ri-gen ca-rac-*te-res *mar-gen cons-*trui-do ju-ven-*tud *vio *guion *cli-ma ac-ti-*tud de-*ber`,
 `a-*é-re-o he-te-ro-*gé-ne-o es-pon-*tá-ne-o si-mul-*tá-ne-o con-tem-po-*rá-ne-o me-*tá-fo-ra pa-*rá-bo-la hi-*pér-bo-le re-*gí-me-nes de-mo-*crá-ti-co
  cien-*tí-fi-co *ál-ge-bra es-ta-*dís-ti-ca fi-lo-so-*fí-a au-to-no-*mí-a so-be-ra-*ní-a pro-*hí-be re-*ú-ne ac-*tú-a tran-se-*ún-te
  hin-ca-*pié vein-ti-*dós pun-ta-*pié *ín-di-ce *sín-te-sis pe-*rí-me-tro *már-tir in-*mó-vil *frá-gil ver-*sá-til
  he-*roi-co in-*clui-do sus-ti-*tui-do je-*sui-ta di-rec-*triz con-*cien-cia so-*lem-ne *ger-men cer-*ta-men dic-*ta-men`
].map(t=>t.trim().split(/\s+/));

// Letras difíciles: palabra con la letra correcta entre [ ] | opciones falsas | pista | regla.
// "-" quiere decir "ninguna letra".
const LETRAS=[
`ca[b]allo|v|Animal que relincha y galopa.|Apréndela con su familia: caballo, caballero, cabalgar.
[v]aca|b|Animal que da leche y dice "muu".|Apréndela con su familia: vaca, vaquero, vacuno.
ha[b]lar|v|Decir palabras.|Apréndela con su familia: hablar, hablador, habla.
[h]uevo|-|Lo pone la gallina.|Las palabras que empiezan con el sonido "ue" llevan h: huevo, hueso, huella.
[h]ermano|-|Hijo de tus mismos padres.|Apréndela con su familia: hermano, hermandad, hermanastro.
[z]apato|s|Se pone en el pie.|Apréndela con su familia: zapato, zapatero, zapatilla.
lu[z]|s|Lo contrario de oscuridad.|En plural la z cambia a c: luz, luces. Si el plural termina en -ces, el singular va con z.
cabe[z]a|s|Parte del cuerpo donde está la cara.|Apréndela con su familia: cabeza, cabezón, cabezazo.
[j]irafa|g|Animal de cuello muy largo.|Hay palabras que solo se aprenden viéndolas: jirafa va con j.
[g]ente|j|Muchas personas juntas.|Las palabras que empiezan con "gen" suelen ir con g: gente, general, genio.
[ll]ave|y|Sirve para abrir la puerta.|Apréndela con su familia: llave, llavero.
[y]ogur|ll|Alimento cremoso hecho de leche.|Hay palabras que solo se aprenden viéndolas: yogur va con y.
bra[z]o|s|Va del hombro a la mano.|Apréndela con su familia: brazo, abrazo, brazalete.
co[c]ina|s|Lugar donde se prepara la comida.|Apréndela con su familia: cocina, cocinero, cocer.
[h]ormiga|-|Insecto pequeño que vive en hormigueros.|Apréndela con su familia: hormiga, hormiguero.
[b]lanco|v|Color de la nieve.|Antes de l y de r se escribe b: blanco, blusa, brazo.
in[v]ierno|b|La estación más fría del año.|Después de n se escribe v: invierno, invitar, enviar.
ca[m]po|n|Lugar fuera de la ciudad, con plantas y animales.|Antes de p y de b se escribe m: campo, tiempo, sombra.
ha[c]er|s|Fabricar o realizar algo.|Apréndela con su familia: hacer, hacemos, hacía.
[gu]itarra|g|Instrumento de seis cuerdas.|Para que suene "gui" y no "ji", se escribe gu: guitarra, guiso, águila.`,
`escri[b]ir|v|Poner palabras en un papel.|Los verbos que terminan en -bir van con b, menos hervir, servir y vivir.
ser[v]ir|b|Poner la comida en los platos.|Es una excepción: hervir, servir y vivir van con v.
cam[b]iar|v|Dar una cosa y recibir otra.|Después de m se escribe b: cambiar, también, tambor.
en[v]iar|b|Mandar algo a otro lugar.|Después de n se escribe v: enviar, envase, invitar.
[h]ielo|-|Agua congelada.|Las palabras que empiezan con el sonido "ie" suelen llevar h: hielo, hierba, hierro.
[h]ueso|-|Parte dura del esqueleto.|Las palabras que empiezan con el sonido "ue" llevan h: hueso, huevo, hueco.
[h]ora|-|Sesenta minutos.|Apréndela con su familia: hora, horario. Sin h, "ora" es del verbo orar.
[h]ola|-|Palabra para saludar.|El saludo lleva h: hola. Sin h, "ola" es la del mar.
[-]ola|h|Onda que se forma en el mar.|La del mar no lleva h: ola, oleaje. Con h, "hola" es un saludo.
reco[g]er|j|Levantar algo que se cayó.|Los verbos que terminan en -ger van con g: recoger, proteger, escoger. Tejer es una excepción.
te[j]er|g|Hacer una chompa con lana y palillos.|Es una excepción: tejer va con j, igual que tejido.
via[j]e|g|Ir de un lugar a otro lejano.|Las palabras que terminan en -aje van con j: viaje, traje, paisaje.
ve[c]es|z,s|Plural de "vez".|La z cambia a c antes de e: vez, veces.
pe[c]es|z,s|Plural de "pez".|La z cambia a c antes de e: pez, peces.
pobre[z]a|s|Cualidad de pobre.|Los sustantivos que salen de un adjetivo y terminan en -eza van con z: pobreza, belleza, tristeza.
ca[z]a|s|Acción de perseguir animales para atraparlos.|Con z viene de cazar. Con s, "casa" es el lugar donde se vive.
ca[s]a|z|Lugar donde vive una familia.|Con s es el lugar donde se vive. Con z, "caza" viene de cazar.
[y]endo|ll|"Estoy ___ a la escuela" (del verbo ir).|El gerundio de ir es yendo, siempre con y.
arro[y]o|ll|Río muy pequeño.|El río pequeño va con y. Con ll, "arrollo" es del verbo arrollar.
a[y]er|ll|El día antes de hoy.|Ayer va con y.`,
`[h]aber|-|"Mañana va a ___ una fiesta".|El verbo haber lleva h y b. No lo confundas con "a ver", que es mirar.
í[b]amos|v|"Nosotros ___ al río cada verano" (del verbo ir).|El pasado iba, ibas, íbamos, iban siempre va con b.
canta[b]a|v|"Antes ella ___ en el coro".|Las terminaciones -aba, -abas, -ábamos y -aban van con b.
estu[v]o|b|Pasado de estar: "él ___ aquí ayer".|Los pasados de estar, andar y tener van con v: estuvo, anduvo, tuvo.
tu[v]o|b|Pasado de tener: "ella ___ suerte".|Con v es del verbo tener. Con b, "tubo" es una pieza hueca.
tu[b]o|v|Pieza hueca por donde pasa el agua.|Con b es la pieza, como en tubería. Con v, "tuvo" es del verbo tener.
gra[v]e|b|Muy serio o importante.|Los adjetivos que terminan en -ave, -eve e -ivo van con v: grave, leve, activo.
positi[v]o|b|Lo contrario de negativo.|Los adjetivos que terminan en -ivo van con v: positivo, activo, creativo.
ama[b]le|v|Que trata bien a los demás.|La terminación -ble va con b: amable, posible, terrible.
responsa[b]ilidad|v|Cualidad de quien cumple sus deberes.|La terminación -bilidad va con b, menos movilidad y civilidad.
condu[j]o|g|Pasado de conducir: "él ___ el camión".|Los pasados de los verbos en -ducir van con j: condujo, tradujo, produjo.
di[j]eron|g|Pasado de decir: "ellos ___ la verdad".|El pasado de decir va con j: dije, dijo, dijeron.
prote[g]er|j|Cuidar de un peligro.|Los verbos que terminan en -ger van con g: proteger, recoger. Tejer es una excepción.
[g]eografía|j|Ciencia que describe la Tierra.|El comienzo geo-, que significa "tierra", va con g: geografía, geología.
a[h]í|-|"Deja el libro ___, en esa mesa".|"Ahí" señala un lugar. "Hay" es de haber y "ay" es una exclamación.
des[h]acer|-|Lo contrario de hacer.|Las palabras formadas a partir de otra con h la conservan: hacer, deshacer.
[h]ervir|-|Calentar agua hasta que burbujea.|Apréndela con su familia: hervir, hervor, hervido.
a[cc]ión|c|Lo que alguien hace.|Se escribe cc si en su familia aparece "ct": acción, acto, activo.
dire[cc]ión|c|Calle y número de una casa.|Se escribe cc si en su familia aparece "ct": dirección, director.
rela[c]ión|cc|Conexión entre dos cosas o personas.|En su familia no hay "ct" (relativo, relato), por eso lleva una sola c.`,
`[h]echo|-|Participio de hacer: "ya está ___".|Con h es del verbo hacer. Sin h, "echo" es del verbo echar.
[-]echo|h|"Yo ___ sal a la sopa" (del verbo echar).|El verbo echar no lleva h. Con h, "hecho" es de hacer.
[h]asta|-|"Camina desde aquí ___ la plaza".|La preposición lleva h: hasta. Sin h, "asta" es el palo de la bandera.
[-]asta|h|Palo donde se iza la bandera.|El palo de la bandera va sin h: asta. Con h, "hasta" es una preposición.
ra[y]ar|ll|Hacer líneas en una hoja.|Con y viene de raya. Con ll, "rallar" es desmenuzar con un rallador.
ra[ll]ar|y|Desmenuzar queso o zanahoria.|Con ll es desmenuzar, como rallador. Con y, "rayar" es hacer rayas.
[v]otar|b|Elegir en unas elecciones.|Con v viene de voto. Con b, "botar" es tirar algo.
[b]otar|v|Tirar algo a la basura.|Con b es tirar. Con v, "votar" es dar tu voto.
re[v]elar|b|Contar un secreto.|Con v es descubrir algo oculto. Con b, "rebelarse" es no obedecer.
re[b]elarse|v|Negarse a obedecer.|Con b viene de rebelde. Con v, "revelar" es descubrir algo oculto.
[c]ierra|s|"Ella ___ la puerta con llave".|Con c es del verbo cerrar. Con s, "sierra" es una herramienta o una cadena de montañas.
[s]ierra|c|Herramienta con dientes para cortar madera.|Con s es la herramienta. Con c, "cierra" es del verbo cerrar.
resol[v]er|b|Encontrar la solución.|Los verbos que terminan en -olver van con v: resolver, volver, devolver.
e[x]plicar|s|Decir algo con claridad para que se entienda.|Muchas palabras con el comienzo ex- antes de pl y pr van con x: explicar, explorar, expresar.
e[s]pectáculo|x|Función de teatro, circo o música.|Va con s, igual que espectador. Es un error común escribirla con x.
e[x]cepción|-|Caso que no sigue la regla.|Se escribe con x y c juntas, igual que excelente y exceso.
discu[s]ión|c|Acción de discutir.|Los verbos en -tir que pierden la t suelen formar palabras en -sión: discutir, discusión.
compren[s]ión|c|Acción de comprender.|Muchos verbos en -ender forman palabras en -ensión: comprender, comprensión; extender, extensión.
[h]idrógeno|-|Elemento químico que forma parte del agua.|El comienzo hidro-, que significa "agua", lleva h: hidrógeno, hidratar.
ex[h]ibir|-|Mostrar algo en público.|Apréndela con su familia: exhibir, exhibición. La h no suena, pero se escribe.`
].map(t=>t.split("\n").map(l=>l.split("|")));
