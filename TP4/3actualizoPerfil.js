/*Ejercicio 3: ¡Actualiza tu estilo!
Consigna: ¿Has cambiado tu estilo o actividad reciente? 
¡Es momento de actualizar tu perfil! 
Agrega un nuevo atributo hobby a tu perfil y guarda los cambios en el
archivo perfil.json.
Pista: 
Primero, lee el archivo existente, actualiza el objeto y vuelve a escribirlo. */

//importar modulo nativo fs
const fs = require('node:fs');

//ruta relativa del json
const rutaArchivo= './1perfil.json'

//leemos el perfil
fs.readFile(rutaArchivo, 'utf8', (err,data)=>{
    if(err){
        console.error('❌ Error al leer el archivo:', err);
    // Detiene la ejecución de la función si hay un error
    return;
    }
    //parseamos el archivo json a formato js 
    const perfil=JSON.parse(data)

    // agregamos una propiedad
    perfil.hobby='patinar con rollers'
   
   //pasamos de nuevo a formato json 
   const json=JSON.stringify(perfil,null,2);

   // ahora lo guardamos
   fs.writeFile(rutaArchivo,json,(err)=>{
    if (err) {
        console.error('😖 Error al actualizar el archivo:', err);
    } else {
        console.log('\n✅ Archivo perfil.json ha sido actualizado exitosamente!!\n');
    
    //de nuevo puse un leer archivo para ver como quedo 😁
     fs.readFile(rutaArchivo, 'utf8', (err,data)=>{
    if(err){
        console.error('❌ Error al leer el archivo:', err);
    // Detiene la ejecución de la función si hay un error
    return;
    }
    //parseamos el archivo json a formato js 
    const perfilActualizado=JSON.parse(data)
    // ahora vemos como es la salida 😃
    console.log('💮 Perfil Actualizado:\n',perfilActualizado)
   })    
    }
   })
})
   

//en el caso de error me muestra el error , en caso contrario me da mensaje
// de actualizado



