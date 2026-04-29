/* Ejercicio 3: Convertir Datos JSON a un Objeto y Acceder a sus Propiedades
Objetivo: Convertir una cadena JSON a un objeto y acceder a sus propiedades.
Instrucciones:
-Crea un archivo llamado exercise3.js.
-Define una cadena JSON que represente a un libro (incluye campos como title, author, y year).
-Convierte la cadena JSON a un objeto y muestra cada propiedad en la consola. */

const jsonString = '{"title":"Harry Potter","author":"J Rowling","year":2000}'

const libro=JSON.parse(jsonString)

console.log('Título:', libro.title)
console.log('Autor:', libro.author)
console.log('Año:', libro.year)
