/* DESAFÍO 5: Cliente con Eventos y Control de Referencias
Objetivo: Aplicar ref() y unref() para controlar la terminación del proceso de Node.js.
El cliente debe: Conectarse y enviar un mensaje inicial. Escuchar los eventos 'data', 'end', 'close' y 'error'. Llamar a client.unref() a los 10 segundos para permitir que el proceso termine. A los 15 segundos, llamar a client.ref() para que el proceso se mantenga activo. Cerrar la conexión a los 20 segundos. */

    // importamos el modulo net
const net = require('node:net');

    // creamos la conexion con el servidor 
const cliente = net.createConnection({ port: 5000, host: 'localhost' });

    // configuracion con encoding
cliente.setEncoding('utf-8');

    // evento 'connect' cuando la conexión se establece correctamente
cliente.on('connect', () => {
    console.log('⛓️ Conectado al servidor');
    cliente.write('¡Hola, servidor!'); // enviamos mensaje inicial 
      
});

    // evento 'data' para recibir mensajes del servidor
cliente.on('data', (data) => {
    console.log('📩 Datos recibidos del servidor:', data);
});
    //  manejo del cierre de conexión
cliente.on('end', () => {
    console.log('❌ Conexión cerrada por el servidor');
});

    // manejo errores
cliente.on('error', (err) => {
    console.log('⚠️  Error en la conexion:', err.message);
});
    // Confirmación de cierre de ambos lados
cliente.on('close', () => {
    console.log("🔒 Conexión cerrada");
});

    // unref permite que el proceso termine a los 10 seg
setTimeout(() => {
    console.log('El proceso podría terminar si no hay más tareas...');
    cliente.unref(); 
}, 10000);

setTimeout(() => {
    console.log("🔄 Si el proceso sigue vivo, mantenemos la conexión activa...");
    cliente.ref();
}, 15000);

// 🔚 client.end(): Finalizar la conexión correctamente
setTimeout(() => {
    console.log("🔚 Finalizando la conexión correctamente...");
    cliente.end();
}, 20000);
