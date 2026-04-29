/* Ejercicio 4: Manejo de errores en la conexión
Consigna
Modifica el cliente para que:
1.Si ocurre un error (como un servidor no disponible), lo detecte y lo muestre con " Error: [mensaje]".
2.Si la conexión se cierra inesperadamente, muestre " Conexión cerrada inesperadamente".
Pistas
•Usa client.on('error', callback) para manejar errores.
•Usa client.on('close', callback) para detectar cierres */

    // importamos el módulo net
const net = require('node:net');

    // creamos la conexión con el servidor (puerto y host)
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

    // cierre de conexión
cliente.on('end', () => {
    console.log('🚫 Conexión cerrada por el servidor');
});

cliente.on('close', (hadError) => {
    if (hadError) {
        console.log('❌ " Conexión cerrada inesperadamente" (hubo error)');
    } 
});

    // manejo de errores
cliente.on('error', (err) => {
    console.log('⚠️ Error: ', err.message);
});