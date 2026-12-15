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

}*/


let eleccionJugador=prompt("Introduce una opcion entre piedra papel o tijera");

let numero=Math.floor(Math.random()*3)+1;
let eleccionOrdenador;
if(numero==1){

    eleccionOrdenador="piedra";
}else if(numero==2){
    
}else if(eleccion3=Tijera){
    alert("Tijera");
}else{
    alert ("")
}

