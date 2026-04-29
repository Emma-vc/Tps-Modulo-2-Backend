/* Ejercicio 9: Cliente que reconecta automáticamente
Consigna
Crea un cliente que:
1.Si la conexión falla, reintente conectarse cada 3 segundos hasta que tenga éxito.
Pistas
•Usa setTimeout() para intentar de nuevo tras 3 segundos.
•Llama a net.createConnection() dentro del reintento. */

    // importamos el módulo net
const net = require('node:net');

function conectar(){
         // creamos la conexión con el servidor 
    const cliente = net.createConnection({ port: 5000, host: 'localhost' });

        // usamos encoding para recibir strings directamente
    cliente.setEncoding('utf-8');

        // evento 'connect' cuando la conexión se establece correctamente
    cliente.on('connect', () => {
        console.log('🔌 Conectado al servidor');
        cliente.write('¡Hola, servidor!'); // enviamos mensaje
    });

        // evento 'data' para recibir mensajes del servidor
    cliente.on('data', (data) => {
        console.log('📩 Datos recibidos del servidor:', data);
    });

        // cierre de conexión
    cliente.on('end', () => {
        console.log('❌ Conexión cerrada por el servidor');
    });

        // manejo de errores
    cliente.on('error', (err) => {
        console.log('⚠️ Error en la conexión:', err.message);// si hay un error reconectamos a los 3 seg

        console.log('🛜 Intentando reconexion.....')
        setTimeout(conexion,3000)
    });
}

    //llamamos a la funcion
conectar()