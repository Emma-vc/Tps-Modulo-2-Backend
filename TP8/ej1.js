/* ---------- Ejercicio 1: Conectar y enviar un mensaje al servidor  ----------
Consigna
Crea un cliente TCP que:
1.Se conecte a un servidor en localhost:5000.
2.Cuando la conexión se establezca, envíe el mensaje: "¡Hola, servidor!".
3.Escuche los datos recibidos y los muestre en consola.
Pistas
•Usa net.createConnection() para conectar al servidor.
•Maneja el evento 'connect' para saber cuándo la conexión está lista.
•Usa client.write() para enviar el mensaje.
•Captura los datos con el evento 'data'. */

    //importamos el modulo net
const net=require('node:net')

    //creacion de la conexion con el servidor establece puerto
const cliente=net.createConnection({ port: 5000, host: 'localhost' });
cliente.setEncoding('utf-8');// usamos enconding para recibir datos string

    // evento 'connect' cuando la conexión se ha establecido correctamente con el servidor
cliente.on('connect', () => {
    console.log('🔌Conectado al servidor');
    cliente.write("¡Hola, servidor!");// mensaje al servidor una vez conectado
});

    // evento 'data' para recibir mensajes enviados por el servidor
cliente.on('data', (data) => {
    // los datos se reciben en string directamente y los muestra en consola.
    console.log('📩 Datos recibidos del servidor:', data);
    cliente.end()// el cliente cierra la conexion luego de recibir datos
});