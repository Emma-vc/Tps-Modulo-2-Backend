/* Ejercicio 1: Servidor de Eco
Consigna: Crea un servidor TCP que actúe como un servidor de eco. Cuando un cliente se conecte, el servidor debe recibir los datos enviados por el cliente y devolverlos exactamente igual (hacer un "eco"). Además, el servidor debe imprimir en la consola cada vez que un cliente se conecta, desconecta o envía datos.
Requisitos:
•Usa el evento connection para detectar nuevas conexiones.
•Usa el evento data para recibir datos del cliente.
•Usa el método socket.write() para enviar los datos de vuelta al cliente.
•Usa los eventos end y close para manejar la desconexión del cliente. */

    //importamos modulo net
const net = require('node:net');

    //creamos el servidor
const server = net.createServer();
server.on('connection', (socket) => {
    console.log('🔌Nuevo cliente conectado');

    //cliente envia datos
    socket.on('data', (data) => {
        console.log('Cliente dice:', data.toString());

        //reenviamos esos datos=eco
        socket.write(data)
    });   

    // si el cliente cierra su conexion 
    socket.on('end', () => {
        console.log('\n🔚 El cliente cerro de la conexion');
       
    });
      // nosotros terminamos la conexion
    socket.on('close', () => {
        console.log('Conexion cerrada definitivamente.\n');
        //el servidor sigue abierto por si otro cliente se conecta
        });
 
});
    //servidor escucha el puerto 5000
server.listen(5000, () => {
    console.log('Servidor escuchando en el puerto 5000');
});

