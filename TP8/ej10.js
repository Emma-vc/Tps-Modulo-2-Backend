/* Ejercicio 10: Cliente que detecta pérdida de conexión
Consigna
Crea un cliente que:
1.Si deja de recibir datos durante 10 segundos, muestre " No hay datos del servidor" y cierre la conexión.
Pistas
•Usa setTimeout() que se reinicie con cada mensaje recibido.
•Si pasan 10 segundos sin mensajes, cierra con client.end(). */

const net = require('node:net');

const cliente = net.createConnection(4000, 'localhost' , () => {
  console.log('🔌Conectado al servidor');
  cliente.write('👋🏻 Hola servidor!');
});

//configura codificacion 
cliente.setEncoding('utf8');

//temporizador
let temporizador;

//funcion para reiniciar el temporizdor
function reiniciarTemporizador(){
  clearTimeout(temporizador);//cancela el temporizador
  //activa de nuevo el temporizador y ahora tiene 10 seg otra vez
  temporizador=setTimeout(() => {
    console.log("No hay datos del servidor");
    cliente.end(); //si el servidor no responde nosotros cerramos conexion
    }, 10000);
}

//llamado a la funcion cuando se conecta si no recibe nada 
reiniciarTemporizador()

// Recibo datos del servidor 
cliente.on('data', (data) => {
    console.log('Recibo de servidor:', data);
    reiniciarTemporizador();//reincia el temp cada vez que llega data
});

// Evento: conexion cerrada x el servidor
cliente.on('end', () => {
  console.log("🔚 Conexión finalizada por el servidor.");
});

