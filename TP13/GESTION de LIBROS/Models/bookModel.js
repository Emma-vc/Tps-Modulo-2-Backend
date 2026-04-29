const fs = require('node:fs');
const path = require('path');

const ruta = path.join(__dirname, 'book.json');

const BookModel={
   getBookById: (id) => {
           // Lectura de book.json
           const lectura = fs.readFileSync(ruta);
   
           // Contenido del archivo -formato JSON- a objeto JavaScript
           const libros = JSON.parse(lectura);
   
           // Buscamos el vehículo cuyo ID coincida con el ID proporcionado.
           // Si no se encuentra ningún vehículo con ese ID, se retorna 'null'.
           return libros.find(libro => libro.id === id) || null;
       }
   };
   
   // Exportamos el objeto 'BookModel' para que pueda ser utilizado en otros archivos
   module.exports = BookModel;