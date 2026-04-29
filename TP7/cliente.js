const net = require('node:net');
// Conectarse al servidor en localhost:4000
const client = net.createConnection({ port: 4000 }, () => {
    console.log('Conectado al servidor');
    client.write('fecha\n');
    setTimeout(() => {
        client.write('ip\n');
    }, 1000);

    setTimeout(() => {
        client.write('salir\n');
    }, 2000);
});

// Recibir datos del servidor
client.on('data', (data) => {
    console.log('Datos recibidos del servidor:', data.toString());        
});
client.on('end', () => {
    console.log("La conexion se cerro");
});
// Manejar errores para que no explote si el servidor no está disponible
client.on('error', (err) => {
    console.error('Error de conexión:', err.message);
});

