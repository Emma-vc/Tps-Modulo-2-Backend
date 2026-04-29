/* Ejercicio 5: Detectar cuando el servidor cierra la conexión
Consigna
Crea un cliente que:
1.Se conecte y envíe "¿Sigues ahí, servidor?".
2.Cuando el servidor cierre la conexión, muestre " Servidor cerró la conexión".
Pistas
•El evento 'end' se activa cuando el servidor finaliza la conexión. */

    // importamos el módulo net
const net = require('node:net');

    // creamos la conexión con el servidor (puerto y host)
const cliente = net.createConnection({ port: 5000, host: 'localhost' });

    // usamos encoding para recibir strings directamente
cliente.setEncoding('utf-8');

    // evento 'connect' cuando la conexión se establece correctamente
cliente.on('connect', () => {
    console.log('🔌 Conectado al servidor');
    cliente.write("¿Sigues ahí, servidor?"); // enviamos mensaje
});

    // evento 'data' para recibir mensajes del servidor
cliente.on('data', (data) => {
    console.log('📩 Datos recibidos del servidor:', data);
});

    //cierre de conexión
cliente.on('end', () => {
    console.log("✕ Servidor cerró la conexión");
});
cliente.on('close', () => {
    console.log('🔒 Conexión completamente cerrada');
});
    // manejo errores
cliente.on('error', (err) => {
    console.log('⚠️ Error en la conexión:', err.message);
});
