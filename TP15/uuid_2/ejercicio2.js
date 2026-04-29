/*Ejercicio 2: Servidor TCP con UUID v5 y JSON
Objetivo:
Crear un servidor TCP que responda con un objeto JSON que contenga un UUID v5 basado en un nombre fijo y un espacio de nombres.
Pasos:
1.Servidor TCP (server.js):
    -Importar los módulos net y uuid.
    -Crear un servidor TCP que genere un UUID v5 basado en un nombre y un espacio de nombres.
    -Enviar un objeto JSON con el UUID al cliente.
2.Cliente TCP (client.js):
    -Importar el módulo net.
    -Conectar al servidor TCP, recibir el objeto JSON, parsearlo y mostrar el UUID 
      en la consola.
 */
const net = require('node:net');
const { v5: uuidv5 } = require('uuid');

//uuid5 basado en Nombre y Espacio de Nombres
const NAMESPACE = uuidv5.DNS;
const name= 'emma';

//genero el uuid
const Id=uuidv5(name, NAMESPACE);
console.log('\n#️⃣  El uuid5 generado para el cliente es:',Id)

const server = net.createServer(); //se crea el servidor

server.on('connection', (socket) => {
   //al iniciar la conexion le asigno un id
   
   console.log(`\t✓ Cliente conectado!\n\t 🆔 Tu numero de id es:${Id}`);
    
   //convierte datos binarios en texto
   socket.setEncoding('utf8');
   
   // creacion del objeto para mandarlo como json
   const envio={
     mensaje:"Hola!!",
     uuid:Id
   };
   //le paso el uuid al cliente previamente hago JS → JSON
   socket.write(JSON.stringify(envio));

   //evento data, el cliente envia mensaje
   socket.on('data', (data) => {
        console.log(`\n♾️  Cliente ${Id} dice:`, data);

          // respuesta al cliente despues de recibir datos
        socket.write('Mensaje recibido 📩 correctamente');
    })

    // evento end el cliente se desconecto
    socket.on('end', () => {
    console.log(`😑 El cliente ${Id} se ha desconectado`);
    });
    
    //evento error
    socket.on('error', (err) => {
        console.error(`Error en la conexión del cliente ${Id}:`, err.message);
    });

    //evento close se cerro la conexion completamente de los dos lados
    socket.on('close',()=>{
      console.log('⌁⌁⌁⌁ Cierre de la conexion 🚪');
    })
});

// El servidor escucha en el puerto 5000
server.listen(4000, () => {
    console.log('\n 📡 Servidor escuchando en el puerto 4000');
});