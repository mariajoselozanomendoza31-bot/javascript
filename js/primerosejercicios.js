/*let nombre=prompt("Introduce tu nombre");
let apellidos=prompt("Introduce tus apellidos");

console.log("Bienvenido " + nombre + " " + apellidos);

let nombre=prompt("Introduce tu nombre");
let apellidos=prompt("Introduce tus apellidos");
let edad=Number(prompt("Introduce tu edad"));
let ciudad=prompt("Introduce tu localidad");
let profesion=prompt("Introduce tu profesión");

console.log("===FICHA PERSONAL===");
console.log("Nombre: " + nombre);
console.log("Apellidos: " + apellidos);
console.log("Edad: " + edad);
console.log("Localidad: " + ciudad);
console.log("Profesión: " + profesion);

let nombre=prompt("Introduce tu nombre");
let edad=Number(prompt("Introduce tu edad"));
console.log(nombre + ", actualmente tienes " + edad + " años.");
console.log("En tu proximo cumpleaños tendrás " + (edad + 1) + " años.");
let numero1=Number(prompt("Introduce primer número"));
let numero2=Number(prompt("Introduce segundo número"));
let suma=numero1+numero2;
let resta=numero1-numero2;
let multiplicacion=numero1*numero2;
let division=numero1/numero2;
console.log("====CALCULADORA====");

console.log("La suma de " + numero1 + " y " + numero2 + " es: " + (numero1 + numero2));
console.log("La resta de " + numero1 + " y " + numero2 + " es: " + (numero1 - numero2));
console.log("La multiplicación de " + numero1 + " y " + numero2 + " es: " + (numero1 * numero2));
console.log("La división de " + numero1 + " y " + numero2 + " es: " + (numero1 / numero2));
 console.log( "====================");
 let base=Number(prompt("Introduce la base del triángulo"));
 let altura=Number(prompt("Introduce la altura del triángulo"));
 let area=(base*altura);
 let perimetro=2*(base+altura);
 console.log("=====RECTANGULO=====");
 console.log("Base: " + base +"cm");
 console.log("Altura: " + altura +"cm");
 console.log("Área: " + area +"cm²");
 console.log("Perímetro: " + perimetro +"cm");
 let nombre=prompt("Introduce tu nombre");
 let  nota1=Number(prompt("Introduce la primera nota"));
 let  nota2=Number(prompt("Introduce la segunda nota"));
 let  nota3=Number(prompt("Introduce la tercera nota"));
 let media=((nota1+nota2+nota3)/3);
 console.log("=====Calificaciones=====");
 console.log("Alumno " + nombre);
 console.log("Nota 1: " + nota1);
 console.log("Nota 2: " + nota2);
 console.log("Nota 3: " + nota3);
 console.log("Nota Media: " + media);

 let nombre=prompt("Nombre Producto");
 let precio=Number(prompt("Precio Unidad"));
    let cantidad=Number(prompt("Cantidad"));
    console.log("=====TICKET DE COMPRA=====");
    console.log("Producto: " + nombre);
    console.log("Precio Unidad: " + precio + "€");
    console.log("Cantidad: " + cantidad);
    console.log(" Importe Total: " + (precio*cantidad) + "€");
    
    let horas=Number(prompt("Horas introducidas"));
let minutos=(horas*60);
let segundos=(minutos*60);
console.log("=====CONVERSOR DE TIEMPO=====");
console.log("Horas introducidas: " + horas);
console.log("Minutos introducidos: " + minutos);
console.log("Segundos introducidos: " + segundos);
console.log("====================");


const PI=3.1416;
let radio=Number(prompt("Introduce el radio del círculo"));
let area=PI*radio**2;
let perimetro=2*PI*radio;
console.log("=====CÍRCULO=====");
console.log("Radio: " + radio +"cm");
console.log("Área: " + area +"cm²");
console.log("Perímetro: " + perimetro +"cm");

let cantidad=Number(prompt("Introduce la cantidad de caramelos"));
let personas=Number(prompt("Introduce el número de personas"));
let sobrante=cantidad%personas; 
console.log("=====REPARTO DE CARAMELOS=====");  
console.log("Cantidad de caramelos: " + cantidad);
console.log("Número de personas: " + personas);
console.log("Caramelos sobrantes: " + sobrante);*/

let caja=200;
let venta1=Number(prompt( "Introduce importe venta1"));
let venta2=Number(prompt( "Introduce importe venta2"));
let venta3=Number(prompt( "Introduce importe venta3"));
let devolucion=Number(prompt("Digame el importe de la devolucion"));
console.log("El importe de la caja es 200");
console.log("La primera venta es:"+ venta1);
console.log("Dinero en caja es:"+ (caja+=venta1));
console.log("El importe de la caja es 200");
console.log("La segunda venta venta es:"+ venta2);
console.log("Dinero en caja es:"+ (caja+=venta2));
console.log("El importe de la caja es 200");
console.log("La tercera venta es:"+ venta3);
console.log("Dinero en caja es:"+ (caja+=venta3));
console.log("La Devolucion es:" + (caja-=devolucion));