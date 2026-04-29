/*Parte 2: Crear el Cliente TCP
1.Descripción: Crea un cliente TCP en Node.js que se conecte al servidor en el puerto 5000. El cliente debe permitir al usuario ingresar mensajes en la consola y enviar esos mensajes al servidor. El cliente debe mostrar la respuesta del servidor en la consola.
2.Requisitos:
- El cliente debe conectarse al servidor en el puerto 5000 y en la dirección localhost.
- Debe permitir al usuario ingresar mensajes y enviarlos al servidor.
- Debe mostrar en la consola la respuesta del servidor.
- El cliente debe manejar la desconexión y mostrar un mensaje cuando se desconecta
Instrucciones
1.Configuración:
- Crea dos archivos, server.js y client.js, y coloca el código proporcionado en cada uno.
- Asegúrate de que el módulo readline-sync esté instalado en el proyecto (para el cliente) usando npm install readline-sync.
2.Ejecución:
- Ejecuta primero el servidor usando node server.js.
- Luego, ejecuta el cliente usando node client.js.
- Prueba enviando mensajes desde el cliente y verifica que el servidor los reciba y responda adecuadamente */

    //importamos los modulos net y readline sync
const net = require('node:net');
const readline = require('readline-sync');

   // creamos la conexion con el servidor 
const cliente = net.createConnection({ port: 5000, host: 'localhost' });

    // configuracion buffer → string
cliente.setEncoding('utf-8');

function enviarMsj(){
    const mensaje=readline.question('~ Cliente: ')
    if (mensaje.toLowerCase() === 'salir') {
        console.log('Cerrando conexion....🫡 🫡');
        cliente.end();
        return;
    }
    cliente.write(mensaje);
}
    // evento 'connect' cuando la conexión se establece correctamente
cliente.on('connect', () => {
    console.log('🔌  Conectado al servidor');
    
    enviarMsj()//llamo a la funcion q inicia el flujo      
});

    // evento 'data' para recibir mensajes del servidor
cliente.on('data', (data) => {
    console.log('▻ Servidor: ', data.trim());

    enviarMsj() //otra vez pide mensaje
})
    //  manejo del cierre de conexión
cliente.on('end', () => {
    console.log('Servidor cerro la conexion! 🗝️');
});

    // manejo errores
cliente.on('error', (err) => {
    console.error('⚠️  Error en la conexion:', err.message);
});
    // Confirmación de cierre de ambos lados
cliente.on('close', () => {
    console.log("🔒 Conexión cerrada definitivamente");
});
