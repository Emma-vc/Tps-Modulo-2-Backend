const net = require('node:net');

const client = net.createConnection(5000, 'localhost', () => {
    console.log("🔗 Conectado al servidor");

    // Enviar un mensaje al servidor al conectarse
    client.write("¡Hola, servidor! 👋🏻 soy el cliente");
});

//configura codificacion 
client.setEncoding('utf8');

// 📩 Evento 'data': Manejar datos recibidos del servidor
client.on('data', (data) => {
    try {
        // Parsear el JSON recibido
        const recibido = JSON.parse(data.trim());
        
        if (recibido.uuid) {
            console.log('✅ Mi UUID recibido es:', recibido.uuid);
            console.log('Cerrando conexion...');
            client.end();
        }
    } catch (error) {
        // Si no es JSON (como el mensaje de confirmación), lo imprime normal
        console.log('➡️  Mensaje del server:', data);
    }
});

//escucha si el servidor cerro la conexion
client.on('close', () => {
    console.log("🔌 Conexión cerrada por el servidor");
    
});

//manejo de errores 
client.on('error', (err) => {
    console.error("❌ Error en el cliente:", err.message);
});