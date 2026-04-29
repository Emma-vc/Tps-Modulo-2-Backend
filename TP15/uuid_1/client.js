const net = require('node:net');

const client = net.createConnection(5000, 'localhost', () => {
    console.log("🔗 Conectado al servidor");

    // Enviar un mensaje al servidor al conectarse
    client.write("¡Hola, servidor! 👋🏻 soy el cliente");
});

//configura codificacion 
client.setEncoding('utf8');

// 📩 Evento 'data': Manejar datos recibidos del servidor
client.on('data', (data) => {
    //verifico si el servidor manda el uuid
    //si el texto comienza con TU_UUID entonces es el uuid
    if(data.startsWith('TU_UUID:')){
       const mi_uuid= data.split(':')[1];
       //transforma la cadena en array la divide en : y solo muestra la que esta en posicion 1.
       console.log('Mi uuid es',mi_uuid);

       console.log('Cerrando conexion 😁');
       client.end();    

    }else{
        console.log('➡️  Mensaje del server: ', data);
    }

    
})

//escucha si el servidor cerro la conexion
client.on('close', () => {
    console.log("🔌 Conexión cerrada por el servidor");
    
});

//manejo de errores 
client.on('error', (err) => {
    console.error("❌ Error en el cliente:", err.message);
});