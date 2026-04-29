/* DESAFÍO 4: Cliente con Mensajes Temporizados y Cierre Programado
Objetivo: Enviar mensajes cada 5 segundos y cerrar la conexión tras 20 segundos.
El cliente debe: Conectarse y enviar un mensaje inicial.
Enviar un mensaje "Mensaje automático" cada 5 segundos. Escuchar el evento 'data' y mostrar los datos recibidos. Cerrar la conexión con client.end() tras 20 segundos. */

    // importamos el modulo net
const net = require('node:net');

    // creamos la conexion con el servidor 
const cliente = net.createConnection({ port: 5000, host: 'localhost' });

    // configuracion con encoding
cliente.setEncoding('utf-8');

let intervalo;// se declara para usarlo en todo el cliente,no solo en conect

    // evento 'connect' cuando la conexión se establece correctamente
cliente.on('connect', () => {
    console.log('⛓️ Conectado al servidor');
    cliente.write('¡Hola, servidor!'); // enviamos mensaje inicial

    /* setInterval() es una función de JavaScript que sirve para ejecutar una acción 
    repetidamente cada cierto intervalo de tiempo.Se guarda en una variable para poder controlarlo
    En este caso el Intervalo para enviar mensajes es cada 5 segundos*/
    intervalo = setInterval(() => {
        console.log('🤖 Envío mensaje automático');
        cliente.write("🤖 ➡️  Servidor, ¿cuál es el siguiente paso?");
    }, 5000);
  
});

    // evento 'data' para recibir mensajes del servidor
cliente.on('data', (data) => {
    console.log('📩 Datos recibidos del servidor:', data);
});

setTimeout(() => {
  console.log('Pasaron 20 seg, me retiro... 🫡');
  clearInterval(intervalo); // detener envío de mensajes
  cliente.end();
}, 20000); 

    // manejo errores
cliente.on('error', (err) => {
    console.log('⚠️  Error en la conexión:', err.message);
});
    // Confirmación de cierre de ambos lados
cliente.on('close', () => {
    console.log("🔒 Conexión cerrada");
});


