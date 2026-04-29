const net = require('node:net');
const readline = require('node:readline');//llamado al modulo nativo

const cliente = net.createConnection(4000, 'localhost', () => {
    console.log("\n🔗 Conectado al servidor");       
});

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

//configura codificacion 
cliente.setEncoding('utf8');

// 📩 Evento 'data': Manejar datos recibidos del servidor
cliente.on('data', (data) => {
    console.log("\n📩 Server responde: ", data);
})

//escucha si el servidor cerro la conexion
cliente.on('close', () => {
    console.log("🔌 Conexión cerrada por el servidor");
    rl.close();
});

//manejo de errores 
cliente.on('error', (err) => {
    console.error("❌ Error en el cliente:", err.message);
});

rl.on('line', (input) => {
    if (input.toLowerCase() === 'salir') {
        console.log('\n 👋 Cerrando cliente...');
        cliente.end();
        rl.close();
        return;
    }
        // Envia mensaje al servidor
    cliente.write(input);
   });