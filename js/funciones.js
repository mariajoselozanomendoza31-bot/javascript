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
}*/
let numero1=Number(prompt("dime el primer numero"));
        let numero2
switch (opcion) {
    case 1:
         numero1=Number(prompt("dime el primer numero"));
         numero2=Number(prompt("dime el segundo numero"));
        sumar(numero1,numero2);
        break;
    case 2:
         numero1=Number(prompt("dime el primer numero"));
         numero2=Number(prompt("dime el segundo numero"));
        restar(numero1-numero2);
        break;
    case 2:
        numero1=Number(prompt("dime el primer numero"));
         numero2=Number(prompt("dime el segundo numero"));
        multiplicar();
        break;
    case 2:
        dividir();
        break;


}







function sumar(a, b) {
    alert(`la suma de los numeros es :${a + b}`);

}
function restar(a, b) {
    alert(`la resta de los numeros es :${a - b}`);

}
function multiplicar(a, b) {
    alert(`la multiplicacion  de los numeros es :${a * b}`);

}
function division(a, b) {
    if (b == 0) {
        alert("No se puede dividir entre cero");

    } else {
        alert(`la division de los numeros es :${a / b}`);
    }
}