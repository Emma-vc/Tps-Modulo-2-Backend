/*Ejercicio 10: Servidor con Historial de Mensajes
Consigna: Crea un servidor TCP que almacene un historial de los últimos 10 mensajes enviados por los clientes. Cuando un nuevo cliente se conecte, el servidor debe enviarle el historial de mensajes. Los mensajes deben almacenarse en memoria y actualizarse cada vez que un cliente envía un nuevo mensaje.
Requisitos:
•Usa un array para almacenar el historial de mensajes.
•Usa el evento data para recibir mensajes y actualizar el historial.
•Usa el método socket.write() para enviar el historial al cliente cuando se conecta.
•Limita el historial a los últimos 10 mensajes. */

    //importamos modulo net
const net = require('node:net');

let historial=["Mandar passwords", "ips de los clientes", "direcciones"]
    //creamos el servidor
const server = net.createServer();
server.on('connection', (socket) => {
    console.log('🔌Nuevo cliente conectado');
    if(historial.length===0){// x si no hay msj 
        socket.write('📄 Historial vacio!')
    }else{ 
    socket.write('📜 Historial: ' + historial.join(''))
    }
    //cliente envia datos
    socket.on('data', (data) => {
        const mensaje= data.toString().trim();
        if(mensaje){
            console.log('📨 Nuevo mensaje', mensaje)
            //agregamos el mensaje al array
            historial.push(mensaje)      
                if (historial.length > 10) {
                historial.shift(); // elimina el más viejo
                }
        }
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
 
    })
    //servidor escucha el puerto 5000
server.listen(5000, () => {
    console.log('Servidor escuchando en el puerto 5000');
});

