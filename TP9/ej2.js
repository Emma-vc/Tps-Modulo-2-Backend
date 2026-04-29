/* DESAFÍO 2: Cliente con Pausa y Reanudación de Datos
Objetivo: Simular un cliente que pausa la recepción de datos por 5 segundos y luego la reanuda.
El cliente debe: Conectarse al servidor y enviar un mensaje inicial. Escuchar el evento 'data' y mostrar los datos en consola. Pausar la recepción de datos usando client.pause() a los 3 segundos. Reanudar la recepción de datos con client.resume() a los 8 segundos. Finalizar la conexión tras 15 segundos. */

    // importamos el modulo net
const net = require('node:net');

    // creamos la conexion con el servidor 
const cliente = net.createConnection({ port: 5000, host: 'localhost' });

    // configuracion con encoding
cliente.setEncoding('utf-8');

    // evento 'connect' cuando la conexión se establece correctamente
cliente.on('connect', () => {
    console.log('⛓️ Conectado al servidor');
    cliente.write('¡Hola, servidor!'); // enviamos mensaje
});

    // evento 'data' para recibir mensajes del servidor
cliente.on('data', (data) => {
    console.log('📩 Datos recibidos del servidor:', data);
});

    setTimeout(() => {
        console.log('⏸️  Pausando recepción de datos...');
        cliente.pause()   
}, 3000);

setTimeout(() => {
    console.log("▶️  Reanudando recepción de datos...");
    cliente.resume();
}, 8000);

    //  manejo del cierre de conexión
setTimeout(() => {
    console.log("🔚 Finalizando la conexión correctamente...");
    cliente.end();
}, 15000);

    // manejo errores
cliente.on('error', (err) => {
    console.log('⚠️  Error en la conexión:', err.message);
});
