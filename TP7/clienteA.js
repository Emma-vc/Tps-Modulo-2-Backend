
const net = require('net');
const readline = require('readline');

// 1. Crear conexión al servidor TCP
// Usamos "client" como nombre de la variable, no "socket"
const client = net.createConnection({ port: 4000 }, () => {
  console.log('Conectado al servidor TCP');
});

// 2. Configurar readline para leer desde la consola del usuario
// Aquí usamos process.stdin y process.stdout porque queremos
// que el usuario escriba en la terminal y vea las respuestas allí
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// 3. Mostrar mensajes que llegan del servidor
client.on('data', (data) => {
  console.log(data.toString());
});

// 4. Manejar cierre de conexión
client.on('end', () => {
  console.log('Desconectado del servidor');
  rl.close();
});

// 5. Leer líneas desde la consola y enviarlas al servidor
rl.on('line', (line) => {
  client.write(line);
});
