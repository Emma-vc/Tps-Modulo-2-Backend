/*Ejercicio 4: Servidor con Manejo de Errores
Consigna: Crea un servidor TCP que maneje errores de conexión de manera adecuada. Si ocurre un error en la conexión con un cliente, el servidor debe imprimir un mensaje de error en la consola y cerrar la conexión con ese cliente. Además, el servidor debe seguir funcionando y aceptando nuevas conexiones.
Requisitos:
•Usa el evento error para detectar errores en la conexión.
•Usa el método socket.destroy() para cerrar la conexión en caso de error.
•Asegúrate de que el servidor siga escuchando nuevas conexiones después de manejar el error. */

   //importamos modulo net
const net = require('node:net');

    //creamos el servidor
const server = net.createServer();
server.on('connection', (socket) => {
    console.log('🔌 Cliente conectado');

    socket.on('data',(data)=>{
        console.log('Datos recibidos del cliente',data.toString())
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