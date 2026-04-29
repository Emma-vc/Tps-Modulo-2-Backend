//importamos los modulos nativos de node
const fs = require('node:fs');
const path = require('node:path');

//designamos la ruta del json
const ruta = path.join(__dirname, 'movies.json');

//objeto movie model donde incluimos metodos o funciones
const MovieModel={
    //metodo busca x titulo exacto
   getMovieByTitle: (titulo) => {
    // Uso de try lee el archivo y si hay un error como que no esta el archivo atrapa el error
        try{ 
           // Lectura de movie.json
           const lectura = fs.readFileSync(ruta);
   
           // Pasa el contenido del archivo Json a objeto JavaScript
           const movies = JSON.parse(lectura);
   
           // Buscamos la primer peli cuyo titulo coincida con el titulo ingresado
           // Si no se encuentra ninguna peli con ese nombre, devuelve null
           return movies.find(m => m.titulo.toLowerCase() === titulo.toLowerCase())|| null;
           
        }catch(error){
            console.error('Error leyendo movie.json:', error.message); return null;
        }//captura el error del try, y muestra el error en la terminal
    },
    
    //Busqueda parcial
    searchMoviesByText: (texto) =>{ 
        try { 
            const lectura = fs.readFileSync(ruta); 
            const movies = JSON.parse(lectura); 
            const filtro = texto.toLowerCase(); //variable q contiene texto ingresado en minuscula
            return movies.filter(m => m.titulo.toLowerCase().includes(filtro));
           // Filtra títulos que contengan el texto incluido en el titulo y los retorna 
        } catch (error) {
            console.error('Error leyendo movie.json:', error.message); 
            return []; 
        } 
    }
};
   
   // Exportamos el objeto 'MovieModel' para que pueda ser utilizado por controller
   module.exports = MovieModel;