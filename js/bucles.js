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
}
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
}while(moneda==1);*/

/* let nombre;
let precio;
let sumaPrecio = 0;
let cantidadProductos = 0;
let continuar;
do {
    nombre = prompt("Introduce el nombre del producto que deseas");
    precio = Number(prompt("introduce precio del producto"));
    cantidadProductos++;
    sumaPrecio = sumaPrecio + precio;

    continuar = confirm("¿Deseas añadir otro producto?");
    document.getElementById("compra").innerHTML += `<p>${nombre}: ${precio.toFixed(2)}</p>`


    if (continuar) {
         alert("Has decidido continuar");
     } else {
         alert("Has cancelado la operación");
     }


} while (continuar);
document.getElementById("compra").innerHTML += `<p>=================</p>
<p>Total de productos: ${cantidadProductos}</p>
<p>Total de precio: ${sumaPrecio}</p>
`

alert(`productos adquiridos; ${cantidadProductos}
    precio total: ${sumaPrecio}`);

let numeroSecreto = Math.floor(Math.random() * 20) + 1;
let numero;
let intentos = 0;

do {
    numero = Number(prompt("Adivina un número entre el 1 y 20"));
    if (numero === null) break;

    numero = Number(numero);
    intentos++;
    if (numero == numeroSecreto) {
        alert("¡Has acertado!");



    } else if (numero < numeroSecreto) {

        alert("El numero es mayor. Quedan "(5 - intentos));

    } else {
        alert("El número es menor. Quedan" + (5 - intentos));

    }


} while (numero != numeroSecreto && intentos < 5);

if (numero === null) {
    alert("Juego cancelado");


} else if (numero == numeroSecreto) {
    alert("Has ganado");
} else {

    alert("Has perdido. Era el " + numeroSecreto);
}


let contador=5;
let secreto = Math.floor(Math.random() * 20) + 1;
alert(secreto);
let introducido;
do{
introducido=prompt("Indique un número entre el 1 y 20");
console.log(introducido);
if(introducido!==null){
contador--;
if(introducido > secreto){
    alert(`El número secreto es menor. Te quedan ${contador} intentos`);
}else if (introducido < secreto){
    alert(`El número secreto es mayor. Te quedan ${contador}intentos`);
}else{
    alert("Lo adivinastes");
}

}



}while(introducido !==null && contador > 0 && introducido !=secreto);


let saldo = 500;
let ingreso = 0;
let retirada = 0;
let opcion;
let cantidad;
let totalIngreso=0;
let totalRetirada=0;

do {
    opcion = Number(prompt(`Introduzca una de las siguientes opciones:"
=====CAJERO AUTOMATICO=====
1. Consultar saldo
2. Ingresar dinero
3. Retirada de dinero
0. Salir`




    ));






    switch (opcion) {
        case 1:
            alert
                (
                    `Consulta saldo ${saldo}`
                )
                ;
            break
            ;
        case
            2
            :
            cantidad = Number(prompt("¿Cuanto dinero quiere ingresar?"));
            if (cantidad > 0) {
                saldo += cantidad;
                ingreso++;
                totalIngreso+=cantidad
                alert
                    (
                        "Actualmente tienes: " + saldo + "€"
                    )
                    ;
            } else {
                alert("Has ingresado una cantidad erronea");
            }

            break
            ;
        case
            3
            :
            cantidad = Number(prompt("¿Cuanto dinero quiere ingresar?"));
            saldo -= cantidad;
            retirada++;
            totalRetirada+=cantidad;
            if(cantidad>0 && saldo> cantidad){
saldo-+cantidad;
            
            alert
                (
                    "Actualmente tienes: " + saldo + "€"
                )
                ;
           } else{
            alert("No tienes suficiente saldo");
           }
           break
            ;
        case
            0
            :
            alert
                (
                    "Salir"
                )
                ;
            break
            ;
        default
            :
            alert
                (
                    "Opción incorrecta"
                )
                ;
    }

} while (
    opcion
    !==
    0
)
    ;
console.log(`
    ======RESUMEN OPERACIONES======
    
    Saldo inicial: 500.00 €
    Número de ingresos: ${ingreso}
    Total Ingresado: ${totalIngreso}
    Número de retiradas: ${retirada}
    Total retirado: ${totalRetirada}
    Saldo Final: ${saldo}
    
    
    
    `)

    for(let i=1; i<=5; i++) {
        console.log(i);
    }

let palabra = "Javascripr";
for (let i = 0; i < palabra.length; i++) {
    console.log(`posicion ${i}: ${palabra.charAt(i)}`);

}

for(let i =0; i <=100; i +=3) {

    console.log(i);
}

let usuario = Number(prompt("Introduce un numero entero positivo"));

for (let i = 1; i <= usuario; i++) {

    let cuadrado = i * i;
    let cubo = i * i * i;
    console.log(`usuario: ${i} | cuadrado: ${cuadrado} | Cubo: ${cubo}`);
}*/
