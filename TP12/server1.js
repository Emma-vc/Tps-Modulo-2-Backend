/*Ejercicio 1: Servidor TCP que Valida Rutas
Objetivo: Crear un servidor TCP que acepte comandos desde el cliente para validar si una ruta es absoluta o relativa, y responder con la información correspondiente.
Pasos:
1. Configuración del Servidor:
    - Crea un servidor TCP que escuche en un puerto específico (por ejemplo, 8080).
2. Comando para Validar Rutas:
    - El servidor debe recibir una ruta desde el cliente.
    - Usa path.isAbsolute para verificar si la ruta es absoluta o relativa.
3. Responder al Cliente:
    - Envía una respuesta al cliente indicando si la ruta es absoluta o relativa.
Instrucciones:
→ Ejecuta el servidor y conecta un cliente
→ Envía diferentes rutas para verificar la funcionalidad.
→ IMPORTANTE: Cuando la consigna menciona que el servidor debe poder recibir "comandos" desde el cliente, se refiere a que el cliente enviará datos (en este caso, rutas) al servidor, y el servidor deberá procesar esos datos para determinar si son rutas absolutas o relativas. En el contexto de
un servidor TCP, un "comando" puede ser cualquier tipo de dato que el cliente envíe al servidor para que lo procese. En este caso, el "comando" es una ruta de archivo que el cliente envía al servidor. */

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

        if (!path.isAbsolute(ruta)) {
            socket.write('😁 La ruta es relativa \n');
            console.log('Ruta relativa',!path.isAbsolute(ruta))
        }else{
            socket.write('💥 La ruta es absoluta')
            console.log('Ruta Absoluta',path.isAbsolute(ruta))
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

    // servidor escucha el puerto 8080
server.listen(8080, () => {
    console.log('Servidor escuchando en el puerto 8080');
});


