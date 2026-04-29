/* Ejercicio 8: Cliente con unref/ref para control de procesos
Consigna
Crea un cliente que:
1.Use client.unref() para permitir que Node.js termine si no hay otras tareas.
2.Luego, después de 5 segundos, use client.ref() para evitar que el proceso termine.
Pistas
•unref() hace que el socket no impida que Node.js termine.
•ref() lo vuelve a mantener activo. */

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

    const timer = setTimeout(() => {
        console.log('🔄 Vuelvo a activar el socket');
        cliente.ref(); // 👈 vuelve a mantener vivo el proceso
    }, 5000);

    timer.ref(); // 👈 esto evita que el proceso muera antes de los 5s
});

    // evento 'data' para recibir mensajes del servidor
cliente.on('data', (data) => {
    console.log('📩 Datos recibidos del servidor:', data);
});


    // cierre de conexión
cliente.on('end', () => {
    console.log('❌ Conexión cerrada por el servidor');
});

    // manejo de errores
cliente.on('error', (err) => {
    console.log('⚠️ Error en la conexión:', err.message);
});