/*Ejercicio 2: Sistema de Reservas de Hoteles 🏨
Consigna:
Implementar un sistema de reservas de hoteles donde el cliente pueda consultar la disponibilidad de habitaciones en un hotel específico. 
El servidor procesará la solicitud, buscará la disponibilidad en una base de datos simulada (archivo JSON) y devolverá la información al cliente.
Pasos a seguir:
1.	Servidor TCP:
 -El servidor debe escuchar en el puerto 4001.
 -Debe recibir solicitudes del cliente que incluyan el ID del hotel.
 -Utilizar el patrón MVC:
    ⇢ Modelo: Encargado de leer el archivo JSON (hotels.json) que contiene la lista 
      de hoteles y sus habitaciones, y buscar la disponibilidad por ID del hotel.
    ⇢ Vista: Encargada de formatear la respuesta que se enviará al cliente 
      (en formato JSON).
    ⇢ Controlador: Encargado de recibir la solicitud del cliente, llamar al 
    modelo para obtener los datos y luego pasar esos datos a la vista para 
    formatear la respuesta.
-El servidor debe enviar la respuesta al cliente y cerrar la conexión.

2.	Cliente TCP:
-El cliente debe conectarse al servidor y enviar un ID de hotel.
-Debe recibir la respuesta del servidor y mostrarla en la consola.
-El cliente debe permitir al usuario ingresar el ID del hotel que desea consultar.

Estructura del Proyecto:
•models/hotelModel.js: Modelo para manejar la lista de hoteles.
•views/hotelView.js: Vista para formatear la respuesta.
•controllers/hotelController.js: Controlador para manejar las solicitudes.
•server.js: Servidor TCP.
•client.js: Cliente TCP.
 */
const net = require('node:net');//
const HotelController = require('./controllers/hotelController');

const server = net.createServer((socket) => {
    console.log('Cliente conectado 🔌');
    console.log('Esperando datos del cliente....');
    socket.write('🏨  Bienvenido al buscador de Hoteles 🛎️\n'+
                 '🆔 Envia el id del Hotel a buscar o escriba "salir" ');
            

    //convierte datos binarios en texto
      socket.setEncoding('utf8');

    //evento data
    socket.on('data', (id) => {
      id=id.trim()    
      console.log('Id recibido del cliente:', id);

      if (id.toLowerCase() === 'salir') {
        socket.end('👋 Servidor cerró la conexión\n');
        return;
        } 

      if (!id) {
        socket.write('⚠️  No hay id. Intente nuevamente!!!\n');
        socket.write('Ingresa un ID 🧩 \n');
        return;
        }
       //llamada al controlador
      const response = HotelController.handleRequest(id);

        // respuesta al cliente        
        socket.write(`
         ✓  Tu ID fue recibido correctamente\n`);
            
        socket.write(response);        
        console.log('✓ Respuesta enviada #️⃣🔑 \n');    
       
        socket.write('\n Envia el id del Hotel a buscar o escriba "salir"➡️ ');        
   });
  
  // Manejo de errores, da descripcion del error
  socket.on('error', (err) => {
    console.error('Error en socket:', err.message);
    if (!socket.destroyed) {
        socket.destroy();
    }//cierre forzado de la conexion solo si no se hizo todavia
  });    
  //destroy emite el evento close para cerrar esa conexion
  //indica que el socket está cerrado completamente, ya no se puede usar

   //el cliente cierra su lado de conexion
  socket.on('end', () => {
    console.log('Cliente envio señal de finalizacion. FIN!!!!');
  });

  socket.on('close', () => {
    console.log('Conexión con cliente cerrada 🔒');
  });
  
});

//el servidor sigue escuchando nuevas conexiones,xq se cerro la conexion no el servidor sigue 
server.listen(4001, () => {
    console.log('\nServidor escuchando en el puerto 4001');
});