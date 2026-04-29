//importamos los archivos model y view
const MovieModel = require('../models/movieModel');
const MovieView = require('../views/movieView');

//objeto movie controller con los metodos handleRequest que manejan
// las peticiones del servidor
const MovieController = {
    // Método para manejar una solicitud de peli x titulo exacto
    handleRequest: (titulo) => {
        // Llama al método 'getmovieBytitle' del 'movieModel' para buscar el titulo de la peli
        const movie = MovieModel.getMovieByTitle(titulo);
        // si la encuentra indica a la view que muestre los datos de la pelicula
        return MovieView.formatResponse(movie);
    },
    // Metodo de busqueda parcial 
    handleAutocomplete: (texto) => {
        // Llama al método search del model para busqueda de texto
        const movies = MovieModel.searchMoviesByText(texto);
        //si los encuentra le indica a la view q muestre las opciones de titulos
        return MovieView.formatAutocompleteResponse(movies);
     }    
};

// Exportamos el objeto 'movieController' para que pueda ser utilizado por server
module.exports = MovieController;