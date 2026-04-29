/* Parte 1: Crear el Servidor TCP
1.Descripción: Crea un servidor TCP en Node.js que escuche en el puerto 5000. El servidor debe manejar múltiples conexiones de clientes y mostrar los mensajes recibidos en la consola. Además, el servidor debe responder a cada mensaje con una confirmación que diga "Mensaje recibido".
2.Requisitos:
- El servidor debe escuchar en el puerto 5000.
- Debe manejar el evento connection para aceptar nuevas conexiones de clientes.
- Debe manejar el evento data para recibir y mostrar mensajes de los clientes.
- Debe manejar el evento close para saber cuándo un cliente se desconecta.
- Debe manejar el evento error para mostrar cualquier error que ocurra.
- El servidor debe responder a los mensajes de los clientes con "Mensaje recibido". */


    //importamos modulo net
const net = require('node:net');

    // Creacion del servidor TCP
const server = net.createServer();

    // evento 'connection'
server.on('connection', (socket) => {
        console.log('\nCliente conectado desde ' + socket.remoteAddress + ":" + socket.remotePort);
       
        socket.setEncoding('utf-8');//configuracion buffer ⇢ string

    // Manejo del evento 'data'
    socket.on('data', (data) => {
        console.log('\n📩 Cliente:  ' + data);
        
        socket.write("Mensaje recibido");
    });
    //evento end
    socket.on('end', () => {
        console.log('📴 Cliente dejo de enviar datos');
    });
    // Manejo del evento 'close', que se emite cuando la conexion con el cliente se cierra
    socket.on('close', () => {
        console.log('--- Fin de la comunicacion ---');
    });

    // Maneja el evento 'error', que se emite cuando ocurre un error en la conexión con el cliente
    socket.on('error', (err) => {
        // Muestra el mensaje de error en la consola
        console.error(`Error en la comunicación: ${err.message}`);        
    });
});

    //servidor escucha en el puerto 5000 
server.listen(5000, () => {
    console.log('Servidor TCP escuchando en el puerto', server.address().port);
});
