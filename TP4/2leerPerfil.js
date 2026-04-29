/*Ejercicio 2: Descubre tu perfil
Consigna: Es hora de revisar tu perfil digital. 
Lee el archivo perfil.json que creaste en el ejercicio anterior y muestra la 
información en la consola para asegurarte de que todo está correcto.
Pista: Utiliza fs.readFile con la codificación 'utf-8' para obtener el contenido 
del archivo como texto legible.*/

//importar modulo nativo fs
const fs = require('node:fs');
const rutaArchivo='./1perfil.json'

fs.readFile(rutaArchivo,'utf8', (err,data)=>{
    if(err){
        console.error('Error al leer el archivo:', err);
    // Detiene la ejecución de la función si hay un error.
    return;
    }
    //parseamos el archivo json a formato js para poder acceder a sus propiedades
    const perfil=JSON.parse(data)
     // Si no hubo errores, muestra el contenido del archivo en la consola.
    console.log('📑🧾Nombre del perfil:', perfil.nombre);
    console.log('🔞 Edad:', perfil.edad);
    console.log('🏢 Ciudad favorita:', perfil.ciudad);
}
)