/*Ejercicio 7: Cliente que destruye el socket al fallar
Consigna
Crea un cliente que:
1.Se conecte al servidor.
2.Si hay un error en la conexión, use client.destroy() y muestre " Conexión destruida".
Pistas
•client.destroy() libera los recursos del socket de inmediato. */

    // importamos el módulo net
const net = require('node:net');

    // creamos la conexión con el servidor 
const cliente = net.createConnection({ port: 5000, host: 'localhost' });

    // usamos encoding para recibir strings directamente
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

    //  cierre de conexión
cliente.on('end', () => {
    console.log('❌ Conexión cerrada por el servidor');
});

    // manejo errores +destroy
cliente.on('error', (err) => {
    console.log('⚠️  Error en la conexión:', err);
    cliente.destroy()
    console.log('💥 Conexión destruida');
});