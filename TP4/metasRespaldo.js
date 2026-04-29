/*Ejercicio 10: ¡Haz un respaldo de tus metas!
Consigna: Nunca está de más guardar una copia de seguridad. 
Escribe un programa que copie el contenido de metas.json en un archivo 
llamado respaldo_metas.json.
Pista: Usa el método fs.copyFile para copiar archivos de manera sencilla. */

const fs = require('node:fs');

const origen = './metas.json';
const destino = './respaldo_metas.json';

//metodo copyfile copia un archivo
fs.copyFile(origen, destino, (err) => {
  if (err) {
    console.error('❌ Error al copiar el archivo:', err);
  } else {
    console.log('✅ Archivo copiado exitosamente a respaldo_metas.json');
  }
});