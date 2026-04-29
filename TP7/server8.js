/*Ejercicio 8: Servidor con Autenticación Simple
Consigna: Crea un servidor TCP que requiera que los clientes se autentiquen antes de poder enviar mensajes. El servidor debe solicitar un nombre de usuario y una contraseña. Si las credenciales son correctas, el servidor debe permitir que el cliente envíe mensajes. Si no, debe cerrar la conexión.
Requisitos:
•Usa el evento data para recibir las credenciales y validarlas.
•Usa el método socket.write() para solicitar credenciales y enviar mensajes de éxito/error.
•Usa el método socket.end() para cerrar la conexión si las credenciales son incorrectas. */

    //importamos modulo 
const net = require('node:net');

// usuarios
const usuarios = {
  "Emma": "1993",
  "Alicia": "4ak-d",
  "Daniel":"83rta-"
};

    //creamos el servidor
const server = net.createServer((socket) => {
    console.log('🔌 Cliente conectado');
    
    socket.write('Bienvenido!!!\n');
    socket.write('Ingresa tu nombre de usuario:');        
 
    //declaramos variables contador y nombre de usuario 
    let paso = 0;
    let nombreUsuario = '';

    //evento data se reciben credenciales y se validan
    socket.on('data', (data) => {
        const mensaje = data.toString().trim();

        if (paso === 0) {
        nombreUsuario = mensaje;
        socket.write('Ingresa contraseña: ');
        paso ++
        } else if (paso === 1) {
        const password = mensaje;
        if (usuarios[nombreUsuario] && usuarios[nombreUsuario] === password) {
            socket.write('✅ Autenticación exitosa\n\n \t ¡Bienvenido!\n');
            paso ++;
        } else {
            socket.write('❌ Usuario o contraseña incorrectos\n');
              setTimeout(() => {
                socket.end('🔒 Conexion cerrada\n');
                }, 1000);
               
        }
        } else {
        // Aquí ya está autenticado, puede enviar mensajes
        console.log(`${nombreUsuario}: ${mensaje}`);
        //socket.write(`Echo: ${mensaje}\n`);
        }
  });

  socket.on('end', () => {
    console.log('Cliente desconectado');
  });
})

server.listen(4000, () => {
  console.log('Servidor TCP escuchando en el puerto 4000');
});