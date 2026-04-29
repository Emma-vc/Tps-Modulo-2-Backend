/* Ejercicio 6: Cliente interactivo con la usuaria
Consigna
Crea un cliente donde la usuaria pueda escribir mensajes en la consola y enviarlos al servidor.
•Después de cada mensaje, la usuaria puede escribir otro.
•Si escribe "salir", el cliente se desconecta.
Pistas
•Usa readline para capturar texto de la usuaria.
•Si el mensaje es "salir", cierra la conexión con client.end(). */

    // importamos el modulo net y readline
const net = require('node:net');
const readline = require('node:readline');

    // creamos la conexión con el servidor
const cliente = net.createConnection({ port: 4000, host: 'localhost' });

    // usamos encoding para configurar codificacion
cliente.setEncoding('utf-8');

    //creamos la interface
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});
 //  define el msj
rl.setPrompt('\n➡️  Escribí una palabra (o "salir"): ');

    //muestra el mensaje
rl.prompt();

    //escucha lo q escribe el usuario
rl.on('line', (input) => {
  if (input.toLowerCase() === 'salir') {
    console.log('\tSaliendo...... 🫡 🫡 🫡 ');
    cliente.end()
    rl.close();
    return;
  }
    cliente.write(input); //  envia al servidor

    rl.prompt();//sigue preguntando
});
    // evento 'connect' cuando la conexión se establece correctamente
cliente.on('connect', () => {
    console.log('🔌 Conectado al servidor');
    cliente.write('¡Hola, servidor!'); // enviamos mensaje
});

    // evento 'data' para recibir mensajes del servidor
cliente.on('data', (data) => {
    console.log('📩 Datos recibidos del servidor:', data);
});

    //cierre de conexión
cliente.on('end', () => {
    console.log('❌ Conexión cerrada');
});

    // manejo de errores
cliente.on('error', (err) => {
    console.log('⚠️ Error en la conexión:', err.message);
});