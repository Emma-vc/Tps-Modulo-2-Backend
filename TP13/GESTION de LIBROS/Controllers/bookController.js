const BookModel = require('../Models/bookModel');
const BookView = require('../views/bookView');

const BookController = {
    
    // Método para manejar una solicitud de vehículo por ID.
    handleRequest: (id) => {
        const numericId = parseInt(id, 10);
        // pasa a numerico el valor dado por el cliente

        // Validación si no es un número valido da error
        if (isNaN(numericId)) {
            return "Error: El ID debe ser un número.";
        }
        // Llamamos al método 'getbookById' del 'bookModel' para obtener los datos del vehículo.
        // Convertimos el 'id' a un número entero usando 'parseInt' (en base 10).
        const book = BookModel.getBookById(numericId);
        
        // Llamamos al método 'formatResponse' del 'VehicleView' para formatear la respuesta.
        // Este método toma los datos del vehículo y los prepara para ser enviados al usuario.
        return BookView.formatResponse(book);
    }
};

// Exportamos el objeto 'BookController' para que pueda ser utilizado en otros archivos.
module.exports = BookController;