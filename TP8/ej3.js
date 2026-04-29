/*Ejercicio 3: Pausar y reanudar la recepción de datos
Consigna
Crea un cliente TCP que:
1.Reciba mensajes continuamente del servidor.
2.Al recibir el primer mensaje, pause la recepción durante 3 segundos.
3.Luego de los 3 segundos, reanude la recepción y siga mostrando los mensajes.
Pistas
•Usa client.pause() y client.resume().
•Un setTimeout() puede ayudarte a reanudar después de 3 segundos. */

    //importamos el modulo net
const net=require('node:net')

    //creacion de la conexion con el servidor establece puerto
const cliente=net.createConnection({ port: 3000, host: 'localhost' });

cliente.setEncoding('utf-8');// usamos enconding para recibir datos string

let primerMensaje=true

    // evento 'connect' cuando la conexión se ha establecido correctamente con el servidor
cliente.on('connect', () => {
    console.log('🔌Conectado al servidor');
    cliente.write("¡Hola, servidor!");// mensaje al servidor una vez conectado
});

    // evento 'data' para recibir mensajes enviados por el servidor
cliente.on('data', (data) => {
    // los datos se reciben en string directamente y los muestra en consola.
    console.log('📩 Datos recibidos del servidor:', data);
     // si es el 1er msj la variable bandera pasa a false,solo en el 1er msj hace pausa 
    if(primerMensaje){
        primerMensaje=false
        console.log('Pausando recepcion de msj durante 3 seg ...')
        cliente.pause()
        setTimeout(() => {
            console.log('...Reanudando recepcion de mensajes 📨')
            cliente.resume(); 
        }, 3000);
    }
});
//  manejar cierre de conexión
cliente.on('end', () => {
    console.log('❌ Conexión cerrada por el servidor');
});

//  manejar errores
cliente.on('error', (err) => {
    console.log('⚠️ Error en la conexión:', err.message);
});
