/*Ejercicio 3: Sistema de Gestión de Películas 🎬
Consigna:
Implementar un sistema de gestión de películas donde el cliente pueda solicitar información sobre una película específica a través de su título.
 El servidor procesará la solicitud, buscará la película en una base de datos simulada (archivo JSON) y devolverá la información al cliente.
Pasos a seguir:
1.	Servidor TCP:
  -El servidor debe escuchar en el puerto 4002.
  -Debe recibir solicitudes del cliente que incluyan el título de una película.
  -Utilizar el patrón MVC:
     ⇢ Modelo: Encargado de leer el archivo JSON (movies.json) que contiene 
       la lista de películas y buscar la película por título.
     ⇢ Vista: Encargada de formatear la respuesta que se enviará al cliente 
        (en formato JSON).
     ⇢ Controlador: Encargado de recibir la solicitud del cliente, llamar al
        modelo para obtener los datos y luego pasar esos datos a la vista para 
        formatear la respuesta.
> El servidor debe enviar la respuesta al cliente y cerrar la conexión.

2.	Cliente TCP:
-El cliente debe conectarse al servidor y enviar el título de una película.
-Debe recibir la respuesta del servidor y mostrarla en la consola.
-El cliente debe permitir al usuario ingresar el título de la película que desea 
 consultar.

Estructura del Proyecto:
⌁ models/movieModel.js: Modelo para manejar la lista de películas.
⌁ views/movieView.js: Vista para formatear la respuesta.
⌁ controllers/movieController.js: Controlador para manejar las solicitudes.
⌁ server.js: Servidor TCP.
⌁ client.js: Cliente TCP. */

const net = require('node:net');//
const MovieController = require('./controllers/movieController');

const server = net.createServer((socket) => {
    console.log('Cliente conectado 🔌');
    console.log('Esperando datos del cliente....');
    socket.write('🎬  Bienvenido al buscador de Peliculas 🎞️\n'+
                 '📼 Ingresa el nombre de la pelicula a buscar o escriba "salir" ');
            

    //convierte datos binarios en texto
    socket.setEncoding('utf8');

    //evento data
    socket.on('data', (titulo) => {
      titulo=titulo.trim()    
      console.log('Titulo recibido del cliente:', titulo);
    
      if (titulo.toLowerCase() === 'salir') {
        socket.end('👋 Servidor cerró la conexión\n');
        return;
        } 

      if (!titulo) {
        socket.write('⚠️  No ingreso nada!! Intente nuevamente\n');
        socket.write('Ingresa un titulo 🎦 \n');
        return;
        }
        
      //recurre al controlador
      // Si encuentra el titulo exacto muestra → ficha completa 
      let response= MovieController.handleRequest(titulo);
      
      //si la respuesta da error o sea no encontro el titulo, la busca en
      // busqueda texto parcial
      if (response.includes('"status":"error"')) {
        response = MovieController.handleAutocomplete(titulo);
      }
            
      socket.write(`
        ✓  El titulo fue recibido correctamente\n`);
          
      socket.write(response);        
      console.log('✓ Respuesta enviada 📼 🎞️ \n');    
      
      socket.write('\n Ingresa el nombre de la pelicula a buscar o escribi "salir"➡️ ');        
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
server.listen(4002, () => {
    console.log('\nServidor escuchando en el puerto 4002');
});