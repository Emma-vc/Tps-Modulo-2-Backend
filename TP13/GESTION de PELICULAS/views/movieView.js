//objeto movieview

const MovieView = {
    // Método para formatear la respuesta que se enviará al usuario.
    formatResponse: (movie) => {
        // Verificamos si la peli es 'null' o 'undefined' (es decir, no se encontró ninguna peli).
        if (!movie) {
            // Si no se encontró, devolvemos un objeto JSON con un mensaje de error.
            return JSON.stringify({
                status: "error", // Indicamos que hubo un error.
                message: "Pelicula no encontrada" // Mensaje descriptivo del error.
            });
        }
        //si encuentra la pelicula devuelve los datos:
        return `
    📽️   ${movie.titulo}
    🎭  Género: ${movie.genero}
    📅  Estreno: ${movie.estreno}

    📝 Sinopsis:
    ${movie.sinopsis || 'Sin sinopsis disponible'}
    `;      
  },

    // metodo que responde sobre una busqueda parcial
   formatAutocompleteResponse: (movies) => { 
    //sino encuentra ninguna coincidencia o no hay pelicula devuelve error
      if (!movies || movies.length === 0) {
         return JSON.stringify({ status: "error", message: "No hay coincidencias" });
      } 
      //en cambio si encuentra alguna coincidencia me devuelve un array con 
      // las posibles peliculas q pueden tener ese texto
      return JSON.stringify({ status: "success", sugerencias: movies.map(m => m.titulo) // solo mostramos títulos
      }, null, 4); 
    }
};

// Exportamos el objeto 'MovieView' para que pueda ser utilizado por controller
module.exports = MovieView;