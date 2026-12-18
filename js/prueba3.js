/*Nombre María José Lozano Mendoza
Fecha:17/12/26
Módulo:MF0951-Integración de componentes sofware en páginas web
Unidad:UF1305-Programación con lenguajes de guión en páginas web
----------------------------------------------------------------------
Solicita al usuario diez números enteros.
 Al finalizar, indica cuántos son positivos,
 cuántos son negativos y cuántos son iguales a cero.
  Calcula también la suma de todos los números introducidos.

    ===RESULTADOS===
    
Números positivos: 6
Números negativos: 3
Ceros : 1
Suma Total: 28*/


let positivos = 0;
let negativos = 0;
let ceros = 0;
let suma = 0;

for (let i = 1; i <= 10; i++) {
    let numero = parseInt(prompt(`Introduce el número ${i} de 10:`));
    suma += numero;
    if (numero > 0) {

        positivos++;
    } else if (numero < 0) {

        negativos++;
    } else {
        ceros++;
    }

}
console.log(`======RESULTADO======`);
console.log(`positivos: ${positivos}`);
console.log(`Negativos: ${negativos}`);
console.log(`Ceros: ${ceros}`);
console.log(`Suma Total: ${suma}`);

