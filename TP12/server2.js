/* Ejercicio 2: Servidor TCP que Normaliza Rutas
Objetivo: Crear un servidor TCP que normalice las rutas recibidas utilizando path.normalize y envíe la ruta normalizada al cliente.
Pasos:
1. Configuración del Servidor:
    - Crea un servidor TCP que escuche en un puerto específico (por ejemplo, 8081).
2. Comando para Normalizar Rutas:
    - El servidor debe recibir una ruta desde el cliente.
    - Usa path.normalize para normalizar la ruta.
3. Responder al Cliente:
    - Envía la ruta normalizada al cliente.
Instrucciones:
→ Ejecuta el servidor y conecta un cliente.
→ Envía rutas con barras redundantes y puntos (e.g., ./docs/../file.txt) para verificar la funcionalidad. */

// importamos modulo net y path
const net = require('node:net');
const path = require('path')

// creamos el servidor
const server = net.createServer();

server.on('connection', (socket) => {
    console.log('🔌 Nuevo cliente conectado');

    socket.setEncoding('utf-8'); // configura la llegada de datos en string

    // cliente envía datos
    socket.on('data', (data) => {
        let ruta=data.trim()      
        console.log('Cliente envio:', ruta);

        try {
            // Normalizamos la ruta
            let rutaNormalizada = path.normalize(ruta);

            // respuesta al cliente
            socket.write(`✅ Ruta normalizada: ${rutaNormalizada}\n`);
            console.log('☑️  La ruta ha sido normalizada exitosamente');       

        } catch (err) {
            socket.write(`⚠️ Error al normalizar la ruta: ${err.message}\n`);
            console.log('⚠️ Error en la normalización:', err.message);
        }
    });   
    

    // si el cliente cierra su conexión
    socket.on('end', () => {
        console.log('🔚 El cliente cerro la conexion');
    });

    // nosotros terminamos la conexión
    socket.on('close', () => {
        console.log('🔐 Conexión cerrada definitivamente\n');
        // el servidor sigue abierto por si otro cliente se conecta
    });

    socket.on('error', (err) => {
        console.log('⚠️ Error en el socket:', err.message);
    });
});

    // servidor escucha el puerto 8081
server.listen(8081, () => {
    console.log('Servidor escuchando en el puerto 8081');
});


