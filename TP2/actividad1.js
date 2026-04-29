/*💮💮💮💮  EJERCICIOS CLASE 2 🪷🪷🪷🪷

🩷 Ejercicio 1: Creación y Manipulación de un Objeto JSON
1.Dentro de la carpeta ADA_TRABAJOS, crea una nueva carpeta llamada clase2.
2.En la carpeta clase2, crea un archivo JavaScript llamado actividad1.js.
3.En este archivo, crea un objeto JSON que represente un libro. 
El objeto debe tener las siguientes propiedades: 
titulo, autor, año, genero (puede ser un array de géneros).
Instrucciones:
• Muestra en la consola el título y el autor del libro.
• Actualiza el año del libro a un valor más reciente.
• Añade una nueva propiedad llamada páginas que indique el número de páginas del libro.
• Muestra el objeto actualizado en la consola. */

//Creacion del objeto Json
let libro={
    titulo:'Veinte mil leguas de viaje submarino',
    autor:'Julio Verne',
    anio:1800,
    genero:['Novela', 'Ciencia ficción', 'Novela científica']
}

//Sale x terminal libro y autor
console.log(`EL libro es "${libro.titulo}" y su autor es ${libro.autor}`)

//actualizacion del anio del libro a uno mas reciente
libro.anio=1870

//nueva propiedad = paginas
libro.paginas=480

//Muestra objeto actualizado x terminal como es un objeto literal js
//  para q se vea x consola como un json se usa el metodo JSON.stringify
//null muestra todas las propiedades y 2 es un valor de identacion para q se vea mas estetico
console.log(`Libro actualizado ${JSON.stringify(libro,null,2)}`);



