const fs = require('node:fs');
const path = require('path');

const ruta = path.join(__dirname, 'hotels.json');

const HotelModel={
   getHotelById: (id) => {
           // Lectura de hotel.json
           const lectura = fs.readFileSync(ruta);
   
           // Contenido del archivo -formato JSON- a objeto JavaScript
           const hoteles = JSON.parse(lectura);
   
           // Buscamos el vehículo cuyo ID coincida con el ID proporcionado.
           // Si no se encuentra ningún vehículo con ese ID, se retorna 'null'.
           return hoteles.find(h => h.id === id) || null;
       }
   };
   
   // Exportamos el objeto 'HotelModel' para que pueda ser utilizado en otros archivos
   module.exports = HotelModel;