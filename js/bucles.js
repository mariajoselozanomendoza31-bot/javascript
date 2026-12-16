/*let numero=1;
while (numero<= 5) {

    console.log(numero);
    numero++;
}

let nota=Number(prompt("Introduce una nota entre 0 y 10"));

while(isNaN(nota) || nota < 0 || nota > 10){
alert("La nota introducida no es valida");

nota=Number(prompt("Introduce nuevamente la nota"));



}
alert(`La nota introducida es ${nota}`);


let numero=Number(prompt("Introduce un número entero"));
while(numero>=0){

console.log(numero);
numero--;

}
console.log("Despegue!!!!!");

let numero=2
while(numero<=50){

console.log(numero);
numero+=2;

}

let numero=Number(prompt("INtroduce un numero"));
let contador=0;
while(contador<=10){
    console.log(`${numero}X${contador}=${numero*contador}
        
        `);
        contador++;
    
    
}
let numero=Number(prompt("Introduce un numero entero positivo"));
let contador=1;
let acumulador=0;
while(contador<=numero){

    acumulador+=contador;
    contador++

}
console.log(`
  Numero introducido: ${numero} 
  Suma Total : ${acumulador} 
    
    `)

const CONTRASEÑA = "123456";
let contrasena = (prompt("Introduce contraseña"));

while (contrasena !== CONTRASEÑA && contrasena !== "FIN") {
    alert("Contraseña incorecta, Intentelo de nuevo");
    contrasena =(prompt("Introduce nuevamente la contraseña"));

}
if (contrasena == "FIN") {
    alert("Ha cancelado el acceso");

} else {

    alert("Acceso autorizado");
}


const CONTRASEÑA = "123456";
let contrasena = (prompt("Introduce contraseña"));
let contador=2

while (contrasena !== CONTRASEÑA && contador>0) {
    alert(`Contraseña incorecta, Intentelo de nuevo. Quesan ${contador} intentos`);

    contrasena =(prompt("Introduce nuevamente la contraseña"));
contador--;
}
if (contrasena == CONTRASEÑA) {
    alert("Acceso autorizado");

} else {

    alert("Agotastes los intentos");
}
let nombre=prompt("Introduce Nombre");
let numeroNotas=Number(prompt("¿Dime cuantas notas quieres sabes"));
let nota;
let acumulador=0;
let posicion=1
while(posicion<=numeroNotas){
nota=Number(prompt("Ingresa la nota"));
alert(`Nota ${posicion}: ${nota}`);
console.log(`Nota ${posicion}: ${nota}`);
acumulador+=nota;
posicion++;
}
let media=acumulador/numeroNotas;
alert(`nota media ${media.toFixed(2)}`);
console.log(`nota media ${media.toFixed(2)}`);
document.getElementById("nombre").innerHTML=`<strong>${nombre}</strong>`;

const CONTRASEÑA = "123456";
let contrasena = (prompt("Introduce contraseña"));
let contador=2

while (contrasena !== CONTRASEÑA && contador>0) {
    alert(`Contraseña incorecta, Intentelo de nuevo. Quesan ${contador} intentos`);

    contrasena =(prompt("Introduce nuevamente la contraseña"));
contador--;
}
if (contrasena == CONTRASEÑA) {
    alert("Acceso autorizado");

} else {

    alert("Agotastes los intentos");
}





let contrasena;
do {
    contrasena = prompt("Introduce contraseña con 8 caracteres");
    if (contrasena !== null && contrasena. length > 8) {

        alert("Bienvenido");
    }
} while (contrasena !== null && contrasena.length < 8);


if (contrasena === null) {

    alert("No ha introducido ningun valor");
}*/
let moneda;
let cara=0;
let valor=1;
  let contador=1;
do{
  
moneda=Math.floor(Math.random()*2);

contador++


if(moneda===0){


    console.log(`Salida del lanzamiento ${contador}:Cara`);
}else{

    console.log(`Salida del lanzamiento ${contador}:Cruz`);
}
}while(moneda==1);

