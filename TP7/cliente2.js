const net = require('node:net');
// Conectarse al servidor en localhost:4000
const client = net.createConnection({ port: 5000 }, () => {
    console.log('Conectado al servidor');
    
     // ⏳ se desconecta después de 20 segundos
    setTimeout(() => {
        console.log('Cerrando conexión...');
        client.write('Adiós');
        client.end();
    }, 20000);
});

// Recibir datos del servidor
client.on('data', (data) => {
    console.log('Datos recibidos del servidor:', data.toString());        
});

// enviar mensajes desde consola
process.stdin.on('data', (input) => {
    client.write(input.toString());
});

client.on('end', () => {
    console.log("La conexion se cerro");
});
// Manejar errores para que no explote si el servidor no está disponible
client.on('error', (err) => {
    console.error('Error de conexión:', err.message);
});

