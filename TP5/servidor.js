/* 
 ~~~~~~~~~➖  TP 5 ➖ ~~~~~~~~~~~

⭐ Ejercicio 1: Crear el servidor básico
Objetivo: Configurar un servidor TCP que escuche en el puerto 5000.
Guía paso a paso:
1.Crea un archivo llamado servidor.js.
2.Importa el módulo que te permite trabajar con servidores TCP (net).
3.Usa el método que crea un servidor.
 -Pista: Este método necesita una función que se ejecuta cuando alguien se conecta.
4.Configura el servidor para que escuche en el puerto 5000.
 -Pista: Usa el método que pone al servidor "a escuchar".
5.Agrega un mensaje en la consola para confirmar que el servidor está listo. */

//     //  Importamos el modulo nativo net
// const net = require('node:net');

//     //creamos el servidor
// const servidor = net.createServer((socket) => {
//     console.log('🫡 Cliente conectado');  

// });

//     //el servidor escucha en el puerto 5000
// servidor.listen(5000, () => {
//   console.log('✓ Servidor escuchando en el puerto 5000');
// });

/*⭐ Ejercicio 2: Detectar conexiones de clientes
Objetivo: Mostrar en la consola cuando un cliente se conecta al servidor.
Guía paso a paso:
1.Revisa la función que agregaste al crear el servidor.
 ⇢ Pista: Esa función se ejecuta cada vez que un cliente se conecta.
2.Dentro de esa función, agrega un mensaje en la consola que diga: "¡Un cliente se ha conectado!".
3.Verifica que el mensaje aparezca cuando el servidor recibe una conexión. */

//   //Importamos el modulo nativo net
// const net = require('node:net');

//   //creamos el servidor
// const servidor = net.createServer((socket) => {
//     console.log(' ¡Un cliente se ha conectado!');

// });

//   //el servidor escucha en el puerto 5000
// servidor.listen(5000, () => {
//   console.log('✓ Servidor escuchando en el puerto 5000');
// });


/*⭐ Ejercicio 3: Recibir y mostrar datos del cliente
Objetivo: Mostrar en la consola cualquier mensaje que el cliente envíe al servidor.
Guía paso a paso:
1.Usa el evento data para detectar cuando el cliente envía datos.
 -Pista: El evento se llama en el socket que representa la conexión del cliente.
2.En el callback del evento, convierte los datos recibidos (buffer) en texto usando .toString().
3.Muestra el mensaje en la consola con un texto como: "Mensaje recibido del cliente: <mensaje>". */

//     //Importamos el modulo nativo net
// const net = require('node:net');

//     //creamos el servidor
// const servidor = net.createServer((socket) => {
//     console.log('👨🏻‍🦱 ¡Un cliente se ha conectado!');

//     // el socket escucha eventos, si el cliente envia datos se dispara el callback data
//     socket.on('data', (data) => {
//     // la info q manda el cliente es un buffer(binario) y la paso a cadena de texto con 
//     // to.string y ahora se puede ver lo q mando el cliente
//     console.log('Mensaje recibido del cliente:', data.toString());
//     }); 

// });

//     //el servidor escucha en el puerto 5000
// servidor.listen(5000, () => {
//   console.log('✓ Servidor escuchando en el puerto 5000');
// });


/*⭐ Ejercicio 4: Responder al cliente
Objetivo: Enviar una respuesta al cliente después de recibir un mensaje.
Guía paso a paso:
1.Dentro del evento data, agrega una línea para enviar datos al cliente.
 -Pista: Usa el método que permite escribir datos en el socket.
2.Escribe un mensaje que diga: "¡Hola, cliente! Tu mensaje fue recibido correctamente."
3.Verifica que el cliente reciba esta respuesta después de enviar un mensaje. */

//     //Importamos el modulo nativo net
// const net = require('node:net');

//     //creamos el servidor
// const servidor = net.createServer((socket) => {
//     console.log('👨🏻‍🦱 ¡Un cliente se ha conectado!');

//     // el socket escucha eventos, si el cliente envia datos se dispara el callback data
//     socket.on('data', (data) => {
//     // la info q manda el cliente es un buffer(binario) y la paso a cadena de texto con 
//     // to.string y ahora se puede ver lo q mando el cliente
//     console.log('Datos recibidos del cliente:', data.toString());
//     // Enviar un mensaje al cliente
//     socket.write('¡Hola, cliente! Tu mensaje fue recibido correctamente');
//     });
// });

//    //el servidor escucha en el puerto 5000
// servidor.listen(5000, () => {
//   console.log('✓ Servidor escuchando en el puerto 5000');
// });

/*⭐ Ejercicio 5: Detectar cuando el cliente se desconecta
Objetivo: Mostrar en la consola un mensaje cuando el cliente cierra la conexión.
Guía paso a paso:
1.Usa el evento end para detectar cuándo el cliente se desconecta.
 → Pista: Este evento también está disponible en el socket.
2.Dentro del callback del evento, agrega un mensaje en la consola que diga: "El cliente se ha desconectado."
3.Verifica que el mensaje aparezca después de que el cliente cierre la conexión */

// //Importamos el modulo nativo net
// const net = require('node:net');

// //creamos el servidor
// const servidor = net.createServer((socket) => {
//     console.log('🫡 ¡Un cliente se ha conectado!');

//     // el socket escucha eventos, si el cliente envia datos se dispara el callback data
//     socket.on('data', (data) => {
//     // la info q manda el cliente es un buffer(binario) y la paso a cadena de texto con 
//     // to.string y ahora se puede ver lo q mando el cliente
//     console.log('Datos recibidos del cliente:', data.toString());
//     //Enviar un mensaje al cliente
//     socket.write('¡Hola, cliente! Tu mensaje fue recibido correctamente');
//     });

//     //el socket escucha evento end, si el cliente se desconecta se dispara el callback con el mensaje 
//     socket.on('end', () => {
//     console.log('😣 El cliente se ha desconectado');
//   });

// });

// //el servidor escucha en el puerto 5000
// servidor.listen(5000, () => {
//   console.log('✓ Servidor escuchando en el puerto 5000');
// });

/*⭐ Ejercicio Extra: Contador de Clientes Conectados
Consigna: Modificar el servidor TCP para que cuente cuántos clientes están conectados al mismo tiempo y muestre este número en la consola. Esto les permitirá entender cómo manejar múltiples clientes y trabajar con variables globales.
¡Vamos a hacer nuestro servidor un poco más interesante! En este ejercicio, modificaremos nuestro servidor para que pueda contar cuántos clientes están conectados al mismo tiempo.
Objetivos centrales:
• Cada vez que un cliente se conecte, aumentaremos un contador.
• Cuando un cliente se desconecte, disminuiremos ese contador.
• Mostraremos en la consola cuántos clientes están conectados en ese momento.
Guía paso a paso:
1.Paso 1: Crear una variable para el contador de clientes
Antes de crear el servidor, declara una variable llamada clientesConectados e inicialízala en 0.
- Pista: Esta variable será global, ya que debe funcionar para todos los clientes.
2.Paso 2: Incrementar el contador al conectar un cliente
-En la función que se ejecuta cuando un cliente se conecta, incrementa la variable clientesConectados.
-Muestra un mensaje en la consola que diga: "Un cliente se ha conectado. Clientes conectados: X", donde X es el número actual de clientes conectados.
3.Paso 3: Decrementar el contador al desconectar un cliente
- En el evento end, decrementa el valor de la variable clientesConectados.
- Muestra un mensaje en la consola que diga: "Un cliente se ha desconectado. Clientes conectados: X", donde X es el número actual de clientes conectados.
4.Paso 4: Probar el servidor
- Inicia el servidor y observa cómo el contador cambia a medida que se conectan y desconectan clientes.
- En este caso, no se preocupen por probarlo con clientes reales, ya que el próximo paso será aprender a probar estos servidores. */

    //Importamos el modulo nativo net
const net = require('node:net');

     //contador de clientes conectados
let clientesConectados=0

    //creamos el servidor
const servidor = net.createServer((socket) => {
    console.log('\n🫡 ¡Un cliente se ha conectado!');
    clientesConectados=clientesConectados +1
        console.log('Clientes conectados:', clientesConectados)

    // el socket escucha eventos, si el cliente envia datos se dispara el callback data
    socket.on('data', (data) => {
    // la info q manda el cliente es un buffer(binario) y la paso a cadena de texto con 
    // to.string y ahora se puede ver lo q mando el cliente
        console.log('Datos recibidos del cliente:', data.toString());
        //Enviar un mensaje al cliente
        socket.write('¡Hola, cliente! Tu mensaje fue recibido correctamente');
    });
    //el socket escucha evento end, si el cliente se desconecta se dispara el callback con el mensaje  
    socket.on('end', () => {
        console.log('\n📴 Cliente terminó la conexion');    
        clientesConectados--;
          console.log('Clientes conectados:', clientesConectados);      
     });
    
});

    //el servidor escucha en el puerto 5000
servidor.listen(5000, () => {
  console.log('✓ Servidor escuchando en el puerto 5000');
});


/* 🛑 LEER  en el ultimo ej cree el servidor y 3 clientes  con un set time out para probar y q se vayan desconectando a determinado tiempo y se pueda ver en el servidor esa desconexion.

 Los demas ej estan comentados*/


