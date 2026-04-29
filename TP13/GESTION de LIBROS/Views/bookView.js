// Creamos un objeto llamado 'bookView' que contiene métodos para formatear respuestas relacionadas con libros
const BookView = {

    // Método para formatear la respuesta que se enviará al usuario.
    formatResponse: (book) => {
        // Verificamos si el libro es 'null' o 'undefined' (es decir, no se encontró ningún vehículo).
        if (!book) {
            // Si no se encontró, devolvemos un objeto JSON con un mensaje de error.
            return JSON.stringify({
                status: "error", // Indicamos que hubo un error.
                message: "Libro no encontrado" // Mensaje descriptivo del error.
            });
        }

        // Si se encontró el vehículo, devolvemos un objeto JSON con los datos del vehículo.
        return JSON.stringify({
            status: "success", // Indicamos que la operación fue exitosa.
            Libro: book // Incluimos los datos del vehículo en la respuesta.
        });
    }
};

// Exportamos el objeto 'BookView' para que pueda ser utilizado en otros archivos.
module.exports = BookView;