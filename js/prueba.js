/*Nombre María José Lozano Mendoza
Fecha:10/12/26
Módulo:MF0951-Integración de componentes sofware en páginas web
Unidad:UF1305-Programación con lenguajes de guión en páginas web
-------------------------------------------------------------------
Analizamos un archivo:
Solicita el nombre de un archivo, incluida su extension
Obtén por separado el nombre y la extensión.
Analizamos
utiliza lastIndexOf()para localizar el último punto ,y
 a que el nombre del archivo podría contener varios
 -------------------------------------------------
 Ejemplo de resultado:
 Archivo:vacaciones.2026.jpg
 Nombre:vacaciones.2026
 Extension:jpg
 Es una imagen JPG:true
 Es una imagen PNG:false
 Es una imagen SVG:false
 Es una imagen WEB:false*/


let archivo=prompt("Introduce nombre archivo ");
let punto=archivo.lastIndexOf(".");
let nombre=archivo.substring(0,punto);
let extension=archivo.substring(punto+1);
console.log("archivo:" +archivo);
console.log("nombre:"+nombre);
console.log("extension:"+extension);
let jpg=extension.toUpperCase()==="JPG";
let png=extension.toUpperCase()==="PNG";
let svg=extension.toUpperCase()==="SVG";
let web=extension.toUpperCase()==="WEB";

console.log("Es una imagen JPG:"+jpg);
console.log("Es una imagen PNG:"+png);
console.log("Es una imagen SVG:"+svg);
console.log("Es una imagen WEB:"+web);
