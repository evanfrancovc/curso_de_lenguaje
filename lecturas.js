// Lecturas escritas para este curso (no copiadas de libros) y ejercicios para escribir.
// Un arreglo por nivel. Cada pregunta: [tipo, pregunta, respuesta correcta, [falsas], explicación].
const LECTURAS=[
[
{t:"La mochila que pesaba demasiado",p:[
 "Cada mañana, Nilda subía la cuesta hacia la escuela con una mochila enorme. Llegaba siempre cansada y con los hombros adoloridos.",
 "—¿Qué llevas ahí? —le preguntó un día su abuelo.",
 "Nilda vació la mochila sobre la mesa. Salieron tres cuadernos, un libro, cinco piedras del río, una manzana arrugada, dos zapatos viejos y una campana sin sonido.",
 "—Todo es importante —dijo ella.",
 "El abuelo no la regañó. Solo puso una caja vacía junto a la puerta y dijo:",
 "—Las cosas importantes también pueden esperarte en casa.",
 "Al día siguiente, Nilda llegó a la escuela antes que nadie. En la mochila llevaba los cuadernos, el libro y una sola piedra: la más pequeña."],
 q:[
 ["Literal","¿Cuántas piedras había en la mochila al principio?","Cinco",["Tres","Dos"],"El texto dice \"cinco piedras del río\"."],
 ["Literal","¿Qué puso el abuelo junto a la puerta?","Una caja vacía",["Una mochila nueva","Una campana"],"Está escrito en el texto: \"puso una caja vacía junto a la puerta\"."],
 ["Inferencial","¿Por qué Nilda llegó antes que nadie al día siguiente?","Porque la mochila pesaba menos",["Porque se despertó de noche","Porque la llevó su abuelo"],"El texto no lo dice directamente. La pista es que llevaba menos cosas."],
 ["Inferencial","¿Qué hizo Nilda con las otras cosas?","Las dejó en la caja de su casa",["Las botó al río","Las regaló en la escuela"],"La caja y las palabras del abuelo son las pistas."],
 ["Crítica","¿Qué razón explica mejor que el abuelo ayudó bien?","Le dio una idea y la dejó decidir a ella",["Le compró todo lo que quería","La regañó para que aprendiera"],"Una buena opinión se apoya en lo que pasó en el texto."]],
 a:"¿Por qué crees que Nilda guardó una piedra? Escribe tu idea y una razón."},
{t:"El cóndor de los Andes",p:[
 "El cóndor andino es una de las aves voladoras más grandes del mundo. Con las alas abiertas puede medir unos tres metros, más que la altura de una puerta.",
 "A pesar de su tamaño, casi no mueve las alas al volar. Aprovecha las corrientes de aire caliente que suben desde el suelo y planea durante mucho tiempo.",
 "El cóndor no suele cazar. Se alimenta sobre todo de animales que ya están muertos. Por eso ayuda a mantener limpia la montaña.",
 "La hembra pone por lo general un solo huevo cada dos años. Como nacen pocos cóndores, es muy importante cuidarlos."],
 q:[
 ["Literal","¿Cuánto puede medir un cóndor con las alas abiertas?","Unos tres metros",["Unos treinta metros","Un metro"],"Está en el primer párrafo."],
 ["Literal","¿De qué se alimenta sobre todo el cóndor?","De animales que ya están muertos",["De frutas y semillas","De peces vivos"],"Está en el tercer párrafo."],
 ["Inferencial","¿Por qué el cóndor se cansa poco al volar?","Porque el aire caliente lo sostiene",["Porque vuela solo de noche","Porque pesa muy poco"],"El texto dice que aprovecha el aire que sube y casi no mueve las alas."],
 ["Inferencial","¿Qué pasaría si murieran muchos cóndores a la vez?","Tardarían muchos años en volver a ser tantos",["Nacerían más huevos al día siguiente","No cambiaría nada en la montaña"],"La pista es que nace, por lo general, una cría cada dos años."],
 ["Crítica","¿Cuál es la mejor razón, según el texto, para cuidar al cóndor?","Nacen pocos y ayuda a limpiar la montaña",["Es un ave bonita","Sale en muchos dibujos"],"Las otras pueden ser ciertas, pero no están en el texto."]],
 a:"Explica con tus palabras cómo ayuda el cóndor a la montaña."}
],
[
{t:"La radio de don Hilario",p:[
 "Don Hilario arreglaba radios en una tienda tan angosta que los clientes hacían fila en la calle. Decía que cada radio tenía su propia voz y que él solo la ayudaba a recordarla.",
 "Una tarde, Mateo le llevó una radio cubierta de polvo.",
 "—Era de mi abuela —explicó—. Hace años que no suena. Mi mamá dice que la bote.",
 "Don Hilario la abrió, sopló con cuidado y movió un cable. ¡Crrr, crrr! La radio tosió como un gato viejo. Luego, muy bajito, empezó a sonar un huayño.",
 "Mateo se quedó quieto. Era la misma canción que su abuela tarareaba al amasar el pan.",
 "—¿Cuánto le debo? —preguntó al fin, con la voz temblorosa.",
 "—Nada —respondió don Hilario, y se dio la vuelta para limpiar sus lentes, aunque ya estaban limpios—. Pero tráemela cuando vuelva a olvidarse."],
 q:[
 ["Literal","¿De quién era la radio?","De la abuela de Mateo",["De don Hilario","De la mamá de Mateo"],"Mateo lo dice: \"Era de mi abuela\"."],
 ["Literal","¿Qué palabra imita el sonido de la radio al encenderse?","¡Crrr, crrr!",["Huayño","Tosió"],"Es una onomatopeya: imita un sonido."],
 ["Inferencial","¿Por qué a Mateo le temblaba la voz?","Porque la canción le recordó a su abuela",["Porque tenía frío en la calle","Porque no tenía dinero"],"La canción era la que ella tarareaba. Esa es la pista."],
 ["Inferencial","¿Por qué don Hilario limpió unos lentes que ya estaban limpios?","Para esconder que estaba emocionado",["Porque no veía bien los cables","Porque quería cerrar la tienda"],"El narrador nos avisa que ya estaban limpios: lo hacía por otra razón."],
 ["Crítica","¿Qué opinión está mejor apoyada en el texto?","Don Hilario es generoso, porque no cobró el arreglo",["Don Hilario es rico, porque tiene una tienda","Don Hilario es distraído, porque olvida las radios"],"Una buena opinión usa un hecho del texto como prueba."]],
 a:"¿Hay algún objeto que te recuerde a alguien? Escribe cuál es y por qué."},
{t:"Mi primer día en el mercado",p:[
 "Nací en un pueblo donde todos se conocen. Cuando cumplí diez años, mi familia se mudó a la ciudad y mi mamá abrió un puesto de verduras en el mercado.",
 "El primer sábado la acompañé. Había tanto ruido que me tapé los oídos. Una señora me preguntó el precio del tomate y yo, de puro nervio, le contesté mi edad.",
 "—¡Diez! —repitió ella, riéndose—. Muy caro para un tomate y muy barato para un ayudante.",
 "Todos los puestos cercanos se rieron, y yo también. Desde ese día me saludaron por mi nombre.",
 "Hoy tengo doce años y sé elegir una sandía por su sonido. Todavía extraño mi pueblo, pero aprendí que un lugar enorme se vuelve pequeño cuando alguien sabe quién eres."],
 q:[
 ["Literal","¿Qué vende la mamá de quien cuenta la historia?","Verduras",["Ropa","Pan"],"El texto habla de \"un puesto de verduras\"."],
 ["Literal","¿Qué contestó cuando le preguntaron el precio del tomate?","Su edad",["Su nombre","El precio de la sandía"],"Está en el segundo párrafo: \"le contesté mi edad\"."],
 ["Inferencial","¿Cómo sabemos que es un texto autobiográfico?","Alguien cuenta su propia vida: \"nací\", \"cumplí\"",["Hay un diálogo con rayas","Habla de una ciudad"],"Los verbos en primera persona muestran que narra su vida."],
 ["Inferencial","¿Qué quiere decir \"un lugar enorme se vuelve pequeño\"?","Que uno se siente en confianza",["Que el mercado tiene menos puestos","Que la ciudad pierde gente"],"No habla del tamaño real. Habla de cómo se siente."],
 ["Crítica","¿Qué parte muestra mejor que las risas fueron amables?","Desde ese día lo saludaron por su nombre",["Se tapó los oídos por el ruido","Extraña su pueblo"],"Lo que hicieron después demuestra que no se burlaban."]],
 a:"Escribe tres hechos de tu vida, en orden, que pondrías en tu autobiografía."}
],
[
{t:"El murciélago tiene mala fama",p:[
 "Pocas personas se alegran al ver un murciélago. Las películas lo pintan como un monstruo sediento de sangre, y mucha gente cree que es ciego y que se enreda en el pelo. Casi todo eso es falso.",
 "Los murciélagos ven. Además, muchos se orientan en la oscuridad con un sistema asombroso: lanzan sonidos muy agudos que rebotan en los objetos y vuelven a sus oídos. Con ese eco saben dónde hay una rama o un insecto.",
 "Existen más de mil especies, y solo tres se alimentan de sangre. La mayoría come insectos o frutas. Otros beben néctar y, al ir de flor en flor, ayudan a que las plantas se reproduzcan.",
 "Eso no quiere decir que debamos tocarlos. Como otros animales silvestres, pueden transmitir enfermedades, por ejemplo la rabia. Lo mejor es respetarlos de lejos.",
 "Quizás el murciélago sea como un vecino callado: trabaja de noche, nadie le da las gracias y todos inventan historias sobre él."],
 q:[
 ["Literal","¿Cuántas especies de murciélagos se alimentan de sangre?","Tres",["Más de mil","Ninguna"],"Está en el tercer párrafo."],
 ["Literal","¿Cómo se orientan muchos murciélagos en la oscuridad?","Con el eco de sus sonidos",["Con el olor de las flores","Con la luz de la luna"],"El segundo párrafo explica que los sonidos rebotan y vuelven."],
 ["Inferencial","¿Qué pasaría en un lugar que se quedara sin murciélagos?","Podría haber más insectos",["Habría más películas de miedo","Las flores olerían mejor"],"Si la mayoría come insectos o frutas, sin ellos habría menos control de insectos."],
 ["Inferencial","¿Qué figura literaria hay en \"es como un vecino callado\"?","Un símil",["Una metáfora","Una onomatopeya"],"Compara dos cosas usando la palabra \"como\"."],
 ["Crítica","¿El autor es justo al hablar de los murciélagos?","Sí: cuenta sus ventajas y también sus riesgos",["No: solo dice cosas malas","Sí: dice que son buenas mascotas"],"Habla de lo útiles que son, pero avisa que no hay que tocarlos."]],
 a:"¿Cambió tu opinión sobre los murciélagos? Explica por qué con un dato del texto."},
{t:"La última función",p:[
 "El cine Aurora olía a madera vieja y a maní tostado. Tenía doscientos asientos rojos, un telón remendado y una sola empleada: Irma, delgada como un hilo, de pelo blanco y manos rápidas. Era paciente con los niños e implacable con los que hablaban durante la película.",
 "Aquella noche proyectó la última función. El dueño había vendido el edificio.",
 "Llegaron siete personas. Irma apagó las luces como si hubiera setecientas. Durante dos horas, la pantalla fue una ventana abierta en medio de la oscuridad.",
 "Al terminar, nadie se levantó. Entonces un muchacho empezó a aplaudir, y los demás lo siguieron. No miraban la pantalla: miraban hacia arriba, hacia la pequeña cabina del proyector.",
 "Irma salió a cerrar. En el bolsillo llevaba una llave que ya no abriría ninguna puerta. No la devolvió."],
 q:[
 ["Literal","¿Cuántas personas fueron a la última función?","Siete",["Doscientas","Setecientas"],"El texto dice \"Llegaron siete personas\". Doscientos son los asientos."],
 ["Literal","¿Por qué se cerraba el cine?","Porque el dueño vendió el edificio",["Porque se rompió el proyector","Porque Irma se enfermó"],"Está en el segundo párrafo."],
 ["Inferencial","¿A quién aplaudía el público?","A Irma",["Al dueño del cine","A los actores"],"Miraban hacia la cabina del proyector, donde trabajaba ella."],
 ["Inferencial","\"La pantalla fue una ventana abierta\". ¿Qué figura es?","Metáfora",["Símil","Hipérbole"],"Dice que la pantalla ES una ventana, sin usar \"como\"."],
 ["Crítica","¿Qué interpretación explica mejor que Irma no devolviera la llave?","La guardó como recuerdo de una etapa importante",["Quería entrar a robar los asientos","Olvidó que la llevaba"],"El tono del cuento y su cariño por el cine apoyan esa idea."]],
 a:"Describe a Irma: primero cómo es por fuera y después cómo es su forma de ser."}
],
[
{t:"¿Deberíamos leer en voz alta?",p:[
 "Leer en voz alta parece cosa de niños pequeños. En secundaria casi nadie lo hace, salvo cuando el profesor lo pide. Sin embargo, creo que abandonar esa costumbre es un error.",
 "En primer lugar, la voz descubre lo que el ojo perdona. Al revisar en silencio un texto propio, es fácil saltarse una palabra que falta o una frase demasiado larga. Al escucharlo, el tropiezo se nota de inmediato.",
 "Además, leer para otros es una forma de compañía. Una abuela que ya no distingue las letras puede volver a disfrutar de una novela si alguien se la lee.",
 "Es cierto que leer en silencio es más rápido, y que en una biblioteca no se puede hablar. No propongo cambiar una costumbre por la otra, sino recuperar la que perdimos.",
 "Haz la prueba esta noche: elige un poema y léelo dos veces, una en silencio y otra en voz alta. Después dime si era el mismo poema."],
 q:[
 ["Literal","Según el texto, ¿qué ventaja tiene leer en silencio?","Es más rápido",["Es más divertido","Ayuda a encontrar errores"],"Está en el cuarto párrafo."],
 ["Inferencial","¿Cuál es la tesis del autor?","No deberíamos dejar de leer en voz alta",["Leer en silencio está mal","Los poemas son mejores que las novelas"],"La tesis es la opinión que defiende todo el texto. Aparece al final del primer párrafo."],
 ["Inferencial","¿Qué significa \"la voz descubre lo que el ojo perdona\"?","Al oír el texto notamos errores que no vimos",["La voz es más bonita que la mirada","Hay que leer con los ojos cerrados"],"El resto del párrafo lo explica con ejemplos."],
 ["Inferencial","¿Para qué menciona el autor las desventajas de leer en voz alta?","Para responder a quien no esté de acuerdo",["Para cambiar de opinión","Para terminar el texto más rápido"],"Reconocer la otra postura y responderla se llama contraargumentar."],
 ["Crítica","¿Qué dato haría más fuerte el argumento sobre los errores?","Un estudio que compare las dos formas de revisar",["Una foto de una biblioteca","La opinión de un amigo sin explicar"],"Una prueba que se puede comprobar convence más que una opinión suelta."]],
 a:"¿Estás de acuerdo con el autor? Escribe tu tesis y dos argumentos."},
{t:"El río que no quería mapas",p:[
 "Cuentan que el río Sauce cambiaba de camino cada vez que alguien lo dibujaba.",
 "El primer cartógrafo llegó con botas nuevas. Trazó las curvas con paciencia y se fue satisfecho. Esa noche el río bostezó, se estiró y amaneció del otro lado del cerro.",
 "Llegó un segundo cartógrafo, y un tercero. El río jugaba con ellos: les dejaba una curva y les robaba dos. En la capital se acumulaban mil mapas, todos exactos y todos falsos.",
 "Por fin enviaron a una muchacha llamada Celeste. No llevaba papel. Se sentó en la orilla y, durante un mes, solo escuchó. Aprendió dónde el agua se reía y dónde guardaba silencio.",
 "—¿Y el mapa? —le reclamaron cuando volvió.",
 "—No tengo mapa —contestó Celeste—. Pero puedo llevarlos.",
 "Y los llevó. Dicen que, mientras ella caminaba adelante, el río no se movió ni una sola vez."],
 q:[
 ["Literal","¿Qué hacía el río cuando alguien lo dibujaba?","Cambiaba de camino",["Se secaba","Crecía hasta inundar todo"],"Lo dice la primera oración."],
 ["Literal","¿Qué hizo Celeste durante un mes?","Escuchar en la orilla",["Dibujar mil mapas","Buscar a los cartógrafos"],"Está en el cuarto párrafo: \"solo escuchó\"."],
 ["Inferencial","\"El río bostezó, se estiró\". ¿Qué figura literaria es?","Personificación",["Símil","Anáfora"],"Le da al río acciones de una persona."],
 ["Inferencial","¿Cómo podían ser los mapas \"exactos y falsos\" a la vez?","Eran correctos al dibujarlos, pero el río cambiaba después",["Los cartógrafos mentían a propósito","Estaban escritos en otro idioma"],"La pista es que el río se movía cada noche después del dibujo."],
 ["Crítica","¿Qué tema está mejor apoyado en el cuento?","Conocer algo de verdad pide tiempo y respeto",["Los mapas no sirven para nada","Los ríos son peligrosos"],"Celeste logra lo que otros no, porque escucha antes de actuar."]],
 a:"¿Por qué crees que el río no se movió con Celeste? Usa una pista del texto."}
]
];
// Una redacción no la puede corregir la computadora: estas hojas las lee una persona.
const ESCRIBIR=[
 {t:"Describe a tu animal favorito",plan:["¿Qué animal es?","¿Cómo es por fuera? (tamaño, color, piel)","¿Qué come y dónde vive?","¿Por qué te gusta?"],revisa:["Empecé las oraciones con mayúscula.","Puse punto al final de cada oración.","Usé al menos tres adjetivos.","Revisé las tildes."]},
 {t:"Mi autobiografía",plan:["¿Dónde y cuándo empieza mi historia?","Un recuerdo de cuando era pequeño o pequeña","Algo importante que aprendí","¿Qué me gustaría hacer en el futuro?"],revisa:["Está escrita en primera persona (yo).","Los hechos están en orden.","Separé las ideas en párrafos.","Revisé las tildes y los signos."]},
 {t:"Retrato de una persona que admiro",plan:["¿Quién es para mí? (sin poner su nombre completo)","¿Cómo es por fuera?","¿Cómo es su forma de ser? Un ejemplo que lo demuestre","Un símil o una metáfora sobre esa persona"],revisa:["Describí el aspecto y la forma de ser.","Usé al menos un símil o una metáfora.","No repetí muchas veces la misma palabra.","Revisé tildes, comas y puntos."]},
 {t:"Defiendo mi opinión",plan:["Mi tesis: ¿qué opino?","Argumento 1, con un ejemplo o un dato","Argumento 2, con un ejemplo o un dato","¿Qué diría alguien que no está de acuerdo? ¿Qué le respondo?"],revisa:["Mi tesis se entiende desde el comienzo.","Usé conectores: además, sin embargo, por lo tanto.","Respondí a la opinión contraria.","Revisé tildes, comas y puntos."]}
];
