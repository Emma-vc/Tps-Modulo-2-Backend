/* Ejercicio 3: Servidor TCP que Obtiene Información de la Ruta
Objetivo: Crear un servidor TCP que acepte una ruta y responda con la base, el directorio, y la extensión del archivo usando path.basename, path.dirname, y path.extname.
Pasos:
1. Configuración del Servidor:
- Crea un servidor TCP que escuche en un puerto específico (por ejemplo, 8082).
2. Comando para Obtener Información de la Ruta:
- El servidor debe recibir una ruta desde el cliente.
- Usa path.basename, path.dirname, y path.extname para obtener la base del nombre, el directorio y la extensión del archivo, respectivamente.
3. Responder al Cliente:
- Envía la información al cliente en un formato legible.
Instrucciones:
→ Ejecuta el servidor y conecta un cliente.
→ Envía rutas completas (e.g., /home/user/docs/file.txt) para verificar la funcionalidad.*/

// importamos modulo net y path
const net = require('node:net');
const path = require('path')

// creamos el servidor
const server = net.createServer();

server.on('connection', (socket) => {
    console.log('🔗 Nuevo cliente conectado');

    socket.setEncoding('utf-8'); // configura la llegada de datos en string

    // cliente envía datos
    socket.on('data', (data) => {
        let ruta=data.trim()      
        console.log('Cliente envio:', ruta);

        // Normalizamos la ruta
        let directorio = path.dirname(ruta);
        let archivo=path.basename(ruta)
        let extension=path.extname(archivo) || 'sin extension';

        // respuesta al cliente
        socket.write(`✅ Datos de la ruta: \n 
            Directorio: ${directorio}\n 
            Archivo: ${archivo} \n 
            Extension: ${extension}`);

        console.log('☑️  Los datos de la ruta se enviaron correctamente');        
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

    // servidor escucha el puerto 8082
server.listen(8082, () => {
    console.log('Servidor escuchando en el puerto 8082');
});


