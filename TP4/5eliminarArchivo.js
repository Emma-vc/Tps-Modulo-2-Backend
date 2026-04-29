/*Ejercicio 5: ¡Despídete de tu perfil!
Consigna: ¿Quieres empezar de cero? Es momento de eliminar tu archivo perfil.json. 
Verifica que el archivo existe antes de intentar borrarlo.
Pista: Usa fs.unlink para eliminar archivos */

//modulo file system
const fs = require('node:fs');
// Ruta del archivo JSON
const rutaArchivo = './1perfil.json';

if(fs.existsSync(rutaArchivo)){
  fs.unlink(rutaArchivo,(err)=>{
    if(err){
        console.error(`Error al eliminar el archivo`,err)
    }else{
        console.log('\n ✅ El archivo 1perfil.json ha sido eliminado exitosamente')
    }
  })
}else{
    console.log('\n 📁 ❌ El archivo 1perfil.json no existe!!no hay nada que eliminar')
}



