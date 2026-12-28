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
 ["Crítica","¿Cuál es la mejor razón, según el texto, para cuidar al cóndor?","Nacen pocos y ayuda a limpiar la montaña",["Es el ave más bonita de todas las montañas","Sale en muchos dibujos"],"Las otras pueden ser ciertas, pero no están en el texto."]],
 a:"Explica con tus palabras cómo ayuda el cóndor a la montaña."},
{t:"El zorro y el colibrí",p:[
 "Un zorro presumido encontró a un colibrí bebiendo de una flor roja.",
 "—¡Qué bicho tan pequeño! —se burló—. En un solo salto yo llego más lejos que tú en toda la mañana.",
 "—Probemos —respondió el colibrí—. Gana el que llegue primero al otro lado del barranco.",
 "El zorro miró el barranco. Era tan hondo que el río, abajo, parecía un hilo. Pero ya había hablado, y los demás animales lo estaban mirando.",
 "Corrió, saltó y cayó sobre un arbusto lleno de espinas, justo en el borde. Desde allí vio al colibrí, que ya bebía de otra flor en el lado contrario.",
 "—No perdiste por ser lento —le dijo el pajarito mientras los demás lo ayudaban a salir—. Perdiste porque solo miraste mi tamaño."],
 q:[
 ["Literal", "¿Qué propuso el colibrí?", "Llegar primero al otro lado del barranco", ["Beber más flores", "Correr hasta el río y volver primero"], "Está en lo que dice el colibrí."],
 ["Literal", "¿Dónde cayó el zorro?", "Sobre un arbusto con espinas", ["En el río", "Al otro lado del barranco"], "Está en el quinto párrafo."],
 ["Inferencial", "¿Por qué saltó el zorro si el barranco era tan hondo?", "Por orgullo: los demás lo miraban", ["Porque tenía sed", "Porque quería ayudar al colibrí"], "La pista es \"ya había hablado, y los demás animales lo estaban mirando\"."],
 ["Inferencial", "¿Por qué ganó el colibrí?", "Porque podía volar", ["Porque hizo trampa", "Porque corría más rápido"], "El texto no lo dice, pero cruza el barranco sin dificultad."],
 ["Crítica", "¿Qué enseñanza está mejor apoyada en el cuento?", "No juzgues a otros solo por su apariencia", ["Los animales grandes son tontos", "Nunca hay que competir"], "La última frase del colibrí lo resume."]],
 a:"Escribe otro final para el cuento, en tres oraciones."},
{t:"La papa, un tesoro bajo la tierra",p:[
 "Hace miles de años, los pueblos que vivían cerca del lago Titicaca empezaron a cultivar la papa. Hoy se come en casi todo el mundo.",
 "Hay miles de variedades. Algunas son amarillas por dentro, otras moradas o casi negras. También cambian de forma: redondas, largas o llenas de bultos.",
 "En el Altiplano, las noches son muy frías. Las familias aprendieron a usar ese frío para hacer chuño: dejan las papas a la intemperie para que se congelen, las pisan para sacarles el agua y las secan al sol. Así pueden guardarlas durante años.",
 "La parte que comemos no es una raíz ni una fruta. Es un tubérculo: un tallo que crece bajo la tierra y guarda alimento para la planta."],
 q:[
 ["Literal", "¿Qué es un tubérculo?", "Un tallo subterráneo que guarda alimento", ["Una fruta de árbol", "Una raíz dulce que crece sobre la tierra"], "Está en el último párrafo."],
 ["Literal", "¿Para qué se pisan las papas congeladas?", "Para sacarles el agua", ["Para cambiarles el color", "Para sembrarlas"], "Está en el tercer párrafo."],
 ["Inferencial", "¿Por qué es más fácil hacer chuño en el Altiplano que en una zona cálida?", "Porque se necesitan noches muy frías", ["Porque allí no hay sol", "Porque allí las papas son dulces"], "El frío de la noche congela las papas. En una zona cálida no se congelarían."],
 ["Inferencial", "¿Por qué fue útil inventar el chuño?", "Permitía tener comida cuando no había cosecha", ["Hacía que las papas crecieran más rápido", "Era más pesado de llevar"], "La pista es que se puede guardar durante años."],
 ["Crítica", "¿Por qué el título llama \"tesoro\" a la papa?", "Porque es muy valiosa como alimento", ["Porque está hecha de oro", "Porque es difícil de encontrar"], "Es una metáfora: compara su valor con el de un tesoro."]],
 a:"Explica con tus palabras cómo se hace el chuño, paso a paso."},
{t:"Entrevista a una tejedora",p:[
 "Para el periódico mural de la escuela, el curso de quinto entrevistó a doña Celia, que teje desde niña.",
 "—¿Quién le enseñó a tejer?",
 "—Mi abuela. Yo tenía siete años y mis primeros tejidos parecían redes de pescar: ¡puro agujero!",
 "—¿Qué significan los dibujos de sus aguayos?",
 "—Algunos son animales, otros son cerros o caminos. Cada comunidad tiene los suyos. Un tejido es como una carta sin letras.",
 "—¿Cuánto tarda en hacer uno?",
 "—Uno grande, varias semanas. Lo más difícil no es mover las manos. Es contar los hilos sin distraerse.",
 "—¿Qué consejo nos da?",
 "—Que no tiren lo que sale mal. Yo guardo mi primer tejido torcido para acordarme de cuánto aprendí."],
 q:[
 ["Literal", "¿Quién le enseñó a tejer a doña Celia?", "Su abuela", ["Su mamá", "Una profesora"], "Es la primera respuesta de la entrevista."],
 ["Literal", "Según doña Celia, ¿qué es lo más difícil?", "Contar los hilos sin distraerse", ["Mover las manos", "Elegir los colores"], "Lo dice cuando habla del tiempo que tarda."],
 ["Inferencial", "¿Qué quiere decir \"un tejido es como una carta sin letras\"?", "Que los dibujos comunican algo", ["Que se envía por correo", "Que tiene errores"], "Es un símil: los dibujos cuentan cosas, como una carta."],
 ["Inferencial", "¿Cómo eran sus primeros tejidos?", "Mal hechos, con muchos agujeros", ["Hechos para pescar", "Muy finos y parejos"], "\"Parecían redes de pescar\" es una broma sobre los agujeros."],
 ["Crítica", "¿Qué pregunta ayudaría a saber más sobre su trabajo?", "¿Cómo elige los colores?", ["¿Le gusta el fútbol?", "¿Teje?"], "Es abierta y sigue el tema. \"¿Teje?\" ya se sabe."]],
 a:"Escribe tres preguntas que le harías a una persona que admiras."},
{t:"Los ruidos del techo",p:[
 "Cada noche, a la misma hora, algo caminaba sobre el techo de Tomás. Toc, toc, toc. Una pausa. Toc, toc.",
 "La primera noche se tapó con la frazada. La segunda llamó a su hermana mayor, pero el ruido paró justo cuando ella entró.",
 "—Es tu imaginación —dijo ella, bostezando.",
 "La tercera noche, Tomás tomó una linterna y un cuaderno. Anotó la hora: las nueve y diez. Anotó también que hacía viento.",
 "La cuarta noche no hubo viento. Tampoco hubo ruido.",
 "Al día siguiente, Tomás subió al patio con su papá y miró hacia arriba. Una rama del molle, larga y seca, casi tocaba las calaminas.",
 "—Misterio resuelto —dijo. Pero esa noche, sin saber por qué, extrañó un poco a su fantasma."],
 q:[
 ["Literal", "¿Qué anotó Tomás en el cuaderno?", "La hora y que hacía viento", ["El nombre del fantasma", "Un cuento"], "Está en el cuarto párrafo."],
 ["Literal", "¿Qué pasó la cuarta noche?", "No hubo viento ni ruido", ["Se cayó el techo", "Llegó su abuela"], "Está escrito en el quinto párrafo."],
 ["Inferencial", "¿Qué hacía el ruido?", "La rama, movida por el viento", ["Un gato que caminaba de noche", "Su hermana"], "Tomás une las pistas: solo suena cuando hay viento y la rama casi toca el techo."],
 ["Inferencial", "¿Cómo cambió Tomás desde la primera noche?", "Pasó del miedo a la curiosidad", ["Dejó de querer a su hermana", "Se volvió más miedoso"], "Primero se tapa; después observa y toma notas."],
 ["Crítica", "¿Qué hizo bien Tomás para resolver el misterio?", "Observó y anotó antes de decidir", ["Creyó lo primero que pensó", "Esperó sin hacer nada"], "Es la forma en que trabaja un buen investigador."]],
 a:"¿Alguna vez algo te dio miedo y después descubriste qué era? Cuéntalo."}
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
 ["Inferencial","¿Cómo sabemos que es un texto autobiográfico?","Alguien cuenta su propia vida: \"nací\", \"cumplí\"",["Hay un diálogo con rayas","Aparecen personajes que hablan con otros"],"Los verbos en primera persona muestran que narra su vida."],
 ["Inferencial","¿Qué quiere decir \"un lugar enorme se vuelve pequeño\"?","Que uno se siente en confianza",["Que el mercado tiene menos puestos","Que la ciudad pierde gente"],"No habla del tamaño real. Habla de cómo se siente."],
 ["Crítica","¿Qué parte muestra mejor que las risas fueron amables?","Desde ese día lo saludaron por su nombre",["Se tapó los oídos por el ruido","Extraña su pueblo"],"Lo que hicieron después demuestra que no se burlaban."]],
 a:"Escribe tres hechos de tu vida, en orden, que pondrías en tu autobiografía."},
{t:"El origen de los cerros gemelos",p:[
 "Cuentan los abuelos de un valle inventado que, al comienzo del mundo, la tierra era tan plana que el viento se aburría.",
 "El Sol envió entonces a dos hermanas gigantes, Suma y Wara, con un encargo: levantar un lugar donde el viento pudiera cantar. Trabajaron durante mil noches amontonando piedras. Suma era paciente y elegía cada una. Wara era veloz y las lanzaba como granos de maíz.",
 "Una noche discutieron. \"Tu montaña es torcida\", dijo Suma. \"La tuya es aburrida\", contestó Wara. Dejaron de hablarse, y cada una terminó su cerro de espaldas a la otra.",
 "Cuando el viento llegó, sopló primero sobre un cerro y después sobre el otro. Cada uno sonó como media canción. Solo al pasar entre los dos se oyó completa.",
 "Las hermanas se miraron, y de tanta vergüenza y alegría se quedaron quietas para siempre. Por eso, dicen, nadie puede escalar uno de los cerros sin saludar al otro."],
 q:[
 ["Literal", "¿Quién envió a las hermanas?", "El Sol", ["El viento", "Los abuelos"], "Está en el segundo párrafo."],
 ["Literal", "¿Cómo lanzaba las piedras Wara?", "Como granos de maíz", ["Una por una, con paciencia", "De espaldas"], "Es un símil del segundo párrafo."],
 ["Inferencial", "¿Por qué este relato parece un mito?", "Explica un origen con seres fantásticos", ["Es una noticia", "Da datos que se pueden comprobar"], "Cuenta \"el comienzo del mundo\" con gigantes y el Sol como personaje. Es un mito inventado para este curso."],
 ["Inferencial", "¿Qué significa que cada cerro sonara \"como media canción\"?", "Que se necesitaban las dos", ["Que cantaban mal", "Que el viento estaba cansado"], "La canción se completa entre los dos cerros."],
 ["Crítica", "¿Qué idea defiende mejor el relato?", "Las diferencias pueden completarse", ["Es mejor trabajar solo", "Hay que ser siempre veloz"], "Una era paciente y la otra veloz, y las dos hacían falta."]],
 a:"Inventa un mito corto que explique el origen de algo de tu barrio."},
{t:"La silla vacía (escena de teatro)",p:[
 "PERSONAJES: Lía, Bruno y la señora Paz. Una cocina con tres sillas. Una está vacía.",
 "LÍA (poniendo cuatro platos): Listo. Falta la sopa.",
 "BRUNO: Somos tres. Pusiste cuatro.",
 "LÍA: Ya sé contar.",
 "BRUNO (en voz baja): Él no va a venir, Lía. El bus sale recién mañana.",
 "LÍA (sin mirarlo): Mañana es casi hoy.",
 "SEÑORA PAZ (entra con una olla): ¿Quién puso cuatro platos? (Pausa. Mira a los dos.) Ah. (Sirve la sopa en los cuatro.)",
 "BRUNO: ¡Mamá! Se va a enfriar.",
 "SEÑORA PAZ: Entonces la calentamos. Para eso existe el fuego.",
 "(Se oye un golpe en la puerta. Nadie se mueve. Otro golpe. Lía sonríe. Se apagan las luces.)"],
 q:[
 ["Literal", "¿Cuántos platos puso Lía?", "Cuatro", ["Tres", "Dos"], "Lo dice la acotación: \"poniendo cuatro platos\"."],
 ["Literal", "¿Para qué sirven las palabras entre paréntesis?", "Indican qué hacen los actores", ["Son los nombres del público", "Son errores del texto"], "Se llaman acotaciones."],
 ["Inferencial", "¿Qué siente Lía?", "Extraña a alguien y espera que llegue", ["Está enojada con la sopa", "Tiene sueño"], "El plato de más y \"mañana es casi hoy\" lo muestran."],
 ["Inferencial", "¿Por qué la señora Paz sirve los cuatro platos?", "Porque entiende lo que siente Lía", ["Porque no sabe contar", "Porque tiene mucha hambre"], "Mira a los dos, dice \"Ah\" y no pregunta más."],
 ["Crítica", "¿Por qué es bueno que la escena termine sin decir quién toca?", "Deja que el público lo imagine", ["Porque el autor lo olvidó", "Porque ahorra actores solamente"], "El final abierto crea suspenso y emoción."]],
 a:"Escribe qué pasa cuando se abre la puerta. Usa diálogos y una acotación."},
{t:"Un mensaje que corrió demasiado",p:[
 "El martes, a las siete de la mañana, el celular de Iván vibró: \"URGENTE: hoy no hay clases en ningún colegio. Pásalo a todos\". No decía quién lo escribía.",
 "Iván lo reenvió a sus tres grupos sin pensarlo. En diez minutos lo habían leído más de cien personas.",
 "Su prima Noelia le contestó con dos preguntas: \"¿De dónde salió? ¿Está en la página del colegio?\". No estaba. El mensaje era del año anterior, de un día de mucha nieve.",
 "Ese día faltaron catorce estudiantes. Uno de ellos perdió su exposición de Ciencias.",
 "Iván escribió otra vez en los grupos: \"Me equivoqué. El mensaje era falso y no lo revisé. Perdón\". Fue el mensaje más difícil de su vida, y casi nadie lo reenvió.",
 "Desde entonces tiene una regla: antes de compartir algo, espera lo que tarda en atarse los zapatos y busca otra fuente."],
 q:[
 ["Literal", "¿De cuándo era el mensaje?", "Del año anterior", ["Del lunes", "De esa misma mañana"], "Está en el tercer párrafo."],
 ["Literal", "¿Cuántos estudiantes faltaron?", "Catorce", ["Cien", "Tres"], "Está en el cuarto párrafo."],
 ["Inferencial", "¿Qué pista mostraba que el mensaje podía ser falso?", "No decía quién lo escribía", ["Llegó un martes", "Era corto"], "Un aviso serio dice de dónde viene."],
 ["Inferencial", "¿Por qué fue tan difícil el segundo mensaje?", "Porque tuvo que admitir su error", ["Porque no tenía batería", "Porque era muy largo"], "Escribe \"Me equivoqué\" y pide perdón ante todos."],
 ["Crítica", "El texto dice que casi nadie reenvió la corrección. ¿Qué nos enseña?", "Una mentira puede correr más que su corrección", ["Que los celulares son malos", "Que nunca vale la pena corregir un error"], "Por eso conviene revisar antes de compartir."]],
 a:"Escribe tres pasos para comprobar una noticia antes de compartirla."},
{t:"Discurso para un árbol",p:[
 "Buenos días, compañeras y compañeros, profesores y familias:",
 "Hoy no voy a hablar de una persona famosa. Voy a hablar del árbol del patio, el que está detrás de la cancha.",
 "Lo conocen todos, pero pocos lo han mirado. Tiene más años que la escuela. Ha visto goles, peleas, despedidas y muchos almuerzos olvidados. Nos dio sombra en las tardes en que el cemento quemaba.",
 "El mes pasado propusieron cortarlo para ampliar el estacionamiento. Entiendo la razón: hay más autos y poco espacio. Pero un estacionamiento se construye en una semana. Un árbol así tarda más que cualquiera de nosotros en llegar a la secundaria.",
 "Por eso propongo otra solución: pintar líneas en la calle lateral y dejar el árbol donde está. Ya medimos. Caben doce autos.",
 "Quizás algún día volvamos con canas a este patio. Me gustaría que hubiera alguien que nos recuerde. Muchas gracias."],
 q:[
 ["Literal", "¿Para qué querían cortar el árbol?", "Para ampliar el estacionamiento", ["Para hacer una cancha", "Porque estaba enfermo"], "Está en el cuarto párrafo."],
 ["Literal", "¿Qué solución propone?", "Pintar lugares en la calle lateral", ["Prohibir los autos", "Plantar otro árbol lejos"], "Está en el quinto párrafo."],
 ["Inferencial", "¿Quién es el \"alguien que nos recuerde\"?", "El árbol", ["El director", "Un compañero"], "Es una personificación: imagina que el árbol recuerda."],
 ["Inferencial", "¿Por qué dice \"Entiendo la razón\"?", "Para mostrar respeto por la otra opinión", ["Porque cambió de idea", "Porque no tiene argumentos"], "Reconocer la otra postura hace más fuerte su discurso."],
 ["Crítica", "¿Cuál es el dato que hace más convincente la propuesta?", "\"Ya medimos. Caben doce autos\"", ["\"Buenos días\"", "\"Lo conocen todos\""], "Demuestra que su solución es posible."]],
 a:"Escribe el comienzo de un discurso sobre algo que quieras cuidar."}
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
 a:"Describe a Irma: primero cómo es por fuera y después cómo es su forma de ser."},
{t:"La exposición de Celso",p:[
 "Desde el lunes, todo el curso sabía que Celso tenía un problema. Lo sabía la profesora, lo sabía el portero y, por supuesto, lo sabía Celso, que había perdido su voz.",
 "No la había perdido como se pierde un lápiz. Se le fue apagando: primero dejó de cantar, luego de discutir y al final solo movía la cabeza.",
 "—Tienes que exponer el viernes —le recordó Abril—. Sobre el volcán.",
 "El viernes, Celso pasó adelante con una caja. No dijo nada. Sacó una maqueta, señaló el cráter y levantó un cartel: MAGMA. Señaló la ladera: LAVA. Después apagó la luz y encendió una linterna roja desde abajo.",
 "El curso, que nunca callaba, calló. Por primera vez se oyó el reloj.",
 "—Es la mejor exposición del año —dijo la profesora.",
 "Celso abrió la boca. Todos se inclinaron hacia adelante.",
 "—Gracias —dijo, con una voz pequeña y oxidada como una llave vieja."],
 q:[
 ["Literal", "¿Sobre qué expuso Celso?", "Sobre el volcán", ["Sobre el reloj", "Sobre la voz"], "Lo dice Abril."],
 ["Literal", "¿Qué usó en vez de hablar?", "Una maqueta, carteles y una linterna", ["Un video con su voz grabada antes", "Una canción"], "Está en el cuarto párrafo."],
 ["Inferencial", "¿Qué tipo de lenguaje usó en su exposición?", "No verbal y visual, con pocas palabras escritas", ["Musical", "Solo oral, con muchas palabras difíciles"], "Señala, muestra carteles y usa la luz."],
 ["Inferencial", "\"Una voz oxidada como una llave vieja\". ¿Qué figura es y qué sugiere?", "Un símil: hacía tiempo que no la usaba", ["Una metáfora: tenía una llave en la boca", "Una hipérbole: gritó muy fuerte"], "Compara con \"como\". Lo oxidado es lo que no se ha usado."],
 ["Crítica", "¿Por qué la exposición fue buena, según lo que cuenta el texto?", "Explicó el tema con claridad y captó la atención", ["Fue la más larga y tuvo más datos que las otras", "La profesora era su amiga"], "Todos callaron y cada parte estaba señalada."]],
 a:"Describe a Celso con dos datos del texto y una cualidad que se pueda inferir."},
{t:"Las lenguas que nos rodean",p:[
 "En Bolivia se habla castellano, pero no solo castellano. La Constitución reconoce como oficiales, además, 36 lenguas de los pueblos indígenas. Las más habladas son el quechua y el aimara; el guaraní y muchas otras se hablan sobre todo en las tierras bajas.",
 "Las lenguas en contacto se prestan palabras. Decimos \"wawa\", \"chompa\" o \"cancha\" sin pensar de dónde vienen. \"Cancha\" y \"wawa\" tienen origen andino; \"chompa\" viene del inglés jumper.",
 "Algunas lenguas tienen pocos hablantes, casi todos ancianos. Si los niños no las aprenden, desaparecen en una o dos generaciones. Con ellas se van canciones, nombres de plantas y maneras de contar el tiempo.",
 "Pero también ocurre lo contrario. Hay comunidades que graban a sus abuelos, publican cuentos bilingües y cantan rap en su lengua. Una lengua no vive en los diccionarios: vive en la boca de quien la usa."],
 q:[
 ["Literal", "¿Cuántas lenguas indígenas reconoce la Constitución?", "36", ["2", "360"], "Está en el primer párrafo."],
 ["Literal", "¿De qué lengua viene \"chompa\"?", "Del inglés", ["Del quechua", "Del guaraní"], "Está en el segundo párrafo."],
 ["Inferencial", "¿Por qué es un riesgo que solo los ancianos hablen una lengua?", "Porque puede perderse cuando ellos falten", ["Porque los ancianos hablan en voz muy baja", "Porque la escriben mal"], "Si no hay niños que la aprendan, no queda quien la continúe."],
 ["Inferencial", "¿Para qué menciona el texto el rap?", "Para mostrar que una lengua antigua puede ser actual", ["Para explicar que la música moderna no tiene valor", "Para criticar la música"], "Es un ejemplo de lengua viva entre los jóvenes."],
 ["Crítica", "¿Qué quiere decir \"no vive en los diccionarios\"?", "Que lo más importante es que se use", ["Que los diccionarios son inútiles", "Que no se puede escribir"], "Es una metáfora: la lengua vive cuando la gente habla."]],
 a:"Haz una lista de palabras que uses y que vengan de otra lengua. Elige una y explica qué significa."},
{t:"El caso del trofeo dormido",p:[
 "El trofeo de ajedrez desapareció un jueves, entre las diez y las once. A las diez, la bibliotecaria lo había limpiado. A las once, la vitrina estaba cerrada con llave y vacía.",
 "Solo tres personas tenían llave: la bibliotecaria, el conserje y el profesor Luna.",
 "Emilia, de primero de secundaria, pidió ver la vitrina. No miró el vidrio: miró el estante. Había una capa fina de polvo y, en el centro, un círculo limpio. Alrededor, ni una marca de arrastre.",
 "—Lo levantaron con cuidado —murmuró—. Un ladrón con prisa lo habría arrastrado.",
 "Después leyó un papelito pegado en la puerta: \"Viernes: fotos del anuario\". Sonrió y fue directo al taller de Artes. Allí, envuelto en un paño, brillaba el trofeo recién pulido.",
 "—Quería que saliera bien en la foto —confesó el conserje, rojo como un tomate—. Iba a devolverlo hoy.",
 "—Caso cerrado —dijo Emilia—. Aunque la próxima vez, deje una nota."],
 q:[
 ["Literal", "¿Cuántas personas tenían llave?", "Tres", ["Una", "Once"], "Está en el segundo párrafo."],
 ["Literal", "¿Dónde estaba el trofeo?", "En el taller de Artes", ["En la vitrina", "En la casa del profesor"], "Está en el quinto párrafo."],
 ["Inferencial", "¿Qué indicio mostró que no fue un robo con prisa?", "No había marcas de arrastre en el polvo", ["Era jueves", "La vitrina estaba cerrada con llave"], "Emilia lo explica: alguien lo levantó con cuidado."],
 ["Inferencial", "¿Qué relación tenía el papelito con el caso?", "Daba el motivo: preparar el trofeo para la foto", ["Decía el nombre del culpable", "Era una pista falsa sobre el polvo"], "Al leerlo, Emilia entiende por qué alguien lo sacó."],
 ["Crítica", "¿Por qué es un cuento policial?", "Hay un enigma, pistas y alguien que las une", ["Aparece un policía que detiene al culpable", "Hay un delito violento"], "No hace falta un policía: basta un misterio que se resuelve razonando."]],
 a:"Inventa otro objeto perdido y escribe dos indicios que ayuden a encontrarlo."},
{t:"Poema del que espera",p:[
 "La tarde es un abrigo\nque me queda muy grande.\nEspero en la ventana\ny no me espera nadie.",
 "Pasa un perro con prisa,\npasa el viento con hambre,\npasa un señor que lleva\nun pan bajo la tarde.",
 "Yo cuento las baldosas\nigual que quien no sabe\nsi contar es un juego\no una forma de hablarse.",
 "Y cuando ya las luces\nse encienden en la calle,\noigo girar la llave:\n¡qué pequeño es el traje!"],
 q:[
 ["Literal", "¿Cuántas estrofas tiene el poema?", "Cuatro", ["Dieciséis", "Una"], "Cada grupo de cuatro versos es una estrofa."],
 ["Literal", "¿Qué cuenta quien habla en el poema?", "Las baldosas", ["Los perros", "Las luces"], "Está en la tercera estrofa."],
 ["Inferencial", "\"La tarde es un abrigo que me queda muy grande\". ¿Qué sugiere?", "Que se siente solo y la espera es larga", ["Que tiene frío y ropa ajena", "Que ya es de noche"], "Es una metáfora: la tarde le sobra, como ropa demasiado grande."],
 ["Inferencial", "¿Qué pasa al final?", "Llega la persona que esperaba", ["Se rompe la ventana", "Se queda dormido"], "\"Oigo girar la llave\" es la pista."],
 ["Crítica", "¿Por qué el \"traje\" del final es pequeño?", "Porque con la alegría la tarde ya no le queda grande", ["Porque la persona creció mucho durante esa tarde", "Porque lo lavaron mal"], "El último verso responde al primero: cambió lo que siente, no la ropa."]],
 a:"Escribe una estrofa de cuatro versos sobre algo que esperas."}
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
 ["Inferencial","¿Cómo podían ser los mapas \"exactos y falsos\" a la vez?","Eran correctos al dibujarlos, pero el río cambiaba después",["Estaban escritos en otro idioma","Los cartógrafos mentían a propósito para ganar más dinero"],"La pista es que el río se movía cada noche después del dibujo."],
 ["Crítica","¿Qué tema está mejor apoyado en el cuento?","Conocer algo de verdad pide tiempo y respeto",["Los ríos son peligrosos","Los mapas no sirven para nada en ningún lugar"],"Celeste logra lo que otros no, porque escucha antes de actuar."]],
 a:"¿Por qué crees que el río no se movió con Celeste? Usa una pista del texto."},
{t:"Crónica de una fila",p:[
 "Seis de la mañana. Somos once frente a una puerta cerrada. Hace frío, y el primero de la fila tiene cara de haber dormido de pie.",
 "Seis y veinte. Llega una señora con un termo. Nadie la conoce, pero en cinco minutos ya sabemos que tiene tres nietos, que el menor es zurdo y que el café es de los Yungas. Nos sirve a todos en la misma tapa.",
 "Siete en punto. La fila dobla la esquina. Un muchacho intenta colarse y la fila, que hasta entonces era gente suelta, se convierte en un solo animal que gruñe. El muchacho retrocede.",
 "Siete y media. Se abre la puerta. Un empleado bosteza, pega un papel y vuelve a cerrar. \"Hoy no hay sistema\".",
 "Silencio. Después, alguien se ríe. Luego otro. La señora del termo levanta la tapa vacía como si brindara.",
 "Ocho de la mañana. No conseguimos el trámite. Conseguimos, eso sí, saber el nombre de los once."],
 q:[
 ["Literal", "¿Qué decía el papel?", "\"Hoy no hay sistema\"", ["\"Vuelva mañana a las seis\"", "\"No hay café\""], "Está en el cuarto párrafo."],
 ["Inferencial", "¿Qué característica de la crónica se ve con claridad?", "Los hechos van en orden y con la hora", ["Cada párrafo termina con una rima", "Empieza por el final"], "Cada párrafo comienza con la hora."],
 ["Inferencial", "\"La fila se convierte en un solo animal que gruñe\". ¿Qué figura es?", "Metáfora", ["Símil", "Anáfora"], "No usa \"como\": dice que la fila se convierte en un animal."],
 ["Inferencial", "¿Qué cambió entre las seis y las ocho?", "Los desconocidos formaron un grupo", ["La fila desapareció por el frío", "La oficina resolvió los trámites"], "Al final saben el nombre de los once."],
 ["Crítica", "¿Qué tono tiene el final?", "De humor, con una pequeña crítica al mal servicio", ["De terror, porque la puerta se cierra sola", "De indiferencia total"], "Se ríen y brindan con la tapa vacía, pero el trámite no se hizo."]],
 a:"Escribe una crónica corta de tu mañana. Empieza cada párrafo con la hora."},
{t:"Una vida entre palabras: Adela Zamudio",p:[
 "Adela Zamudio nació en Cochabamba el 11 de octubre de 1854. En su época, muchas niñas dejaban la escuela tras aprender a leer, escribir y poco más. Ella siguió aprendiendo por su cuenta, con los libros de su casa.",
 "Publicó poemas desde muy joven, a veces con el seudónimo Soledad. También escribió cuentos y una novela, y trabajó como maestra y directora de escuela.",
 "Su poema más recordado, \"Nacer hombre\", es una crítica con ironía: muestra que a una mujer inteligente no se le permitía votar, mientras que a un hombre ignorante sí.",
 "Sus ideas le trajeron elogios y también discusiones públicas. En 1926, dos años antes de su muerte, recibió en vida una coronación como homenaje a su obra.",
 "En su honor, cada 11 de octubre se celebra en el país el Día de la Mujer Boliviana."],
 q:[
 ["Literal", "¿Con qué seudónimo firmaba algunas veces?", "Soledad", ["Celeste", "Cochabamba"], "Está en el segundo párrafo."],
 ["Literal", "¿En qué año recibió la coronación?", "En 1926", ["En 1854", "En 1911"], "Está en el cuarto párrafo."],
 ["Inferencial", "¿Por qué este texto es una biografía y no una autobiografía?", "Otra persona cuenta la vida, en tercera persona", ["Tiene fechas y nombra la ciudad donde nació", "Porque habla de una poeta"], "Dice \"ella siguió aprendiendo\", no \"yo seguí aprendiendo\"."],
 ["Inferencial", "¿Qué crítica hacía \"Nacer hombre\"?", "Que el voto dependía de ser hombre y no de la capacidad", ["Que nadie debía votar hasta aprender a escribir poemas", "Que los poemas no sirven"], "El tercer párrafo compara a la mujer inteligente con el hombre ignorante."],
 ["Crítica", "¿Qué fuente serviría mejor para comprobar los datos del texto?", "Una biografía publicada que cite documentos", ["Un comentario sin firma en internet", "Un dibujo de la escritora"], "Los documentos y las fuentes con autor se pueden revisar."]],
 a:"Escribe la biografía breve de una persona mayor de tu familia, sin poner su nombre completo."},
{t:"Carta a quien diseñó mi mochila",p:[
 "Señores de la fábrica de mochilas:",
 "Me dirijo a ustedes para contarles la historia de un cierre. Era un cierre joven, plateado, lleno de futuro. Vivió exactamente nueve días.",
 "El décimo día, en plena avenida, decidió abrirse y repartir mis cuadernos entre los transeúntes. Un señor muy amable me devolvió el de Matemáticas. El de Lenguaje, según mis cálculos, ya debe de haber llegado al río.",
 "La etiqueta promete: \"Resistente como una montaña\". He estado en una montaña. Nunca se me abrió por la mitad.",
 "Les pido, por lo tanto, una de estas dos cosas: que me cambien la mochila o que cambien la etiqueta. Adjunto la factura y una foto del cierre, que en paz descanse.",
 "Atentamente,\nUna estudiante de segundo"],
 q:[
 ["Literal", "¿Cuántos días funcionó el cierre?", "Nueve", ["Diez", "Dos"], "Está en el segundo párrafo."],
 ["Literal", "¿Qué pide la estudiante?", "Que cambien la mochila o la etiqueta", ["Que le devuelvan los cuadernos", "Trabajo en la fábrica"], "Está en el quinto párrafo."],
 ["Inferencial", "¿Cómo es el tono de la carta?", "Irónico, pero respetuoso", ["Furioso y con insultos", "Triste y resignado"], "Bromea con el cierre, pero usa \"ustedes\" y se despide con formalidad."],
 ["Inferencial", "¿Para qué adjunta la factura y una foto?", "Como pruebas de su reclamo", ["Como regalo", "Para decorar la carta"], "Son evidencias que apoyan su pedido."],
 ["Crítica", "¿Por qué funciona el argumento de la montaña?", "Compara la promesa con lo que pasó de verdad", ["Cambia de tema", "Insulta al fabricante para que tenga miedo"], "Muestra con humor que la etiqueta no es cierta."]],
 a:"Escribe una carta formal de reclamo o de agradecimiento. Usa saludo, motivo, pedido y despedida."},
{t:"¿Tareas para la casa? Dos opiniones",p:[
 "A FAVOR. Las tareas permiten practicar con calma lo que en clase se vio con prisa. Un músico no aprende solo mirando a su maestro: ensaya. Además, organizar el tiempo es una habilidad que nadie aprende de un día para otro. El problema no son las tareas, sino las tareas malas: copiar tres páginas no enseña nada.",
 "EN CONTRA. No todas las casas son iguales. Hay quien tiene un escritorio y ayuda, y hay quien cuida a sus hermanos o trabaja por la tarde. La misma tarea, entonces, no pide el mismo esfuerzo. Por otra parte, dormir, jugar y conversar también educan, y no caben en un día sin horas libres.",
 "Los dos textos coinciden en algo, aunque no lo digan: ninguno defiende la cantidad. Quizás la pregunta no sea \"¿tareas sí o no?\", sino \"¿para qué sirve esta tarea?\"."],
 q:[
 ["Literal", "¿Con quién compara a los estudiantes el texto a favor?", "Con un músico que ensaya", ["Con un maestro que descansa", "Con un escritor"], "Está en el primer párrafo."],
 ["Inferencial", "¿Cuál es el argumento principal del texto en contra?", "Las condiciones de cada casa son distintas", ["Las tareas son aburridas", "Los maestros no las corrigen"], "Dice que la misma tarea no pide el mismo esfuerzo a todos."],
 ["Inferencial", "¿En qué coinciden los dos textos?", "En que la cantidad no es lo importante", ["En eliminar todas las tareas", "En copiar más páginas"], "Lo explica el último párrafo."],
 ["Inferencial", "¿Qué conector usa el texto en contra para agregar otra razón?", "Por otra parte", ["Entonces", "Sino"], "\"Por otra parte\" suma un argumento nuevo."],
 ["Crítica", "¿Qué pregunta ayuda más a decidir si una tarea vale la pena?", "¿Qué voy a aprender con ella?", ["¿Cuántas hojas tiene?", "¿Quién la terminó primero?"], "Se relaciona con la propuesta final del texto: pensar para qué sirve."]],
 a:"¿Con qué opinión estás más de acuerdo? Escribe tu tesis, un argumento y responde al argumento contrario."}
]
];
// Una redacción no la puede corregir la computadora: estas hojas las lee una persona.
const ESCRIBIR=[
[
 {t:"Describe a tu animal favorito",plan:["¿Qué animal es?","¿Cómo es por fuera? (tamaño, color, piel)","¿Qué come y dónde vive?","¿Por qué te gusta?"],revisa:["Empecé las oraciones con mayúscula.","Puse punto al final de cada oración.","Usé al menos tres adjetivos.","Revisé las tildes."]},
 {t:"Entrevista a alguien de mi casa",plan:["¿A quién voy a entrevistar y sobre qué tema?", "Mis cinco preguntas (con cómo, por qué, cuándo)", "Lo más interesante que me respondió", "¿Qué título le pondría?"],revisa:["Cada pregunta tiene ¿ y ?.", "Usé raya (—) o dos puntos para mostrar quién habla.", "Hay preguntas abiertas.", "Revisé las tildes de qué, cómo y cuándo."]},
 {t:"Mi historieta",plan:["¿Quiénes son los personajes?", "¿Qué problema tienen?", "¿Qué pasa en cada viñeta? (dibuja cuatro cuadros)", "¿Cómo termina?"],revisa:["Se entiende el orden de las viñetas.", "Los globos apuntan a quien habla.", "Usé al menos una onomatopeya.", "Revisé las tildes."]}
],
[
 {t:"Mi autobiografía",plan:["¿Dónde y cuándo empieza mi historia?","Un recuerdo de cuando era pequeño o pequeña","Algo importante que aprendí","¿Qué me gustaría hacer en el futuro?"],revisa:["Está escrita en primera persona (yo).","Los hechos están en orden.","Separé las ideas en párrafos.","Revisé las tildes y los signos."]},
 {t:"Un cuento que da miedo",plan:["¿Dónde ocurre y qué se ve, se oye y se huele?", "¿Quién es el protagonista?", "¿Qué cosa extraña pasa?", "¿Cómo termina: con explicación o con misterio?"],revisa:["El lugar crea miedo o suspenso.", "Tiene inicio, nudo y desenlace.", "Usé una onomatopeya.", "Revisé las tildes y los signos."]},
 {t:"Un afiche para mi escuela",plan:["¿De qué quiero convencer o informar?", "Mi frase corta (menos de diez palabras)", "¿Qué imagen la acompaña?", "¿Qué datos faltan? (lugar, fecha, hora)"],revisa:["La frase se lee de lejos.", "La imagen ayuda a entender el mensaje.", "Están todos los datos.", "Revisé la ortografía dos veces."]}
],
[
 {t:"Retrato de una persona que admiro",plan:["¿Quién es para mí? (sin poner su nombre completo)","¿Cómo es por fuera?","¿Cómo es su forma de ser? Un ejemplo que lo demuestre","Un símil o una metáfora sobre esa persona"],revisa:["Describí el aspecto y la forma de ser.","Usé al menos un símil o una metáfora.","No repetí muchas veces la misma palabra.","Revisé tildes, comas y puntos."]},
 {t:"Una leyenda que me contaron",plan:["¿Quién me la contó? (sin poner su nombre completo)", "¿Dónde ocurre?", "¿Qué pasa y qué elemento fantástico tiene?", "¿Qué explica o qué enseña?"],revisa:["Usé el pasado: había, llegó, dijo.", "Usé conectores de tiempo: entonces, después, al final.", "Separé el texto en párrafos.", "Revisé las tildes."]},
 {t:"Texto expositivo: explico un tema",plan:["¿Qué tema elijo y qué es? (definición)", "Dos características importantes", "Un ejemplo", "¿De dónde saqué la información?"],revisa:["No puse opiniones.", "Cada párrafo tiene una idea principal.", "Escribí en presente.", "Anoté mis fuentes."]}
],
[
 {t:"Defiendo mi opinión",plan:["Mi tesis: ¿qué opino?","Argumento 1, con un ejemplo o un dato","Argumento 2, con un ejemplo o un dato","¿Qué diría alguien que no está de acuerdo? ¿Qué le respondo?"],revisa:["Mi tesis se entiende desde el comienzo.","Usé conectores: además, sin embargo, por lo tanto.","Respondí a la opinión contraria.","Revisé tildes, comas y puntos."]},
 {t:"Crónica de un hecho que viví",plan:["¿Qué pasó, dónde y cuándo?", "Los momentos en orden, con la hora o el tiempo", "Un detalle que solo vería quien estuvo ahí", "¿Qué pienso ahora de lo que pasó?"],revisa:["Los hechos van en orden.", "Hay detalles que se pueden imaginar.", "Usé conectores de tiempo.", "Revisé tildes, comas y puntos."]},
 {t:"Reseña de un libro, una película o una canción",plan:["Título y autor", "¿De qué trata? (sin contar el final)", "Mi opinión, con dos razones y un ejemplo", "¿A quién se lo recomiendo?"],revisa:["El título está subrayado.", "Separé el resumen de la opinión.", "Mis razones usan ejemplos.", "Revisé tildes, comas y puntos."]}
]
];
