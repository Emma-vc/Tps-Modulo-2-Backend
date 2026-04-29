/* DESAFÍO 3: Cliente con Timeout y Destrucción de Conexión
Objetivo: Implementar un timeout que cierre la conexión si no recibe datos en 10 segundos.
El cliente debe: Conectarse y enviar un mensaje inicial. Configurar un setTimeout() de 10 segundos para cerrar la conexión si no recibe datos. Escuchar el evento 'data' y cancelar el timeout si recibe información. Si no recibe datos en 10 segundos, usar client.destroy() y mostrar un mensaje en consola. */

    // importamos el modulo net
const net = require('node:net');

    // creamos la conexion con el servidor 
const cliente = net.createConnection({ port: 5000, host: 'localhost' });

    // configuracion con encoding
cliente.setEncoding('utf-8');

    //declaramos variable timeout
let timeout;

    // evento 'connect' cuando la conexión se establece correctamente
cliente.on('connect', () => {
    console.log('⛓️ Conectado al servidor');
    cliente.write('¡Hola, servidor!'); // enviamos mensaje

     // inicio timeout de 10 seg
    timeout = setTimeout(() => {
        console.log('No se recibieron datos en 10 segundos ⏱️ Cerrando conexión...');
        cliente.destroy(); // cierre forzado
    }, 10000);
});

    // evento 'data' para recibir mensajes del servidor
cliente.on('data', (data) => {
    console.log('📩 Datos recibidos del servidor:', data);
    
    // cancelacion del timeout
    clearTimeout(timeout);
    // comienza de nuevo el temporizador
    timeout = setTimeout(() => {
    cliente.destroy();
}, 10000);
});

    // manejo errores
cliente.on('error', (err) => {
    console.log('⚠️  Error en la conexión:', err.message);
});

    // cierre definitivo
cliente.on('close', () => {
    console.log('🔒 Conexión cerrada');
});
