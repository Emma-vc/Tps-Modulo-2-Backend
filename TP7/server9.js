/*Ejercicio 9:     Servidor de Transferencia de Archivos
Consigna: Crea un servidor TCP que permita a los clientes enviar un archivo de texto al servidor. El servidor debe guardar el archivo en el sistema y notificar al cliente cuando la transferencia se haya completado. Además, el servidor debe verificar que el archivo no exceda un tamaño máximo de 1 MB.
Requisitos:
•Usa el evento data para recibir el archivo en trozos (chunks).
•Usa el método socket.write() para notificar al cliente sobre el progreso de la transferencia.
•Usa el método fs.writeFile() para guardar el archivo en el servidor.
•Si el archivo excede 1 MB, cierra la conexión y notifica al cliente. */

const net = require('node:net');
const fs = require('node:fs');

const MAX_SIZE = 1024 * 1024; // 1 MB 

const server = net.createServer((socket) => {
  console.log('📥 Cliente conectado');

  let step = 0;
  let nombreArchivo = '';
  let fileData = Buffer.alloc(0); // acumulador de datos

  socket.on('data', (data) => {
    if (step === 0) {
     //Primer mensaje: nombre del archivo
      nombreArchivo = data.toString().trim();
      console.log(`➡️ Recibiendo archivo: ${nombreArchivo}`);
      step++;
    } else {
     // Acumular datos
      fileData = Buffer.concat([fileData, data]);

     // Notificar progreso
      socket.write(`📊 Recibidos ${fileData.length} bytes...\n`);

      //Verificar límite
      if (fileData.length > MAX_SIZE) {
        socket.write('❌ El archivo excede el límite de 1 MB. Conexión cerrada.\n');
        socket.end();
      }
    }
  });

  socket.on('end', () => {
    if (fileData.length <= MAX_SIZE && nombreArchivo) {
      fs.writeFile(`./uploads/${nombreArchivo}`, fileData, (err) => {
        if (err) {
          console.error('Error al guardar el archivo:', err);
          socket.write('❌ Error al guardar el archivo.\n');
        } else {
          console.log(`✅ Archivo ${nombreArchivo} recibido y guardado`);
          socket.write('✅ Transferencia completada y archivo guardado.\n');
        }
      });
    }
  });
});

server.listen(5000, () => {
  console.log('Servidor de transferencia escuchando en puerto 5000');
});

