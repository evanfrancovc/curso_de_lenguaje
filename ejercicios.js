// Convierte las palabras, preguntas y lecturas en ejercicios. No toca la pantalla.
const NIVELES=["5.º de primaria","6.º de primaria","1.º de secundaria","2.º de secundaria"];
const TEMAS={tildes:"Tildes",letras:"Letras difíciles (b/v, c/s/z, h...)",frases:"Signos y frases bien escritas",gramatica:"Gramática",textos:"Tipos de texto y figuras",vocabulario:"Vocabulario: significado y formación",comunicacion:"Comunicación y expresión oral",literatura:"Literatura y tradición oral",mezclado:"Mezclado"};

const TILDE={a:"á",e:"é",i:"í",o:"ó",u:"ú"},SIN={"á":"a","é":"e","í":"i","ó":"o","ú":"u"};
const quitarTildes=t=>t.replace(/[áéíóú]/g,c=>SIN[c]);
// "ca-*mión" -> sílabas, número de la sílaba fuerte y posición de la letra con tilde (-1 si no lleva).
function analizar(cruda){
 const silabas=cruda.split("-"),fuerte=silabas.findIndex(s=>s.startsWith("*"));
 silabas[fuerte]=silabas[fuerte].slice(1);
 const palabra=silabas.join("");
 return{silabas,fuerte,palabra,pos:palabra.search(/[áéíóú]/)};
}
// ¿Hay í o ú con tilde junto a a, e, o de otra sílaba? (la h no separa: búho)
const hiato=({silabas:s,fuerte:f})=>(/^h?[íú]/.test(s[f])&&f>0&&/[aeo]$/.test(s[f-1]))||(/[íú]$/.test(s[f])&&f<s.length-1&&/^h?[aeo]/.test(s[f+1]));
function explicarTilde(a){
 const {silabas:s,fuerte:f,palabra:p,pos}=a,n=s.length,lleva=pos>=0;
 const corte=s.map((x,i)=>i===f&&n>1?x.toUpperCase():x).join("-");
 if(n===1)return`${p}: tiene una sola sílaba, y esas palabras casi nunca llevan tilde.`;
 if(lleva&&hiato(a))return`${corte}: la i o la u suena fuerte al lado de a, e u o, en otra sílaba. Siempre lleva tilde.`;
 const lugar=n-1-f,fin=/[aeiouáéíóúns]$/.test(p),letra=quitarTildes(p.slice(-1));
 if(lugar===0)return`${corte}: es aguda (suena fuerte la última sílaba) y termina en "${letra}". Las agudas llevan tilde solo si terminan en n, s o vocal.`;
 if(lugar===1)return`${corte}: es llana o grave (suena fuerte la penúltima sílaba) y termina en "${letra}". Las llanas llevan tilde solo si NO terminan en n, s o vocal.`;
 if(lugar>2)return`${corte}: es sobreesdrújula (suena fuerte una sílaba antes de la antepenúltima). Las sobreesdrújulas siempre llevan tilde.`;
 return`${corte}: es esdrújula (suena fuerte la antepenúltima sílaba). Las esdrújulas siempre llevan tilde.`;
}

function itemTilde(cruda){
 const a=analizar(cruda);
 return{k:"t:"+a.palabra,tipo:"tilde",t:quitarTildes(a.palabra),pos:a.pos,a:a.palabra,exp:explicarTilde(a)};
}
const verLetra=l=>l==="-"?"ninguna letra":l;
function itemLetra([patron,falsas,pista,regla]){
 const [,antes,letra,despues]=patron.match(/^(.*)\[(.+)\](.*)$/),palabra=antes+(letra==="-"?"":letra)+despues;
 return{k:"l:"+palabra,tipo:"opcion",t:`${antes}__${despues}`,pista,a:verLetra(letra),ops:[letra,...falsas.split(",")].map(verLetra),completa:palabra,exp:regla};
}
const itemPregunta=([t,a,falsas,exp,pais])=>({tipo:"opcion",frase:true,t,a,ops:[a,...falsas],exp,pais});
const itemLectura=([clase,...q])=>Object.assign(itemPregunta(q),{clase});

const BANCO={tildes:TILDES.map(l=>l.map(itemTilde)),letras:LETRAS.map(l=>l.map(itemLetra)),frases:FRASES.map(l=>l.map(itemPregunta)),gramatica:GRAMATICA.map(l=>l.map(itemPregunta)),textos:TEXTOS.map(l=>l.map(itemPregunta)),vocabulario:VOCABULARIO.map(l=>l.map(itemPregunta)),comunicacion:COMUNICACION.map(l=>l.map(itemPregunta)),literatura:LITERATURA.map(l=>l.map(itemPregunta))};
// Las palabras del repaso de 5 cajas, por su nombre.
const PALABRAS=new Map([...BANCO.tildes,...BANCO.letras].flat().map(x=>[x.k,x]));

// Azar con semilla: el mismo número da siempre la misma hoja.
function azar(s){return()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function revolver(l,r){const a=l.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const conOpciones=(x,r)=>x.ops?Object.assign({},x,{ops:revolver(x.ops,r)}):x;
// "vista" (opcional) dice qué palabras ya salieron: las nuevas van primero.
function tanda(tema,nivel,n,semilla,vista){
 const r=azar(semilla),elegir=(t,c)=>{const l=revolver(BANCO[t][nivel],r);return(vista?[...l.filter(x=>!vista(x.k)),...l.filter(x=>vista(x.k))]:l).slice(0,c)};
 // Mezclado: una pregunta de cada tema y el resto de temas al azar.
 const mezclar=()=>{const l=Object.keys(BANCO).map(t=>elegir(t,2));return revolver([...l.map(x=>x[0]),...revolver(l.map(x=>x[1]),r)].slice(0,n),r)};
 const base=tema==="mezclado"?mezclar():elegir(tema,n);
 return base.map(x=>conOpciones(x,r));
}
function tandaLectura(nivel,i,semilla){const r=azar(semilla);return LECTURAS[nivel][i].q.map(q=>conOpciones(itemLectura(q),r))}
function tandaRepaso(claves,semilla){const r=azar(semilla);return revolver(claves,r).map(k=>conOpciones(PALABRAS.get(k),r))}
