/*DESAFÍO 1: Cliente con Reconexión Automática
Objetivo: Crear un cliente TCP que se conecte a un servidor, pero si la conexión se pierde, debe intentarlo nuevamente cada 3 segundos.
El cliente debe: Conectarse al servidor en el puerto 5000. Enviar un mensaje inicial: "¡Hola, servidor!".
Escuchar el evento 'close' y volver a conectarse tras 3 segundos. Escuchar y manejar 'error', mostrando el mensaje en consola. */

    // importamos el modulo net
const net = require('node:net');

function conectar(){
    // creamos la conexion con el servidor 
const cliente = net.createConnection({ port: 5000, host: 'localhost' });

    // configuracion con encoding
cliente.setEncoding('utf-8');

    // evento 'connect' cuando la conexión se establece correctamente
cliente.on('connect', () => {
    console.log('🔌 Conectado al servidor');
    cliente.write('¡Hola, servidor!'); // enviamos mensaje
});

    // evento 'data' para recibir mensajes del servidor
cliente.on('data', (data) => {
    console.log('📩 Datos recibidos del servidor:', data);
});

    //  manejo del cierre de conexión
cliente.on('end', () => {
    console.log('❌ Conexión cerrada por el servidor');
});

cliente.on('close', (hadError) => {
    if (hadError) {
        console.log('❌ Cierre inesperado (hubo error)');
    } 
    console.log('🛜  Intentando reconexion.....')
    setTimeout(conectar,3000)
});

    // manejo errores
cliente.on('error', (err) => {
    console.log('⚠️  Error en la conexión:', err.message);
});
}

//llamamos a la funcion
conectar()