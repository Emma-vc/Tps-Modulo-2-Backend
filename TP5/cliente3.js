const net = require('node:net');

// Conectarse al servidor en localhost:5000
const client = net.createConnection({ port: 5000 }, () => {
    console.log('Conectado al servidor');
    client.write('Hola servidor!');

     // ⏳ se desconecta después de 10 segundos
    setTimeout(() => {
        console.log('Cerrando conexión...');
        client.end();
    }, 18000);
});

        //Recibir datos del servidor
client.on('data', (data) => {
    console.log('Datos recibidos del servidor:', data.toString());
      
});

// Detectar cierre de conexión
client.on('end', () => {
    console.log('Desconectado del servidor');
});


