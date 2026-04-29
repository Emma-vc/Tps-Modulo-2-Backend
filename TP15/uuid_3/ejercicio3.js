/* Ejercicio 3: Servidor TCP con UUID v1 y JSON
Objetivo:
Crear un servidor TCP que responda con un objeto JSON que contenga un UUID v1 basado en el tiempo y la dirección MAC.
Pasos:
1.	Servidor TCP (server.js):
    -Importar los módulos net y uuid.
    -Crear un servidor TCP que genere un UUID v1 basado en el tiempo.
    -Enviar un objeto JSON con el UUID al cliente.
2.	Cliente TCP (client.js):
    -Importar el módulo net.
    -Conectar al servidor TCP, recibir el objeto JSON, parsearlo y mostrar el UUID en la consola.
 */

const net = require('node:net');
const { v1: uuidv1 } = require('uuid');

const server = net.createServer(); //se crea el servidor

server.on('connection', (socket) => {
   //al iniciar la conexion le asigno un id
   const clientId1 = uuidv1();
   console.log(`\n\t 😃 Cliente conectado!\n\t 🆔 Tu numero de id es:${clientId1}`);
    
   //convierte datos binarios en texto
   socket.setEncoding('utf8');

   // creacion del objeto
   const objeto1={
    mensaje:"Como estas, cliente?",
    uuid:clientId1
   }
   //le paso el uuid al cliente
   socket.write(JSON.stringify(objeto1)+'\n');

   //evento data, el cliente envia mensaje
   socket.on('data', (data) => {
        console.log(`Cliente ${clientId1} dice:`, data.trim());

          // respuesta al cliente despues de recibir datos
        socket.write('Mensaje recibido 📩 correctamente');
    })

    // evento end el cliente se desconecto
    socket.on('end', () => {
    console.log(`El cliente ${clientId1} se ha desconectado`);
    });
    
    //evento error
    socket.on('error', (err) => {
        console.error(`Error en la conexión del cliente ${clientId1}:`, err.message);
    });

    //evento close se cerro la conexion completamente de los dos lados
    socket.on('close',()=>{
      console.log('Cierre de la conexion');
    })
});

// El servidor escucha en el puerto 5000
server.listen(5000, () => {
    console.log('\n📡 Servidor escuchando en el puerto 5000');
});