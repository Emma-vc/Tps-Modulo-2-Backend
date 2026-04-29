const HotelModel = require('../models/hotelModel');
const HotelView = require('../views/hotelView');

const HotelController = {
    
    // Método para manejar una solicitud de vehículo por ID.
    handleRequest: (id) => {
        const numericId = parseInt(id, 10);
        // pasa a numerico el valor dado por el cliente

        // Validación si no es un número valido da error
        if (isNaN(numericId)) {
            return "Error: El ID debe ser un número.";
        }
        // Llamamos al método 'gethotelById' del 'hotelModel' para obtener los datos del hotel
        // Convertimos el 'id' a un número entero usando 'parseInt' (en base 10).
        const hotelEncontrado = HotelModel.getHotelById(numericId);
        if (hotelEncontrado) {
        console.log(`\nInformación del Hotel: ${hotelEncontrado.nombre}`);
    
    // Agregamos console.table apuntando a la lista de habitaciones
        console.table(hotelEncontrado.habitaciones); 
        } else {
            console.log("Hotel no encontrado");
        }
        // Llamamos al método 'formatResponse' del 'HotelView' para formatear la respuesta.
        // Este método toma los datos del hotel y los prepara para ser enviados al usuario.
        return HotelView.formatResponse(hotelEncontrado);
    }
};

// Exportamos el objeto 'BookController' para que pueda ser utilizado en otros archivos.
module.exports = HotelController;