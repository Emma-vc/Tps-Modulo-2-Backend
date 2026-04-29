/* Ejercicio 5: Servidor con Contador de Conexiones
Consigna: Crea un servidor TCP que lleve un contador de cuántos clientes se han conectado. Cada vez que un nuevo cliente se conecta, el servidor debe enviarle un mensaje indicando cuántos clientes se han conectado hasta ese momento. Cuando un cliente se desconecta, el servidor debe reducir el contador.
Requisitos:
•Usa una variable global para mantener el contador de conexiones.
•Usa el evento connection para incrementar el contador y enviar el mensaje al cliente.
•Usa el evento close para reducir el contador cuando un cliente se desconecta. */

   //importamos modulo net
const net = require('node:net');

let clientesConectados= 0;

    //creamos el servidor
const server = net.createServer();
server.on('connection', (socket) => {
    clientesConectados=clientesConectados+1
    
    if(clientesConectados===1){
    console.log('Hay un solo cliente conectado');
    }else{
        console.log(`Hay ${clientesConectados} clientes conectados`)
    }

    socket.on('data',(data)=>{
        console.log('Datos recibidos del cliente',data.toString())
    })
    socket.write(`Hay ${clientesConectados} cliente(s) conectado(s)\n`);

    socket.on('error',(err)=>{
        console.log('Error en el socket:', err.message )
        socket.destroy()//cierre x falla o error
    })
    
    socket.on('end', () => {
        console.log('El cliente terminó la conexión');
    });

    socket.on('close',()=>{
      clientesConectados --
        console.log(`Queda ${clientesConectados} clientes conectados`);  
        console.log('Socket cerrado');
    })

})

   //servidor escucha el puerto 4000
server.listen(4000, () => {
    console.log('Servidor escuchando en el puerto 4000');
});