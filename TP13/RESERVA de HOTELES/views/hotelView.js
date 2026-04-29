const HotelView = {

    // Método para formatear la respuesta que se enviará al usuario.
    formatResponse: (hotel) => {
        // Verificamos si el hotel es 'null' o 'undefined' (es decir, no se encontró ningún vehículo).
        if (!hotel) {
            // Si no se encontró, devolvemos un objeto JSON con un mensaje de error.
            return JSON.stringify({
                status: "error", // Indicamos que hubo un error.
                message: "Hotel no encontrado" // Mensaje descriptivo del error.
            });
        }

        // Si se encontró el hotel, devolvemos un objeto JSON con los datos del hotel.
        return JSON.stringify({
            status: "success", // Indicamos que la operación fue exitosa.
            Hotel: hotel // Incluimos los datos del hotel en la respuesta.
        },null,4);//el valor 4 hace que el objeto se vea mas ordenado por el cliente
    }
};

// Exportamos el objeto 'VehicleView' para que pueda ser utilizado en otros archivos.
module.exports = HotelView;