/*Ejercicio 8: Cuenta tus metas
Consigna: ¿Sabes cuántas metas has establecido? 
Escribe un programa que lea tu archivo metas.json y cuente cuántas metas tienes 
actualmente.
Pista: Usa length para obtener la cantidad de elementos en la lista. */

//modulo file system
const fs = require('node:fs');
// Ruta del archivo JSON
const rutaArchivo = './metas.json';

const leerArchivo=()=>{
    if(!fs.existsSync(rutaArchivo)){
        fs.writeFileSync(rutaArchivo, '[]', 'utf8'); // crea archivo vacio
            console.log('📁 Archivo "metas.json" se creo 💫 automaticamente');
            // este mensaje sale una sola vez en listar
            return []
    }
    //lo leo y guardo en una variable
    const lectura= fs.readFileSync(rutaArchivo,'utf8');
    //devuelvo el archivo parseado a js
    return JSON.parse(lectura)       
}

const mostrarMetas=()=>{
    const metas=leerArchivo()
    if (metas.length === 0) {
            console.log('😑 Todavia no hay metas!!');
        }else{
            console.log('\n 🗒️  LISTA de METAS 2026 📆');
            metas.forEach((meta, i) => {
                console.log(`${i + 1}. ${meta}`);
            });
            console.log(`\n📊 Total de metas: ${metas.length}`);
        }

}

mostrarMetas()
