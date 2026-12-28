// Lecciones para aprender un tema antes de practicarlo. El contenido está en lecciones-5p.js, -6p.js, -1s.js y -2s.js.
// LECCIONES[nivel][tema]={
//  i: qué vas a aprender,
//  p: partes [título, explicación, [ejemplos]],
//  r: ejercicios resueltos [enunciado, [pasos], respuesta],
//  e: errores comunes [mal, bien, por qué]}
const LECCIONES=[];

// Enlaces para saber más, por tema: [niveles, título, quién lo publica y qué trae, dirección].
// Todos se abrieron y se leyeron el 28 de diciembre de 2026: gratis, en español y sin contenido para adultos.
const RAE="https://www.rae.es/",ANDALUCIA="https://edea.juntadeandalucia.es/bancorecursos/file/";
const ENLACES={
tildes:[
 ["0123","Reglas generales de la tilde","RAE, Ortografía básica: agudas, llanas, esdrújulas y sobresdrújulas.",RAE+"ortograf%C3%ADa-b%C3%A1sica/uso-de-la-tilde/las-reglas-de-acentuaci%C3%B3n-gr%C3%A1fica/reglas-generales"],
 ["01","Tilde con diptongo, triptongo o hiato","RAE, El buen uso del español.",RAE+"buen-uso-espa%C3%B1ol/acentuaci%C3%B3n-de-palabras-con-diptongo-triptongo-o-hiato"],
 ["23","Palabras con vocales seguidas","RAE, Ortografía básica: diptongos, triptongos e hiatos.",RAE+"ortograf%C3%ADa-b%C3%A1sica/uso-de-la-tilde/las-reglas-de-acentuaci%C3%B3n-gr%C3%A1fica/la-acentuaci%C3%B3n-gr%C3%A1fica-de-las-palabras-con-secuencias-voc%C3%A1licas"]],
letras:[
 ["0123","Palabras con b y v","RAE, Libro de estilo: reglas y excepciones.",RAE+"libro-estilo-lengua-espa%C3%B1ola/palabras-con-b-y-v"],
 ["0123","Palabras con c, z y s","RAE, Libro de estilo: también -cción y -sión.",RAE+"libro-estilo-lengua-espa%C3%B1ola/palabras-con-c-z-y-s"],
 ["12","Palabras con g y j","RAE, Libro de estilo.",RAE+"libro-estilo-lengua-espa%C3%B1ola/palabras-con-g-y-j"],
 ["13","Palabras con ll o y","RAE, Libro de estilo.",RAE+"libro-estilo-lengua-espa%C3%B1ola/palabras-con-ll-o-y"],
 ["0","Resumen de ortografía (PDF)","RAE, Diccionario del estudiante: letras, mayúsculas, tildes y puntuación.",RAE+"diccionario-estudiante/docs/ortografia.pdf"]],
frases:[
 ["0123","Los signos de interrogación y exclamación","RAE, Ortografía básica.",RAE+"ortograf%C3%ADa-b%C3%A1sica/uso-de-los-signos-ortogr%C3%A1ficos/signos-de-puntuaci%C3%B3n/los-signos-de-interrogaci%C3%B3n-y-exclamaci%C3%B3n"],
 ["023","La coma","RAE, Ortografía básica: todos sus usos.",RAE+"ortograf%C3%ADa-b%C3%A1sica/uso-de-los-signos-ortogr%C3%A1ficos/signos-de-puntuaci%C3%B3n/la-coma"],
 ["01","Tú y tu, él y el, qué y que","RAE, Ortografía básica: la tilde diacrítica.",RAE+"ortograf%C3%ADa-b%C3%A1sica/uso-de-la-tilde/las-reglas-de-acentuaci%C3%B3n-gr%C3%A1fica/la-tilde-diacr%C3%ADtica"],
 ["1","Los dos puntos","RAE, Ortografía básica.",RAE+"ortograf%C3%ADa-b%C3%A1sica/uso-de-los-signos-ortogr%C3%A1ficos/signos-de-puntuaci%C3%B3n/los-dos-puntos"],
 ["13","La raya","RAE, Ortografía básica: diálogos y aclaraciones.",RAE+"ortograf%C3%ADa-b%C3%A1sica/uso-de-los-signos-ortogr%C3%A1ficos/signos-de-puntuaci%C3%B3n/la-raya"],
 ["2","Porqué, porque, por qué y por que","RAE, Español al día.",RAE+"espanol-al-dia/porque-porque-por-que-por-que-0"],
 ["3","El punto y coma","RAE, Diccionario panhispánico de dudas.",RAE+"dpd/punto%20y%20coma"],
 ["3","Había muchas personas","RAE, Español al día: el verbo haber.",RAE+"espanol-al-dia/habia-muchas-personas-ha-habido-quejas-hubo-problemas"],
 ["3","Aún y aun","RAE, Ortografía.",RAE+"ortograf%C3%ADa/la-tilde-en-a%C3%BAnaun"]],
gramatica:[
 ["01","La oración, el sujeto y el predicado","Gobierno de Canarias, blog de aula de 6.º de primaria.","https://www3.gobiernodecanarias.org/medusa/ecoblog/jmhergare/2020/03/17/el-enunciado-la-oracion-el-sujeto-y-el/"],
 ["1","El modo del verbo","RAE, Glosario de términos gramaticales. Es de consulta, un poco difícil.",RAE+"gtg/modo"],
 ["012","Palabras variables: el sustantivo","Junta de Andalucía: explicación, canción y preguntas.",ANDALUCIA+"a5eb07b8-e8ff-4c07-a54e-c76c5609c8c1/1/es-an_2021060812_9205719_ed.zip/2_palabras_variables_e_invariables_el_sustantivo.html?temp.hn=true&temp.hb=true"],
 ["23","El sujeto","RAE, Glosario de términos gramaticales. Es de consulta, un poco difícil.",RAE+"gtg/sujeto"],
 ["3","El sintagma nominal","RAE, Glosario de términos gramaticales. Es de consulta, un poco difícil.",RAE+"gtg/sintagma-nominal"],
 ["3","Complemento directo e indirecto","Junta de Andalucía. Es de un curso más alto: mira los ejemplos.",ANDALUCIA+"0959c2c1-adda-455e-979d-9bc8b4a0a2e3/1/es-an_2019091612_9184259.zip/31_complemento_directo_complemento_indirecto_y_atributo.html?temp.hn=true&temp.hb=true"],
 ["3","El signo lingüístico","Junta de Andalucía. Es de un curso más alto.",ANDALUCIA+"a1778604-9b22-4dab-aff2-85af60f58746/1/es-an_2019091612_9182306.zip/22_el_signo_lingstico.html?temp.hn=true&temp.hb=true"]],
textos:[
 ["01","¿Cómo te lo cuento?","Junta de Andalucía, 5.º de primaria: narrar, describir, dialogar, explicar y argumentar.",ANDALUCIA+"6c3be22a-eaee-4b7a-bb4f-c2274caa6c21/1/ESPECIALISTAS%20EN%20PRIMARIA%20(REA%20DEL%20ALUMNADO%20HTML).zip/41__cmo_te_lo_cuento.html"],
 ["0123","La noticia","Junta de Andalucía: sus partes, con ejemplos.",ANDALUCIA+"2a8b8b4d-3155-4680-a2f0-e414cb684eaf/1/LEN_1ESO_REA7(2).zip/42_la_noticia.html"],
 ["23","Tipos de textos","Gobierno de Canarias, blog de aula de secundaria.","https://www3.gobiernodecanarias.org/medusa/ecoblog/mloracoz/2021/10/26/tipos-de-textos-segun-la-estructura-del-mensaje/"],
 ["3","La cohesión","Junta de Andalucía: cómo unir bien las ideas.",ANDALUCIA+"b3e20606-3443-49a5-b1fd-b6dc58656131/1/es-an_2012070913_9110633.zip/ODE-f9d76612-988a-3c28-b288-48dc5906e04f/32_cohesin.html?temp.hn=true&temp.hb=true"],
 ["3","Texto argumentativo","UNAM, México. Es de un curso más alto.","https://portalacademico.cch.unam.mx/alumno/tlriid2/unidad1/textosmodelo/textoArgumentativo"]],
vocabulario:[
 ["01","Clases de palabras por su significado","Gobierno de Canarias, blog de aula de 5.º de primaria.","https://www3.gobiernodecanarias.org/medusa/ecoblog/jmhergare/2018/09/20/clasificacion-de-las-palabras-segun-su-significado-escritura-pronunciacion/"],
 ["0123","Diccionario del estudiante","RAE: busca cualquier palabra.",RAE+"diccionario-estudiante/"],
 ["23","Polisemia, sinonimia, antonimia y homonimia","Junta de Andalucía, con ejemplos.",ANDALUCIA+"44fdd62f-dae9-42b5-96c5-4226612bb50d/1/es-an_2020070212_9112713.zip/12__monosemia_polisemia_sinonimia_antonimia_y_homonimia.html?temp.hn=true&temp.hb=true"],
 ["12","Cómo se forman las palabras","Junta de Andalucía: prefijos, sufijos y compuestas.",ANDALUCIA+"23824046-06b4-405a-885a-41e201db0418/1/es-an_2020062912_9201906.zip/2_procedimientos_de_formacin_de_palabras.html?temp.hn=true&temp.hb=true"],
 ["3","Abreviaturas, siglas y símbolos","RAE, Libro de estilo.",RAE+"libro-estilo-lengua-espa%C3%B1ola/abreviaturas-siglas-y-s%C3%ADmbolos"]],
comunicacion:[
 ["01","¿Debatimos?","Junta de Andalucía, 5.º de primaria: cómo se hace un debate, paso a paso.",ANDALUCIA+"427b64f0-4448-4dd4-a02d-4611f538cd25.1b42fc5a-ded6-472a-87ce-7d7dc99c1a60/1/HTML_LEN_5PRI_REA_05-v01.zip/LEN_5PRI_REA_05-v01/41_debatimos.html"],
 ["1","La mesa redonda y otras charlas en grupo","UNAM, México.","https://liec.dgb.unam.mx/index.php/comunica/comunicacion-oral/los-generos-discursivos-orales/los-discursos-orales-grupales"],
 ["123","Noticias falsas y bulos","INCIBE, España: cómo reconocerlos. Léelo con un adulto.","https://www.incibe.es/menores/tematicas/fake-news-y-bulos"],
 ["2","Las funciones del lenguaje","Junta de Andalucía, con ejemplos y preguntas.",ANDALUCIA+"a5eb07b8-e8ff-4c07-a54e-c76c5609c8c1/1/es-an_2021060812_9205719_ed.zip/11_las_funciones_del_lenguaje.html?temp.hn=true&temp.hb=true"],
 ["23","Lenguas de Bolivia","Wikipedia: la lista de las lenguas oficiales.","https://es.wikipedia.org/wiki/Lenguas_de_Bolivia"],
 ["3","Falacias","Wikipedia: argumentos que engañan.","https://es.wikipedia.org/wiki/Falacia"]],
literatura:[
 ["01","Mitos y leyendas","Junta de Andalucía, 5.º de primaria: personajes de muchas culturas.",ANDALUCIA+"e0f8fcb5-f182-4f0f-b543-f6bca058a9d8/2/LEN_5PRI_REA_02_V02.zip/43_mitos_y_leyendas.html"],
 ["01","Fábulas, poemas y cuentos para escuchar","Biblioteca Virtual Miguel de Cervantes.","https://www.cervantesvirtual.com/portales/biblioteca_literatura_infantil_juvenil/audiovisual_fonoteca/"],
 ["1","Lo tuyo es puro teatro","Junta de Andalucía, 5.º de primaria: cómo se escribe un guion.",ANDALUCIA+"749554ce-6206-42c8-bffd-053ecd8380bd/1/LEN_5PRI_REA_07-ALUM-HTML.zip/LEN_5PRI_REA_07-ALUM-HTML/43_lo_tuyo_es_puro_teatro.html"],
 ["2","La narración","Junta de Andalucía: un cuento breve y sus partes.",ANDALUCIA+"030bcb05-2dc9-4f2f-a445-cc2ca6bd5656/1/es-an_2012102513_9114941.zip/ODE-f7785d50-378c-32d6-b2a0-d902f4ecbf95/1_narracin.html?temp.hn=true&temp.hb=true"],
 ["23","Literatura de Bolivia","Wikipedia: autores y épocas.","https://es.wikipedia.org/wiki/Literatura_de_Bolivia"],
 ["12","Adela Zamudio","Wikipedia: su vida y sus libros.","https://es.wikipedia.org/wiki/Adela_Zamudio"],
 ["3","El teatro","Junta de Andalucía: tragedia, comedia y drama.",ANDALUCIA+"689ea61e-f3f4-4d95-8fbc-f2f9fb6caf1c/1/CL2_B4_SdA3_Contenidos_2526_v01_web.zip/422_el_gnero_dramtico_el_teatro.html"],
 ["3","La narrativa","Junta de Andalucía: romance, fábula, leyenda, cuento y novela.",ANDALUCIA+"296f9da9-f4b1-4f55-95d0-851c28608116/1/es-an_2011012413_9070850.zip/ODE-add62dc5-aa62-3a23-8624-754b0174fe92/22_la_narrativa.html?temp.hn=true&temp.hb=true"]]
};
