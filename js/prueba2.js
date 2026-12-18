{/*Nombre María José Lozano Mendoza
Fecha:04/12/26
Módulo:MF0951-Integración de componentes sofware en páginas web
Unidad:UF1305-Programación con lenguajes de guión en páginas web
----------------------------------------------------------------------}

Solicita el nombre de una persona y el número de pasos que a realizado durante cinco dias.Calcula el total de pasos,
 la media diaria,el mayor y el menor numero de pasos realizados en un dia y la diferencia entre ambos.
 suponiendo que cada paso equivale a 0.75 metros,calcula la distancia total recorrida en kilometros.*/
 



let nombre=prompt("Introduce el nombre");
let lunes=Number(prompt("Introduce pasos lunes"));
let martes=Number(prompt("Introduce pasos martes"));
let miercoles=Number(prompt("Introduce pasos miercoles"));
let jueves=Number(prompt("Introduce pasos jueves"));
let viernes=Number(prompt("Introduce pasos viernes"));
const PASO=0.75
let totalpasos=Number(lunes)+Number(martes)+Number(miercoles)+Number(jueves)+Number(viernes);
let mediadiaria=totalpasos/5;
let maxDiario=Math.max(lunes,martes,miercoles,jueves,viernes);
let minDiario=Math.min(lunes,martes,miercoles,jueves,viernes);
let diferencia=maxDiario-minDiario;
let distaciarecorrida=totalpasos*PASO/1000;
console.log(`
   =========ACTIVIDAD FISICA ==========
   
    Participante:${nombre.charAt(0).toUpperCase()+nombre.substring(1).toLowerCase()}

    Lunes:${lunes}pasos
    Martes:${martes}pasos
    Miercoles:${miercoles}pasos
    Jueves:${jueves}pasos
    Viernes:${viernes}pasos
---------------------------------

    Total de pasos:${totalpasos}
    Media diaria:${mediadiaria}
    Máximo diario:${maxDiario}
    Mínimo diario:${minDiario}
    Diferencia:${diferencia}
    Distancia recorrida:${distaciarecorrida}




`)
