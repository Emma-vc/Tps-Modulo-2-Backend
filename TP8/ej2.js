/*  ------------ Ejercicio 2: Implementar un timeout en la conexión ----------
Consigna
Modifica el cliente del Ejercicio 1 para que:
1.Si después de 5 segundos no ha recibido una respuesta, cierre la conexión.
2.Muestre " Tiempo de espera agotado" en la consola antes de cerrar.
Pistas
•Usa client.setTimeout() con 5000 milisegundos.
•Cuando el timeout ocurra, usa client.end() para cerrar la conexión. */

    //importamos el modulo net
const net=require('node:net')

    //creacion de la conexion con el servidor establece puerto
const cliente=net.createConnection({ port: 5000, host: 'localhost' });
cliente.setEncoding('utf-8');// usamos enconding para recibir datos string

cliente.setTimeout(5000); // configura la espera en 5 segundos

cliente.on('timeout', () => {
  console.log("⏱️  Tiempo de espera agotado");
  cliente.end(); // cierra la conexion si en 5 seg no se recibio nada
});

    // evento 'connect' cuando la conexión se ha establecido correctamente con el servidor
cliente.on('connect', () => {
    console.log('🔌Conectado al servidor');
    cliente.write("¡Hola, servidor!");// mensaje al servidor una vez conectado
});

    // evento 'data' para recibir mensajes enviados por el servidor
cliente.on('data', (data) => {
    // los datos se reciben en string directamente y los muestra en consola.
    console.log('📩 Datos recibidos del servidor:', data);
    cliente.end();
});