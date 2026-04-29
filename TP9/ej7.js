/* DESAFÍO 7: Cliente con Envío de Comandos, Validación y Auto-Desconexión
Objetivo: Implementar un cliente TCP que permita al usuario ingresar comandos desde la terminal, los valide antes de enviarlos y cierre la conexión si se recibe una respuesta específica del servidor.
El cliente debe: Conectarse al servidor en el puerto 5000. Leer la entrada del usuario desde la terminal con readline. Solo permitir comandos que empiecen con CMD_ (ejemplo: CMD_HOLA, CMD_ADIOS). Enviar los comandos al servidor solo si son válidos. Escuchar respuestas del servidor. Si el servidor responde "EXIT", cerrar la conexión y terminar el programa.
PISTA: Usen readline para capturar la entrada del usuario y RegExp para validar los comandos. */

    // importamos el modulo net
const net = require('node:net');

    //importamos el modulo readline y el dotenv
const readline = require('node:readline');

    // creamos la conexion con el servidor 
const cliente = net.createConnection({ port: 5000, host: 'localhost' });

    // configuracion con encoding
cliente.setEncoding('utf-8');

    // evento 'connect' cuando la conexión se establece correctamente
cliente.on('connect', () => {
    console.log('⛓️ Conectado al servidor');
          
});

    //creamos la interface
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});
 //  define el msj
rl.setPrompt('\n➡️  Escribí comandos (o "salir"): ');

    //muestra el mensaje
rl.prompt();

//esta expresion regular permite aceptar solo comandos que empiecen con "CMD_" Tengan letras, números o guiones bajos después No contengan caracteres inválidos
const regex = /^CMD_\w+$/;

rl.on('line', (input) => {
  if (input.trim() === '') {
  rl.prompt();
  return;
}
  if (input.toLowerCase() === 'salir') {
  console.log('👋 Saliendo por decisión del cliente...');
  cliente.end();
  rl.close();
  return;
} 
  if(!regex.test(input)){
    console.log('💣💥 Comando invalido')
    rl.prompt()
    return
  }

    cliente.write(input); //  envia al servidor

    rl.prompt();//sigue preguntando
});

    // evento 'data' para recibir mensajes del servidor
cliente.on('data', (data) => {
    console.log(`📩 Datos recibidos del servidor: ${data}`);

    if (data.trim() === 'EXIT') {
    console.log('🔚 El servidor pidió cerrar la conexión');
    cliente.end();
    rl.close();
  } else{
        rl.prompt(true);
  }
});
    //  manejo del cierre de conexión
cliente.on('end', () => {
    console.log('❌ Conexión cerrada por el servidor');
});

    // manejo errores
cliente.on('error', (err) => {
    console.log('⚠️  Error en la conexion:', err.message);
});
    // Confirmación de cierre de ambos lados
cliente.on('close', () => {
    console.log("🔒 Conexión cerrada");
});

 