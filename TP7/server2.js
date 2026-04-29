/* Ejercicio 2: Servidor con Timeout
Consigna: Crea un servidor TCP que cierre automáticamente la conexión con un cliente si no recibe datos en un período de 10 segundos. Si el cliente envía datos antes de que se cumpla el tiempo, el servidor debe reiniciar el contador de tiempo.
Requisitos:
•Usa el método socket.setTimeout() para establecer un tiempo de espera.
•Usa el evento timeout para cerrar la conexión si se alcanza el tiempo límite.
•Usa el evento data para reiniciar el contador de tiempo cada vez que se reciben datos. */

    //importamos modulo net
const net = require('node:net');

    //creamos el servidor
const server = net.createServer();
server.on('connection', (socket) => {
    console.log('✓ El cliente se conecto 🔌');

    socket.on('data', (data) => {
       // Convertimos el Buffer a una cadena usando `toString()`
        console.log('Datos recibidos del cliente:', data.toString());
        socket.write('Gracias cliente')

        // se reinicia el contador cada vez q llega data, 
        socket.setTimeout(10000);
});
        
    // establecemos el tiempo de inactividad de 10 seg, si no recibe datos se dispara el socket timeout... es un temporizador q se reinicia cada 10 seg si no llega data
    socket.setTimeout(10000);

    //verificamos q se alcanzo el tiempo limite
    socket.on('timeout', () => {
    console.log('Cliente inactivo durante 10 segundos, cerrando...');
    socket.end('Tiempo de espera excedido\n');
    });
    
      // si la conexion se cierra se ejecuta ekl evento close
    socket.on('close', () => {
        console.log('Conexion cerrada definitivamente.\n');
        //el servidor sigue abierto por si otro cliente se conecta
        });
 
});
    //servidor escucha el puerto 5000
server.listen(4000, () => {
    console.log('Servidor escuchando en el puerto 5000');
});

