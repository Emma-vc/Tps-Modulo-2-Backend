/*Ejercicio 1: Servidor TCP con UUID v4
Objetivo:
Crear un servidor TCP que asigne un UUID v4 único a cada conexión y envíe el UUID de vuelta al cliente.
Pasos:
1.Servidor TCP (server.js):
-Importar los módulos net y uuid.
-Crear un servidor TCP que genere un UUID v4 para cada conexión y envíe el UUID al cliente.
2.Cliente TCP (client.js):
-Importar el módulo net.
-Conectar al servidor TCP, recibir el UUID y mostrarlo en la consola.
*/

const net = require('node:net');
const { v4: uuidv4 } = require('uuid');

const server = net.createServer(); //se crea el servidor

server.on('connection', (socket) => {
   //al iniciar la conexion le asigno un id
   const clientId = uuidv4();
   console.log(`✓ Cliente conectado!\n 🆔 Tu numero de id es:${clientId}`);
    
   //convierte datos binarios en texto
   socket.setEncoding('utf8');
   
   //le paso el uuid al cliente
   socket.write(`TU_UUID:${clientId}`);

   //evento data, el cliente envia mensaje
   socket.on('data', (data) => {
        console.log(`Cliente ${clientId} dice:`, data);

          // respuesta al cliente despues de recibir datos
        socket.write('Mensaje recibido 📩 correctamente');
    })

    // evento end el cliente se desconecto
    socket.on('end', () => {
    console.log(`El cliente ${clientId} se ha desconectado`);
    });
    
    //evento error
    socket.on('error', (err) => {
        console.error(`Error en la conexión del cliente ${clientId}:`, err.message);
    });

    //evento close se cerro la conexion completamente de los dos lados
    socket.on('close',()=>{
      console.log('Cierre de la conexion');
    })
});

// El servidor escucha en el puerto 5000
server.listen(5000, () => {
    console.log('Servidor escuchando en el puerto 5000');
});