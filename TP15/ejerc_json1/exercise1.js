/*Ejercicio 1: Crear y Mostrar un Objeto JSON
Objetivo: Crear un objeto JSON simple y mostrarlo en la consola.
Instrucciones:
1.Crea un archivo llamado exercise1.js.
2.Define un objeto JSON que represente a una persona (incluye campos como nombre, edad, y email).
3.Convierte el objeto JSON a una cadena y muéstralo en la consola.
 */

//objeto gata 
const gata={
    nombre:"Priscilla",
    edad:12,
    especie:"felino"
}
// convierte el obj a una cadena json, null incluye todas las propiedades
//  del objeto y 2 es para que tenga espacio al salir x consola
const cadena=JSON.stringify(gata,null,2);

//muestra por consola
console.log(cadena)

