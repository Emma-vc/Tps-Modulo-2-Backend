    //importamos modulo net
const net = require('node:net');

     //creamos el servidor
const server = net.createServer();
    //conectamos
server.on('connection', (socket) => {
    console.log('🔗 Nuevo cliente conectado');

    //configuracion para pasar a string
    socket.setEncoding('utf-8');

    //cliente envia datos
    socket.on('data', (data) => {
        console.log('Cliente dice:', data);
        socket.write('👋 Hola cliente\n');
    });
    // si el cliente cierra su conexion 
    socket.on('end', () => {
        console.log('🔌 Cliente se desconectó');
    });
    // nosotros terminamos la conexion
    socket.on('close', () => {
        console.log('🔐 Conexión cerrada definitivamente\n');
    });

    socket.on('error', (err) => {
        console.log('⚠️ Error en el socket:', err.message);
    });
});

    // manejo de errores del servidor
server.on('error', (err) => {
    console.error('❌ Error en el servidor:', err.message);
});
    //servidor escucha el puerto 5000   
server.listen(5000, () => {
    console.log('🚀 Servidor escuchando en el puerto 5000');
});


  
  

      
    


