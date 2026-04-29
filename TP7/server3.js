/*Ejercicio 3: Servidor de Mensajes Personalizados
Consigna: Crea un servidor TCP que permita a los clientes enviar mensajes. El servidor debe responder con un mensaje personalizado dependiendo del contenido del mensaje recibido:
⇨ Si el cliente envía "Hola", el servidor debe responder "¡Bienvenido!".
⇨ Si el cliente envía "Adiós", el servidor debe responder "¡Hasta luego!" y cerrar la conexión.
⇨ Para cualquier otro mensaje, el servidor debe responder "Mensaje recibido: [mensaje del cliente]".
Requisitos:
~ Usa el evento data para recibir y procesar los mensajes del cliente.
~ Usa el método socket.write() para enviar respuestas personalizadas.
~ Usa el método socket.end() para cerrar la conexión cuando el cliente envíe "Adiós". */

    //importamos modulo net
const net = require('node:net');

    //creamos el servidor
const servidor = net.createServer();
servidor.on('connection', (socket) => {
    console.log('✓ Cliente conectado 🔌');

    //escucha lo q dice el cliente
    socket.on('data',(data)=>{
        const msjCliente=data.toString().trim()
        console.log('Cliente dice:', msjCliente);
        if(msjCliente==='Hola'){
            socket.write('¡Bienvenido!');
        }else if(msjCliente==="Adiós"){
            socket.write("¡Hasta luego!")
            socket.end(); // cerramos la conexión
        }else{
            socket.write(`Mensaje recibido ${msjCliente}`)
        }
})
socket.on('end', () => {
    console.log('El cliente terminó la conexión.');    
});
})

    //servidor escucha el puerto 3000
servidor.listen(3000, () => {
    console.log('Servidor escuchando en el puerto 3000');
});