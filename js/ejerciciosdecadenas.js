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
console.log(nombre.charAt(0)+"."+primerapellido.charAt(0)+"."+segundoapellido.charAt(0));*/

let nombre=prompt("Nombre");
let primerapellido=prompt("Apellido");
console.log("Nombre: " + nombre);
console.log("Apellido: " + primerapellido);


console.log("Nombre de usuario:" + nombre.trim().substring(0,3) + primerapellido.trim().substring(0,3));