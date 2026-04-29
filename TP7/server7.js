/*Ejercicio 7: Servidor de Chat Grupal
Consigna: Crea un servidor TCP que permita a múltiples clientes conectarse y enviar mensajes. Cada mensaje enviado por un cliente debe ser retransmitido a todos los demás clientes conectados. El servidor debe notificar cuando un cliente se conecta o desconecta.
Requisitos:
•Usa un array para almacenar las conexiones de los clientes.
•Usa el evento data para recibir mensajes y retransmitirlos a todos los clientes.
•Usa el evento end para eliminar a un cliente del array cuando se desconecta.
•Notifica a los demás clientes cuando alguien se conecta o desconecta. */

   //importamos modulo net
const net = require('node:net');
    //array de clientes
const clientes = [];
    //creamos el servidor
const server = net.createServer();
server.on('connection', (socket) => {
    clientes.push(socket);// guarda en la lista la conexion de cada cliente
      console.log('🔌 Cliente conectado');

    socket.on('data',(data)=>{
        console.log('Datos recibidos del cliente',data.toString())

         // Enviar a todos 
        for (const cliente of clientes) {
            if (cliente !== socket) { 
                cliente.write(data);
            }
        }
    })

    socket.on('error',(err)=>{
        console.log('Error en el socket:', err.message )
        socket.destroy()//cierre x falla o error
    })
    
    socket.on('end', () => {
    console.log('Cliente desconectado');
      console.log("Cliente desconectado");
        // se busca en el array y se borra de la lista al q no esta conectado
        const index = clientes.indexOf(socket);
        if (index !== -1) clientes.splice(index, 1);
    });

})

   //servidor escucha el puerto 4000
server.listen(4000, () => {
    console.log('Servidor escuchando en el puerto 4000');
});