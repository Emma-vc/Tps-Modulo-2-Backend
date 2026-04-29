/*Ejercicio 6: Servidor de Comandos
Consigna: Crea un servidor TCP que permita a los clientes enviar comandos simples. Dependiendo del comando recibido, el servidor debe realizar una acción específica:
•Si el cliente envía "fecha", el servidor debe responder con la fecha y hora actual.
•Si el cliente envía "ip", el servidor debe responder con la dirección IP del cliente. 
•Si el cliente envía "salir", el servidor debe cerrar la conexión.
•Para cualquier otro comando, el servidor debe responder "Comando no reconocido".
Requisitos:
•Usa el evento data para recibir y procesar los comandos.
•Usa el método socket.write() para enviar respuestas.
•Usa el método socket.end() para cerrar la conexión cuando el cliente envíe "salir".*/

   //importamos modulo net
const net = require('node:net');

    //creamos el servidor
const server = net.createServer();
server.on('connection', (socket) => {
    console.log('🔌 Cliente conectado');

    socket.on('data',(data)=>{
        const mensaje=data.toString().trim()
        if(mensaje==="fecha"){
            socket.write(new Date().toLocaleString())
        }else if(mensaje==="ip"){
            socket.write(socket.remoteAddress)
        }else if(mensaje==="salir"){
            socket.end('Conexion cerrada')
        }else{
            socket.write("Comando no reconocido")
        }
    })

    socket.on('error',(err)=>{
        console.log('Error en el socket:', err.message )
        socket.destroy()//cierre x falla o error
    })
    
    socket.on('end', () => {
    console.log('Cliente desconectado');
    });

})

   //servidor escucha el puerto 4000
server.listen(4000, () => {
    console.log('Servidor escuchando en el puerto 4000');
});