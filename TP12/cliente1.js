   // importamos el modulo net y readline
const net = require('node:net');
const readline = require('node:readline');

    // creamos la conexión con el servidor
const cliente = net.createConnection({ port: 8080, host: 'localhost' });

    // usamos encoding para configurar codificacion
cliente.setEncoding('utf-8');

    //creamos la interface
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});
 //  define el msj
rl.setPrompt('\n➡️  Ingresa el path (o "salir"): ');

    //muestra el mensaje
rl.prompt();

    //escucha lo q escribe el usuario
rl.on('line', (input) => {
  if (input.toLowerCase() === 'salir') {
    console.log('\n\t Saliendo...... 🫡 🫡 🫡 ');
    cliente.end()
    rl.close();
    return;
  }
    cliente.write(input); //  envia al servidor
    
});
    // evento 'connect' cuando la conexión se establece correctamente
cliente.on('connect', () => {
    console.log('🔌 Conectado al servidor');
    rl.prompt(); // muestra el prompt recién después de la respuesta
    //cliente.write('¡Hola, servidor!'); // enviamos mensaje
});

    // evento 'data' para recibir mensajes del servidor
cliente.on('data', (data) => {
    console.log('\n📩 Respuesta del servidor:', data);
    rl.prompt(); // muestra el prompt recién después de la respuesta
});

    //cierre de conexión
cliente.on('end', () => {
    console.log('\n\t❌ Conexión cerrada');
});

    // manejo de errores
cliente.on('error', (err) => {
    console.log('⚠️ Error en la conexión:', err.message);
});