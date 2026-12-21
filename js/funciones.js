/*function saludar(nombre){
console.log("Hola "+nombre+" Bienvenidos al curso JavaScript");


}
saludar("Ana");
saludar("Juan");

mostrarCabecera("CABECERA");

function mostrarCabecera(estado){
console.log(`
    =========================
            ${estado}
    =========================`)


}
mostrarCabecera("PIE");


function lanzarDardo() {
    console.log(Math.floor(Math.random()*6) + 1);
}
for (let i = 1; i <= 5; i++) {
    lanzarDardo();
}


let numero1;
let numero2;
let opcion;
do {
    opcion = Number(prompt(`Introduzca una opcion;
    1.Suma
    2.Restar
    3.Multiplicar
    4.Dividir
    0.Salir`));
    if (opcion > 0 && opcion < 5) {
        numero1 = Number(prompt("dime el primer numero"));
        numero2 = Number(prompt("dime el segundo numero"));
    }
    switch (opcion) {
        case 1:

            sumar(numero1, numero2);
            break;
        case 2:

            restar(numero1, numero2);
            break;
        case 3:

            multiplicar(numero1, numero2);
            break;
        case 4:

            dividir(numero1, numero2);
            break;
        case 0:
            alert("hasta Luego");
            break;
        default:
            alert("No ha introducido un valor correcto");

    }
} while (opcion !== 0);






function sumar(a, b) {
    alert(`la suma de los numeros es : ${a + b}`);

}
function restar(a, b) {
    alert(`la resta de los numeros es : ${a - b}`);

}
function multiplicar(a, b) {
    alert(`la multiplicacion  de los numeros es  :${a * b}`);

}
function dividir(a, b) {
    if (b === 0) {
        alert("No se puede dividir entre cero");

    } else {
        alert(`la division de los numeros es : ${a / b}`);
    }
}

function generarContrasena(


) {
    const CARACTERES = "ABCDEFGHIJKLMNÑOPQRSTUVWXYZabcdefghyjklmnñopqrstuvwxyz0123456789"
    let contrasena = "";
    let posicionAleatroria;
    for (let i = 0; i < 8; i++) {
        posicionAleatroria = Math.floor(Math.random() * CARACTERES.length);
        contrasena += CARACTERES.charAt(posicionAleatroria);
    }+


    console.log("Contraseña Generada:" + contrasena);
}

generarContrasena();
generarContrasena();
generarContrasena();

let colores=["Rojo","Azul","Verde","Gris","Marron"];
console.log("-----------------------");
console.log(`El primer color es: ${colores[0]}`);
console.log(`El ultimo color es: ${colores[4]}`);
console.log("--------------------");
colores.unshift("Rosa");
console.log("--------------------");

colores.push("Morado");
console.log("--------------------");




colores.splice(1,1);
console.log("--------------------");

colores.splice(2,1,"Negro");
console.log("--------------------");

console.table(colores)*/


let personas=Number(prompt("Introduce cuantas personas quiere registrar"));
let participantes=[];

for(let i=0; i <= personas;i++){
participantes.push(prompt("Nombre de la persona"));

}
participantes.sort();
console.log("Partipantes:")
for(let i=0; i<participantes.length-1; i++){
    console.log(`${i}.-${participantes[i]}`);
}
console.log(`Personas registradas: ${participantes.length}`);