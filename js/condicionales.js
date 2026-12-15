/*let continuar=confirm("¿Deseas continuar?");
console.log ("Has elegido:"+continuar);

    if (continuar) { 
alert("Has decidido continuar");
    }
    console.log("Fin del programa");

    let edad = Number(prompt("Introduce tu edad"));
    if (edad >=18) {
alert("Eres mayor de edad")


    }
console.log("Fin del programa");


let edad = Number(prompt("Introduce tu edad"));
    if (edad <=18) {
alert("Eres menor de edad")


    }
console.log("Fin del programa");

let altura = Number(prompt("Introduce tu altura"));
    if (altura <=1.40) {
alert("Puedes subir a la atraccion")




    }
console.log("Fin del programa");

let importeCompra = Number(prompt("Introduce el importe"));
let descuento=0;

    if (importeCompra >=100) {
alert("Aplica descuento del 10%");
descuento=(importeCompra*0.1).toFixed(2);
}
let precioFinal=importeCompra-descuento;
alert(`
    Importe original:${importeCompra +"€"}
    Descuento aplicado:${descuento +"€"}
    Precio Final:${precioFinal +"€"}
    
    
    
    
    `);

     let numeropar=Number(prompt("Introduce un numero entero: "));
     if(numeropar % 2===0);
    {

        alert("Es número par");
     }
if(numeropar % 2===1){
    alert("No es numero par");


}



let n0=Math.floor(Math.random()*5)+1;
console.log(`Numerosecreto:${n0}`);
let numero=Number(prompt("adivina el numero"));

if(numero==n0);
{
alert("Felicidades,esta corrcto")
;

}
console.log(`Numerosecreto:${n0}`);


let contraseña=prompt("Introduce una contraseña");
 let contraseña2=prompt("Introduce de nuevo una contraseña"); 
 if(contraseña===contraseña2)  {
alert("Acceso concedido");


 }

let capacidad=Number(prompt("Numero de personas en el interior"));
let aforo=80
let plazadisponibles=(aforo-capacidad);
if (capacidad>=80){
    alert("El aforo esta completo");
    

    
}else{
alert ("Quedan"+plazadisponibles+"para completar aforo");
}

let nombre=prompt("Introduce nombre");
let contrasena=prompt("Introduce contraseña");
const CLAVE="05011987";

if(contrasena===CLAVE)  {
alert("Hola, "+nombre);


 }else{

    alert("Acceso denegado");
 }


let nombre=prompt("introduce nombre");
let tiradaJugador=Math.floor(Math.random()*6)+1;
let tiradaOrdenador=Math.floor(Math.random()*6)+1;
if(tiradaJugador>tiradaOrdenador) {
alert("Has ganado");

}else{
    aler("Has perdido");

}
console.log(` la puntuacion del jugador ha sido ${tiradaJugador}y la del ordenador ha sido 
    ${tiradaOrdenador}`)

    let numero=Number(prompt("Introduce el numero"));
    if (numero>=0){

        alert("positivo");
    }else if(numero<0){
        alert("negativo");
    }else{
        alert("igual a cero");
    }

let nombre=prompt("introduce Nombre");
let edad=Number(prompt("Introduce edad"));
if(edad<12){

    alert("infancia");
}else if(edad<=17){
    alert("adolescencia");
}else if(edad<=64){

    alert("edad adulta");

}else{
    alert("persona mayor");

}


let eleccionJugador=prompt("Introduce una opcion entre piedra, papel o tijera").trim().toLowerCase();
if(eleccionJugador==="piedra"||eleccionJugador==="papel"||eleccionJugador==="tijera"){

let numero=Math.floor(Math.random()*3)+1;
let eleccionOrdenador;
if(numero==1){

    eleccionOrdenador="piedra";
}else if(numero==2){

    eleccionOrdenador="papel";
    
}else{ 
    eleccionOrdenador="tijera";
}
    console.log("Elegiste:"+eleccionJugador);
    console.log("El ordenador eligió:"+eleccionOrdenador);
if(eleccionJugador==eleccionOrdenador){
console.log("Ha habido un empate")


}else if((eleccionJugador=="piedra"&&eleccionOrdenador=="tijera")||(eleccionJugador=="papel"&&eleccionOrdenador=="piedra")||(eleccionJugador=="tijera"&&eleccionOrdenador=="papel")){

    console.log("GANASTE!!!!!!")
}else{
    console.log("Perdiste.....")
}




}else{
    console.log("No has introducido una opción valida")
}

let opcion=1;

switch(opcion) {
 case 1:
    console.log("Opción 1");

break;
case 2:
    console.log("Opción 2");
break;
case 3:
    console.log("Opción 3");
break;
defaul:
console.log("Te has pasado");
}

let mes = Number(prompt("Introduce numero del 1 al 12 para indicar el mes año"));
switch (mes) {
    case 12:
    case 1:
    case 2:
        if (mes===12){
console.log("Es Diciembre");

        }else if(mes===1){
console.log("Es Enero");

        }else{
            console.log("Es Febrero");
        }
        alert(" Es Invierno");
        break;
    case 3:
    case 4:
    case 5:
        alert(" Es Primavera");
        break;
    case 6:
    case 7:
    case 8:
        alert("Es Verano");
        break;
    case 9:
    case 10:
    case 11:
        alert("Es Otoño");
        break;
        default:
        alert("NO ES CORRECTO");




        }

let opcion = Number(prompt(`
            Hoy Tenemos
            1.Hamburguesa (8.50€)
            2.Pizza(10.00€)
            3.Ensalada(6.50€)
            4.Pasta(9.00€)
            
            
            `));
let nombre;
let precio;
let exito;

switch (opcion) {
    case 1:
        nombre = "Hamburguesa";
        precio = 8.50;
        exito = true;
        break;
    case 2:
        nombre = "Pizza";
        precio = 10.00;
        exito = true;
        break;
    case 3:
        nombre = "Ensalada";
        precio = 6.50;
        exito = true;
        break;
    case 4:
        nombre = "Pasta";
        precio = 9.00;
        exito = true;
        break;
    default:
        exito = false;
        alert("No has introducido una opcion correcta");

}
if (exito) {
    let cantidad = Number(prompt("¿Cuantas unidades quieres?"));
    let bebida = confirm("¿Quiere Bebiba?");
    let precioTotal;
    let precioBebida = 0;
    let precioMenu = precio * cantidad;
    if ("Bebida") {
        let precioBebida = cantidad * 2;
        precioTotal = precioMenu + precioBebida;


    }

    alert(`
    
    ==============RESTAURANTE====================
    Plato : ${nombre}
    Cantidad : ${cantidad}
    Precio por plato : ${precio}
    Subtotal : ${precioMenu}
    Bebida : ${precioBebida}

    -----------------------------

Precio Total = ${precioTotal}

    
    
    
    
    
    
    `)



}

let nombre = prompt("¿Cual es tu nombre?");
let personaje = prompt(`¿Que personaje deseas;
   Guerrero 
   Mago
   Arquero
    
    
    
    
    `).trim();

let vidaJugador = 0;
let fuerzaJugador = 0;
let vidaEnemigo=100;
let fuerzaEnemigo=Math.floor(Math.random()*(40-20+1)+20);
switch (personaje.toLowerCase()) {
    case "Guerrero":
        vidaJugador = 100;
        fuerzaJugador = 30;
        
        break;
    case "Mago":
        vidaJugador = 80;
        fuerzaJugador = 40;
        break;

    case "Arquero":
        vidaJugador = 90;
        fuerzaJugador = 35;
        break;
        defaul:
        console.log("No has introducido el personaje correcto");



}
console.log("Primera ronda");
vidaEnemigo-=fuerzaJugador;
console.log("La vida del enemigo quedo en:"+vidaEnemigo);
vidaJugador-=fuerzaEnemigo;
console.log("La vida del jugador quedo en:"+vidaJugador);
if(vidaEnemigo===vidaJugador){
console.log("Ha habiado un empate");


}else if(vidaEnemigo>vidaJugador){

    console.log("Ganó el enemigo");
}else{

    console.log(nombre+"GANASTE!!")
}
console.log(`
    ========ESTADISTICAS==========
    JUGADOR:
    Vida: ${vidaJugador};
    Fuerza: ${fuerzaJugador};
-------------------------------
    ENEMIGO
    Vida: ${vidaEnemigo};
    Fuerza: ${fuerzaEnemigo};
    
    
    
    `);*/



