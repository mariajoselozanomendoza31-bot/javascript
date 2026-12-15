/*let texto=prompt("Inserte palabras");
console.log(texto.length);
console.log(texto.toUpperCase());
console.log(texto.toLowerCase());
console.log(texto.charAt(0));
console.log(texto[texto.length-1]);


let nombre=prompt("Nombre");
let apellidos=prompt("Apellidos");
let texto=prompt("Localidad");
nombre=nombre.trim().toUpperCase();
apellidos=apellidos.trim().toUpperCase();
texto=texto.trim().toUpperCase();
console.log("nombre:"+nombre);
console.log("apellidos:"+apellidos);
console.log("texto:"+texto);

let nombre=prompt("Nombre");
let primerapellido=prompt("Apellido1");
let segundoapellido=prompt("Apellido2");
nombre=nombre.trim().toUpperCase();
primerapellido=primerapellido.trim().toUpperCase();
segundoapellido=segundoapellido.trim().toUpperCase();
console.log(nombre.charAt(0)+"."+primerapellido.charAt(0)+"."+segundoapellido.charAt(0));

let nombre=prompt("Nombre");
let primerapellido=prompt("Apellido");
console.log("Nombre: " + nombre);
console.log("Apellido: " + primerapellido);


console.log("Nombre de usuario:" + nombre.trim().substring(0,3) + primerapellido.trim().substring(0,3));

let frase = prompt("Dime una frase");
let palabra = prompt("Dime la palabra");
let fraseFormateada=frase.toLocaleLowerCase();
let palabraFormateada=palabra.toLocaleLowerCase();
console.log("Esta es la frase: " + frase);
console.log("Esta es la palabra: " + palabra);
let exito = frase.toLocaleLowerCase().includes(palabra.toLocaleLowerCase());
(exito) ? console.log("La palabra SI aparece") : console.log("La palabra NO aparece");

let coincide = frase.indexOf(palabra);
(coincide == -1) ?
    console.log("No hay coincidencias")
    : console.log("La primera coincidencia empieza en la posicion:" + coincide);


let ultima=fraseFormateada.lastIndexOf(palabraFormateada);
    (coincide==ultima)?
    console.log("Solo hay una aparicion de la palbra en la posicion: "+coincide):
    console.log("La ultima pasicion empieza en:" +ultima);
    let correo=prompt("Introduce el correo");
    console.log("Este es el correo:"+correo);
let arroba=correo.trim().indexOf("@");
 console.log("Usuario:"+correo.slice(0,arroba));
 console.log("Dominio:"+correo.slice(arroba+1));
 let dominio=correo.trim().lastIndexOf(".");
 console.log(correo.slice(arroba+1,dominio));
let frase=prompt("Dime una frase");
let palabrasustituir=prompt("añade la palabra");
let nuevapalabra=prompt("añade nueva");
console.log("Introduce frase:"+frase);
console.log("intruduce palabra sustituir:"+palabrasustituir);
console.log("nueva palabra:"+nuevapalabra);

console.log(frase.replaceAll(palabrasustituir,nuevapalabra));

let nombre=prompt("introduce el nombre").trim();
let primerapellido=prompt("Introduce apellido");
let segundoapellido=prompt("Introduce apellido");
console.log("Introduce nombre:"+nombre.charAt(0).toLocaleUpperCase()+nombre.substring(1).toLocaleLowerCase());
console.log("Introduce 1 apellido:"+primerapellido.charAt(0).toLocaleUpperCase()+primerapellido.substring(1).toLocaleLowerCase());
console.log("Introduce 2 apellido:"+segundoapellido.charAt(0).toLocaleUpperCase()+segundoapellido.substring(1).toLocaleLowerCase());


let tarjeta=prompt("Introduce número de tarjeta credito");
let numeroSecreto="*".repeat(12)+tarjeta.slice(-4);
console.log ("El numero de tarjeta es."+numeroSecreto);

let producto=prompt("Introduce nombre del producto").trim();
let categoria=prompt("introduce categoria").trim();
 let cat=categoria.toUpperCase().substring()







let nombre=prompt("Nombre del destinatario");
let tipodeflor=prompt("¿Que tipo de flor es?");
let precioflor=Number(prompt("¿Que precio tiene cada flor?"));
let numeroflores=Number(prompt("¿Cuantas flores quiere?"));
const ENVOLTORIO=2.5;
let precio=(numeroflores*precioflor+ENVOLTORIO);

console.log(`${nombre.toUpperCase()},${tipodeflor.charAt(0).toUpperCase+tipodeflor.substring(1).toLowerCase()},${precioflor}€,${numeroflores},${ENVOLTORIO},${(numeroflores*precioflor+ENVOLTORIO).toFixed(2)}€


`)

let nombre=prompt("Introduce nombre").trim();
let libro=prompt("Introduce titulo libro").trim();
let autor=prompt("Introduce nombre autor").trim();
let paginas=Number(prompt("Introduce número de paginas"));
let nom=nombre.toUpperCase().substring(0,3);
let li=libro.toUpperCase().substring(0,3);
let n1=Math.floor(Math.random()*10);
let n2=Math.floor(Math.random()*10);
let n3=Math.floor(Math.random()*10);
const DURACION=7
console.log(`
    ${nom}-${li}-${n1}${n2}${n3}

    


${Math.ceil(paginas/DURACION)}


    
    `)


let respuesta=confirm("¿Deseas continuar?");

console.log(respuesta);
console.log*/




